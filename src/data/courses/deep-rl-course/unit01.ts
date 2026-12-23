import type { LearningCard } from "../../../types/curriculum";

export const DEEP_RL_UNIT_01_CARDS: LearningCard[] = [
  // =========================================================================
  // 1.1 Welcome & What is Reinforcement Learning?
  // =========================================================================
  {
    id: "drl-1-1-what-is-rl",
    courseId: "deep-rl-course",
    chapterNumber: 1,
    unitCode: "1.1",
    unitTitle: "What is Reinforcement Learning?",
    hook: "How does an agent master a game with zero labeled examples?",
    intuition: "It tries actions in an environment and learns from positive or negative rewards.",
    builder: "RL solves control tasks by maximizing cumulative rewards through trial-and-error interaction.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Supervised Learning",
      leftSubtitle: "Fixed labeled dataset · learns input -> label mapping passively",
      rightTitle: "Reinforcement Learning",
      rightSubtitle: "Active trial-and-error · learns from environment reward feedback",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "1.1 Welcome & What is Reinforcement Learning?",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit1/what-is-rl",
      cardlets: [
        "Course Scope (Units 0–8 + Bonus Units): Free open-source curriculum taking you from RL foundations and Q-Learning to DQN, REINFORCE, Unity ML-Agents, A2C Robotics, Multi-Agent Self-Play, PPO, and Imitation Learning using Gymnasium, Stable-Baselines3, CleanRL, and Sample Factory.",
        "The Big Picture Analogy: Imagine placing a child in front of an unfamiliar video game. Pressing right collects a coin (+1 reward); touching an enemy loses a life (-1 reward). Without supervision, trial and error teaches what to seek and what to avoid.",
        "Formal Definition: Reinforcement Learning is a framework for solving control tasks (decision problems) by building agents that interact with an environment through trial and error and receive rewards (positive or negative) as unique feedback.",
        "The Reward Hypothesis: The central assumption of RL is that all goals can be framed as maximizing the expected cumulative reward (expected return)."
      ],
      table: {
        headers: ["Paradigm", "Feedback Signal", "Data Source", "Goal"],
        rows: [
          ["Supervised Learning", "Ground-truth labels", "Static dataset", "Minimize prediction loss"],
          ["Reinforcement Learning", "Scalar rewards (+ / -)", "Agent-environment loop", "Maximize expected return"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.2 The RL Framework: States, Actions, Rewards & Discounting
  // =========================================================================
  {
    id: "drl-1-2-rl-framework",
    courseId: "deep-rl-course",
    chapterNumber: 1,
    unitCode: "1.2",
    unitTitle: "The RL Loop, Spaces & Discounting",
    hook: "Every RL problem runs on one four-step feedback loop.",
    intuition: "Agent sees state, picks action, gets reward, and lands in next state.",
    builder: "MDPs obey the Markov property and discount future rewards with gamma (0.95–0.99).",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. State S_t", detail: "Agent receives observation or full state" },
        { label: "2. Action A_t", detail: "Policy selects discrete or continuous move" },
        { label: "3. Reward R_{t+1}", detail: "Environment returns scalar feedback" },
        { label: "4. Next State S_{t+1}", detail: "Loop repeats; discount G_t with γ^k" },
      ],
    },
    reference: {
      hfTitle: "1.2 The Reinforcement Learning Framework",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit1/rl-framework",
      cardlets: [
        "The RL Loop & MDP: At each step t, the agent observes S_t, takes action A_t, and the environment transitions to S_{t+1} while emitting reward R_{t+1}. Formally this is a Markov Decision Process (MDP). The Markov Property means the agent needs only the current state S_t—not full history—to decide the next action.",
        "State vs. Observation: A State (s) is a complete world description with no hidden information (e.g. a full Chess board). An Observation (o) is a partial view (e.g. only the nearby screen in Super Mario Bros).",
        "Action Spaces: Discrete spaces have finite actions (Mario: left, right, jump, crouch). Continuous spaces have infinite real-valued actions (self-driving car steering angles like 20.1°, 21.2°).",
        "Discounted Return Formula: G_t = R_{t+1} + γ·R_{t+2} + γ²·R_{t+3} + ... = Σ γ^k · R_{t+k+1}. With γ ∈ [0, 1] (typically 0.95–0.99), near-term predictable rewards weigh more than distant uncertain ones (cheese near the mouse vs. cheese near the cat). Larger γ = long-term focus; smaller γ = short-term focus."
      ],
      table: {
        headers: ["Concept", "Variant A", "Variant B", "Example"],
        rows: [
          ["Environment View", "State s (fully observed)", "Observation o (partial)", "Chess vs. Super Mario Bros"],
          ["Action Space", "Discrete (finite)", "Continuous (infinite)", "4 buttons vs. steering angle"],
          ["Discount γ", "Small γ (e.g. 0.5)", "Large γ (e.g. 0.99)", "Immediate vs. long-horizon reward"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.3 Task Types & Exploration/Exploitation Tradeoff
  // =========================================================================
  {
    id: "drl-1-3-tasks-and-tradeoff",
    courseId: "deep-rl-course",
    chapterNumber: 1,
    unitCode: "1.3",
    unitTitle: "Task Types & Exploration vs. Exploitation",
    hook: "Settling for nearby +1 cheese can hide a +1000 treasure.",
    intuition: "Explore unknown actions for bigger payoffs, or exploit known rewards right now.",
    builder: "RL tasks are either episodic (terminal state) or continuing, both needing exploration balance.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Exploration (Try New Paths)",
      leftSubtitle: "Random actions · risks bad outcomes to find +1000 cheese",
      rightTitle: "Exploitation (Use Known Best)",
      rightSubtitle: "Greedy actions · harvests safe +1 cheese every step",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "1.3 Type of Tasks & Exploration/Exploitation Trade-off",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit1/exp-exp-tradeoff",
      cardlets: [
        "Episodic Tasks: Have a clear start state and terminal end state, creating finite episodes of (S, A, R, S') tuples—for example, a level of Super Mario Bros ending when Mario dies or reaches the flag.",
        "Continuing Tasks: Run indefinitely with no terminal state—such as an automated stock trading agent that operates continuously until manually stopped.",
        "Exploration vs. Exploitation: Exploration tries novel/random actions to gather information about the environment (trying a new restaurant). Exploitation uses existing knowledge to maximize immediate expected return (visiting your favorite restaurant).",
        "The Local Trap: If a mouse only exploits infinite small +1 cheese tiles near the start, it never discovers the +1000 cheese pile deeper in the maze. Every RL algorithm needs an explicit rule (like ε-greedy or stochastic policies) to balance both."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.4 Two Approaches & The "Deep" in Deep RL
  // =========================================================================
  {
    id: "drl-1-4-policy-vs-value-deep",
    courseId: "deep-rl-course",
    chapterNumber: 1,
    unitCode: "1.4",
    unitTitle: "Policy-Based, Value-Based & Deep RL",
    hook: "Train the policy directly, or score states first and pick the best?",
    intuition: "Policy methods learn actions directly; value methods score states; Deep RL uses neural nets.",
    builder: "Approximate π*(s) or V(s)/Q(s,a) with deep neural networks instead of giant tables.",
    stage: {
      kind: "task-picker",
      prompt: "Tap an RL paradigm to inspect how it finds the optimal policy π*:",
      items: [
        { label: "Policy-Based (Deterministic)", output: "Maps state directly to single action: a = π(s)" },
        { label: "Policy-Based (Stochastic)", output: "Outputs action probabilities: π(a|s) = P(A=a|S=s)" },
        { label: "Value-Based", output: "Learns V(s) or Q(s,a), then greedily picks highest value" },
        { label: "Deep RL", output: "Replaces tabular lookups with deep neural network approximators" },
      ],
    },
    reference: {
      hfTitle: "1.4 Two Main Approaches & The 'Deep' in Deep RL",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit1/two-methods",
      cardlets: [
        "The Policy π: The agent's brain—a function mapping the current state to an action (deterministic: a = π(s)) or a probability distribution over actions (stochastic: π(a|s)). Our goal is finding optimal policy π* that maximizes expected return.",
        "Policy-Based Methods: Directly parameterize and optimize π_θ without learning a separate value table. Can output deterministic actions or stochastic probability distributions.",
        "Value-Based Methods: Learn a value function V(s) estimating the expected discounted return from state s (or Q(s,a) for state-action pairs). The policy is implicit: move toward the state/action with the highest value.",
        "Why 'Deep' RL?: Classic Q-Learning stores exact values in a Q-table, which breaks on huge state spaces. Deep RL introduces deep neural networks (e.g., DQN, PPO) to approximate Q-values or policies across high-dimensional inputs like pixels."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.5 Hands-On: Gymnasium & Stable-Baselines3 (LunarLander-v2)
  // =========================================================================
  {
    id: "drl-1-5-hands-on-lunarlander",
    courseId: "deep-rl-course",
    chapterNumber: 1,
    unitCode: "1.5",
    unitTitle: "Hands-On: LunarLander-v2 with SB3",
    hook: "Land a rocket on the Moon in ten lines of Stable-Baselines3.",
    intuition: "Gymnasium runs the Moon physics loop; SB3 PPO learns thrust control to score 200+.",
    builder: "Stack 16 vectorized envs, train PPO('MlpPolicy') for 1M steps, evaluate, and push to Hub.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. make_vec_env", detail: "16 parallel LunarLander-v2 envs, obs (8,), 4 actions" },
        { label: "2. PPO('MlpPolicy')", detail: "gamma=0.999, gae_lambda=0.98, n_steps=1024" },
        { label: "3. model.learn(1M)", detail: "Trains policy + value nets (~200.20 +/- 20.80)" },
        { label: "4. package_to_hub", detail: "Evaluates, records replay.mp4 & uploads model card" },
      ],
    },
    reference: {
      hfTitle: "1.5 Hands-On: Train LunarLander-v2 with Stable-Baselines3",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit1/hands-on",
      cardlets: [
        "Gymnasium API Loop: `gym.make()` builds the environment; `observation, info = env.reset()` starts an episode; `env.step(action)` returns `(observation, reward, terminated, truncated, info)` where `terminated` signals task end (crash/land) and `truncated` signals timeout.",
        "LunarLander-v2 Specs: Observation is an 8-float vector `(x, y, vx, vy, angle, angular_vel, left_leg_contact, right_leg_contact)`. Action space is Discrete(4): `0` nothing, `1` left engine, `2` main engine, `3` right engine. Safe landing gives +100 (crash -100, leg contact +10); >= 200 points solves the task.",
        "Vectorized Training & Policy Choice: `make_vec_env('LunarLander-v2', n_envs=16)` stacks 16 independent environments for diverse parallel rollouts. Use `MlpPolicy` for 1D vector observations (vs. `CnnPolicy` for image frames).",
        "Evaluation & Hub Sharing: Always evaluate on a separate `Monitor`-wrapped env using `evaluate_policy(model, eval_env, n_eval_episodes=10, deterministic=True)`, then call `package_to_hub(...)` from `huggingface_sb3` to record video and publish."
      ],
      codeSnippet: `import gymnasium as gym
from stable_baselines3 import PPO
from stable_baselines3.common.env_util import make_vec_env
from stable_baselines3.common.evaluation import evaluate_policy
from stable_baselines3.common.monitor import Monitor
from huggingface_sb3 import package_to_hub

# 16 parallel environments for faster, more diverse rollouts
env = make_vec_env("LunarLander-v2", n_envs=16)

model = PPO(
    policy="MlpPolicy",
    env=env,
    n_steps=1024,
    batch_size=64,
    n_epochs=4,
    gamma=0.999,
    gae_lambda=0.98,
    ent_coef=0.01,
    verbose=1,
)
model.learn(total_timesteps=1_000_000)
model.save("ppo-LunarLander-v2")

# Evaluate on a fresh Monitor-wrapped environment
eval_env = Monitor(gym.make("LunarLander-v2", render_mode="rgb_array"))
mean_reward, std_reward = evaluate_policy(model, eval_env, n_eval_episodes=10, deterministic=True)
print(f"mean_reward={mean_reward:.2f} +/- {std_reward:.2f}")`,
      summaryOutput: "mean_reward=200.20 +/- 20.80 after 1,000,000 timesteps (solved >= 200)",
      rawOutput: `-----------------------------------------
| rollout/                |             |
|    ep_len_mean          | 284         |
|    ep_rew_mean          | 214         |
| time/                   |             |
|    total_timesteps      | 1000000     |
-----------------------------------------
mean_reward=200.20 +/- 20.80`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.6 Unit 1 Official Quiz (All 8 Questions)
  // =========================================================================
  {
    id: "drl-1-6-quiz",
    courseId: "deep-rl-course",
    chapterNumber: 1,
    unitCode: "1.6",
    unitTitle: "Unit 1 Official Quiz (8 Qs)",
    hook: "Test your grasp of the RL loop, states, tasks, and policies.",
    intuition: "Master states vs. observations, episodic vs. continuing tasks, and value vs. policy methods.",
    builder: "Complete all 8 official Unit 1 checkpoints before diving into tabular Q-Learning.",
    stage: {
      kind: "quiz-preview",
      question: "What is the exact sequence inside one RL loop step?",
      options: [
        { text: "Receive state S_0 -> take action A_0 -> get S_1 and reward R_1", correct: true },
        { text: "Take action A_0 -> receive S_0 -> get action A_1 and reward S_1", correct: false },
        { text: "Receive reward R_0 -> update weights -> sample random state S_1", correct: false },
      ],
      explanation: "At each step t, the agent observes S_t, selects action A_t, and the environment returns next state S_{t+1} and reward R_{t+1}.",
    },
    reference: {
      hfTitle: "1.6 Complete Unit 1 Quiz (All 8 Official Questions)",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit1/quiz",
      cardlets: [
        "All 8 official questions from Unit 1 of the Hugging Face Deep RL Course are included in the Quiz tab with detailed explanations."
      ],
      quizzes: [
        {
          id: "u1-q1",
          question: "1. What is Reinforcement Learning?",
          options: [
            { text: "A framework for solving control tasks by agents learning from environment interactions via trial-and-error and rewards.", correct: true },
            { text: "Training a neural network exclusively on static human-labeled datasets.", correct: false },
            { text: "Clustering unlabeled observations without any feedback signal.", correct: false },
          ],
          explanation: "RL solves decision/control tasks through environment interaction using positive or negative rewards as unique feedback.",
        },
        {
          id: "u1-q2",
          question: "2. Define the RL Loop: At step t, our Agent receives ___ -> takes ___ -> Environment goes to ___ and gives ___.",
          options: [
            { text: "state s_0, action a_0, new state s_1, reward r_1", correct: true },
            { text: "action a_0, state s_0, state s_1, reward r_1", correct: false },
            { text: "state s_0, action a_0, state s_1, action a_1", correct: false },
          ],
          explanation: "The MDP cycle emits (S_0, A_0, R_1, S_1) at each transition.",
        },
        {
          id: "u1-q3",
          question: "3. Which statements accurately distinguish a state from an observation?",
          options: [
            { text: "State = complete world info (Chess); Observation = partial description (Super Mario Bros).", correct: true },
            { text: "State = partial view (Super Mario Bros); Observation = complete board (Chess).", correct: false },
            { text: "State and observation both require hidden opponent cards.", correct: false },
          ],
          explanation: "Chess is fully observable (state s); Super Mario Bros only shows the local viewport (observation o).",
        },
        {
          id: "u1-q4",
          question: "4. What are the two types of Reinforcement Learning tasks?",
          options: [
            { text: "Episodic and Continuing tasks", correct: true },
            { text: "Recursive and Adversarial tasks", correct: false },
            { text: "Supervised and Unsupervised tasks", correct: false },
          ],
          explanation: "Episodic tasks end at a terminal state (e.g., Mario level); continuing tasks run without a terminal state (e.g., stock trading).",
        },
        {
          id: "u1-q5",
          question: "5. What is the exploration/exploitation tradeoff?",
          options: [
            { text: "Balancing trying random/new actions for information (exploration) vs. using known best actions for reward (exploitation).", correct: true },
            { text: "Choosing between GPU and CPU workers during Gymnasium rollouts.", correct: false },
            { text: "Deciding whether to use discrete or continuous action spaces.", correct: false },
          ],
          explanation: "Too much exploitation traps agents in small local rewards; exploration discovers larger delayed rewards.",
        },
        {
          id: "u1-q6",
          question: "6. What is a Policy (π)?",
          options: [
            { text: "The agent's brain—the function mapping a state to an action (or action probability distribution).", correct: true },
            { text: "The reward function hardcoded inside the Gymnasium environment.", correct: false },
            { text: "The replay buffer storing past environment frames.", correct: false },
          ],
          explanation: "Policy π defines the agent's behavior at any given state.",
        },
        {
          id: "u1-q7",
          question: "7. How do value-based methods solve an RL problem?",
          options: [
            { text: "They learn a value function mapping states (or state-action pairs) to expected return and act greedily toward highest values.", correct: true },
            { text: "They bypass value functions entirely and output action probabilities directly.", correct: false },
          ],
          explanation: "Value-based methods (like Q-Learning) derive the policy implicitly by picking actions leading to highest estimated value.",
        },
        {
          id: "u1-q8",
          question: "8. How do policy-based methods work?",
          options: [
            { text: "They directly learn a policy function mapping states to actions or probability distributions over actions.", correct: true },
            { text: "They always require building a tabular Q-table first.", correct: false },
          ],
          explanation: "Policy-based methods parameterize π_θ directly without needing a value table.",
        },
      ],
    },
  },
];
