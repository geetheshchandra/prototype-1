import type { LearningCard } from "../../../types/curriculum";

export const DEEP_RL_UNIT_07_CARDS: LearningCard[] = [
  // =========================================================================
  // 7.1 Introduction to Multi-Agent RL (MARL)
  // =========================================================================
  {
    id: "drl-7-1-intro-marl",
    courseId: "deep-rl-course",
    chapterNumber: 7,
    unitCode: "7.1",
    unitTitle: "Multi-Agent RL (MARL) Environments",
    hook: "Real-world agents rarely act alone—they collaborate and compete.",
    intuition: "MARL puts multiple learning agents in one shared environment with aligned or opposing goals.",
    builder: "Classify MARL tasks as cooperative, competitive/adversarial, or mixed (like 2v2 soccer).",
    stage: {
      kind: "task-picker",
      prompt: "Tap a multi-agent setting to inspect its agent incentives:",
      items: [
        { label: "Cooperative", output: "Warehouse robots share a common goal to maximize team speed" },
        { label: "Competitive", output: "1v1 tennis: each player's gain is the opponent's loss" },
        { label: "Mixed (Coop + Comp)", output: "SoccerTwos 2v2: cooperate with teammate, beat rivals" },
      ],
    },
    reference: {
      hfTitle: "7.1 An Introduction to Multi-Agent Reinforcement Learning (MARL)",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit7/introduction-to-marl",
      cardlets: [
        "From Single-Agent to MARL: Single-agent RL assumes one agent alone in a stationary MDP. Multi-Agent RL (MARL) models multiple agents interacting simultaneously in a shared environment (warehouse fleets, autonomous traffic, team sports).",
        "Three Environment Types: (1) Cooperative—all agents share common benefits; (2) Competitive / Adversarial—zero-sum conflict maximizing own reward while minimizing opponent's; (3) Mixed—like 2v2 `SoccerTwos`, requiring intra-team cooperation and inter-team competition."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 7.2 Designing Multi-Agent Systems: Decentralized vs. Centralized
  // =========================================================================
  {
    id: "drl-7-2-decentralized-vs-centralized",
    courseId: "deep-rl-course",
    chapterNumber: 7,
    unitCode: "7.2",
    unitTitle: "Decentralized vs. Centralized MARL",
    hook: "When peers keep learning, your environment's rules shift under your feet.",
    intuition: "Decentralized agents train independently; centralized policies share experience for stationary learning.",
    builder: "Independent MARL causes non-stationarity; centralized critics/policies stabilize multi-agent training.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Decentralized Learning",
      leftSubtitle: "Independent agents · peers treated as environment · non-stationary",
      rightTitle: "Centralized Learning",
      rightSubtitle: "Shared experience buffer · joint actions & global reward · stationary",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "7.2 Designing Multi-Agent Systems",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit7/multi-agent-setting",
      cardlets: [
        "Decentralized Approach: Each agent (e.g., robot vacuum) trains completely independently, treating other agents' actions as part of the environment dynamics. Simple to implement like single-agent RL, but creates a non-stationary MDP because other agents' policies constantly change—breaking convergence guarantees.",
        "Centralized Approach: A shared coordinator collects all agents' experiences into one buffer, takes global state (e.g., full vacuum coverage map + all positions), and learns a single joint policy optimizing a global reward—keeping the environment stationary."
      ],
      table: {
        headers: ["Design", "Policy & Buffer", "Environment Dynamics", "Convergence Guarantee"],
        rows: [
          ["Decentralized", "Separate per agent", "Non-stationary (peers adapt)", "No global guarantee"],
          ["Centralized", "Shared experience & joint policy", "Stationary MDP", "Stable convergence"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 7.3 Self-Play & ELO Rating Systems
  // =========================================================================
  {
    id: "drl-7-3-self-play-and-elo",
    courseId: "deep-rl-course",
    chapterNumber: 7,
    unitCode: "7.3",
    unitTitle: "Self-Play & ELO Skill Ratings",
    hook: "A novice cannot learn soccer against a World Cup champion.",
    intuition: "Self-play matches an agent against past copies of itself that grow stronger together.",
    builder: "Tune window, save_steps, swap_steps, and play_against_latest_model_ratio; track relative ELO.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Opponent Pool", detail: "Save snapshots every save_steps (keep window)" },
        { label: "2. Matchmaking", detail: "Face latest vs. historical via ratio parameter" },
        { label: "3. Expected Score", detail: "E_A = 1 / (1 + 10^((R_B - R_A)/400))" },
        { label: "4. ELO Update", detail: "R_A' = R_A + K * (S_A - E_A) (start 1200)" },
      ],
    },
    reference: {
      hfTitle: "7.3 Self-Play & ELO Rating System",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit7/self-play",
      cardlets: [
        "Why Self-Play?: If an opponent is too strong, the agent always loses and learns nothing; if too weak, it overfits bad habits. Self-play (used in Samuel's Checkers and TD-Gammon) pairs the agent with past checkpoints of itself so opponent difficulty scales alongside skill.",
        "Four Key ML-Agents Self-Play Hyperparameters: `swap_steps` / `team_change` (how often opponents rotate), `window` (max historical snapshots retained for diversity), `play_against_latest_model_ratio` (probability of playing current self vs. older snapshot), `save_steps` (training interval before saving a new opponent).",
        "Why ELO Over Cumulative Reward?: In zero-sum games, raw reward depends entirely on opponent strength. ELO (starting at 1200) tracks relative skill: `E_A = 1 / (1 + 10^((R_B - R_A)/400))`, updated after each match via `R_A' = R_A + K·(S_A - E_A)` (`K=16` masters, `K=32` weaker players). Balanced zero-sum transfer, though insensitive to individual credit within teams."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 7.4 Hands-On: MA-POCA & SoccerTwos
  // =========================================================================
  {
    id: "drl-7-4-hands-on-soccertwos",
    courseId: "deep-rl-course",
    chapterNumber: 7,
    unitCode: "7.4",
    unitTitle: "Hands-On: MA-POCA & SoccerTwos",
    hook: "How does a 2v2 soccer coach reward each teammate fairly?",
    intuition: "MA-POCA uses a centralized team critic during training while players act from local raycasts.",
    builder: "Configure trainer_type: poca with 336-dim raycasts and self_play in SoccerTwos.yaml.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Local Raycasts", detail: "336-dim (11 forward + 3 back rays, 6 object types)" },
        { label: "2. 3 Action Branches", detail: "Discrete forward/back, left/right, rotate" },
        { label: "3. MA-POCA Critic", detail: "Centralized team critic solves credit assignment" },
        { label: "4. Self-Play POCA", detail: "mlagents-learn SoccerTwos.yaml for 5M+ steps" },
      ],
    },
    reference: {
      hfTitle: "7.4 Hands-On: 2v2 SoccerTwos with MA-POCA & Self-Play",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit7/hands-on",
      cardlets: [
        "SoccerTwos Specs: 2v2 mixed cooperative-competitive game. Observation = 336-dim vector (11 forward raycasts over 120° = 264 dims + 3 backward raycasts over 90° = 72 dims detecting Ball, Blue Goal, Purple Goal, Wall, Blue Agent, Purple Agent). Action space = 3 discrete branches.",
        "Credit Assignment & MA-POCA: When a team scores (+1), both teammates get rewarded even if only one drove the play. Unity's `poca` trainer (Multi-Agent POsthumous Credit Assignment) uses a centralized critic across all teammates' states while keeping each agent's execution decentralized.",
        "Training Note: Train 5M–10M steps (~5–8h locally); ELO typically dips below 1200 during the first 2M random-movement steps before climbing."
      ],
      codeSnippet: `# ./config/poca/SoccerTwos.yaml (excerpt)
# behaviors:
#   SoccerTwos:
#     trainer_type: poca
#     hyperparameters:
#       batch_size: 2048
#       buffer_size: 20480
#       learning_rate: 0.0003
#     reward_signals:
#       extrinsic: { gamma: 0.99, strength: 1.0 }
#     max_steps: 5000000
#     self_play:
#       save_steps: 50000
#       team_change: 200000
#       swap_steps: 2000
#       window: 10
#       play_against_latest_model_ratio: 0.5
#       initial_elo: 1200.0

mlagents-learn ./config/poca/SoccerTwos.yaml \\
  --env=./training-envs-executables/SoccerTwos --run-id="SoccerTwos" --no-graphics
mlagents-push-to-hf --run-id="SoccerTwos" --local-dir="./results/SoccerTwos" \\
  --repo-id="YOUR_USER/poca-SoccerTwos" --commit-message="First Push"`,
      summaryOutput: "Trains 2v2 SoccerTwos.onnx using MA-POCA centralized critic + Self-Play ELO",
      rawOutput: `[INFO] SoccerTwos. Step: 2000000. ELO: 1185.4 -> climbing past 1250+ by 5M steps`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 7.5 Unit 7 Official Quiz (All 6 Questions)
  // =========================================================================
  {
    id: "drl-7-5-quiz",
    courseId: "deep-rl-course",
    chapterNumber: 7,
    unitCode: "7.5",
    unitTitle: "Unit 7 Official Quiz (6 Qs)",
    hook: "Test your knowledge of MARL, stationarity, self-play params, and ELO.",
    intuition: "Confirm cooperative vs. competitive tradeoffs, self-play knobs, and zero-sum ELO scoring.",
    builder: "All 6 official Unit 7 Multi-Agent RL quiz questions with answers.",
    stage: {
      kind: "quiz-preview",
      question: "Which self-play parameter controls how diverse an agent's saved opponent pool is?",
      options: [
        { text: "window (number of past opponent snapshots kept in the pool)", correct: true },
        { text: "initial_elo (starting rating before any match)", correct: false },
      ],
      explanation: "A larger `window` retains more historical policies from earlier training stages, increasing opponent behavioral diversity.",
    },
    reference: {
      hfTitle: "7.5 Complete Unit 7 Quiz (All 6 Official Questions)",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit7/quiz",
      cardlets: [
        "All 6 official questions from Unit 7: Introduction to Multi-Agents and AI vs AI."
      ],
      quizzes: [
        {
          id: "u7-q1",
          question: "1. Match the multi-agent environment types to their objectives:",
          options: [
            { text: "Cooperative: maximize common benefits | Competitive: maximize own benefits while minimizing opponent's", correct: true },
            { text: "Competitive: maximize common benefits | Cooperative: minimize opponent's score", correct: false },
          ],
          explanation: "Cooperative agents share aligned team utility; competitive agents face opposing zero-sum goals.",
        },
        {
          id: "u7-q2",
          question: "2. Which statements are true about decentralized MARL learning?",
          options: [
            { text: "Each agent trains independently and treats other agents' inputs as part of the environment (making it non-stationary)", correct: true },
            { text: "Treating peers as part of the environment guarantees a stationary MDP", correct: false },
          ],
          explanation: "Because peers update their policies concurrently, the perceived environment dynamics shift continuously (non-stationary).",
        },
        {
          id: "u7-q3",
          question: "3. Which statements are true about centralized MARL learning?",
          options: [
            { text: "It learns a common policy from all agents' interactions using global rewards in a stationary setting", correct: true },
            { text: "Agents never share observations or experience buffers", correct: false },
          ],
          explanation: "Centralized learning aggregates all agents' experiences into a shared buffer to preserve stationarity.",
        },
        {
          id: "u7-q4",
          question: "4. What is the Self-Play approach?",
          options: [
            { text: "Instantiating past copies of the agent's own policy as opponents so difficulty grows alongside agent skill", correct: true },
            { text: "Training against a fixed scripted bot that never improves", correct: false },
          ],
          explanation: "Self-play bootstraps an evenly matched curriculum of opponents automatically.",
        },
        {
          id: "u7-q5",
          question: "5. Match each Self-Play parameter: (a) prob of playing current self vs. pool, (b) opponent diversity, (c) steps before saving new opponent, (d) opponent change rate.",
          options: [
            { text: "play_against_latest_model_ratio, window, save_steps, swap_steps + team_change", correct: true },
            { text: "window, play_against_latest_model_ratio, save_steps, swap_steps", correct: false },
          ],
          explanation: "`play_against_latest_model_ratio` sets latest vs. pool odds; `window` sets pool size; `save_steps` sets snapshot cadence; `swap_steps`/`team_change` rotate opponents.",
        },
        {
          id: "u7-q6",
          question: "6. What are the main motivations for using an ELO rating score?",
          options: [
            { text: "It accounts for relative opponent skill and keeps total points balanced in zero-sum matches", correct: true },
            { text: "It directly measures each individual player's isolated contribution inside a team", correct: false },
          ],
          explanation: "ELO measures relative skill and conserves points across matches, though it does not isolate individual teammate credit.",
        },
      ],
    },
  },
];
