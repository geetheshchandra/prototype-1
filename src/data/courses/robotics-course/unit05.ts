import type { LearningCard } from "../../../types/curriculum";

export const ROBOTICS_UNIT_05_CARDS: LearningCard[] = [
  // =========================================================================
  // 5.1 From Narrow Policies to Generalist VLAs
  // =========================================================================
  {
    id: "rob-5-1-vla-paradigm",
    courseId: "robotics-course",
    chapterNumber: 5,
    unitCode: "5.1",
    unitTitle: "The VLA Paradigm: Generalist Robot Brains",
    hook: "Plug web-trained Vision-Language Models directly into continuous 50 Hz motor control.",
    intuition: "VLAs inherit internet visual-semantic knowledge so robots follow language across unseen objects.",
    builder: "Pair a pretrained VLM backbone (SmolVLM2 or PaliGemma) with a continuous flow-matching action expert.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Single-Task IL (ACT / Diffusion)",
      leftSubtitle: "Trained from scratch · ~50 demos · narrow scene & task",
      rightTitle: "Vision-Language-Action (VLA)",
      rightSubtitle: "Web VLM + robot pretraining · follows open text prompts",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "Vision-Language-Action Models (SmolVLA, π₀, π₀.₅) Overview",
      hfUrl: "https://huggingface.co/docs/lerobot/en/pi0",
      cardlets: [
        "Moravec's Paradox in Robotics: Chess is easy for AI, while folding a shirt or clearing a cluttered kitchen table requires semantic reasoning plus dexterous physical control.",
        "How VLAs Work: A pretrained Vision-Language Model (VLM) encodes multi-camera RGB frames, natural-language task instructions, and proprioceptive state tokens; an Action Expert maps those features to continuous action chunks.",
        "Flow Matching vs. Tokenized Actions: Autoregressive action tokens (like RT-2) decode slowly one token at a time; continuous flow-matching action experts denoise full action chunks in parallel at up to 50 Hz.",
        "LeRobot VLA Zoo: Supports compact open models (`SmolVLA` 450M) alongside frontier foundation policies (`π₀`, `π₀-FAST`, `π₀.₅`, `GR00T`, `X-VLA`, `MolmoAct`)."
      ],
      table: {
        headers: ["Model", "VLM Backbone", "Action Head", "Scale & Target"],
        rows: [
          ["SmolVLA", "SmolVLM2 (SigLIP + SmolLM2)", "Flow Matching (~100M)", "450M total · single GPU / MacBook"],
          ["π₀ (Pi0)", "PaliGemma (3B)", "Flow Matching (50 Hz)", "8 embodiments · high-freq dexterity"],
          ["π₀.₅ (Pi0.5)", "PaliGemma + Co-Training", "Flow Matching + MEM", "Open-world homes & mobile manip."],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.2 SmolVLA: Compact Open 450M VLA Architecture
  // =========================================================================
  {
    id: "rob-5-2-smolvla-arch",
    courseId: "robotics-course",
    chapterNumber: 5,
    unitCode: "5.2",
    unitTitle: "SmolVLA: Efficient 450M Open VLA",
    hook: "Can a 450M VLA trained only on community datasets beat giant models?",
    intuition: "PixelShuffle token reduction, VLM layer skipping, and interleaved attention make SmolVLA fast on consumer GPUs.",
    builder: "Compresses frames to 64 tokens, skips half the VLM layers, trains on 487 SO100 datasets.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. PixelShuffle", detail: "512×512 RGB -> 64 visual tokens/frame" },
        { label: "2. Layer Skipping", detail: "Use first N/2 SmolVLM2 layers (2× faster)" },
        { label: "3. Action Expert", detail: "0.75× width Transformer with interleaved CA/SA" },
        { label: "4. Flow Matching", detail: "Predicts correction vector to clean chunk" },
      ],
    },
    reference: {
      hfTitle: "SmolVLA Architecture & Efficiency Choices (arXiv:2506.01844)",
      hfUrl: "https://huggingface.co/blog/smolvla",
      cardlets: [
        "Open Community Pretraining: `lerobot/smolvla_base` (450M params) is pretrained strictly on 487 curated, compatibly licensed LeRobot community datasets (~10M frames at 30 FPS on SO-100)—jumping SO100 success from `51.7%` (no pretraining) to `78.3%` (+26.6%).",
        "Three Speed & Memory Tricks: (1) Visual Token Reduction via PixelShuffle shrinks 1024 tokens down to `64` per frame (global image only, no tiling); (2) Layer Skipping reads intermediate VLM features at half depth; (3) Action Expert hidden dim is `0.75×` VLM width.",
        "Interleaved Cross- & Self-Attention: Cross-Attention (CA) grounds actions in VLM vision/language features while causal Self-Attention (SA) enforces smooth temporal trajectories across the chunk.",
        "Clean Community Annotations: Prompts `Qwen2.5-VL-3B-Instruct` to rewrite noisy dataset labels into concise <30-char verb-first commands (`'Pick up the cube...'`) and standardizes cameras (`OBS_IMAGE_1` top, `OBS_IMAGE_2` wrist)."
      ],
      codeSnippet: `from lerobot.policies.smolvla.modeling_smolvla import SmolVLAPolicy

# Load the 450M pretrained SmolVLA base checkpoint
policy = SmolVLAPolicy.from_pretrained("lerobot/smolvla_base")`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.3 Fine-Tuning SmolVLA & Camera Rename Maps
  // =========================================================================
  {
    id: "rob-5-3-smolvla-finetune",
    courseId: "robotics-course",
    chapterNumber: 5,
    unitCode: "5.3",
    unitTitle: "Fine-Tuning SmolVLA & Rename Maps",
    hook: "Fine-tuning SmolVLA fails immediately unless your camera keys match camera1 and camera2.",
    intuition: "Pass --rename_map to align your robot camera names to the pretrained VLA schema.",
    builder: "Install lerobot[smolvla], fine-tune smolvla_base for 20k steps, and pass the same rename_map at rollout.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a SmolVLA fine-tuning ingredient to inspect its exact requirement:",
      items: [
        { label: "--policy.path=lerobot/smolvla_base", output: "Loads 450M community-pretrained weights" },
        { label: "--rename_map JSON", output: "Maps top/wrist -> observation.images.camera1/camera2" },
        { label: "50+ Varied Episodes", output: "e.g. 5 positions × 10 demos (25 eps underfits)" },
        { label: "--steps=20000", output: "~4 hrs on 1 A100 (or free Colab / consumer GPU)" },
      ],
    },
    reference: {
      hfTitle: "Fine-Tuning & Deploying SmolVLA on Custom Hardware",
      hfUrl: "https://huggingface.co/docs/lerobot/en/smolvla",
      cardlets: [
        "Camera Schema Alignment (`--rename_map`): `smolvla_base` expects `observation.images.camera1` (top) and `observation.images.camera2` (wrist). Without `--rename_map`, training halts with a feature mismatch error.",
        "Data Quantity Rule: Collect at least ~50 demonstrations covering each spatial variation (e.g., 5 cube positions × 10 episodes in `lerobot/svla_so100_pickplace`); 25 episodes proved insufficient in SmolVLA ablations.",
        "Fine-Tuning vs. From Scratch: Fine-tuning `lerobot/smolvla_base` takes ~20k steps (10% of the 200k scratch budget) and transfers cleanly even to a new embodiment like `SO-101`.",
        "Rollout Parity: Pass the exact same `--rename_map` and `--task` string when invoking `lerobot-rollout`."
      ],
      codeSnippet: `pip install -e ".[smolvla]"

lerobot-train \\
  --policy.path=lerobot/smolvla_base \\
  --dataset.repo_id=lerobot/svla_so100_pickplace \\
  --policy.repo_id=\${HF_USER}/my_smolvla \\
  --rename_map='{"observation.images.top": "observation.images.camera1", "observation.images.wrist": "observation.images.camera2"}' \\
  --batch_size=64 --steps=20000 \\
  --output_dir=outputs/train/my_smolvla --policy.device=cuda`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.4 π₀ (Pi0): Cross-Embodiment Flow Matching & Relative Actions
  // =========================================================================
  {
    id: "rob-5-4-pi0",
    courseId: "robotics-course",
    chapterNumber: 5,
    unitCode: "5.4",
    unitTitle: "π₀ (Pi0): Cross-Embodiment VLA",
    hook: "One 3B PaliGemma VLA controls eight robot platforms at 50 Hz.",
    intuition: "Pi0 blends web semantics, Open X-Embodiment, and dexterous multi-robot data via flow matching.",
    builder: "Fine-tune with bfloat16 and gradient checkpointing; optionally convert datasets to relative actions.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Full VLA Fine-Tuning",
      leftSubtitle: "freeze_vision_encoder=false, train_expert_only=false · max accuracy",
      rightTitle: "Action-Expert-Only Fine-Tuning",
      rightSubtitle: "train_expert_only=true · freezes 3B VLM, slashes GPU VRAM",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "π₀ (Pi0) Architecture, Training Flags & Relative Actions",
      hfUrl: "https://huggingface.co/docs/lerobot/en/pi0",
      cardlets: [
        "Overview (Physical Intelligence / OpenPI): Combines a 3B PaliGemma VLM (internet pretraining) with a flow-matching action expert trained across 8 distinct robots (UR5e, Franka, Bimanual Trossen/ARX, Mobile Trossen/Fibocom) + Open X-Embodiment at up to 50 Hz.",
        "Memory-Efficient Fine-Tuning: Use `--policy.dtype=bfloat16`, `--policy.gradient_checkpointing=true`, and `--policy.compile_model=true`. Setting `--policy.train_expert_only=true` freezes the VLM and trains only the action expert.",
        "Relative Actions (`use_relative_actions`): Predicting joint deltas relative to current state (while excluding gripper via `relative_exclude_joints=['gripper']`) stabilizes training across setups.",
        "Stats Recomputation: Switching to relative actions requires running `lerobot-edit-dataset --operation.type recompute_stats --operation.relative_action true --operation.chunk_size 50` first."
      ],
      codeSnippet: `pip install -e ".[pi]"

# Recompute stats for relative action space (excluding gripper)
lerobot-edit-dataset \\
  --repo_id \${HF_USER}/my_dataset --new_repo_id \${HF_USER}/my_dataset \\
  --operation.type recompute_stats --operation.overwrite true \\
  --operation.relative_action true --operation.chunk_size 50 \\
  --operation.relative_exclude_joints "['gripper']"

# Fine-tune Pi0 with bfloat16 & gradient checkpointing
lerobot-train --dataset.repo_id=\${HF_USER}/my_dataset --policy.type=pi0 \\
  --policy.pretrained_path=lerobot/pi0_base --policy.dtype=bfloat16 \\
  --policy.gradient_checkpointing=true --policy.use_relative_actions=true`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.5 π₀.₅ (Pi0.5): Open-World Generalization, Quantiles & MEM
  // =========================================================================
  {
    id: "rob-5-5-pi05",
    courseId: "robotics-course",
    chapterNumber: 5,
    unitCode: "5.5",
    unitTitle: "π₀.₅ (Pi0.5): Open-World VLAs & MEM",
    hook: "How do robots generalize into messy, never-before-seen kitchens and offices?",
    intuition: "Pi0.5 co-trains on web multimodal data, verbal coaching, subtasks, and 400 hours of mobile demos.",
    builder: "Requires q01/q99 quantile stats, supports training-time RTC delay conditioning, and optional MEM history.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a Pi0.5 innovation or requirement to inspect how it works:",
      items: [
        { label: "Heterogeneous Co-Training", output: "Web VQA + verbal coaching + subtasks + 400h mobile demos" },
        { label: "Quantile Normalization", output: "Needs q01/q99 in stats.json (or pass MEAN_STD override)" },
        { label: "Training-Time RTC", output: "rtc_training_max_delay teaches smooth prefix conditioning" },
        { label: "MEM Short-Horizon", output: "6 strided frames (use_visual_memory) + proprio history" },
      ],
    },
    reference: {
      hfTitle: "π₀.₅ (Pi05) Policy — Open-World Generalization, Quantiles & MEM",
      hfUrl: "https://huggingface.co/docs/lerobot/en/pi05",
      cardlets: [
        "Three Levels of Generalization: Physical (grasp unseen spoons/plates), Semantic (put clothes in laundry hamper, not bed), and Environmental (messy unseen homes, stores, hospitals) achieved via heterogeneous co-training.",
        "Quantile Stats Pitfall: `pi05` defaults to `QUANTILES` (`q01`, `q99`) normalization for `STATE` and `ACTION`. Older datasets raise `ValueError` unless you recompute stats (`augment_dataset_quantile_stats.py`) or override `--policy.normalization_mapping` to `MEAN_STD`.",
        "`--policy.path` vs. `--policy.pretrained_path`: `--policy.path` loads weights + `config.json` (omitting `--policy.type`); `--policy.pretrained_path` loads weights only and resets config defaults like `n_action_steps`.",
        "Training-Time RTC & MEM: `--policy.rtc_training_max_delay=10` trains prefix conditioning for latency-tolerant RTC; `--policy.use_visual_memory=true` injects strided temporal attention every 4th SigLIP layer; hits `97.5%` average on LIBERO."
      ],
      codeSnippet: `# Fine-tune Pi0.5 on LIBERO (accept gated google/paligemma-3b-pt-224 first)
lerobot-train \\
  --dataset.repo_id=lerobot/libero \\
  --policy.type=pi05 \\
  --policy.pretrained_path=lerobot/pi05_libero_base \\
  --policy.normalization_mapping='{"ACTION": "MEAN_STD", "STATE": "MEAN_STD", "VISUAL": "IDENTITY"}' \\
  --policy.n_action_steps=10 --policy.empty_cameras=1 \\
  --policy.gradient_checkpointing=true --policy.dtype=bfloat16 --steps=30000`,
      summaryOutput: "LIBERO Spatial 97.0% | Object 99.0% | Goal 98.0% | Long 96.0% | Avg 97.5%",
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.6 Unit 5 Quiz
  // =========================================================================
  {
    id: "rob-5-6-quiz",
    courseId: "robotics-course",
    chapterNumber: 5,
    unitCode: "5.6",
    unitTitle: "Unit 5 VLA Models Quiz",
    hook: "Test your understanding of SmolVLA, Pi0, and Pi0.5.",
    intuition: "Check key architectural tricks, camera rename maps, and quantile normalization pitfalls.",
    builder: "Complete all 5 questions on Vision-Language-Action policies in LeRobot.",
    stage: {
      kind: "quiz-preview",
      question: "Why does fine-tuning lerobot/smolvla_base stop immediately if --rename_map is omitted on custom camera names?",
      options: [
        { text: "smolvla_base expects observation.images.camera1/2/3 feature keys", correct: true },
        { text: "SmolVLA only runs with depth cameras", correct: false },
        { text: "It cannot read Parquet files without renaming episode indices", correct: false },
      ],
      explanation: "Pretrained VLAs bake specific observation feature keys (like camera1, camera2, camera3) into their config and normalization layers.",
    },
    reference: {
      hfTitle: "Unit 5 Checkpoint Quiz: Vision-Language-Action (VLA) Models",
      hfUrl: "https://huggingface.co/docs/lerobot/en/smolvla",
      cardlets: [
        "Covers SmolVLA efficiency choices, --rename_map, Pi0 relative actions, and Pi0.5 quantile stats / checkpoint flags."
      ],
      quizzes: [
        {
          id: "rob-u5-q1",
          question: "1. Which combination of design choices makes SmolVLA fast enough for consumer GPUs?",
          options: [
            { text: "PixelShuffle token reduction (64 tokens), skipping half the VLM layers, and interleaved cross/self-attention", correct: true },
            { text: "Autoregressive text tokenization of every single motor joint every millisecond", correct: false },
            { text: "Replacing the vision encoder with manual Canny edge detection", correct: false },
          ],
          explanation: "SmolVLA shrinks visual tokens to 64, halving VLM compute via layer skipping and pairing a 0.75× flow-matching expert.",
        },
        {
          id: "rob-u5-q2",
          question: "2. What happens if your dataset has 'observation.images.top' and 'wrist' when fine-tuning smolvla_base without --rename_map?",
          options: [
            { text: "Training stops with a feature mismatch error because smolvla_base expects camera1/camera2/camera3", correct: true },
            { text: "LeRobot automatically downloads new camera drivers", correct: false },
            { text: "The VLM ignores images and trains on text only", correct: false },
          ],
          explanation: "Pass --rename_map during both training and rollout to map dataset camera keys to the policy's expected keys.",
        },
        {
          id: "rob-u5-q3",
          question: "3. In Pi0 / Pi0.5, why pass --operation.relative_exclude_joints \"['gripper']\" when recomputing stats for relative actions?",
          options: [
            { text: "To keep gripper commands in absolute open/close space while converting arm joints to relative deltas", correct: true },
            { text: "Because the gripper motor has no encoder", correct: false },
            { text: "To freeze the vision encoder during training", correct: false },
          ],
          explanation: "Arm trajectories benefit from relative state offsets, whereas gripper open/close targets work best as absolute values.",
        },
        {
          id: "rob-u5-q4",
          question: "4. Why might a legacy LeRobotDataset fail on batch 1 with ValueError during Pi0.5 training?",
          options: [
            { text: "Pi0.5 defaults to QUANTILES normalization requiring q01 and q99 stats in meta/stats.json", correct: true },
            { text: "Pi0.5 cannot load MP4 videos", correct: false },
            { text: "Pi0.5 only supports 1-DOF robots", correct: false },
          ],
          explanation: "Recompute quantile stats with recompute_stats / augment_dataset_quantile_stats.py or pass MEAN_STD normalization_mapping.",
        },
        {
          id: "rob-u5-q5",
          question: "5. What is the key difference between --policy.path and --policy.pretrained_path in lerobot-train?",
          options: [
            { text: "--policy.path loads weights AND config.json (omit --policy.type); --policy.pretrained_path loads weights only", correct: true },
            { text: "--policy.path is only for CPU and --policy.pretrained_path is only for TPU", correct: false },
            { text: "They are identical aliases", correct: false },
          ],
          explanation: "With --policy.pretrained_path, stored hyperparameters like n_action_steps reset to policy defaults unless explicitly passed.",
        },
      ],
    },
  },
];
