import type { LearningCard } from "../../../types/curriculum";

export const ROBOTICS_UNIT_04_CARDS: LearningCard[] = [
  // =========================================================================
  // 4.1 Behavioral Cloning & Distribution Shift
  // =========================================================================
  {
    id: "rob-4-1-bc-distribution-shift",
    courseId: "robotics-course",
    chapterNumber: 4,
    unitCode: "4.1",
    unitTitle: "Behavioral Cloning & Distribution Shift",
    hook: "Why does single-step Behavioral Cloning drift off course after five seconds?",
    intuition: "Tiny prediction errors push the robot into unseen states where errors compound rapidly.",
    builder: "Action chunking and multimodal generative heads prevent mode-averaging and compounding error drift.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Single-Step BC (Naive MSE)",
      leftSubtitle: "Predicts 1 step · averages left/right paths -> hits obstacles",
      rightTitle: "Chunked / Generative Policies",
      rightSubtitle: "Predicts k-step sequences · models multimodal choices cleanly",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "Imitation Learning Challenges: Covariate Shift & Multimodality",
      hfUrl: "https://huggingface.co/learn/robotics-course/en/unit2/5",
      cardlets: [
        "Behavioral Cloning (BC): Supervised learning from expert `(observation, action)` pairs—requires zero reward engineering or simulator physics.",
        "Distribution (Covariate) Shift: Small motor inaccuracies during rollout move the robot slightly outside the states visited by human demonstrators, causing errors to compound quadratically over horizon $T$.",
        "Mode-Averaging Trap: If human demos go around an obstacle left 50% of the time and right 50% of the time, deterministic L2/MSE regression averages both modes straight into the obstacle.",
        "Two Modern Fixes: (1) Predict coherent k-step Action Chunks (ACT) instead of single frames, and (2) use Conditional VAEs, Diffusion, or Flow Matching to represent multimodal action distributions."
      ],
      codeSnippet: `# Naive 1-step MSE averages multimodal trajectories:
# Demo A: pass post on left  (-0.80)
# Demo B: pass post on right (+0.80)
# Naive MSE prediction: (-0.80 + 0.80) / 2 = 0.00 -> collision!`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.2 ACT: Action Chunking with Transformers
  // =========================================================================
  {
    id: "rob-4-2-act",
    courseId: "robotics-course",
    chapterNumber: 4,
    unitCode: "4.2",
    unitTitle: "ACT: Action Chunking with Transformers",
    hook: "One 80M-parameter transformer learns fine bimanual manipulation from 50 demos.",
    intuition: "ACT predicts chunks of future actions using ResNet-18 vision, Transformers, and a style latent.",
    builder: "Trained as a CVAE with latent z (zeroed at test time) plus exponential temporal ensembling.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Vision Backbone", detail: "ResNet-18 extracts multi-camera features" },
        { label: "2. CVAE Encoder", detail: "Compresses demo style into latent z" },
        { label: "3. Transformer Decoder", detail: "Cross-attends to output k-step chunk" },
        { label: "4. Temporal Ensemble", detail: "wᵢ = exp(−m·i) smooths overlapping chunks" },
      ],
    },
    reference: {
      hfTitle: "ACT (Action Chunking with Transformers) — Architecture & Why It Works",
      hfUrl: "https://huggingface.co/docs/lerobot/en/act",
      cardlets: [
        "Overview (Zhao et al., RSS 2023): Introduced alongside ALOHA; ~80M parameters, fast to train (hours on 1 GPU), and data-efficient (~50 demonstrations suffice for crisp tasks).",
        "Three Core Modules: (1) ResNet-18 vision backbone across multiple RGB views (wrist + top), (2) Transformer Encoder fusing image tokens, joint positions, and latent style variable $z$, (3) Transformer Decoder outputting $k$ future actions.",
        "Why the CVAE Latent $z$: Humans demonstrate tasks with inconsistent pacing and trajectories; the CVAE encoder captures demonstration style during training so the decoder doesn't blur modes, while $z = 0$ at inference.",
        "Temporal Ensembling: Querying ACT at every step creates overlapping action predictions averaged with exponential weights $w_i = \\exp(-m \\cdot i)$ (default $m = 0.01$), smoothing jitter without losing reactivity."
      ],
      codeSnippet: `from lerobot.policies.act.modeling_act import ACTPolicy

# ACT takes multiple RGB views + observation.state and predicts a k-step chunk
policy = ACTPolicy.from_pretrained("lerobot/act_aloha_sim_insertion_human")
# During rollout, select_action() manages the action queue / temporal ensemble
action = policy.select_action(observation_batch)`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.3 Training & Evaluating ACT in LeRobot
  // =========================================================================
  {
    id: "rob-4-3-act-training",
    courseId: "robotics-course",
    chapterNumber: 4,
    unitCode: "4.3",
    unitTitle: "Training & Deploying ACT in LeRobot",
    hook: "LeRobot's recommended first policy trains in hours on one GPU.",
    intuition: "Run lerobot-train with policy.type=act, log metrics with Trackio, and roll out cleanly.",
    builder: "Use batch_size=8 for 100k steps with zero extra pip extras needed beyond base lerobot.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a training or rollout flag to inspect ACT's recommended defaults:",
      items: [
        { label: "--policy.type=act", output: "Included in base lerobot · ~80M params" },
        { label: "--batch_size=8", output: "Recommended starting batch size on single GPU" },
        { label: "--steps=100000", output: "Trains in a few hours on 50–100 demonstrations" },
        { label: "--trackio.enable=true", output: "Logs loss curves & pushes checkpoints to Hub" },
      ],
    },
    reference: {
      hfTitle: "Training & Evaluating ACT with lerobot-train & lerobot-rollout",
      hfUrl: "https://huggingface.co/docs/lerobot/en/act",
      cardlets: [
        "Zero Extra Dependencies: ACT ships inside the core `lerobot` package—no `[diffusion]` or `[pi]` extras required.",
        "Training Defaults: Start with ACT's default hyperparameters, `batch_size=8` (scale up if VRAM allows), and `100k` steps (~a few hours on a single GPU or free Google Colab notebook).",
        "Hub & Experiment Tracking: Pass `--trackio.enable=true` to log losses and `--policy.repo_id=${HF_USER}/act_policy` to publish checkpoints automatically.",
        "Real-Robot Rollout: Evaluate with `lerobot-rollout --strategy.type=base --policy.path=... --robot.type=so101_follower` matching the exact camera keys used during recording."
      ],
      codeSnippet: `# 1. Train ACT policy on your recorded dataset
lerobot-train \\
  --dataset.repo_id=\${HF_USER}/so101_pickplace \\
  --policy.type=act \\
  --output_dir=outputs/train/act_so101 \\
  --job_name=act_so101 \\
  --policy.device=cuda \\
  --trackio.enable=true \\
  --policy.repo_id=\${HF_USER}/act_policy

# 2. Evaluate trained ACT on real robot for 60 seconds
lerobot-rollout \\
  --strategy.type=base \\
  --policy.path=\${HF_USER}/act_policy \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.cameras="{ wrist: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30}, top: {type: opencv, index_or_path: 1, width: 640, height: 480, fps: 30}}" \\
  --display_data=true --duration=60`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.4 Diffusion Policy: Visuomotor Action Denoising
  // =========================================================================
  {
    id: "rob-4-4-diffusion-policy",
    courseId: "robotics-course",
    chapterNumber: 4,
    unitCode: "4.4",
    unitTitle: "Diffusion Policy: Action Denoising",
    hook: "What if generating robot trajectories works just like denoising an image?",
    intuition: "Start from Gaussian noise and iteratively denoise an action sequence conditioned on camera observations.",
    builder: "LeRobot DiffusionPolicy pairs RGB SpatialSoftmax encoders with a FiLM-conditioned 1D U-Net and DDPM/DDIM.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Sample Noise", detail: "Draw Gaussian chunk aᵀ ~ N(0, I)" },
        { label: "2. Encode Visuals", detail: "RGB -> SpatialSoftmax keypoints + state" },
        { label: "3. FiLM Condition", detail: "Modulate 1D temporal U-Net conv blocks" },
        { label: "4. DDPM / DDIM", detail: "Denoise K steps -> clean action chunk a⁰" },
      ],
    },
    reference: {
      hfTitle: "Diffusion Policy (PushT, SpatialSoftmax, FiLM U-Net, DDPM vs DDIM)",
      hfUrl: "https://huggingface.co/lerobot/diffusion_pusht",
      cardlets: [
        "Core Principle (Chi et al., 2023): Models the conditional action distribution $p(A_t | O_t)$ via iterative denoising—naturally capturing multimodal behaviors (e.g., pushing a T-block from left or right without averaging).",
        "Architecture in LeRobot: Optional per-camera RGB encoder with `SpatialSoftmax` keypoint extraction, GroupNorm 1D temporal U-Net (`down_dims`), and FiLM scale/shift conditioning.",
        "Schedulers (`diffusers`): Train with `DDPM` (`num_train_timesteps=100`, `squaredcos_cap_v2` beta schedule) and swap to `DDIM` with fewer inference steps (`--policy.num_inference_steps=10`) for faster control.",
        "PushT Benchmark (`lerobot/pusht`): Evaluated in `gym-pusht` via `eval/avg_max_reward` (overlap in `[0, 1]`) and Success (`>= 95%` target overlap)."
      ],
      codeSnippet: `# Install diffusion extras and train Diffusion Policy on PushT
pip install 'lerobot[diffusion,pusht]'

lerobot-train \\
  --policy.type=diffusion \\
  --dataset.repo_id=lerobot/pusht \\
  --env.type=pusht \\
  --batch_size=64 \\
  --steps=200000 \\
  --eval_freq=25000 \\
  --policy.noise_scheduler_type=DDIM \\
  --policy.num_inference_steps=10`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.5 Multitask DiT Policy & Flow Matching
  // =========================================================================
  {
    id: "rob-4-5-multitask-dit",
    courseId: "robotics-course",
    chapterNumber: 4,
    unitCode: "4.5",
    unitTitle: "Multitask DiT & Flow Matching",
    hook: "A 450M-parameter Diffusion Transformer rivals multi-billion VLAs at 90.6% LIBERO.",
    intuition: "CLIP encodes text and images into a RoPE Diffusion Transformer using diffusion or flow.",
    builder: "Supports DDPM/DDIM or flow matching with beta timestep sampling, 1s horizon, and 0.8s action steps.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Diffusion Objective (DDPM/DDIM)",
      leftSubtitle: "Predicts epsilon/sample noise · squaredcos_cap_v2 schedule",
      rightTitle: "Flow Matching Objective",
      rightSubtitle: "Learns straight ODE velocity · beta sampling · Euler/RK4 steps",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "Multitask DiT Policy — CLIP + RoPE Transformer + Flow Matching",
      hfUrl: "https://huggingface.co/docs/lerobot/en/multi_task_dit",
      cardlets: [
        "Architecture (~450M params): Frozen CLIP text encoder (with learnable projection) + CLIP vision encoder (`vision_encoder_lr_multiplier=0.1`) conditioning a Diffusion Transformer with Rotary Position Embeddings (RoPE).",
        "Dual Objective Support: `--policy.objective=diffusion` (DDPM/DDIM) or `--policy.objective=flow_matching` using beta timestep sampling (`alpha=1.5, beta=1.0`) and `euler` or `rk4` integration.",
        "Horizon & Layer Scaling: Set `horizon` to ~1s (`30–32` at 30 Hz) and `n_action_steps` to ~0.8s (`24`). Scale transformer layers to dataset size: 4 layers (<100 demos), 6 layers (100–5k), 8 layers (>5k).",
        "LIBERO Benchmark Results: Reaches `90.6%` average across LIBERO suites (`87.0` Spatial, `98.2` Object, `93.8` Goal, `83.2` Long) using image augmentations and `batch_size=320`."
      ],
      codeSnippet: `lerobot-train \\
  --dataset.repo_id=HuggingFaceVLA/libero \\
  --policy.type=multi_task_dit \\
  --policy.objective=flow_matching \\
  --policy.timestep_sampling_strategy=beta \\
  --policy.horizon=32 --policy.n_action_steps=24 \\
  --policy.use_rope=true --policy.vision_encoder_lr_multiplier=0.1 \\
  --batch_size=320 --steps=30000 --policy.device=cuda`,
      table: {
        headers: ["Benchmark Suite", "Multitask DiT Score", "Notes"],
        rows: [
          ["LIBERO-Spatial", "87.0%", "Spatial relation reasoning (10 tasks)"],
          ["LIBERO-Object", "98.2%", "Diverse object grasping & placement"],
          ["LIBERO-Goal", "93.8%", "Goal-conditioned target shifts"],
          ["LIBERO-10 (Long)", "83.2%", "Long-horizon multi-step sequences"],
          ["Overall Average", "90.6%", "~450M params, horizon=48, 8 layers"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.6 Unit 4 Quiz
  // =========================================================================
  {
    id: "rob-4-6-quiz",
    courseId: "robotics-course",
    chapterNumber: 4,
    unitCode: "4.6",
    unitTitle: "Unit 4 Imitation Policies Quiz",
    hook: "Test your grasp of ACT, Diffusion Policy, and Multitask DiT.",
    intuition: "Verify how chunking, CVAE latents, denoising schedulers, and flow matching solve imitation learning.",
    builder: "Complete all 5 questions on LeRobot imitation policies.",
    stage: {
      kind: "quiz-preview",
      question: "What happens to ACT's learned CVAE latent style variable z during test-time inference?",
      options: [
        { text: "It is set to zero so the decoder generates a clean deterministic chunk", correct: true },
        { text: "It is sampled randomly from a uniform distribution every millisecond", correct: false },
        { text: "It is replaced by a CLIP text embedding of the scene", correct: false },
      ],
      explanation: "During training, the CVAE encoder absorbs demonstration style variance into z; at inference time, the encoder is dropped and z is fixed to 0.",
    },
    reference: {
      hfTitle: "Unit 4 Checkpoint Quiz: ACT, Diffusion Policy & Multitask DiT",
      hfUrl: "https://huggingface.co/docs/lerobot/en/act",
      cardlets: [
        "Covers Behavioral Cloning mode-averaging, ACT CVAE + temporal ensembling, Diffusion DDPM/DDIM, and Multitask DiT hyperparameters."
      ],
      quizzes: [
        {
          id: "rob-u4-q1",
          question: "1. Why does naive MSE regression struggle when human demonstrations take two equally valid paths around an obstacle?",
          options: [
            { text: "It averages both paths together, steering straight into the obstacle", correct: true },
            { text: "It always refuses to output non-zero velocities", correct: false },
            { text: "It requires a reward function from a physics simulator", correct: false },
          ],
          explanation: "Deterministic MSE predicts the conditional mean of a multimodal distribution, which can lie in an invalid region between modes.",
        },
        {
          id: "rob-u4-q2",
          question: "2. Why is ACT a great recommended starting policy in LeRobot?",
          options: [
            { text: "It is lightweight (~80M params), trains in hours on one GPU, and often succeeds with ~50 demos", correct: true },
            { text: "It requires 8 H100 GPUs and 10 million web images", correct: false },
            { text: "It does not need any camera observations", correct: false },
          ],
          explanation: "ACT combines a ResNet-18 vision backbone with a compact Transformer CVAE, achieving strong dexterity from small datasets.",
        },
        {
          id: "rob-u4-q3",
          question: "3. In ACT temporal ensembling, how are overlapping predictions weighted by default (m = 0.01)?",
          options: [
            { text: "Exponentially decaying weights w_i = exp(-m * i) favoring older predictions", correct: true },
            { text: "Only the newest single action is kept and all others are thrown away", correct: false },
            { text: "Weights are chosen randomly per joint", correct: false },
          ],
          explanation: "Exponential weighting blends overlapping chunks smoothly to prevent jitter between consecutive replans.",
        },
        {
          id: "rob-u4-q4",
          question: "4. How can you speed up Diffusion Policy inference without retraining from scratch?",
          options: [
            { text: "Switch the scheduler to DDIM with fewer inference steps (e.g., 10 steps)", correct: true },
            { text: "Delete the SpatialSoftmax layer after training", correct: false },
            { text: "Set batch_size=512 during robot rollout", correct: false },
          ],
          explanation: "DDIM sampling jumps across denoising steps in 10 iterations instead of 100 DDPM steps while preserving action quality.",
        },
        {
          id: "rob-u4-q5",
          question: "5. In Multitask DiT Policy, what is the recommended starting horizon and n_action_steps at 30 Hz control?",
          options: [
            { text: "horizon ~30–32 (~1.0 s) and n_action_steps ~24 (~0.8 s)", correct: true },
            { text: "horizon=1 and n_action_steps=1", correct: false },
            { text: "horizon=500 and n_action_steps=500", correct: false },
          ],
          explanation: "Predicting roughly 1 second ahead and executing ~0.8 seconds balances long-horizon smoothness with reactivity.",
        },
      ],
    },
  },
];
