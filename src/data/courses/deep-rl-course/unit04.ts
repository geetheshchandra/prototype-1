import type { LearningCard } from "../../../types/curriculum";

export const DEEP_RL_UNIT_04_CARDS: LearningCard[] = [
  // =========================================================================
  // 4.1 What are Policy-Based & Policy-Gradient Methods?
  // =========================================================================
  {
    id: "drl-4-1-policy-based-methods",
    courseId: "deep-rl-course",
    chapterNumber: 4,
    unitCode: "4.1",
    unitTitle: "Policy-Based vs. Policy-Gradient Methods",
    hook: "Skip the value table—optimize the action probabilities directly.",
    intuition: "Parameterize a neural network policy and tune its weights to maximize expected return.",
    builder: "Policy-gradient is a policy-based subclass optimizing J(θ) via gradient ascent.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Policy-Based (Broader)",
      leftSubtitle: "Direct policy search · hill climbing, simulated annealing, evolution",
      rightTitle: "Policy-Gradient (Subclass)",
      rightSubtitle: "Differentiable π_θ(a|s) · gradient ascent on objective J(θ)",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "4.1 What are Policy-Based & Policy-Gradient Methods?",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit4/what-are-policy-based-methods",
      cardlets: [
        "Implicit vs. Direct Policy: Value-based methods learn V(s) or Q(s,a) and derive an implicit ε-greedy policy. Policy-based methods parameterize π_θ directly (e.g., a neural network outputting action probabilities π_θ(a|s)) without needing a value function.",
        "Objective Function J(θ): Measures expected cumulative reward under policy π_θ. Training searches for parameters θ* that maximize J(θ).",
        "Policy-Based vs. Policy-Gradient: Policy-based methods can optimize θ indirectly with gradient-free search (hill climbing, simulated annealing, evolution strategies). Policy-gradient methods are a subclass that optimize θ directly via gradient ascent on J(θ), typically on-policy using fresh trajectories."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.2 Advantages & Disadvantages of Policy-Gradient Methods
  // =========================================================================
  {
    id: "drl-4-2-advantages-disadvantages",
    courseId: "deep-rl-course",
    chapterNumber: 4,
    unitCode: "4.2",
    unitTitle: "Pros, Cons & Perceptual Aliasing",
    hook: "Why can a deterministic vacuum cleaner get trapped forever between identical walls?",
    intuition: "Stochastic policies escape aliased states and handle continuous actions naturally.",
    builder: "Smooth preference updates avoid max-Q jumps, but suffer high variance and local maxima.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a property to compare policy-gradient vs. value-based DQN:",
      items: [
        { label: "Stochastic Policy", output: "Built-in exploration; escapes perceptual aliasing traps" },
        { label: "Continuous Actions", output: "Outputs distributions instead of max over infinite Q-values" },
        { label: "Smooth Convergence", output: "Probabilities shift smoothly—no sudden argmax flips" },
        { label: "Key Drawbacks", output: "High variance, slower sample efficiency, local maxima" },
      ],
    },
    reference: {
      hfTitle: "4.2 Advantages and Disadvantages of Policy-Gradient Methods",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit4/advantages-disadvantages",
      cardlets: [
        "Advantage 1 — Stochastic Policies & Perceptual Aliasing: When two distinct rooms look identical (vacuum sees upper/lower walls only), a deterministic policy moves always left or always right and gets stuck. A stochastic policy π_θ(a|s) randomly moves left or right, escaping reliably without hand-tuned ε-greedy.",
        "Advantage 2 — High-Dimensional & Continuous Actions: Value-based DQN needs `max_a Q(s,a)` over every action, failing on infinite continuous controls (like car steering angles). Policy gradients simply output distribution parameters (e.g., mean & std).",
        "Advantage 3 — Better Convergence Properties: In Q-learning, a tiny 0.01 Q-value flip can abruptly switch `argmax`. Policy-gradient action preferences shift smoothly via gradients.",
        "Disadvantages: Frequently converges to local rather than global maxima, trains slower (low sample efficiency), and suffers high gradient variance across trajectories (solved in Unit 6 with Actor-Critic)."
      ],
      table: {
        headers: ["Dimension", "Value-Based (DQN)", "Policy-Gradient (REINFORCE)"],
        rows: [
          ["Learned Policy", "Quasi-deterministic (ε-greedy)", "Naturally stochastic π_θ(a|s)"],
          ["Continuous Actions", "Hard (requires max over infinite actions)", "Native (outputs distribution params)"],
          ["Convergence Stability", "Abrupt argmax jumps", "Smooth updates, but local optima & high variance"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.3 Objective Function & Policy Gradient Theorem
  // =========================================================================
  {
    id: "drl-4-3-policy-gradient-theorem",
    courseId: "deep-rl-course",
    chapterNumber: 4,
    unitCode: "4.3",
    unitTitle: "Objective J(θ) & Policy Gradient Theorem",
    hook: "How do you differentiate expected rewards without knowing environment physics?",
    intuition: "The log-derivative trick cancels unknown transition dynamics from the policy gradient.",
    builder: "∇_θ J(θ) = (1/m) Σ_i Σ_t ∇_θ log π_θ(a_t|s_t) · R(τ_i) uses sampled trajectories.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Objective J(θ)", detail: "Σ_τ P(τ; θ) · R(τ) across trajectories" },
        { label: "2. Log-Ratio Trick", detail: "∇_θ P(τ;θ) = P(τ;θ) · ∇_θ log P(τ;θ)" },
        { label: "3. Cancel Dynamics", detail: "∇_θ log μ(s0) = 0 and ∇_θ log P(s'|s,a) = 0" },
        { label: "4. Sample Estimate", detail: "ĝ = (1/m) Σ_i Σ_t ∇_θ log π_θ(a_t|s_t) · R(τ_i)" },
      ],
    },
    reference: {
      hfTitle: "4.3 Objective Function & Policy Gradient Theorem",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit4/pg-theorem",
      cardlets: [
        "Why Direct Differentiation Fails: J(θ) = Σ_τ P(τ;θ)·R(τ) sums over all possible trajectories (intractable) and depends on unknown MDP transition probabilities P(s_{t+1}|s_t, a_t).",
        "Likelihood Ratio (REINFORCE) Trick: Using `∇_x log f(x) = ∇_x f(x) / f(x)`, we rewrite `∇_θ J(θ) = E_{τ ~ π_θ}[∇_θ log P(τ;θ) · R(τ)]`.",
        "Dropping Environment Dynamics: Since `log P(τ;θ) = log μ(s_0) + Σ log P(s_{t+1}|s_t,a_t) + Σ log π_θ(a_t|s_t)`, taking `∇_θ` zeroes out `μ(s_0)` and transition dynamics `P(s'|s,a)` because neither depends on θ!",
        "Policy Gradient Theorem Result: `∇_θ J(θ) ≈ (1/m) Σ_{i=1..m} Σ_{t=0..H} ∇_θ log π_θ(a_t^{(i)} | s_t^{(i)}) · R(τ^{(i)})`. Gradient ascent (`θ ← θ + α·ĝ`) boosts action probabilities along high-return trajectories."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.4 The REINFORCE Algorithm (Monte Carlo Policy Gradient)
  // =========================================================================
  {
    id: "drl-4-4-reinforce-algorithm",
    courseId: "deep-rl-course",
    chapterNumber: 4,
    unitCode: "4.4",
    unitTitle: "REINFORCE & Reward-to-Go Loss",
    hook: "Only future rewards after an action should reinforce that action.",
    intuition: "Sample an episode, compute standardized discounted returns-to-go, and minimize negative log-prob loss.",
    builder: "PyTorch minimizes Σ_t -log π_θ(a_t|s_t) · G_t to perform gradient ascent on J(θ).",
    stage: {
      kind: "sampling-dial",
      prompt: "Action logits shift after REINFORCE weights log_prob by return G_t:",
      candidates: [
        { word: "Push Left", logit: 1.9 },
        { word: "Push Right", logit: 0.4 },
      ],
    },
    reference: {
      hfTitle: "4.4 Monte Carlo REINFORCE & Standardized Returns",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit4/policy-gradient",
      cardlets: [
        "Monte Carlo REINFORCE Loop: (1) Roll out a full episode τ using π_θ, saving `(log_prob_t, reward_t)` at every step; (2) Compute discounted returns-to-go backward from `t = n_steps-1` down to `0`: `G_t = r_t + γ · G_{t+1}`; (3) Standardize returns: `(returns - mean) / (std + eps)`; (4) Update θ.",
        "Why Reward-to-Go?: Rewards received before timestep t were not caused by action a_t, so only future discounted rewards from t onward should score a_t.",
        "Gradient Ascent via Loss Minimization: PyTorch optimizers minimize loss, so minimizing `L = Σ_t -log π_θ(a_t|s_t) * G_t` takes a gradient ascent step on expected return `J(θ)`."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.5 Hands-On: REINFORCE in PyTorch (CartPole-v1 & PixelCopter)
  // =========================================================================
  {
    id: "drl-4-5-hands-on-reinforce",
    courseId: "deep-rl-course",
    chapterNumber: 4,
    unitCode: "4.5",
    unitTitle: "Hands-On: PyTorch REINFORCE",
    hook: "Never replace Categorical.sample() with argmax inside a stochastic policy.",
    intuition: "Validate your PyTorch REINFORCE loop on CartPole-v1 before tackling PixelCopter.",
    builder: "Use Policy(nn.Module) + Categorical(probs).sample(), O(N) backward returns, and Adam.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Policy Net", detail: "fc1 -> ReLU -> fc2 -> Softmax(dim=1)" },
        { label: "2. Categorical.sample", detail: "Sample tensor action + m.log_prob(action)" },
        { label: "3. Reverse G_t", detail: "O(N) deque.appendleft(gamma * G + r_t)" },
        { label: "4. Backprop Loss", detail: "loss = sum(-log_prob * std_return); step()" },
      ],
    },
    reference: {
      hfTitle: "4.5 Hands-On: REINFORCE in PyTorch (CartPole-v1 & PixelCopter)",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit4/hands-on",
      cardlets: [
        "Signs of Life on Toy Envs: Always debug custom RL code on fast environments like `CartPole-v1` (4-dim state, 2 actions, +1/step up to 500; certification target >= 350) before scaling to harder ones like `Pixelcopter-PLE-v0` (7-dim state, 2 actions, deeper 3-layer MLP with `h_size=64`, 50,000 episodes, target >= 5).",
        "Famous Bug Caught in Unit 4: Using `np.argmax(m)` instead of `m.sample()` crashes with `ValueError: The value argument to log_prob must be a Tensor` AND breaks stochastic sampling!",
        "Efficient Return Calculation: Iterating `for t in range(n_steps)[::-1]` with `deque.appendleft(gamma * disc_return_t + rewards[t])` computes all returns-to-go in O(N) time instead of O(N²)."
      ],
      codeSnippet: `import torch
import torch.nn as nn
import torch.nn.functional as F
import torch.optim as optim
from torch.distributions import Categorical
from collections import deque
import numpy as np

class Policy(nn.Module):
    def __init__(self, s_size: int, a_size: int, h_size: int = 16):
        super().__init__()
        self.fc1 = nn.Linear(s_size, h_size)
        self.fc2 = nn.Linear(h_size, a_size)

    def forward(self, x):
        return F.softmax(self.fc2(F.relu(self.fc1(x))), dim=1)

    def act(self, state):
        state_t = torch.from_numpy(state).float().unsqueeze(0)
        probs = self.forward(state_t)
        m = Categorical(probs)
        action = m.sample()  # must sample tensor, not argmax!
        return action.item(), m.log_prob(action)

# Backward O(N) discounted return + REINFORCE loss
returns = deque(maxlen=len(rewards))
for r in reversed(rewards):
    disc = returns[0] if returns else 0.0
    returns.appendleft(gamma * disc + r)

ret_t = torch.tensor(returns, dtype=torch.float32)
ret_t = (ret_t - ret_t.mean()) / (ret_t.std() + 1e-8)
loss = torch.cat([-lp * g for lp, g in zip(saved_log_probs, ret_t)]).sum()
optimizer.zero_grad(); loss.backward(); optimizer.step()`,
      summaryOutput: "CartPole-v1 reaches >= 350 (up to 500.0) in 1,000 episodes; PixelCopter reaches >= 5",
      rawOutput: `Episode 100	Average Score: 38.42
Episode 400	Average Score: 245.10
Episode 800	Average Score: 486.75
Episode 1000	Average Score: 498.20`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.6 Unit 4 Official Quiz (All 4 Questions)
  // =========================================================================
  {
    id: "drl-4-6-quiz",
    courseId: "deep-rl-course",
    chapterNumber: 4,
    unitCode: "4.6",
    unitTitle: "Unit 4 Official Quiz (4 Qs)",
    hook: "Verify Policy Gradient Theorem, stochastic advantages, and gradient ascent.",
    intuition: "Confirm why policy gradients handle continuous actions and avoid differentiating MDP dynamics.",
    builder: "All 4 official Unit 4 Policy Gradient quiz questions with explanations.",
    stage: {
      kind: "quiz-preview",
      question: "Why do we use gradient ascent instead of gradient descent on J(θ)?",
      options: [
        { text: "We want to maximize J(θ), and gradient ascent moves in the steepest increase direction", correct: true },
        { text: "We want to minimize J(θ) to zero out all action probabilities", correct: false },
      ],
      explanation: "J(θ) measures expected return, so maximizing performance requires ascending ∇_θ J(θ) (or descending -J(θ) in PyTorch).",
    },
    reference: {
      hfTitle: "4.6 Complete Unit 4 Quiz (All 4 Official Questions)",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit4/quiz",
      cardlets: [
        "All 4 official questions from Unit 4 of the Hugging Face Deep RL Course."
      ],
      quizzes: [
        {
          id: "u4-q1",
          question: "1. What are the advantages of policy-gradient over value-based methods?",
          options: [
            { text: "They can learn stochastic policies and are effective in high-dimensional/continuous action spaces", correct: true },
            { text: "They always converge to the global maximum without ever hitting local optima", correct: false },
          ],
          explanation: "Policy gradients learn stochastic distributions natively and scale to continuous actions, though they can still converge to local maxima.",
        },
        {
          id: "u4-q2",
          question: "2. What does the Policy Gradient Theorem achieve?",
          options: [
            { text: "Reformulates ∇_θ J(θ) into a differentiable expectation that eliminates differentiating unknown environment state dynamics", correct: true },
            { text: "Replaces neural networks with a tabular Q-table", correct: false },
          ],
          explanation: "Using the log-derivative trick removes ∇_θ log P(s_{t+1}|s_t, a_t) since MDP dynamics do not depend on θ.",
        },
        {
          id: "u4-q3",
          question: "3. How do policy-based and policy-gradient methods relate?",
          options: [
            { text: "Policy-gradient is a subset of policy-based methods that optimizes θ directly via gradient ascent on J(θ)", correct: true },
            { text: "Policy-based is a subset of policy-gradient methods", correct: false },
          ],
          explanation: "Policy-based methods also include gradient-free approaches (hill climbing, evolution strategies); policy-gradient specifically uses gradient ascent.",
        },
        {
          id: "u4-q4",
          question: "4. Why do we use gradient ascent instead of gradient descent to optimize J(θ)?",
          options: [
            { text: "Because we want to maximize J(θ), and gradient ascent follows the direction of steepest increase", correct: true },
            { text: "Because PyTorch cannot compute negative gradients", correct: false },
          ],
          explanation: "Expected return J(θ) is a utility to maximize; in PyTorch we implement this by minimizing the negative objective.",
        },
      ],
    },
  },
];
