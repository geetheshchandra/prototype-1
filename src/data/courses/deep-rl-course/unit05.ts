import type { LearningCard } from "../../../types/curriculum";

export const DEEP_RL_UNIT_05_CARDS: LearningCard[] = [
  // =========================================================================
  // 5.1 Unity ML-Agents Architecture (6 Components, Agent & Academy)
  // =========================================================================
  {
    id: "drl-5-1-mlagents-architecture",
    courseId: "deep-rl-course",
    chapterNumber: 5,
    unitCode: "5.1",
    unitTitle: "Unity ML-Agents Architecture",
    hook: "Connect a C# 3D game engine directly to PyTorch RL trainers.",
    intuition: "An External Communicator bridges Unity game scenes to Python PPO and SAC trainers.",
    builder: "Academy syncs Agents across 6 components, supporting Gym and multi-agent PettingZoo wrappers.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Learning Env (C#)", detail: "Unity Scene, Agents (Brains) & Academy sync" },
        { label: "2. External Communicator", detail: "gRPC bridge between C# Unity & Python" },
        { label: "3. Python Low-Level API", detail: "Controls stepping & launches training" },
        { label: "4. PyTorch Trainers", detail: "PPO, SAC, MA-POCA + Gym/PettingZoo wrappers" },
      ],
    },
    reference: {
      hfTitle: "5.1 How Unity ML-Agents Works",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit5/how-mlagents-works",
      cardlets: [
        "Six Core Components: (1) Learning Environment (Unity Scene + C# game characters), (2) Python Low-level API, (3) External Communicator connecting C# to Python, (4) Python Trainers in PyTorch (PPO, SAC, POCA), (5) Gym Wrapper (single-agent), and (6) PettingZoo Wrapper (multi-agent).",
        "Inside the Learning Component: Each `Agent` acts in the scene using its policy (called its `Brain`). The `Academy` orchestrates all agents in lockstep: Collect Observations -> Select Action -> Take Action -> Reset on max steps or done.",
        "Visual vs. Raycast Sensors: Environments can observe raw screen pixels (`frames`) or cast 3D collision lines (`raycasts`) to detect distances and object tags much more cheaply."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.2 SnowballTarget & Reward Engineering Pitfalls
  // =========================================================================
  {
    id: "drl-5-2-snowball-reward-engineering",
    courseId: "deep-rl-course",
    chapterNumber: 5,
    unitCode: "5.2",
    unitTitle: "SnowballTarget & Reward Engineering",
    hook: "Over-engineering penalties can blind your agent to clever winning strategies.",
    intuition: "Keep rewards simple (+1 per hit) so agents discover natural aiming behavior.",
    builder: "Julien the bear aims within 1000 steps and 0.5s snowball cooldown using +1 target hits.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Simple Reward (+1 per hit)",
      leftSubtitle: "Lets Julien discover optimal positioning & timing naturally",
      rightTitle: "Over-Engineered Penalties",
      rightSubtitle: "Micromanaging speed/angles often blocks emergent solutions",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "5.2 The SnowballTarget Environment & Reward Engineering",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit5/snowball-target",
      cardlets: [
        "SnowballTarget Task: Train Julien the bear to align with spawning targets and hit as many as possible within 1000 timesteps. A 0.5-second cooldown prevents snowball spamming.",
        "Reward Design Lesson: Giving just `+1` per target hit suffices because maximizing expected return naturally pushes the agent to hit targets quickly.",
        "Avoiding the Reward Engineering Problem: Adding complex micromanaging penalties (e.g., penalizing movement direction or forcing speed) constrains exploration and often prevents the agent from discovering better emergent strategies."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.3 Pyramids & Curiosity-Driven Exploration
  // =========================================================================
  {
    id: "drl-5-3-pyramids-curiosity",
    courseId: "deep-rl-course",
    chapterNumber: 5,
    unitCode: "5.3",
    unitTitle: "Pyramids & Intrinsic Curiosity (RND)",
    hook: "What motivates an agent when every room gives zero extrinsic reward?",
    intuition: "Intrinsic curiosity rewards surprising transitions where next-state predictions fail.",
    builder: "Combine sparse extrinsic rewards with Random Network Distillation (RND) curiosity in Pyramids.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Extrinsic Reward (Sparse)",
      leftSubtitle: "Only triggers after button -> pyramid -> gold brick (+1.75 goal)",
      rightTitle: "Intrinsic Curiosity (Dense)",
      rightSubtitle: "High prediction error in novel states drives exploration",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "5.3 Pyramids & Curiosity in Deep Reinforcement Learning",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit5/curiosity",
      cardlets: [
        "Two Major RL Problems: (1) Sparse rewards (most steps return 0, e.g., VizDoom 'MyWayHome' or Pyramids where the agent must press a button, find the spawned pyramid, knock it down, and climb to the gold brick); (2) Handcrafted extrinsic rewards don't scale to complex open worlds.",
        "Intrinsic Curiosity: The agent generates its own intrinsic reward whenever it encounters unfamiliar states. Classical curiosity measures the agent's prediction error on the next state given (S_t, A_t): familiar states = low error (low curiosity); unexplored states = high error (high curiosity).",
        "ML-Agents Implementation: Unity ML-Agents uses Random Network Distillation (RND) alongside extrinsic rewards inside `PyramidsRND.yaml` so the agent systematically explores until finding the button and gold brick."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.4 Hands-On: YAML Configs, mlagents-learn & Hub Upload
  // =========================================================================
  {
    id: "drl-5-4-hands-on-mlagents",
    courseId: "deep-rl-course",
    chapterNumber: 5,
    unitCode: "5.4",
    unitTitle: "Hands-On: mlagents-learn & YAML Configs",
    hook: "Train 3D Unity binaries headless and export ONNX brains to the Hub.",
    intuition: "Define PPO and curiosity hyperparameters in YAML, then run mlagents-learn headless.",
    builder: "Execute mlagents-learn config.yaml --env=binary --no-graphics and push with mlagents-push-to-hf.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Edit YAML", detail: "Set max_steps, trainer_type: ppo & curiosity reward" },
        { label: "2. mlagents-learn", detail: "Train headless Linux executable (--no-graphics)" },
        { label: "3. ONNX Checkpoint", detail: "Saved under results/<run_id>/ as .onnx model" },
        { label: "4. Push to Hub", detail: "mlagents-push-to-hf uploads ONNX + TensorBoard" },
      ],
    },
    reference: {
      hfTitle: "5.4 Hands-On: Train SnowballTarget & Pyramids with ML-Agents",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit5/hands-on",
      cardlets: [
        "Config-Driven Training: ML-Agents reads all architecture and trainer settings (`trainer_type: ppo`, `batch_size`, `buffer_size`, `learning_rate`, `reward_signals.extrinsic`, `reward_signals.curiosity`, `max_steps`) from a `.yaml` file such as `SnowballTarget.yaml` or `PyramidsRND.yaml`.",
        "Benchmark Targets: Aim for Mean Reward ~15–30 targets hit per episode on `SnowballTarget`, and Mean Reward ~1.75 within 1M steps (`max_steps: 1000000`) on `Pyramids`.",
        "Checkpointing & Resume: Pass `--resume` to continue an interrupted run and `--no-graphics` on headless Linux/Colab servers."
      ],
      codeSnippet: `# PyramidsRND.yaml (excerpt: extrinsic + curiosity reward signals)
# behaviors:
#   Pyramids:
#     trainer_type: ppo
#     hyperparameters:
#       batch_size: 128
#       buffer_size: 2048
#       learning_rate: 0.0003
#     reward_signals:
#       extrinsic: { gamma: 0.99, strength: 1.0 }
#       curiosity: { gamma: 0.99, strength: 0.02, encoding_size: 256 }
#     max_steps: 1000000

mlagents-learn ./config/ppo/SnowballTarget.yaml \\
  --env=./training-envs-executables/linux/SnowballTarget/SnowballTarget \\
  --run-id="SnowballTarget1" --no-graphics

mlagents-push-to-hf \\
  --run-id="SnowballTarget1" \\
  --local-dir="./results/SnowballTarget1" \\
  --repo-id="YOUR_USER/ppo-SnowballTarget" \\
  --commit-message="First Push"`,
      summaryOutput: "SnowballTarget: Mean Reward ~25.1 +/- 2.3 at 200k steps | Pyramids: ~1.75 at 1M steps",
      rawOutput: `[INFO] SnowballTarget. Step: 200000. Time Elapsed: 443.264 s. Mean Reward: 25.114. Std of Reward: 2.328.
[INFO] Exported results/SnowballTarget1/SnowballTarget.onnx`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.5 Unit 5 Official Quiz
  // =========================================================================
  {
    id: "drl-5-5-quiz",
    courseId: "deep-rl-course",
    chapterNumber: 5,
    unitCode: "5.5",
    unitTitle: "Unit 5 Official Quiz (3 Qs)",
    hook: "Test your grasp of Unity ML-Agents components, trainers, and raycasts.",
    intuition: "Verify C#-to-Python communication, supported trainers, and frames vs. raycasts.",
    builder: "All official Unit 5 ML-Agents quiz questions with explanations.",
    stage: {
      kind: "quiz-preview",
      question: "How do raycast observations differ from screen frame observations in ML-Agents?",
      options: [
        { text: "Frames collect screen pixels; raycasts cast lines and detect object collisions", correct: true },
        { text: "Raycasts collect all screen pixels; frames sample random pixels", correct: false },
      ],
      explanation: "Frames pass full pixel grids (requiring CNNs), whereas raycasts emit lines in 3D space to report hit distances and object tags.",
    },
    reference: {
      hfTitle: "5.5 Complete Unit 5 Quiz",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit5/quiz",
      cardlets: [
        "Official quiz checkpoints from Unit 5: Introduction to Unity ML-Agents."
      ],
      quizzes: [
        {
          id: "u5-q1",
          question: "1. Which game engine and programming language power Unity ML-Agents environments?",
          options: [
            { text: "Unity (C#)", correct: true },
            { text: "Unreal Engine (C++)", correct: false },
            { text: "Godot (GDScript)", correct: false },
          ],
          explanation: "Unity ML-Agents environments are built as Unity scenes scripted in C#, communicating with PyTorch trainers in Python.",
        },
        {
          id: "u5-q2",
          question: "2. Which statement about Unity ML-Agents is FALSE?",
          options: [
            { text: "Unity ML-Agents only supports Proximal Policy Optimization (PPO)", correct: true },
            { text: "Its Communicator connects C# Unity environments to a PyTorch Python backend", correct: false },
            { text: "It includes both a Gym wrapper and a multi-agent PettingZoo wrapper", correct: false },
          ],
          explanation: "ML-Agents supports multiple PyTorch trainers including PPO, SAC, and MA-POCA (not just PPO).",
        },
        {
          id: "u5-q3",
          question: "3. What is the difference between `frames` and `raycasts` observations?",
          options: [
            { text: "Frames collect screen pixels; raycasts spawn lines and check collisions with scene objects", correct: true },
            { text: "Raycasts collect screen pixels; frames check line collisions", correct: false },
          ],
          explanation: "Raycasts are lightweight collision probes in 3D space, while frames capture pixel buffers.",
        },
      ],
    },
  },
];
