import type { LearningCard } from "../../../types/curriculum";

export const DEEP_RL_UNIT_03_CARDS: LearningCard[] = [
  // =========================================================================
  // 3.1 From Q-Learning to Deep Q-Learning
  // =========================================================================
  {
    id: "drl-3-1-from-q-to-dqn",
    courseId: "deep-rl-course",
    chapterNumber: 3,
    unitCode: "3.1",
    unitTitle: "From Tabular Q-Learning to Deep Q-Learning",
    hook: "Atari frames have more states than atoms in the observable universe.",
    intuition: "When state spaces explode past tables, replace the Q-table with a neural network.",
    builder: "Deep Q-Learning approximates Q_θ(s, a) with parameterized weights instead of storing tables.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Tabular Q-Learning",
      leftSubtitle: "Exact array lookup · FrozenLake (16 states), Taxi (500 states)",
      rightTitle: "Deep Q-Learning (DQN)",
      rightSubtitle: "Neural net Q_θ(s,a) · Atari RGB pixels (256^100800 states)",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "3.1 From Q-Learning to Deep Q-Learning",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit3/from-q-to-dqn",
      cardlets: [
        "Why Tabular Q-Learning Breaks: FrozenLake has 16 states and Taxi-v3 has 500 states—tiny enough for a NumPy table. An Atari RGB frame is (210, 160, 3) with pixel values 0–255: 256^(210×160×3) = 256^100800 possible observations, vastly exceeding the ~10^80 atoms in the observable universe.",
        "The Deep Q-Learning Idea: Instead of memorizing every state-action cell in a table, train a deep neural network Q_θ(s, a) that takes a state s and outputs estimated Q-values for all possible actions.",
        "Generalization Bonus: Neural networks generalize across visually similar states that were never visited before, whereas tabular Q-tables treat unseen states as 0."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.2 The Deep Q-Network (DQN) Architecture & Frame Stacking
  // =========================================================================
  {
    id: "drl-3-2-dqn-architecture",
    courseId: "deep-rl-course",
    chapterNumber: 3,
    unitCode: "3.2",
    unitTitle: "DQN Architecture & Frame Stacking",
    hook: "One screenshot cannot tell you which way the Pong ball moves.",
    intuition: "Grayscale, resize to 84x84, and stack four consecutive frames to capture motion.",
    builder: "3 Conv2D layers extract spatial-temporal features; FC layers output Q(s, a) per action.",
    stage: {
      kind: "pos-encoding",
      tokens: ["Frame t-3", "Frame t-2", "Frame t-1", "Frame t (84×84×4)"],
    },
    reference: {
      hfTitle: "3.2 The Deep Q-Network (DQN) & Temporal Limitation",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit3/deep-q-network",
      cardlets: [
        "Input Preprocessing: Raw 210×160×3 RGB Atari frames are downsampled to 84×84 and grayscaled (1 channel, since color rarely determines Atari physics), dramatically cutting compute.",
        "Handling Temporal Limitation (Frame Stacking): A single static image lacks velocity/direction (e.g., where a Pong ball is heading). Stacking 4 consecutive 84×84 frames gives an (84, 84, 4) tensor encoding motion.",
        "Network Topology: Three convolutional layers process spatial and temporal patterns across the 4 stacked frames, followed by fully connected layers outputting a vector of Q-values—one per discrete action—then ε-greedy selects the action."
      ],
      codeSnippet: `import torch
import torch.nn as nn

class DQN(nn.Module):
    def __init__(self, n_actions: int):
        super().__init__()
        self.net = nn.Sequential(
            nn.Conv2d(4, 32, kernel_size=8, stride=4), nn.ReLU(),
            nn.Conv2d(32, 64, kernel_size=4, stride=2), nn.ReLU(),
            nn.Conv2d(64, 64, kernel_size=3, stride=1), nn.ReLU(),
            nn.Flatten(),
            nn.Linear(64 * 7 * 7, 512), nn.ReLU(),
            nn.Linear(512, n_actions),
        )

    def forward(self, x):
        return self.net(x / 255.0)`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.3 Stabilizing DQN: Experience Replay & Fixed Q-Targets
  // =========================================================================
  {
    id: "drl-3-3-replay-and-target",
    courseId: "deep-rl-course",
    chapterNumber: 3,
    unitCode: "3.3",
    unitTitle: "Experience Replay & Fixed Q-Targets",
    hook: "Chasing a moving target with correlated frames destabilizes neural nets.",
    intuition: "Replay buffers break sequential correlation; frozen target networks stop target drift.",
    builder: "Sample random minibatches from ReplayBuffer D and copy θ -> θ- every C steps.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Sampling Phase", detail: "Act via ε-greedy; store (s,a,r,s') in buffer D" },
        { label: "2. Random Minibatch", detail: "Break temporal correlation & prevent forgetting" },
        { label: "3. Fixed Target θ-", detail: "y = r + γ·max_a' Q_target(s', a')" },
        { label: "4. Gradient Step", detail: "Minimize (y - Q_θ(s,a))²; sync θ- every C steps" },
      ],
    },
    reference: {
      hfTitle: "3.3 Experience Replay & Fixed Q-Targets",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit3/deep-q-algorithm",
      cardlets: [
        "Two Phases of DQN: (1) Sampling—collect `(S_t, A_t, R_{t+1}, S_{t+1})` tuples into replay memory D of capacity N; (2) Training—sample random minibatches and update weights by gradient descent on TD loss.",
        "Why Experience Replay?: (a) Reuses past transitions multiple times for sample efficiency; (b) Breaks correlation between consecutive frames; (c) Prevents catastrophic forgetting (forgetting level 1 while training on level 2).",
        "Why Fixed Q-Targets?: If the same weights θ compute both prediction Q_θ(s,a) and TD target `r + γ·max Q_θ(s',a')`, every gradient step shifts the target too—like a cowboy chasing a moving cow. Freezing a separate target network θ- and syncing θ- ← θ every C steps eliminates oscillations."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.4 Double DQN (Fixing Q-Value Overestimation)
  // =========================================================================
  {
    id: "drl-3-4-double-dqn",
    courseId: "deep-rl-course",
    chapterNumber: 3,
    unitCode: "3.4",
    unitTitle: "Double DQN & Overestimation Bias",
    hook: "Taking max over noisy Q-estimates systematically inflates bad actions.",
    intuition: "Decouple picking the best next action from scoring its Q-value.",
    builder: "Online network picks argmax_a Q_θ(s',a); target network evaluates Q_θ-(s', a*).",
    stage: {
      kind: "compare-pair",
      leftTitle: "Vanilla DQN Target",
      leftSubtitle: "r + γ · max_a' Q_target(s', a') · single max overestimates noise",
      rightTitle: "Double DQN Target",
      rightSubtitle: "r + γ · Q_target(s', argmax_a' Q_online(s', a')) · decoupled",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "3.4 Double DQN (Handling Overestimation)",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit3/deep-q-algorithm",
      cardlets: [
        "The Overestimation Problem: Early in training, Q-estimates are noisy. Applying a single `max` operator in the TD target tends to pick upward-noise false positives, causing systematic Q-value overestimation.",
        "Double DQN Solution (van Hasselt et al.): Decouple action selection from value evaluation using both networks:",
        "1) Online DQN (`θ`) selects the best next action: `a* = argmax_a Q_θ(S_{t+1}, a)`.",
        "2) Target Network (`θ-`) evaluates that chosen action: `Y_DoubleDQN = R_{t+1} + γ · Q_{θ-}(S_{t+1}, a*)`. Beyond Double DQN, extensions include Prioritized Experience Replay (PER) and Dueling DQN."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.5 Hands-On: Space Invaders with RL Baselines3 Zoo
  // =========================================================================
  {
    id: "drl-3-5-hands-on-atari",
    courseId: "deep-rl-course",
    chapterNumber: 3,
    unitCode: "3.5",
    unitTitle: "Hands-On: Atari Space Invaders (RL Zoo)",
    hook: "Train a CNN agent on Space Invaders using one YAML config.",
    intuition: "RL Baselines3 Zoo wraps Atari preprocessing, frame stacking, training, and Hub uploads.",
    builder: "Configure dqn.yml with AtariWrapper, frame_stack: 4, CnnPolicy, then run rl_zoo3.train.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. dqn.yml", detail: "AtariWrapper, frame_stack=4, CnnPolicy, buffer=100k" },
        { label: "2. rl_zoo3.train", detail: "python -m rl_zoo3.train --algo dqn -c dqn.yml" },
        { label: "3. rl_zoo3.enjoy", detail: "Evaluate trained CNN agent for 5000 timesteps" },
        { label: "4. push_to_hub", detail: "Upload model, replay video & scores (target >= 200)" },
      ],
    },
    reference: {
      hfTitle: "3.5 Hands-On: Deep Q-Learning on SpaceInvadersNoFrameskip-v4",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit3/hands-on",
      cardlets: [
        "RL Baselines3 Zoo (`rl_zoo3`): Built atop Stable-Baselines3, providing ready-to-use CLI scripts (`train`, `enjoy`, `push_to_hub`, `load_from_hub`) plus tuned hyperparameters across 150+ agents.",
        "Key `dqn.yml` Hyperparameters: `AtariWrapper` (84×84 grayscale, clipping rewards, frame skip), `frame_stack: 4`, `policy: 'CnnPolicy'`, `buffer_size: 100000`, `learning_rate: 1e-4`, `learning_starts: 100000`, `target_update_interval: 1000`, `exploration_fraction: 0.1`, `exploration_final_eps: 0.01`.",
        "Compute Note: Training 10M timesteps takes ~9 hours on a P100 GPU; 1M timesteps takes ~90 minutes and is enough to reach the certification threshold (>= 200) on `SpaceInvadersNoFrameskip-v4`.",
        "CleanRL Alternative: For a single-file PyTorch implementation from scratch, inspect `cleanrl/dqn_atari.py`."
      ],
      codeSnippet: `# dqn.yml configuration for RL Baselines3 Zoo
# SpaceInvadersNoFrameskip-v4:
#   env_wrapper:
#     - stable_baselines3.common.atari_wrappers.AtariWrapper
#   frame_stack: 4
#   policy: 'CnnPolicy'
#   n_timesteps: !!float 1e6
#   buffer_size: 100000
#   learning_rate: !!float 1e-4
#   batch_size: 32
#   learning_starts: 100000
#   target_update_interval: 1000
#   train_freq: 4
#   exploration_fraction: 0.1
#   exploration_final_eps: 0.01

python -m rl_zoo3.train --algo dqn --env SpaceInvadersNoFrameskip-v4 -f logs/ -c dqn.yml
python -m rl_zoo3.enjoy --algo dqn --env SpaceInvadersNoFrameskip-v4 --no-render --n-timesteps 5000 --folder logs/
python -m rl_zoo3.push_to_hub --algo dqn --env SpaceInvadersNoFrameskip-v4 --repo-name dqn-SpaceInvadersNoFrameskip-v4 -orga YOUR_USER -f logs/`,
      summaryOutput: "Trained CnnPolicy DQN on 4 stacked 84×84 frames; evaluation >= 200 mean - std reward",
      rawOutput: `Using cuda device
Wrapping the env in a VecTransposeImage.
----------------------------------
| rollout/            |          |
|    ep_rew_mean      | 485.0    |
|    exploration_rate | 0.01     |
| time/               |          |
|    total_timesteps  | 1000000  |
----------------------------------`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.6 Unit 3 Official Quiz (All 6 Questions)
  // =========================================================================
  {
    id: "drl-3-6-quiz",
    courseId: "deep-rl-course",
    chapterNumber: 3,
    unitCode: "3.6",
    unitTitle: "Unit 3 Official Quiz (6 Qs)",
    hook: "Check your mastery of DQN, frame stacking, replay memory, and Double DQN.",
    intuition: "Confirm why tables fail on pixels and how replay + dual networks stabilize training.",
    builder: "All 6 official Unit 3 Deep Q-Learning quiz questions with explanations.",
    stage: {
      kind: "quiz-preview",
      question: "Why do we stack 4 Atari frames together as input to DQN?",
      options: [
        { text: "To overcome temporal limitation and capture object motion/direction", correct: true },
        { text: "Because PyTorch Conv2d strictly requires 4 color channels instead of 3", correct: false },
        { text: "To quadruple the replay buffer capacity automatically", correct: false },
      ],
      explanation: "One static frame cannot reveal velocity or ball direction in games like Pong; 4 stacked frames encode temporal motion.",
    },
    reference: {
      hfTitle: "3.6 Complete Unit 3 Quiz (All 6 Official Questions)",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit3/quiz",
      cardlets: [
        "All 6 official questions from Unit 3 of the Hugging Face Deep RL Course with detailed explanations."
      ],
      quizzes: [
        {
          id: "u3-q1",
          question: "1. What are tabular methods in Reinforcement Learning?",
          options: [
            { text: "Methods for small state/action spaces where value functions fit directly in arrays or tables", correct: true },
            { text: "Methods that always require convolutional neural networks", correct: false },
          ],
          explanation: "Classic Q-Learning is tabular because it stores exact state-action values in a lookup table.",
        },
        {
          id: "u3-q2",
          question: "2. Why can't classical tabular Q-Learning solve Atari games?",
          options: [
            { text: "Atari's pixel observation space (256^100800) is far too huge to build or update a Q-table", correct: true },
            { text: "Atari environments do not emit scalar rewards", correct: false },
          ],
          explanation: "Atari raw frames create a combinatorial explosion vastly larger than any feasible lookup table.",
        },
        {
          id: "u3-q3",
          question: "3. Why do we stack four frames together in Deep Q-Learning?",
          options: [
            { text: "To handle temporal limitation so the agent can infer velocity and direction of motion", correct: true },
            { text: "To convert grayscale frames back into RGBA images", correct: false },
          ],
          explanation: "A single Pong screenshot cannot show whether the ball is moving left or right; 4 stacked frames provide motion cues.",
        },
        {
          id: "u3-q4",
          question: "4. What are the two phases of Deep Q-Learning?",
          options: [
            { text: "Sampling (acting & storing transitions in replay buffer) and Training (gradient steps on random batches)", correct: true },
            { text: "Shuffling and Reranking", correct: false },
          ],
          explanation: "DQN alternates between collecting experience into the replay buffer and sampling random batches for gradient updates.",
        },
        {
          id: "u3-q5",
          question: "5. Why do we create a replay memory (Experience Replay) in DQN?",
          options: [
            { text: "To reuse experiences efficiently, break sequential correlation, and avoid catastrophic forgetting", correct: true },
            { text: "To replace the neural network with a lookup table during inference", correct: false },
          ],
          explanation: "Random minibatch sampling prevents consecutive correlated frames from causing oscillation or forgetting earlier levels.",
        },
        {
          id: "u3-q6",
          question: "6. How does Double Deep Q-Learning compute the TD target?",
          options: [
            { text: "Online DQN picks the best next action argmax_a Q_θ(s',a); Target network scores its value Q_θ-(s', a*)", correct: true },
            { text: "Both networks average their outputs on the current state s_t only", correct: false },
          ],
          explanation: "Decoupling action selection (online network) from target evaluation (target network) curbs Q-value overestimation.",
        },
      ],
    },
  },
];
