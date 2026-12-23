import type { LearningCard } from "../../../types/curriculum";

export const DEEP_RL_UNIT_06_CARDS: LearningCard[] = [
  // =========================================================================
  // 6.1 The Problem of Variance in REINFORCE
  // =========================================================================
  {
    id: "drl-6-1-variance-problem",
    courseId: "deep-rl-course",
    chapterNumber: 6,
    unitCode: "6.1",
    unitTitle: "The Variance Problem in REINFORCE",
    hook: "Monte Carlo returns are unbiased—yet wildly noisy from episode to episode.",
    intuition: "Random environment events give identical starting states drastically different episode returns.",
    builder: "High trajectory variance forces huge batch sizes in REINFORCE, destroying sample efficiency.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Monte Carlo (REINFORCE)",
      leftSubtitle: "Zero bias · uses true full-episode R(τ) · very high variance",
      rightTitle: "Why Variance Hurts",
      rightSubtitle: "Same S_0 yields wildly different returns · slow, sample-inefficient",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "6.1 The Problem of Variance in REINFORCE",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit6/variance-problem",
      cardlets: [
        "Why REINFORCE Struggles: REINFORCE uses Monte Carlo return `R(τ) = R_{t+1} + γR_{t+2} + γ²R_{t+3} + ...`. Because it samples actual observed returns rather than estimates, it is unbiased.",
        "The Variance Trap: Due to stochastic policies and random environment transitions, two trajectories starting from the exact same state S_0 can end up with vastly different returns.",
        "Why Large Batches Aren't Enough: Averaging huge batches of episodes reduces variance, but ruins sample efficiency. We need a learned baseline/critic to stabilize updates step-by-step."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.2 Actor-Critic Architecture
  // =========================================================================
  {
    id: "drl-6-2-actor-critic",
    courseId: "deep-rl-course",
    chapterNumber: 6,
    unitCode: "6.2",
    unitTitle: "Actor-Critic: Policy + Value Hybrid",
    hook: "Pair a player who acts with a coach who scores every move.",
    intuition: "The Actor chooses actions; the Critic evaluates them to guide policy updates step-by-step.",
    builder: "Two neural networks—Actor π_θ(s) and Critic q̂_w(s,a)—update simultaneously via TD.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Actor π_θ(s)", detail: "Takes state S_t, outputs action A_t" },
        { label: "2. Critic q̂_w(s,a)", detail: "Scores (S_t, A_t) -> step Q-value feedback" },
        { label: "3. Actor Update", detail: "Adjusts θ using Critic's feedback immediately" },
        { label: "4. Critic Update", detail: "Updates weights w via TD error on (R_{t+1}, S_{t+1})" },
      ],
    },
    reference: {
      hfTitle: "6.2 Reducing Variance with Actor-Critic Methods",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit6/advantage-actor-critic",
      cardlets: [
        "Hybrid Solution: Actor-Critic combines Policy-Based and Value-Based RL. Think of playing a video game with a friend: you (Actor) try actions, your friend (Critic) scores your moves so you improve faster while also sharpening their own scoring.",
        "Two Function Approximations: (1) Actor `π_θ(s)` controls how the agent behaves (policy); (2) Critic `q̂_w(s,a)` estimates how good the action taken was (value function).",
        "Step-by-Step Training Loop: At step t, Actor outputs `A_t`, Critic evaluates `(S_t, A_t)`, environment yields `R_{t+1}, S_{t+1}`, Actor updates `θ` from the Critic's score, and Critic updates `w` using Temporal Difference learning."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.3 Advantage Actor-Critic (A2C) & TD Error Estimation
  // =========================================================================
  {
    id: "drl-6-3-a2c-advantage",
    courseId: "deep-rl-course",
    chapterNumber: 6,
    unitCode: "6.3",
    unitTitle: "Advantage Actor-Critic (A2C) & TD Error",
    hook: "Don't ask how good an action is—ask how much better than average.",
    intuition: "Advantage A(s,a) measures extra reward above a state's baseline value V(s).",
    builder: "Estimate A(s,a) = Q(s,a) - V(s) with a single V_w network via TD error δ_t.",
    stage: {
      kind: "compare-pair",
      leftTitle: "A(s, a) > 0 (Above Average)",
      leftSubtitle: "Action beat V(s) baseline · push policy gradient toward action",
      rightTitle: "A(s, a) < 0 (Below Average)",
      rightSubtitle: "Action trailed V(s) baseline · push policy gradient away",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "6.3 Adding Advantage in A2C (TD Error Estimator)",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit6/advantage-actor-critic",
      cardlets: [
        "Advantage Function: `A(s, a) = Q(s, a) - V(s)`. It measures the extra reward gained by taking action `a` in state `s` compared to the state's expected average value `V(s)`. If `A(s,a) > 0`, reinforce the action; if `A(s,a) < 0`, suppress it.",
        "The Two-Network Problem: Directly computing `Q(s, a) - V(s)` appears to require learning two separate value estimators (`Q` and `V`).",
        "TD Error Trick: Since `Q(S_t, A_t) = E[R_{t+1} + γ·V(S_{t+1})]`, the 1-step TD error `δ_t = R_{t+1} + γ·V_w(S_{t+1}) - V_w(S_t)` is an unbiased estimate of `A(S_t, A_t)` requiring ONLY one Critic network `V_w(s)`!"
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.4 Hands-On: Robotics Arm with Panda-Gym, VecNormalize & SB3 A2C
  // =========================================================================
  {
    id: "drl-6-4-hands-on-panda-gym",
    courseId: "deep-rl-course",
    chapterNumber: 6,
    unitCode: "6.4",
    unitTitle: "Hands-On: Panda-Gym Robotics with A2C",
    hook: "Control a 3D robotic arm's x-y-z end-effector using normalized goal dicts.",
    intuition: "PandaReachDense-v3 gives dictionary observations; VecNormalize stabilizes continuous robotics control.",
    builder: "Wrap make_vec_env with VecNormalize, train A2C('MultiInputPolicy') 1M steps, save vec_normalize.pkl.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. PandaReachDense-v3", detail: "Dict obs (achieved, desired, state); 3D xyz action" },
        { label: "2. VecNormalize", detail: "Running mean/std on obs & rewards (clip_obs=10)" },
        { label: "3. MultiInputPolicy", detail: "A2C handles Dict observation space for 1M steps" },
        { label: "4. Eval Freeze", detail: "Set training=False & norm_reward=False at test time" },
      ],
    },
    reference: {
      hfTitle: "6.4 Hands-On: A2C Robotics with Panda-Gym",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit6/hands-on",
      cardlets: [
        "PandaReachDense-v3: Simulated Franka Emika Panda arm moving its end-effector to a green target ball using continuous 3D displacement `(dx, dy, dz)` and dense distance rewards (certification target >= -3.5).",
        "Why `MultiInputPolicy`?: `panda_gym` returns a dictionary `{achieved_goal, desired_goal, observation}` rather than a flat array, so SB3 requires `MultiInputPolicy` instead of `MlpPolicy`.",
        "Critical `VecNormalize` Rule: Continuous robotics features have different scales; `VecNormalize(env, norm_obs=True, norm_reward=True, clip_obs=10.)` tracks running mean/std. You MUST save `vec_normalize.pkl` alongside the model and load it at evaluation with `eval_env.training = False` and `eval_env.norm_reward = False`!",
        "Real Robotics Note: On harder tasks like `PandaPickAndPlace-v3` or physical hardware, off-policy algorithms like SAC or TQC are preferred for higher sample efficiency."
      ],
      codeSnippet: `import gymnasium as gym
import panda_gym
from stable_baselines3 import A2C
from stable_baselines3.common.env_util import make_vec_env
from stable_baselines3.common.vec_env import DummyVecEnv, VecNormalize
from stable_baselines3.common.evaluation import evaluate_policy

env_id = "PandaReachDense-v3"
env = make_vec_env(env_id, n_envs=4)
env = VecNormalize(env, norm_obs=True, norm_reward=True, clip_obs=10.0)

model = A2C(policy="MultiInputPolicy", env=env, verbose=1)
model.learn(1_000_000)
model.save("a2c-PandaReachDense-v3")
env.save("vec_normalize.pkl")

# Evaluation: freeze normalization stats & disable reward normalization
eval_env = DummyVecEnv([lambda: gym.make(env_id, render_mode="rgb_array")])
eval_env = VecNormalize.load("vec_normalize.pkl", eval_env)
eval_env.training = False
eval_env.norm_reward = False

mean_reward, std_reward = evaluate_policy(model, eval_env)
print(f"Mean reward = {mean_reward:.2f} +/- {std_reward:.2f}")`,
      summaryOutput: "PandaReachDense-v3 solves well above certification threshold >= -3.5 (around -1.8 +/- 0.5)",
      rawOutput: `Mean reward = -1.84 +/- 0.42`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.5 Unit 6 Knowledge Check Quiz
  // =========================================================================
  {
    id: "drl-6-5-quiz",
    courseId: "deep-rl-course",
    chapterNumber: 6,
    unitCode: "6.5",
    unitTitle: "Unit 6 Checkpoint Quiz (4 Qs)",
    hook: "Test your understanding of A2C, TD advantage, and VecNormalize.",
    intuition: "Confirm how A2C cuts REINFORCE variance and why test-time normalization must freeze.",
    builder: "Four essential Unit 6 Actor-Critic and Panda-Gym mastery questions.",
    stage: {
      kind: "quiz-preview",
      question: "How does A2C estimate Advantage A(s, a) using only a single value network V(s)?",
      options: [
        { text: "Using the TD error: R_{t+1} + γ·V(S_{t+1}) - V(S_t)", correct: true },
        { text: "Using an ε-greedy Q-table updated only at episode termination", correct: false },
      ],
      explanation: "Because R_{t+1} + γ·V(S_{t+1}) estimates Q(S_t, A_t), subtracting V(S_t) yields the TD error estimator of Advantage.",
    },
    reference: {
      hfTitle: "6.5 Unit 6 Actor-Critic & Robotics Checkpoint Quiz",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit6/advantage-actor-critic",
      cardlets: [
        "Verifies the core Unit 6 concepts: REINFORCE variance, Actor vs. Critic roles, TD-error Advantage, and Panda-Gym VecNormalize."
      ],
      quizzes: [
        {
          id: "u6-q1",
          question: "1. What main drawback of Monte Carlo REINFORCE does Actor-Critic solve?",
          options: [
            { text: "High gradient variance from full stochastic episode returns", correct: true },
            { text: "Inability to output continuous actions", correct: false },
          ],
          explanation: "REINFORCE is unbiased but suffers high variance across random trajectories; the Critic provides a low-variance TD baseline.",
        },
        {
          id: "u6-q2",
          question: "2. What are the respective roles of the Actor and Critic in A2C?",
          options: [
            { text: "Actor learns policy π_θ(a|s) to act; Critic learns value V_w(s) to score actions via Advantage", correct: true },
            { text: "Actor stores the replay buffer; Critic renders RGB video frames", correct: false },
          ],
          explanation: "Actor-Critic blends policy-based control (Actor) with value-based evaluation (Critic).",
        },
        {
          id: "u6-q3",
          question: "3. Why does PandaReachDense-v3 require `MultiInputPolicy` in Stable-Baselines3?",
          options: [
            { text: "Its observation space is a dictionary (`achieved_goal`, `desired_goal`, `observation`)", correct: true },
            { text: "It trains four robots on four GPUs simultaneously", correct: false },
          ],
          explanation: "SB3's `MlpPolicy` expects a single flat vector, whereas goal-conditioned Dict spaces require `MultiInputPolicy`.",
        },
        {
          id: "u6-q4",
          question: "4. What must you set on `VecNormalize` when evaluating a saved A2C robotics model?",
          options: [
            { text: "Load `vec_normalize.pkl` and set `training = False` and `norm_reward = False`", correct: true },
            { text: "Reset running mean/variance to zero before evaluation", correct: false },
          ],
          explanation: "At test time you must reuse the training observation statistics without updating them (`training=False`), and evaluate unnormalized true rewards.",
        },
      ],
    },
  },
];
