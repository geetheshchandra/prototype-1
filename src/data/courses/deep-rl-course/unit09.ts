import type { LearningCard } from "../../../types/curriculum";

export const DEEP_RL_BONUS_CARDS: LearningCard[] = [
  // =========================================================================
  // 9.1 Bonus Unit 1: Deep RL with Huggy the Dog
  // =========================================================================
  {
    id: "drl-9-1-bonus-huggy",
    courseId: "deep-rl-course",
    chapterNumber: 9,
    unitCode: "B.1",
    unitTitle: "Bonus 1: Huggy the Dog (ML-Agents)",
    hook: "Train a 3D corgi to fetch sticks and play in your browser.",
    intuition: "Huggy uses leg-joint motor actions and shaped rewards to run without spinning.",
    builder: "Balance orientation bonus, time penalty, rotation penalty, and target reward in ML-Agents.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a Huggy reward signal to see how it shapes fetching behavior:",
      items: [
        { label: "Orientation Bonus", output: "Rewards facing and moving closer toward the stick" },
        { label: "Time Penalty", output: "Small negative per step urges fast stick retrieval" },
        { label: "Rotation Penalty", output: "Stops Huggy from spinning wildly in circles" },
        { label: "Target Reward", output: "Big bonus when reaching the randomly spawned stick" },
      ],
    },
    reference: {
      hfTitle: "Bonus Unit 1: Introduction to Deep RL with Huggy",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unitbonus1/how-huggy-works",
      cardlets: [
        "Huggy Environment: Built by Hugging Face in Unity ML-Agents (based on Unity's Puppo the Corgi). Huggy has no camera pixels—his state contains the stick target position, relative vector to the stick, and leg orientations.",
        "Continuous Motor Control: Actions rotate Huggy's leg joint motors smoothly to walk/run toward randomly spawned sticks across parallel environment copies.",
        "Interactive Browser Play: After training and pushing `Huggy.onnx` to the Hub, you can load your own checkpoint in the Hugging Face Space (`ThomasSimonini/Huggy`) and throw sticks for your trained agent."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 9.2 Bonus Unit 2: Automatic Hyperparameter Tuning with Optuna
  // =========================================================================
  {
    id: "drl-9-2-bonus-optuna",
    courseId: "deep-rl-course",
    chapterNumber: 9,
    unitCode: "B.2",
    unitTitle: "Bonus 2: Hyperparameter Tuning with Optuna",
    hook: "Stop guessing learning rates by hand—let Bayesian search prune losers early.",
    intuition: "Optuna pairs smart TPE sampling with early pruning to tune RL hyperparameters automatically.",
    builder: "Run rl_zoo3.train -optimize with --sampler tpe and --pruner median across n-trials.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Search Space", detail: "Sample lr, gamma, batch_size, buffer_size" },
        { label: "2. TPE Sampler", detail: "Tree-structured Parzen Estimator focuses on winners" },
        { label: "3. Median Pruner", detail: "Halts unpromising trials at intermediate evals" },
        { label: "4. Best Config", detail: "Beats manual LunarLander & Atari baselines" },
      ],
    },
    reference: {
      hfTitle: "Bonus Unit 2: Automatic Hyperparameter Tuning with Optuna",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unitbonus2/optuna",
      cardlets: [
        "Why RL Tuning is Hard: Deep RL algorithms (DQN, PPO, SAC) are notoriously sensitive to `learning_rate`, `batch_size`, `gamma`, `ent_coef`, and `buffer_size`. Hand-tuning wastes GPU hours.",
        "Optuna Architecture (Antonin Raffin / RL Zoo): Define an `objective(trial)` returning mean evaluation reward. Optuna's `TPE` (Tree-structured Parzen Estimator) learns which regions perform best, while `MedianPruner` stops trials underperforming the median at intermediate evaluations.",
        "One-Line CLI in RL Zoo: Pass `-optimize --n-trials 100 --sampler tpe --pruner median` to `rl_zoo3.train`."
      ],
      codeSnippet: `import optuna
from stable_baselines3 import PPO
from stable_baselines3.common.evaluation import evaluate_policy
import gymnasium as gym

def objective(trial: optuna.Trial) -> float:
    lr = trial.suggest_float("learning_rate", 1e-5, 1e-2, log=True)
    gamma = trial.suggest_categorical("gamma", [0.95, 0.98, 0.99, 0.999])
    ent_coef = trial.suggest_float("ent_coef", 1e-5, 0.1, log=True)
    env = gym.make("LunarLander-v2")
    model = PPO("MlpPolicy", env, learning_rate=lr, gamma=gamma, ent_coef=ent_coef)
    model.learn(total_timesteps=100_000)
    mean_reward, _ = evaluate_policy(model, env, n_eval_episodes=10)
    return float(mean_reward)

study = optuna.create_study(direction="maximize", sampler=optuna.samplers.TPESampler(), pruner=optuna.pruners.MedianPruner())
study.optimize(objective, n_trials=20)
# Or via RL Baselines3 Zoo CLI:
# python -m rl_zoo3.train --algo ppo --env LunarLander-v2 -n 100000 -optimize --n-trials 100 --sampler tpe --pruner median`,
      summaryOutput: "Discovers top PPO/DQN hyperparameters automatically and prunes weak runs early",
      rawOutput: `[I 2026-01-10 12:04:11] Trial 7 finished with value: 248.35 and parameters: {'learning_rate': 0.00041, 'gamma': 0.999, 'ent_coef': 0.008}`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 9.3 Bonus Unit 3a: Model-Based RL & Offline vs. Online RL
  // =========================================================================
  {
    id: "drl-9-3-bonus-mbrl-offline",
    courseId: "deep-rl-course",
    chapterNumber: 9,
    unitCode: "B.3a",
    unitTitle: "Bonus 3: Model-Based & Offline RL",
    hook: "Learn a world simulator inside the agent—or train purely from logged data.",
    intuition: "Model-based RL plans ahead via learned dynamics; offline RL learns without live env interaction.",
    builder: "Fit s_{t+1} = f_θ(s_t, a_t) for MPC planning; guard offline RL against counterfactual errors.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Online / Model-Based RL",
      leftSubtitle: "Interacts with env · learns dynamics f_θ(s,a) + MPC planning",
      rightTitle: "Offline RL (Static Dataset)",
      rightSubtitle: "Zero env calls · learns from logged trajectories · counterfactual risk",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "Bonus Unit 3: Model-Based RL & Offline vs. Online RL",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unitbonus3/offline-online",
      cardlets: [
        "Model-Based RL (MBRL): Unlike model-free methods (DQN, PPO), MBRL learns an explicit dynamics model `s_{t+1} = f_θ(s_t, a_t)` (and optionally reward model) from collected `(s_i, a_i, s_{i+1}, r_i)` transitions, then plans actions over a finite horizon using Model Predictive Control (MPC).",
        "Online vs. Offline RL: Online RL collects fresh environment data continuously, which is costly or unsafe on real hardware (and agents exploit simulator bugs). Offline RL trains solely on pre-recorded datasets from prior policies or human demonstrations.",
        "The Counterfactual Queries Problem: Because an offline agent cannot test unseen actions in the real environment, querying out-of-distribution actions (e.g., turning right at an unrecorded intersection) can cause dangerous value extrapolation."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 9.4 Bonus Unit 3b: Decision Transformers, RLHF & Curriculum Learning
  // =========================================================================
  {
    id: "drl-9-4-bonus-dt-rlhf",
    courseId: "deep-rl-course",
    chapterNumber: 9,
    unitCode: "B.3b",
    unitTitle: "Bonus 3: Decision Transformers & RLHF",
    hook: "Turn RL into autoregressive sequence generation conditioned on target return.",
    intuition: "Decision Transformers predict actions from desired returns; RLHF aligns models with human preferences.",
    builder: "Use Transformers' DecisionTransformer for offline trajectories and PPO-based RLHF for LLM alignment.",
    stage: {
      kind: "task-picker",
      prompt: "Tap an advanced RL research frontier from Bonus Unit 3:",
      items: [
        { label: "Decision Transformer", output: "Autoregressive sequence model: (Return-to-go, State, Action)" },
        { label: "RLHF", output: "Human preference labels -> Reward Model -> PPO alignment" },
        { label: "Curriculum Learning", output: "Gradually scale task difficulty so agents generalize" },
        { label: "Reward Reports", output: "Living docs auditing time-varying RL reward choices" },
      ],
    },
    reference: {
      hfTitle: "Bonus Unit 3: Decision Transformers, RLHF & Generalization",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unitbonus3/decision-transformers",
      cardlets: [
        "Decision Transformers (Chen et al., integrated in `transformers`): Reframes offline RL as conditional sequence modeling. Instead of Bellman backups or value functions, an autoregressive Transformer takes `(desired_return_to_go, state, action)` history and generates future actions that achieve that target return.",
        "RLHF (Reinforcement Learning from Human Feedback): Motivates tasks where human preferences cannot be hand-written as an equation (InstructGPT, ChatGPT, Sparrow). Humans rank outputs -> train a learned Reward Model -> optimize the LM policy with PPO or NLPO.",
        "Generalization, LMs in RL & Curriculum Learning: Real-world non-stationarity demands policies that transfer across unseen variations, aided by automatic difficulty curricula, LLM-guided exploration, and Reward Reports for RL accountability."
      ],
      codeSnippet: `from transformers import DecisionTransformerConfig, DecisionTransformerModel
import torch

config = DecisionTransformerConfig(state_dim=17, act_dim=6, hidden_size=128)
model = DecisionTransformerModel(config)

# Conditioned on desired returns_to_go, past states, actions, and timesteps
outputs = model(
    states=torch.zeros(1, 20, 17),
    actions=torch.zeros(1, 20, 6),
    returns_to_go=torch.ones(1, 20, 1) * 5000.0,
    timesteps=torch.arange(20).unsqueeze(0),
)
next_action_pred = outputs.action_preds[:, -1]`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 9.5 Bonus Unit 5: Imitation Learning with Godot RL Agents
  // =========================================================================
  {
    id: "drl-9-5-bonus-godot-imitation",
    courseId: "deep-rl-course",
    chapterNumber: 9,
    unitCode: "B.5",
    unitTitle: "Bonus 5: Godot Imitation Learning (BC + GAIL)",
    hook: "Teach a robot to pull levers, grab keys, and open chests.",
    intuition: "Combine Behavior Cloning pretraining with GAIL adversarial imitation from human demos.",
    builder: "Run sb3_imitation.py with --bc_epochs=100 --gail_timesteps=1.45M and export model.onnx.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Record Demos", detail: "Human plays Godot level -> expert_demos.json" },
        { label: "2. Behavior Cloning", detail: "100 supervised epochs initialize policy quickly" },
        { label: "3. GAIL Stage", detail: "1.45M steps: discriminator rewards human-like play" },
        { label: "4. ONNX Inference", detail: "Export model.onnx into Godot Sync node" },
      ],
    },
    reference: {
      hfTitle: "Bonus Unit 5: Imitation Learning with Godot RL Agents",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unitbonus5/train-our-robot",
      cardlets: [
        "The Godot Mini-Game Task: A robot must pull a lever to raise stairs to room 2, dodge traps/water to collect a key, and return to unlock the treasure chest (+1 per milestone = +3 max; -1 hazard).",
        "Two-Stage Imitation Pipeline (`imitation` + `godot_rl`): Pure RL struggles with sparse multi-room goals. First, record human demonstrations (`expert_demos.json`), run Behavior Cloning (`--bc_epochs=100`) to warm-start the policy from supervised state-action pairs, then refine interactively with GAIL (`--gail_timesteps=1450000`).",
        "GAIL Metric Watchout: During GAIL training, `ep_rew_wrapped_mean` tracks the discriminator's similarity score, whereas `ep_rew_mean` (approaching 3.0) reflects true task completion. Export `model.onnx` for live Godot inference."
      ],
      codeSnippet: `pip install imitation godot-rl

python sb3_imitation.py \\
  --env_path="path_to_ILTutorial_executable" \\
  --bc_epochs=100 \\
  --gail_timesteps=1450000 \\
  --demo_files "path_to_expert_demos.json" \\
  --n_parallel=4 \\
  --speedup=20 \\
  --onnx_export_path=model.onnx \\
  --experiment_name=ILTutorial`,
      summaryOutput: "BC (~5.5m) + GAIL (~41m CPU) reaches ep_rew_mean ~ 3.0 and exports model.onnx",
      rawOutput: `| rollout/              |          |
|    ep_rew_mean        | 2.91     |
|    ep_rew_wrapped_mean| 3.08     |
|    total_timesteps    | 1380000  |
Exported ONNX model to model.onnx`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 9.6 Bonus Units Checkpoint Quiz
  // =========================================================================
  {
    id: "drl-9-6-quiz",
    courseId: "deep-rl-course",
    chapterNumber: 9,
    unitCode: "B.6",
    unitTitle: "Bonus Units Checkpoint Quiz (5 Qs)",
    hook: "Test Optuna tuning, Offline RL, Decision Transformers, and BC + GAIL.",
    intuition: "Confirm how Optuna prunes trials, why counterfactuals challenge offline RL, and how GAIL works.",
    builder: "Five checkpoint questions covering Bonus Units 1, 2, 3, and 5.",
    stage: {
      kind: "quiz-preview",
      question: "What is the main drawback of training strictly from a static Offline RL dataset?",
      options: [
        { text: "Counterfactual queries: the agent cannot safely evaluate actions absent from the dataset", correct: true },
        { text: "Offline RL requires running Unity 3D rendering in real time", correct: false },
      ],
      explanation: "Without live interaction, querying out-of-distribution actions not covered by logged trajectories causes unreliable extrapolation.",
    },
    reference: {
      hfTitle: "Bonus Units Checkpoint Quiz",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unitbonus3/offline-online",
      cardlets: [
        "Covers Bonus Unit 1 (Huggy), Bonus Unit 2 (Optuna), Bonus Unit 3 (MBRL, Offline RL, Decision Transformers, RLHF), and Bonus Unit 5 (Godot Imitation Learning)."
      ],
      quizzes: [
        {
          id: "u9-q1",
          question: "1. In Huggy (Bonus Unit 1), why do we include a rotation penalty in the reward function?",
          options: [
            { text: "To stop Huggy from spinning rapidly in circles instead of running smoothly toward the stick", correct: true },
            { text: "To force Huggy to walk backward at all times", correct: false },
          ],
          explanation: "Combining orientation bonus, time penalty, and rotation penalty yields natural running behavior.",
        },
        {
          id: "u9-q2",
          question: "2. How do Optuna's TPE Sampler and MedianPruner speed up RL tuning?",
          options: [
            { text: "TPE focuses on promising hyperparameter regions while MedianPruner stops underperforming trials early", correct: true },
            { text: "They brute-force every grid combination to completion without stopping", correct: false },
          ],
          explanation: "Bayesian TPE sampling plus early pruning avoids wasting compute on poor configurations.",
        },
        {
          id: "u9-q3",
          question: "3. What is the counterfactual queries problem in Offline RL?",
          options: [
            { text: "Evaluating actions that never appeared in the static logged dataset leads to extrapolation errors", correct: true },
            { text: "The replay buffer overflows after 100 episodes", correct: false },
          ],
          explanation: "Offline RL has no simulator to test novel actions not represented in the offline data.",
        },
        {
          id: "u9-q4",
          question: "4. How does a Decision Transformer solve RL without Bellman backups?",
          options: [
            { text: "Models trajectories autoregressively, conditioning on desired return-to-go, past states, and actions", correct: true },
            { text: "Builds a tabular Q-table over continuous robotics joints", correct: false },
          ],
          explanation: "Decision Transformers treat RL as conditional sequence modeling rather than value estimation.",
        },
        {
          id: "u9-q5",
          question: "5. Why does Bonus Unit 5 run Behavior Cloning (BC) before GAIL in Godot?",
          options: [
            { text: "BC quickly warm-starts the policy from expert demos before GAIL refines it via adversarial interaction", correct: true },
            { text: "BC exports ONNX files while GAIL only records keyboard inputs", correct: false },
          ],
          explanation: "Pretraining with supervised BC gives GAIL a strong starting policy, cutting training time to solve sparse multi-room goals.",
        },
      ],
    },
  },
];
