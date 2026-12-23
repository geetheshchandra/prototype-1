import type { LearningCard } from "../../../types/curriculum";

export const DEEP_RL_UNIT_02_CARDS: LearningCard[] = [
  // =========================================================================
  // 2.1 Value-Based Methods & The Bellman Equation
  // =========================================================================
  {
    id: "drl-2-1-bellman-equation",
    courseId: "deep-rl-course",
    chapterNumber: 2,
    unitCode: "2.1",
    unitTitle: "Value Functions & The Bellman Equation",
    hook: "Stop summing infinite trajectories—compute state values recursively.",
    intuition: "A state's value equals immediate reward plus the discounted value of the next state.",
    builder: "V(S_t) = R_{t+1} + γ·V(S_{t+1}) turns return calculation into dynamic programming.",
    stage: {
      kind: "compare-pair",
      leftTitle: "State-Value V(s)",
      leftSubtitle: "Expected return starting in state s and following policy π",
      rightTitle: "Action-Value Q(s, a)",
      rightSubtitle: "Expected return taking action a in state s, then following π",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "2.1 Value-Based Methods & The Bellman Equation",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit2/bellman-equation",
      cardlets: [
        "State-Value vs. Action-Value Functions: V_π(s) = E_π[G_t | S_t = s] scores how good it is to be in state s. Q_π(s, a) = E_π[G_t | S_t = s, A_t = a] scores how good it is to take action a in state s and follow π afterward.",
        "Why Bellman Matters: Computing G_t from scratch at every state repeats identical future sums. The Bellman equation expresses V(S_t) recursively using Dynamic Programming.",
        "Bellman Equation: V(S_t) = R_{t+1} + γ · V(S_{t+1}) — immediate reward plus the discounted value of the next state.",
        "Role of γ: If γ = 0, the agent is myopic and values only immediate reward R_{t+1}. If γ = 1, all future rewards count equally (risking infinite sums in continuing tasks). Standard practice uses γ ∈ [0.95, 0.99]."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.2 Monte Carlo vs Temporal Difference Learning
  // =========================================================================
  {
    id: "drl-2-2-mc-vs-td",
    courseId: "deep-rl-course",
    chapterNumber: 2,
    unitCode: "2.2",
    unitTitle: "Monte Carlo vs. Temporal Difference",
    hook: "Wait until game over to learn, or update after every single step?",
    intuition: "Monte Carlo waits for episode end; TD bootstraps immediately from the next state.",
    builder: "MC uses exact return G_t; TD(0) uses TD target R_{t+1} + γ·V(S_{t+1}).",
    stage: {
      kind: "compare-pair",
      leftTitle: "Monte Carlo (Episode End)",
      leftSubtitle: "V(S_t) <- V(S_t) + α·[G_t - V(S_t)] · unbiased, high variance",
      rightTitle: "Temporal Difference TD(0)",
      rightSubtitle: "V(S_t) <- V(S_t) + α·[R_{t+1} + γ·V(S_{t+1}) - V(S_t)] · bootstraps",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "2.2 Monte Carlo vs. Temporal Difference Learning",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit2/mc-vs-td",
      cardlets: [
        "Monte Carlo (MC): Plays a complete episode until termination, sums the exact discounted return G_t = R_{t+1} + γR_{t+2} + ..., then updates V(S_t) ← V(S_t) + lr · [G_t - V(S_t)]. Example: lr=0.1, G_0=3, V(S_0)=0 -> V(S_0)=0.3.",
        "Temporal Difference TD(0): Updates after a single transition (S_t, A_t, R_{t+1}, S_{t+1}) without waiting for episode end: V(S_t) ← V(S_t) + lr · [R_{t+1} + γ·V(S_{t+1}) - V(S_t)]. Example: R_1=1, V(S_1)=0 -> V(S_0)=0.1.",
        "Bootstrapping: TD(0) replaces unknown true return G_t with the TD target R_{t+1} + γ·V(S_{t+1}), basing its update on an existing value estimate V(S_{t+1}).",
        "Tradeoff: MC works only on episodic tasks and has zero bias but high variance; TD works on both episodic and continuing tasks with lower variance at the cost of initial bootstrap bias."
      ],
      table: {
        headers: ["Method", "Update Timing", "Target Used", "Works on Continuing Tasks?"],
        rows: [
          ["Monte Carlo", "End of episode", "Actual return G_t", "No (needs terminal state)"],
          ["TD(0)", "Every single step", "TD target R_{t+1} + γ·V(S_{t+1})", "Yes"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.3 Introducing Q-Learning (Q-Table, Epsilon-Greedy, Off-Policy vs On-Policy)
  // =========================================================================
  {
    id: "drl-2-3-q-learning-algorithm",
    courseId: "deep-rl-course",
    chapterNumber: 2,
    unitCode: "2.3",
    unitTitle: "Q-Learning, Q-Tables & Off-Policy TD",
    hook: "One cheat-sheet table turns trial-and-error steps into optimal decisions.",
    intuition: "Q-Learning updates a state-action table using epsilon-greedy exploration and greedy targets.",
    builder: "Off-policy Q-Learning acts with ε-greedy but updates toward max_a Q(S_{t+1}, a).",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Init Q-table", detail: "Zero matrix of shape (n_states, n_actions)" },
        { label: "2. ε-Greedy Act", detail: "Explore random (prob ε) or exploit argmax (1-ε)" },
        { label: "3. Step Env", detail: "Observe reward R_{t+1} and next state S_{t+1}" },
        { label: "4. TD Update", detail: "Q(s,a) += lr * [R + γ·max Q(s',a') - Q(s,a)]" },
      ],
    },
    reference: {
      hfTitle: "2.3 Introducing Q-Learning & Off-Policy vs. On-Policy",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit2/q-learning",
      cardlets: [
        "What is Q-Learning?: An off-policy, value-based TD algorithm that learns an optimal action-value function Q*(s,a). Once Q* is learned, the optimal policy is simply π*(s) = argmax_a Q*(s,a).",
        "The Q-Table: A lookup matrix of size (states × actions), initialized to 0, acting as the agent's memory cheat sheet of expected cumulative rewards.",
        "Q-Learning Update Formula: Q(S_t, A_t) ← Q(S_t, A_t) + α · [R_{t+1} + γ · max_a Q(S_{t+1}, a) - Q(S_t, A_t)]. The bracketed difference is the TD error.",
        "Off-Policy vs. On-Policy: Q-Learning is off-policy because it acts using ε-greedy (exploration + exploitation) while updating its target using the purely greedy max_a Q(S_{t+1}, a). By contrast, SARSA is on-policy because it updates using the actual ε-greedy action A_{t+1} taken next."
      ],
      table: {
        headers: ["Algorithm", "Policy Type", "Acting Policy", "Updating Target Policy"],
        rows: [
          ["Q-Learning", "Off-policy", "ε-greedy", "Greedy: max_a Q(S_{t+1}, a)"],
          ["SARSA", "On-policy", "ε-greedy", "ε-greedy: Q(S_{t+1}, A_{t+1})"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.4 Q-Learning Walkthrough & Hyperparameters
  // =========================================================================
  {
    id: "drl-2-4-q-learning-example",
    courseId: "deep-rl-course",
    chapterNumber: 2,
    unitCode: "2.4",
    unitTitle: "Maze Walkthrough & Epsilon Decay",
    hook: "Watch two exploration steps turn a zeroed Q-table into cheese-seeking intuition.",
    intuition: "As epsilon decays, early random exploration hands control to learned greedy values.",
    builder: "Decay ε exponentially from 1.0 to 0.05; tune lr and γ for stable convergence.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a mouse maze step to trace the Q-value math (lr=0.1, γ=0.99):",
      items: [
        { label: "Step 1: Go Right (+1)", output: "Q(S0, right) = 0 + 0.1 * [1 + 0.99*0 - 0] = +0.1" },
        { label: "Step 2: Go Down (-10)", output: "Poison! Q(S1, down) = 0 + 0.1 * [-10 + 0 - 0] = -1.0" },
        { label: "Epsilon Decay", output: "ε = min_ε + (max_ε - min_ε) * exp(-decay_rate * ep)" },
        { label: "Decay Warning", output: "Too-fast decay traps agent before exploring big cheese" },
      ],
    },
    reference: {
      hfTitle: "2.4 A Q-Learning Example: Mouse in the Maze",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit2/q-learning-example",
      cardlets: [
        "Tiny Maze Setup: The mouse starts at top-left, aiming for the big pile of cheese (+10) while avoiding poison (-10) and grabbing small cheese (+1). Empty tiles give +0; episodes end on poison, big cheese, or >5 steps (lr=0.1, γ=0.99).",
        "Timestep 1 (ε=1.0): Mouse picks random action 'right', lands on small cheese (R_1 = +1). Update: Q(S_0, right) = 0 + 0.1 · [1 + 0.99 · max(0) - 0] = +0.1.",
        "Timestep 2 (ε=0.99): Mouse picks random action 'down', eats poison (R_2 = -10) and dies. Update: Q(S_1, down) = 0 + 0.1 · [-10 + 0.99 · 0 - 0] = -1.0. After just two steps, the Q-table already steers away from poison.",
        "Epsilon Decay Tuning: Decay ε smoothly over episodes (`min_eps + (max_eps - min_eps) * np.exp(-decay_rate * episode)`). If `decay_rate` is too steep, the agent exploits prematurely and gets stuck."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.5 Hands-On: FrozenLake-v1 & Taxi-v3 with NumPy
  // =========================================================================
  {
    id: "drl-2-5-hands-on-frozenlake-taxi",
    courseId: "deep-rl-course",
    chapterNumber: 2,
    unitCode: "2.5",
    unitTitle: "Hands-On: FrozenLake-v1 & Taxi-v3",
    hook: "Code Q-Learning from scratch in NumPy for ice grids and city taxis.",
    intuition: "FrozenLake has 16 states and 4 moves; Taxi-v3 scales to 500 states and 6 actions.",
    builder: "Implement initialize_q_table, greedy_policy, epsilon_greedy_policy, and TD update loop.",
    stage: {
      kind: "compare-pair",
      leftTitle: "FrozenLake-v1 (4x4)",
      leftSubtitle: "16 states · 4 actions · +1 goal, 0 holes · slippery option",
      rightTitle: "Taxi-v3 (5x5 Grid)",
      rightSubtitle: "500 states · 6 actions · +20 dropoff, -10 illegal, -1 step",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "2.5 Hands-On: Q-Learning with FrozenLake-v1 & Taxi-v3",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit2/hands-on",
      cardlets: [
        "FrozenLake-v1: State is an integer `row * ncols + col` in `Discrete(16)` (4x4) or `Discrete(64)` (8x8). Actions: `0` Left, `1` Down, `2` Right, `3` Up. Set `is_slippery=False` for deterministic moves or `True` for stochastic ice.",
        "Taxi-v3: `Discrete(500)` states = 25 taxi cells × 5 passenger locations (4 stops + in taxi) × 4 destinations. 6 actions: South, North, East, West, Pickup, Dropoff. Rewards: -1/step, +20 valid dropoff, -10 illegal pickup/dropoff. Certification target >= 4.5.",
        "Greedy vs. Epsilon-Greedy Functions: `greedy_policy(Q, s)` returns `np.argmax(Q[s][:])`; `epsilon_greedy_policy(Q, s, eps)` calls `greedy_policy` when `random.uniform(0,1) > eps`, otherwise `env.action_space.sample()`.",
        "Scalability Limit: Tabular Q-Learning works cleanly for 16 or 500 states—but fails when inputs become raw pixels (millions of states), motivating Deep Q-Learning in Unit 3."
      ],
      codeSnippet: `import numpy as np
import gymnasium as gym
import random

env = gym.make("FrozenLake-v1", map_name="4x4", is_slippery=False, render_mode="rgb_array")
Qtable = np.zeros((env.observation_space.n, env.action_space.n))

def greedy_policy(Q, state):
    return int(np.argmax(Q[state][:]))

def epsilon_greedy_policy(Q, state, epsilon):
    if random.uniform(0, 1) > epsilon:
        return greedy_policy(Q, state)
    return env.action_space.sample()

lr, gamma = 0.7, 0.95
max_eps, min_eps, decay_rate = 1.0, 0.05, 0.0005

for ep in range(10_000):
    eps = min_eps + (max_eps - min_eps) * np.exp(-decay_rate * ep)
    state, _ = env.reset()
    for _ in range(99):
        action = epsilon_greedy_policy(Qtable, state, eps)
        next_state, reward, terminated, truncated, _ = env.step(action)
        Qtable[state][action] += lr * (
            reward + gamma * np.max(Qtable[next_state]) - Qtable[state][action]
        )
        if terminated or truncated:
            break
        state = next_state`,
      summaryOutput: "FrozenLake-v1: Mean_reward=1.00 +/- 0.00 | Taxi-v3: >= 4.5 (typically ~7.5+)",
      rawOutput: `There are 16 possible states
There are 4 possible actions
100%|██████████| 10000/10000 [00:02<00:00, 4120.15it/s]
Mean_reward=1.00 +/- 0.00`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.6 Unit 2 Official Quizzes (Mid-way + Second Quiz = 12 Qs)
  // =========================================================================
  {
    id: "drl-2-6-quiz",
    courseId: "deep-rl-course",
    chapterNumber: 2,
    unitCode: "2.6",
    unitTitle: "Unit 2 Official Quizzes (12 Qs)",
    hook: "Verify Bellman, MC vs. TD, Q-tables, and off-policy updates.",
    intuition: "Lock down TD targets, bootstrapping, and epsilon-greedy exploration before DQN.",
    builder: "All 12 official Unit 2 Mid-way and Q-Learning checkpoint questions with answers.",
    stage: {
      kind: "quiz-preview",
      question: "Why is Q-Learning classified as an off-policy algorithm?",
      options: [
        { text: "It acts with ε-greedy but updates toward the greedy max action value", correct: true },
        { text: "It only trains on static offline datasets without an environment", correct: false },
        { text: "It waits until episode end to compute Monte Carlo returns", correct: false },
      ],
      explanation: "Off-policy algorithms use different policies for acting (ε-greedy) and updating (greedy max_a Q(S', a)).",
    },
    reference: {
      hfTitle: "2.6 Unit 2 Official Mid-Way & Q-Learning Quizzes (12 Questions)",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit2/quiz2",
      cardlets: [
        "Combines all 6 questions from Unit 2 Mid-way Quiz and all 6 questions from Unit 2 Second Quiz."
      ],
      quizzes: [
        {
          id: "u2-q1",
          question: "1. What are the two main approaches to find an optimal policy?",
          options: [
            { text: "Policy-based methods and Value-based methods", correct: true },
            { text: "Random-based methods and Evolution-only methods", correct: false },
            { text: "Supervised regression and K-means clustering", correct: false },
          ],
          explanation: "We either optimize policy π directly (policy-based) or estimate V/Q values first (value-based).",
        },
        {
          id: "u2-q2",
          question: "2. What does the Bellman equation state for V(S_t)?",
          options: [
            { text: "V(S_t) = R_{t+1} + γ · V(S_{t+1}) (immediate reward + discounted next-state value)", correct: true },
            { text: "V(S_t) = R_{t+1} · V(S_{t+1}) / γ", correct: false },
            { text: "V(S_t) = V(S_0) - R_t", correct: false },
          ],
          explanation: "The Bellman equation decomposes state value recursively into immediate reward plus discounted successor value.",
        },
        {
          id: "u2-q3",
          question: "3. In the Bellman equation, what happens if γ is very small (e.g., 0)?",
          options: [
            { text: "The agent only cares about immediate rewards and ignores future states", correct: true },
            { text: "The agent cares equally about rewards infinitely far in the future", correct: false },
          ],
          explanation: "Smaller γ means heavier discounting of future rewards; γ=0 reduces V(S_t) strictly to R_{t+1}.",
        },
        {
          id: "u2-q4",
          question: "4. What is the key difference between Monte Carlo and Temporal Difference learning?",
          options: [
            { text: "MC updates at episode end from full return G_t; TD updates at each step using a bootstrapped target", correct: true },
            { text: "MC updates every step; TD waits until episode termination", correct: false },
          ],
          explanation: "MC requires a complete episode; TD(0) bootstraps after one transition (S_t, A_t, R_{t+1}, S_{t+1}).",
        },
        {
          id: "u2-q5",
          question: "5. Which formula is the Temporal Difference TD(0) value update?",
          options: [
            { text: "V(S_t) <- V(S_t) + lr · [R_{t+1} + γ · V(S_{t+1}) - V(S_t)]", correct: true },
            { text: "V(S_t) <- V(S_t) + lr · [G_t - V(S_t)]", correct: false },
          ],
          explanation: "TD(0) uses R_{t+1} + γ·V(S_{t+1}) as the TD target rather than full-episode G_t.",
        },
        {
          id: "u2-q6",
          question: "6. Which formula is the Monte Carlo value update?",
          options: [
            { text: "V(S_t) <- V(S_t) + lr · [G_t - V(S_t)]", correct: true },
            { text: "V(S_t) <- R_{t+1} + γ · max_a Q(S_{t+1}, a)", correct: false },
          ],
          explanation: "Monte Carlo moves V(S_t) toward the actual observed episodic return G_t.",
        },
        {
          id: "u2-q7",
          question: "7. What is Q-Learning?",
          options: [
            { text: "An off-policy TD algorithm used to train an action-value Q-function Q(s, a)", correct: true },
            { text: "A policy-gradient algorithm that optimizes neural network logits with REINFORCE", correct: false },
          ],
          explanation: "Q-Learning trains the action-value function Q(s,a), measuring the quality of taking action a in state s.",
        },
        {
          id: "u2-q8",
          question: "8. What is a Q-table?",
          options: [
            { text: "The agent's internal memory table storing a Q-value for each (state, action) pair", correct: true },
            { text: "A table storing only single state values V(s) without actions", correct: false },
          ],
          explanation: "Each cell Q[s, a] stores the expected return of taking action a from state s.",
        },
        {
          id: "u2-q9",
          question: "9. Why does having an optimal Q* yield an optimal policy π*?",
          options: [
            { text: "Because at every state s we can simply select argmax_a Q*(s, a)", correct: true },
            { text: "Because Q* eliminates the need for any action space", correct: false },
          ],
          explanation: "Knowing the exact value of every action at each state directly tells us the best action to take.",
        },
        {
          id: "u2-q10",
          question: "10. How does the Epsilon-Greedy strategy work?",
          options: [
            { text: "Exploit best Q-action with probability 1 - ε; explore random action with probability ε", correct: true },
            { text: "Always pick random actions regardless of ε", correct: false },
          ],
          explanation: "Starting at ε=1.0 and decaying toward 0.05 shifts the agent smoothly from exploration to exploitation.",
        },
        {
          id: "u2-q11",
          question: "11. How do we update Q(S_t, A_t) in Q-Learning?",
          options: [
            { text: "Q(S_t, A_t) + lr · [R_{t+1} + γ · max_a Q(S_{t+1}, a) - Q(S_t, A_t)]", correct: true },
            { text: "Q(S_t, A_t) + lr · [R_{t+1} - γ · min_a Q(S_{t+1}, a)]", correct: false },
          ],
          explanation: "Q-Learning bootstraps using the maximum Q-value across all actions at S_{t+1}.",
        },
        {
          id: "u2-q12",
          question: "12. What distinguishes off-policy (Q-Learning) from on-policy (SARSA)?",
          options: [
            { text: "Off-policy uses different policies for acting (ε-greedy) and updating (greedy); on-policy uses the same policy for both", correct: true },
            { text: "On-policy never interacts with an environment", correct: false },
          ],
          explanation: "SARSA updates Q toward the ε-greedy action A_{t+1} actually taken, whereas Q-Learning uses greedy max_a Q.",
        },
      ],
    },
  },
];
