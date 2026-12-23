import type { LearningCard } from "../../../types/curriculum";

export const ROBOTICS_UNIT_06_CARDS: LearningCard[] = [
  // =========================================================================
  // 6.1 Simulation Benchmarking with LIBERO & lerobot-eval
  // =========================================================================
  {
    id: "rob-6-1-libero-eval",
    courseId: "robotics-course",
    chapterNumber: 6,
    unitCode: "6.1",
    unitTitle: "Benchmarking with LIBERO & lerobot-eval",
    hook: "Small eval batches fool you by 20% unless you check Wilson intervals.",
    intuition: "Evaluate policies reproducibly across 400 LIBERO episodes before risking real robot hardware.",
    builder: "Run lerobot-eval across Spatial, Object, Goal, and Long suites with fixed seeds and pc_success_ci95.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a LIBERO suite or eval setting to inspect benchmarking rules:",
      items: [
        { label: "4 Standard Suites", output: "Spatial, Object, Goal, Long × 10 tasks × 10 eps = 400" },
        { label: "pc_success_ci95", output: "95% Wilson CI: 9/10 spans ~60–98%; 400 eps spans ±4%" },
        { label: "--env.control_mode", output: "Match 'relative' vs 'absolute' to policy training" },
        { label: "lerobot/libero (v3.0)", output: "1.9 GB MP4 vs 69.9 GB PNG parquet (~330 samples/s)" },
      ],
    },
    reference: {
      hfTitle: "LIBERO Simulation Benchmarking & Statistical Rigor (lerobot-eval)",
      hfUrl: "https://huggingface.co/docs/lerobot/en/libero",
      cardlets: [
        "LIBERO Benchmark: 130 lifelong manipulation tasks organized into 5 suites (`libero_spatial`, `libero_object`, `libero_goal`, `libero_90`, `libero_10` / Long). Standard evaluation runs 10 episodes per task across the 4 main suites (400 episodes total) averaged over 3 seeds.",
        "Statistical Confidence (`pc_success_ci95`): `lerobot-eval` reports a 95% Wilson confidence interval alongside every success rate. Overlapping intervals on small episode counts mean policies have NOT been shown to differ.",
        "Fair Policy Comparisons: Use identical `--seed`, `--env.init_states=true`, `--env.hard_reset=false` only when bit-exactness isn't required, and match `--env.control_mode` (`relative` vs `absolute`).",
        "Headless MuJoCo Setup: Install `pip install -e '.[libero]'` on Linux and set `export MUJOCO_GL=egl` for GPU cloud/HPC rendering."
      ],
      codeSnippet: `export MUJOCO_GL=egl

lerobot-eval \\
  --output_dir=./eval_logs/ \\
  --env.type=libero \\
  --env.task=libero_spatial,libero_object,libero_goal,libero_10 \\
  --eval.batch_size=1 --eval.n_episodes=10 \\
  --policy.path=lerobot/pi05_libero_finetuned \\
  --policy.n_action_steps=10 --env.max_parallel_tasks=1`,
      summaryOutput: "Pi0.5 (LeRobot): Spatial 97.0% | Object 99.0% | Goal 98.0% | Long 96.0% | Avg 97.5%",
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.2 Policy Deployment Strategies with lerobot-rollout
  // =========================================================================
  {
    id: "rob-6-2-rollout-strategies",
    courseId: "robotics-course",
    chapterNumber: 6,
    unitCode: "6.2",
    unitTitle: "Real-World Deployment (lerobot-rollout)",
    hook: "One CLI deploys policies for demos, continuous capture, ring-buffer highlights, or DAgger.",
    intuition: "Pick base, sentry, highlight, episodic, or dagger depending on whether you demo or collect.",
    builder: "Use lerobot-rollout --strategy.type=<mode> with optional --interactive=true for /start, /subtask, and /vqa.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a lerobot-rollout strategy to inspect its control and recording loop:",
      items: [
        { label: "base (No Recording)", output: "Pure autonomous execution for quick demos & tests" },
        { label: "sentry (Continuous)", output: "Records & uploads to Hub every N episodes continuously" },
        { label: "highlight (Ring Buffer)", output: "Saves last N seconds on demand when you press 's'" },
        { label: "episodic & dagger", output: "Reset-between-episodes eval or HITL correction capture" },
      ],
    },
    reference: {
      hfTitle: "Policy Deployment Strategies & Interactive Rollout",
      hfUrl: "https://huggingface.co/docs/lerobot/en/inference",
      cardlets: [
        "Five Built-In Strategies: (1) `base` runs autonomously without recording; (2) `sentry` continuously records and rotates MP4 chunks to Hub every N episodes; (3) `highlight` keeps a memory-bounded ring buffer flushed on key press (`s`/`h`); (4) `episodic` mirrors `lerobot-record` with reset phases; (5) `dagger` records human corrections (`intervention=True`).",
        "Device Overrides: Pass `--device=cpu` or `--device=cuda` to override the checkpoint's saved device; verify CPU inference meets your target control Hz before deploying.",
        "Interactive Mode (`--interactive=true`): Holds the robot still after loading so you can position objects, type `/start`, switch language goals mid-run via `/subtask <text>`, query what the policy sees via `/vqa <text>`, or `/reset`.",
        "Custom Strategies: Register a `RolloutStrategyConfig` + `RolloutStrategy` subclass via `lerobot_strategy_<name>` without modifying LeRobot core."
      ],
      codeSnippet: `# Interactive language-steered rollout on SO-100
lerobot-rollout \\
  --strategy.type=base \\
  --policy.path=\${HF_USER}/my_smolvla_policy \\
  --robot.type=so100_follower --robot.port=/dev/ttyACM0 \\
  --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30}}" \\
  --task="pick up the cube" --interactive=true
# At runtime: /start -> /subtask put the cube in the box -> /reset -> /stop`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.3 Asynchronous Inference & Real-Time Chunking (RTC)
  // =========================================================================
  {
    id: "rob-6-3-async-rtc",
    courseId: "robotics-course",
    chapterNumber: 6,
    unitCode: "6.3",
    unitTitle: "Async Inference & Real-Time Chunking",
    hook: "Why freeze the robot for 200 ms between every action chunk?",
    intuition: "Async inference predicts the next chunk in parallel while executing the current action chunk.",
    builder: "Real-Time Chunking (--inference.type=rtc) inpaints over committed prefix steps for 30% faster, 2× throughput.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Synchronous Inference",
      leftSubtitle: "Robot pauses after each chunk · blocks control loop on GPU latency",
      rightTitle: "Async + Real-Time Chunking (RTC)",
      rightSubtitle: "Overlaps execution & inference · inpaints smooth non-jerky handovers",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "Asynchronous Inference & Real-Time Chunking (RTC)",
      hfUrl: "https://huggingface.co/docs/lerobot/en/inference",
      cardlets: [
        "The Sync Latency Bottleneck: Heavy VLAs (Pi0, Pi0.5, SmolVLA) take 50–150 ms per forward pass. Synchronous rollout stops the arm between chunks—causing lag and stuttering on dynamic objects.",
        "Async Stack Mechanisms: (1) Early trigger requests a fresh chunk when the local action queue drops below a threshold (e.g., 70% / `queue_threshold`), (2) Decoupled threads overlap motor ticks with remote/background inference, (3) Chunk fusion stitches overlapping actions smoothly.",
        "Real-Time Chunking (`--inference.type=rtc`): Holds already-committed prefix actions fixed and inpaints/guides the rest of the new chunk (`guided` or `trained` mode, `execution_horizon`, `max_guidance_weight`), avoiding velocity spikes.",
        "Measured Impact (SmolVLA Blog): Async inference maintains ~78% success while completing tasks ~30% faster (9.7s vs. 13.75s) and doubling task throughput (19 vs. 9 cubes in fixed time)."
      ],
      codeSnippet: `lerobot-rollout \\
  --strategy.type=base \\
  --inference.type=rtc \\
  --inference.rtc.execution_horizon=10 \\
  --inference.rtc.max_guidance_weight=10.0 \\
  --policy.path=\${HF_USER}/pi0_policy \\
  --robot.type=so100_follower --robot.port=/dev/ttyACM0 \\
  --task="Pick up the cube" --duration=60 --device=cuda`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.4 Human-in-the-Loop RL (HIL-SERL), DAgger & Reward Models
  // =========================================================================
  {
    id: "rob-6-4-hilserl-rl",
    courseId: "robotics-course",
    chapterNumber: 6,
    unitCode: "6.4",
    unitTitle: "DAgger, HIL-SERL & Reward Scoring",
    hook: "How do robots surpass their human demonstrators and recover from mistakes?",
    intuition: "Combine human interventions (DAgger) and online real-world RL (HIL-SERL) with learned reward models.",
    builder: "Tag human intervention frames with --strategy.type=dagger or run HIL-SERL end-effector RL with offline reward scoring.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Policy Acts", detail: "Autonomous rollout explores workspace" },
        { label: "2. Human Intervenes", detail: "Tab / pedal takes over on mistakes" },
        { label: "3. Tag & Train", detail: "intervention=True feeds DAgger / HIL-SERL" },
        { label: "4. Score Rewards", detail: "SARM / ROBOMETER / TOPReward rank progress" },
      ],
    },
    reference: {
      hfTitle: "DAgger, HIL-SERL Real-Robot RL & Offline Reward Models",
      hfUrl: "https://huggingface.co/docs/lerobot/en/hilserl",
      cardlets: [
        "Closing Distribution Shift via DAgger (`--strategy.type=dagger`): Let the policy run autonomously; whenever it drifts, press `Tab` (or foot pedal) to intervene via teleop. LeRobot logs `intervention=True` frames for targeted retraining.",
        "HIL-SERL Real-Robot RL: Sample-Efficient Robotic Reinforcement Learning with Human-in-the-Loop controls end-effector `x, y, z` displacements and learns from sparse task rewards + online human corrections to exceed BC ceilings.",
        "Smooth Handover & Safety Holds: `lerobot-rollout` refreshes the last applied position target on pause (`smooth_handover=true`) so arms don't snap violently when operators grab the leader arm.",
        "Learned Offline Reward Models: LeRobot supports `SARM`, `ROBOMETER`, and `TOPReward` to score episode progress offline without hand-coded simulator reward shaping."
      ],
      codeSnippet: `# Collect targeted human correction episodes with DAgger
lerobot-rollout \\
  --strategy.type=dagger \\
  --strategy.num_episodes=20 \\
  --strategy.record_autonomous=true \\
  --policy.path=outputs/pretrain/checkpoints/last/pretrained_model \\
  --robot.type=so100_follower --robot.port=/dev/ttyACM0 \\
  --teleop.type=so101_leader --teleop.port=/dev/ttyACM1 \\
  --dataset.repo_id=\${HF_USER}/rollout_dagger_data \\
  --dataset.single_task="Grasp the block"`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.5 Unit 6 Quiz
  // =========================================================================
  {
    id: "rob-6-5-quiz",
    courseId: "robotics-course",
    chapterNumber: 6,
    unitCode: "6.5",
    unitTitle: "Unit 6 Evaluation & Deployment Quiz",
    hook: "Can you benchmark LIBERO fairly and deploy smooth async robot loops?",
    intuition: "Verify Wilson confidence intervals, rollout strategies, RTC inpainting, and DAgger interventions.",
    builder: "Complete all 5 questions on evaluation, deployment, and HIL-RL.",
    stage: {
      kind: "quiz-preview",
      question: "If two policies score 8/10 and 9/10 on a single LIBERO task and their pc_success_ci95 Wilson intervals overlap, what can you conclude?",
      options: [
        { text: "One run has not proven a statistically significant difference on that task", correct: true },
        { text: "The 9/10 policy is guaranteed better in every seed", correct: false },
        { text: "The simulator crashed during reset", correct: false },
      ],
      explanation: "With 10 episodes, 9/10 has a ~60%–98% 95% Wilson CI; overlapping intervals mean you need more episodes/seeds to claim a difference.",
    },
    reference: {
      hfTitle: "Unit 6 Checkpoint Quiz: Evaluation, Deployment & HIL-RL",
      hfUrl: "https://huggingface.co/docs/lerobot/en/libero",
      cardlets: [
        "Tests LIBERO statistical benchmarking, lerobot-rollout modes, Real-Time Chunking, and DAgger/HIL-SERL."
      ],
      quizzes: [
        {
          id: "rob-u6-q1",
          question: "1. What is the standard LIBERO evaluation protocol in LeRobot for reproducible benchmarking?",
          options: [
            { text: "10 episodes per task across all 4 suites (Spatial, Object, Goal, Long = 400 episodes), averaged over 3 seeds", correct: true },
            { text: "1 episode on a single task in libero_spatial", correct: false },
            { text: "Evaluating without MUJOCO_GL or fixed seeds", correct: false },
          ],
          explanation: "400 total episodes across the four suites with 3 seeds and reported 95% Wilson intervals ensures fair comparisons.",
        },
        {
          id: "rob-u6-q2",
          question: "2. Which lerobot-rollout strategy keeps a ring buffer in RAM and flushes telemetry to disk only when you press a save key?",
          options: [
            { text: "--strategy.type=highlight", correct: true },
            { text: "--strategy.type=base", correct: false },
            { text: "--strategy.type=sentry", correct: false },
          ],
          explanation: "Highlight mode continuously buffers the last N seconds so you only save interesting successes or failures on demand.",
        },
        {
          id: "rob-u6-q3",
          question: "3. How does Real-Time Chunking (RTC) prevent robot stuttering or velocity jerks during slow VLA inference?",
          options: [
            { text: "It generates the next chunk in a background thread while holding already-committed actions fixed and blending smoothly", correct: true },
            { text: "It pauses the robot completely until the GPU returns a new chunk", correct: false },
            { text: "It drops all camera frames during inference", correct: false },
          ],
          explanation: "RTC overlaps inference with execution and constrains/inpaints the prefix of the new chunk to match actions already underway.",
        },
        {
          id: "rob-u6-q4",
          question: "4. In --strategy.type=dagger, how are human intervention frames marked in the recorded dataset?",
          options: [
            { text: "Tagged with intervention=True alongside optional autonomous frames", correct: true },
            { text: "Deleted immediately from the Parquet file", correct: false },
            { text: "Saved only as text prompts without actions", correct: false },
          ],
          explanation: "Tagging intervention=True lets downstream training prioritize or weight human corrective demonstrations.",
        },
        {
          id: "rob-u6-q5",
          question: "5. What does --interactive=true enable during lerobot-rollout?",
          options: [
            { text: "Terminal commands like /start, /subtask <text>, /vqa <text>, and /reset without reloading the model", correct: true },
            { text: "Automatic 3D printing of new robot links", correct: false },
            { text: "Training the vision encoder during hardware calibration", correct: false },
          ],
          explanation: "Interactive mode keeps the policy loaded so you can reset scenes, switch language subtasks, and query VQA live.",
        },
      ],
    },
  },
];
