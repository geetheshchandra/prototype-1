import type { LearningCard } from "../../../types/curriculum";

export const DEEP_RL_UNIT_08_CARDS: LearningCard[] = [
  // =========================================================================
  // 8.1 The Intuition Behind PPO
  // =========================================================================
  {
    id: "drl-8-1-ppo-intuition",
    courseId: "deep-rl-course",
    chapterNumber: 8,
    unitCode: "8.1",
    unitTitle: "The Intuition Behind PPO",
    hook: "One oversized policy step can knock your agent off a performance cliff.",
    intuition: "Proximal Policy Optimization keeps new policies close to old ones for stable learning.",
    builder: "Clip probability ratio r_t(θ) inside [1-ε, 1+ε] instead of TRPO's costly KL constraint.",
    stage: {
      kind: "compare-pair",
      leftTitle: "TRPO (KL Constraint)",
      leftSubtitle: "External KL-divergence constraint · complex & compute-heavy",
      rightTitle: "PPO (Clipped Surrogate)",
      rightSubtitle: "Clips ratio in [1-ε, 1+ε] directly in loss · simple & fast",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "8.1 The Intuition Behind Proximal Policy Optimization (PPO)",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit8/intuition-behind-ppo",
      cardlets: [
        "Why Step Size Matters: In policy gradients, too small a learning step makes training crawl; too large a step pushes the agent off a performance cliff into a terrible policy from which it struggles to recover.",
        "TRPO vs. PPO: Trust Region Policy Optimization (TRPO) enforces a hard KL-divergence constraint outside the objective, requiring expensive second-order optimization. PPO achieves similar stability with a simple first-order clipped objective.",
        "Core PPO Idea: Keep the updated policy proximal (close) to the old policy by bounding the probability ratio `r_t(θ) = π_θ(a_t|s_t) / π_{θ_old}(a_t|s_t)` inside `[1 - ε, 1 + ε]` (typically `ε = 0.2`, i.e., `[0.8, 1.2]`)."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 8.2 Clipped Surrogate Objective Function
  // =========================================================================
  {
    id: "drl-8-2-clipped-surrogate",
    courseId: "deep-rl-course",
    chapterNumber: 8,
    unitCode: "8.2",
    unitTitle: "The Clipped Surrogate Objective",
    hook: "How does taking a minimum over two terms guard against greedy updates?",
    intuition: "PPO compares unclipped and clipped ratio objectives and takes the pessimistic lower bound.",
    builder: "L^CLIP(θ) = E[min(r_t(θ)·A_t, clip(r_t(θ), 1-ε, 1+ε)·A_t)] removes excessive incentives.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Ratio r_t(θ)", detail: "π_θ(a_t|s_t) / π_old(a_t|s_t) (>1 more likely)" },
        { label: "2. Unclipped Term", detail: "r_t(θ) · Â_t (standard policy gradient)" },
        { label: "3. Clipped Term", detail: "clip(r_t(θ), 1-ε, 1+ε) · Â_t (ε = 0.2)" },
        { label: "4. Pessimistic Min", detail: "min(unclipped, clipped) caps step reward" },
      ],
    },
    reference: {
      hfTitle: "8.2 Introducing the Clipped Surrogate Objective Function",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit8/clipped-surrogate-objective",
      cardlets: [
        "Probability Ratio `r_t(θ)`: `π_θ(a_t|s_t) / π_{θ_old}(a_t|s_t)`. If `r_t(θ) > 1`, the current policy assigns higher probability to `a_t` than the old policy; if `0 < r_t(θ) < 1`, it assigns lower probability.",
        "Clipped Surrogate Formula: `L^{CLIP}(θ) = E_t[ min( r_t(θ)·Â_t, clip(r_t(θ), 1-ε, 1+ε)·Â_t ) ]`.",
        "Why `min(...)`?: Taking the minimum produces a pessimistic lower bound on policy improvement—allowing updates inside `[1-ε, 1+ε]` or updates moving back toward the trust region, while flattening excessive excursions."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 8.3 Visualizing the 6 Clipping Cases & Combined PPO Loss
  // =========================================================================
  {
    id: "drl-8-3-visualize-clipping",
    courseId: "deep-rl-course",
    chapterNumber: 8,
    unitCode: "8.3",
    unitTitle: "Visualizing the 6 Cases & Full PPO Loss",
    hook: "When clipping wins the min, its derivative drops cleanly to zero.",
    intuition: "PPO skips weight updates whenever an advantage pushes the ratio further outside [0.8, 1.2].",
    builder: "Full Actor-Critic PPO loss combines Clipped Surrogate, Value Loss, and Entropy Bonus.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a ratio + advantage regime to see whether PPO updates weights:",
      items: [
        { label: "Cases 1–2: Inside [1-ε, 1+ε]", output: "Unclipped wins -> normal update up (A>0) or down (A<0)" },
        { label: "Case 3: r < 1-ε, A > 0", output: "Unclipped is smaller -> updates to pull ratio back up" },
        { label: "Case 4: r < 1-ε, A < 0", output: "Clipped (1-ε)A wins -> flat slope, gradient = 0 (skip)" },
        { label: "Case 5: r > 1+ε, A > 0", output: "Clipped (1+ε)A wins -> flat slope, gradient = 0 (no greed)" },
      ],
    },
    reference: {
      hfTitle: "8.3 Visualizing the 6 Cases & Full Actor-Critic PPO Loss",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit8/visualize",
      cardlets: [
        "Six Clipping Regimes (Daniel Bick breakdown): Cases 1 & 2 (`1-ε <= r <= 1+ε`) apply normal gradient updates. Case 3 (`r < 1-ε, A > 0`) and Case 6 (`r > 1+ε, A < 0`) pull the ratio BACK toward `[1-ε, 1+ε]`. Case 4 (`r < 1-ε, A < 0`) and Case 5 (`r > 1+ε, A > 0`) select the constant clipped term `(1±ε)·A`, whose derivative w.r.t. θ is `0`—halting further drift!",
        "Combined PPO Actor-Critic Objective: `L_t^{CLIP+VF+S}(θ) = E_t[ L_t^{CLIP}(θ) - c_1·L_t^{VF}(θ) + c_2·S[π_θ](s_t) ]` (minimized as `-pg_loss + vf_coef * v_loss - ent_coef * entropy_loss`).",
        "Three Terms Working Together: Clipped Surrogate stabilizes policy updates, Value Function MSE loss trains the Critic baseline, and Entropy bonus `S[π_θ]` prevents premature deterministic collapse."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 8.4 Hands-On Part 1: PPO from Scratch with CleanRL (LunarLander-v2)
  // =========================================================================
  {
    id: "drl-8-4-hands-on-cleanrl",
    courseId: "deep-rl-course",
    chapterNumber: 8,
    unitCode: "8.4",
    unitTitle: "Hands-On: CleanRL PPO in PyTorch",
    hook: "Implement all 13 PPO tricks in one clean, single-file PyTorch script.",
    intuition: "CleanRL pairs orthogonal init, GAE advantages, normalized minibatches, and clipped value loss.",
    builder: "Train single-file ppo.py on LunarLander-v2 with SyncVectorEnv, GAE(λ=0.95), and Hub upload.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Agent Network", detail: "Orthogonal init (critic std=1.0, actor std=0.01)" },
        { label: "2. Vector Rollout", detail: "Collect num_steps=128 across 4 SyncVectorEnv" },
        { label: "3. GAE(γ, λ)", detail: "δ_t = r + γV(s') - V(s); recursive lastgaelam" },
        { label: "4. K-Epoch Minibatch", detail: "Norm adv, max(-A·r, -A·clamp(r)), clip v_loss" },
      ],
    },
    reference: {
      hfTitle: "8.4 Hands-On Part 1: PPO from Scratch with CleanRL (LunarLander-v2)",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit8/hands-on-cleanrl",
      cardlets: [
        "CleanRL Philosophy: Single-file, transparent PyTorch implementations avoiding deep class hierarchies so every implementation detail (orthogonal initialization, learning rate annealing, GAE, advantage normalization, clipped value loss, gradient norm clipping `0.5`) is visible.",
        "Core PPO Tricks: Critic outputs use `std=1.0` while Actor final layer uses `std=0.01` so initial action probabilities start nearly uniform. Advantages use Generalized Advantage Estimation (`gae_lambda=0.95`), then minibatch-level normalization.",
        "Sign Convention in PyTorch: Minimizing `pg_loss = torch.max(-mb_advantages * ratio, -mb_advantages * torch.clamp(ratio, 1-clip, 1+clip)).mean()` equals maximizing `min(A*r, A*clip(r))`."
      ],
      codeSnippet: `# CleanRL PPO core update step (PyTorch)
_, newlogprob, entropy, newvalue = agent.get_action_and_value(
    b_obs[mb_inds], b_actions.long()[mb_inds]
)
logratio = newlogprob - b_logprobs[mb_inds]
ratio = logratio.exp()

mb_adv = b_advantages[mb_inds]
mb_adv = (mb_adv - mb_adv.mean()) / (mb_adv.std() + 1e-8)

# Clipped policy surrogate loss (negated for minimization)
pg_loss1 = -mb_adv * ratio
pg_loss2 = -mb_adv * torch.clamp(ratio, 1 - clip_coef, 1 + clip_coef)
pg_loss = torch.max(pg_loss1, pg_loss2).mean()

# Clipped value loss + entropy bonus
v_loss_unclipped = (newvalue.view(-1) - b_returns[mb_inds]) ** 2
v_clipped = b_values[mb_inds] + torch.clamp(
    newvalue.view(-1) - b_values[mb_inds], -clip_coef, clip_coef
)
v_loss = 0.5 * torch.max(v_loss_unclipped, (v_clipped - b_returns[mb_inds]) ** 2).mean()
loss = pg_loss - ent_coef * entropy.mean() + vf_coef * v_loss`,
      summaryOutput: "Trains LunarLander-v2 from scratch and logs approx_kl, clipfrac, explained_variance",
      rawOutput: `global_step=48128, episodic_return=212.45
SPS: 1420`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 8.5 Hands-On Part 2: Asynchronous PPO with Sample Factory & ViZDoom
  // =========================================================================
  {
    id: "drl-8-5-sample-factory-vizdoom",
    courseId: "deep-rl-course",
    chapterNumber: 8,
    unitCode: "8.5",
    unitTitle: "Part 2: Sample Factory & ViZDoom",
    hook: "Scale PPO to 100,000 steps per second in 3D Doom from pixels.",
    intuition: "Sample Factory splits rollout, inference, and learner workers over shared memory.",
    builder: "Train Encoder-Core-Decoder PPO on doom_health_gathering_supreme to survive acidic floors.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Rollout Workers", detail: "Run ViZDoom at up to 7000 fps; write shared RAM" },
        { label: "2. Inference Workers", detail: "Batch GPU forward passes -> return actions" },
        { label: "3. Learner Worker", detail: "Consumes k-step trajectories -> updates PPO" },
        { label: "4. ViZDoom Survival", detail: "Collect medkits (score >= 5 on Health Gathering)" },
      ],
    },
    reference: {
      hfTitle: "8.5 Hands-On Part 2: Asynchronous PPO with Sample Factory & ViZDoom",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit8/hands-on-sf",
      cardlets: [
        "Sample Factory Architecture: Asynchronous/synchronous high-throughput PPO library (Linux/macOS) reaching 100k+ interactions/sec by decoupling Rollout Workers, Inference Workers, and Learner Worker over shared memory.",
        "Three-Part Actor-Critic Model: `Encoder` (CNN/MLP mapping pixels/vectors to embeddings), `Core` (integrates vectors + optional LSTM/GRU memory), and `Decoder` (outputs policy & value heads).",
        "ViZDoom `doom_health_gathering_supreme`: Agent spawns on an acidic green floor losing health periodically, given only `+1` living reward and `-100` death penalty. From raw pixels alone, PPO discovers medkit collection (certification target >= 5)."
      ],
      codeSnippet: `from sample_factory.cfg.arguments import parse_full_cfg, parse_sf_args
from sample_factory.train import run_rl
from sf_examples.vizdoom.doom.doom_params import add_doom_env_args, doom_override_defaults

# Register ViZDoom envs/encoders, then launch async PPO
argv = [
    "--env=doom_health_gathering_supreme",
    "--train_for_env_steps=2000000",
    "--algo=APPO",
    "--with_wandb=False",
]
parser, _ = parse_sf_args(argv=argv)
add_doom_env_args(parser)
doom_override_defaults(parser)
cfg = parse_full_cfg(parser, argv)
status = run_rl(cfg)`,
      summaryOutput: "Asynchronous PPO trains ViZDoom Health Gathering Supreme from pixels (target >= 5)",
      rawOutput: `[INFO] Env: doom_health_gathering_supreme | Throughput: 12450 FPS | avg_reward: 14.80`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 8.6 Unit 8 Checkpoint Quiz
  // =========================================================================
  {
    id: "drl-8-6-quiz",
    courseId: "deep-rl-course",
    chapterNumber: 8,
    unitCode: "8.6",
    unitTitle: "Unit 8 PPO Checkpoint Quiz (5 Qs)",
    hook: "Verify PPO clipping math, zero-gradient cases, GAE, and Sample Factory.",
    intuition: "Confirm when PPO clips gradients to zero and how asynchronous workers scale throughput.",
    builder: "Five Unit 8 PPO theory, CleanRL, and Sample Factory mastery questions.",
    stage: {
      kind: "quiz-preview",
      question: "When r_t(θ) > 1 + ε and Advantage A_t > 0, what is PPO's policy gradient?",
      options: [
        { text: "Zero—the constant clipped term (1 + ε)·A_t wins the min, halting greediness", correct: true },
        { text: "Doubled—to accelerate positive reinforcement further", correct: false },
      ],
      explanation: "Because the current policy already raised action probability beyond 1 + ε, `min` picks `(1+ε)·A_t` whose derivative w.r.t. θ is 0.",
    },
    reference: {
      hfTitle: "8.6 Unit 8 PPO & Sample Factory Checkpoint Quiz",
      hfUrl: "https://huggingface.co/learn/deep-rl-course/unit8/visualize",
      cardlets: [
        "Tests core Unit 8 theory and implementation details across CleanRL PPO and Sample Factory."
      ],
      quizzes: [
        {
          id: "u8-q1",
          question: "1. What problem does PPO solve compared to vanilla policy gradient?",
          options: [
            { text: "Prevents destructively large policy updates while avoiding TRPO's expensive KL constraint", correct: true },
            { text: "Replaces neural networks with tabular Q-learning", correct: false },
          ],
          explanation: "PPO keeps updates proximal to the old policy via a cheap first-order clipped ratio objective.",
        },
        {
          id: "u8-q2",
          question: "2. What does `r_t(θ) > 1` mean in PPO?",
          options: [
            { text: "Action a_t is more likely under the current policy π_θ than under the old policy π_{θ_old}", correct: true },
            { text: "The episode return exceeded 1.0", correct: false },
          ],
          explanation: "`r_t(θ) = π_θ(a_t|s_t) / π_{θ_old}(a_t|s_t)`, so >1 means the action probability increased.",
        },
        {
          id: "u8-q3",
          question: "3. If `r_t(θ) > 1 + ε` and `Â_t < 0` (Case 6), does PPO still update the weights?",
          options: [
            { text: "Yes—unclipped r_t(θ)·Â_t is smaller (more negative), pulling the ratio back toward [1-ε, 1+ε]", correct: true },
            { text: "No—all ratios outside [1-ε, 1+ε] always produce zero gradient", correct: false },
          ],
          explanation: "When A < 0 and r > 1+ε, decreasing r reduces the mistake and moves back into the trust region, so unclipped wins `min`.",
        },
        {
          id: "u8-q4",
          question: "4. Why does CleanRL initialize the Actor output layer with `std=0.01`?",
          options: [
            { text: "So initial action probabilities start nearly uniform across actions", correct: true },
            { text: "To prevent gradients from flowing into the Critic network", correct: false },
          ],
          explanation: "Small output weights produce near-zero logits initially, maximizing early exploration entropy.",
        },
        {
          id: "u8-q5",
          question: "5. How does Sample Factory achieve 100k+ interactions/sec?",
          options: [
            { text: "Decoupling Rollout, Inference, and Learner workers communicating via shared memory", correct: true },
            { text: "Running single-threaded synchronous Python loops without GPUs", correct: false },
          ],
          explanation: "Asynchronous worker separation with zero-copy shared memory eliminates IPC bottlenecks.",
        },
      ],
    },
  },
];
