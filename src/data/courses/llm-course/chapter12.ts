import type { LearningCard } from "../../../types/curriculum";

export const LLM_CHAPTER_12_CARDS: LearningCard[] = [
  // =========================================================================
  // 12.1 Introduction: Open R1 for Students
  // =========================================================================
  {
    id: "llm-12-1-intro",
    courseId: "llm-course",
    chapterNumber: 12,
    unitCode: "12.1",
    unitTitle: "Open R1 & Reasoning Models",
    hook: "How do you train an LLM to think before it answers?",
    intuition: "Reinforcement learning trains models to emit structured <think> reasoning before final answers.",
    builder: "Open R1 pairs verifiable rewards (RLVR) and GRPO in TRL and Unsloth.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Input Problem", detail: "'3 apples + 2 oranges = ?'" },
        { label: "2. <think> Trace", detail: "Model reasons step-by-step inside XML tags" },
        { label: "3. Final Answer", detail: "'5' separated cleanly for verification" },
        { label: "4. RL Reward (GRPO)", detail: "Reinforces accurate, well-formatted traces" },
      ],
    },
    reference: {
      hfTitle: "12.1 Open R1 for Students — Building Reasoning Models",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter12/1",
      cardlets: [
        "Standard LLMs excel at fluent generation but struggle on multi-step math, logic puzzles, and complex reasoning.",
        "**Open R1** is Hugging Face's open-source community initiative reproducing DeepSeek-R1: using reinforcement learning so LLMs learn to generate explicit `<think>...</think>` reasoning traces before emitting the final answer.",
        "Chapter roadmap: (1) RL fundamentals & RLHF vs PPO/DPO/GRPO, (2) The DeepSeek-R1 paper & 'Aha Moment', (3) Mathematical internals of GRPO from DeepSeekMath, (4) Implementing GRPO in `trl` (`GRPOTrainer`), (5) Practical GRPO + LoRA on SmolLM, and (6) Reasoning GRPO with Unsloth on GSM8K."
      ],
      rawOutput: `<think>I need to add the number of apples and oranges to get the total number of pieces of fruit.</think>
5`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 12.2 Reinforcement Learning on LLMs
  // =========================================================================
  {
    id: "llm-12-2-rl-llms",
    courseId: "llm-course",
    chapterNumber: 12,
    unitCode: "12.2",
    unitTitle: "Reinforcement Learning, RLHF & GRPO",
    hook: "Next-token prediction teaches fluency—reinforcement learning teaches judgment.",
    intuition: "An LLM agent updates its policy through trial-and-error scalar rewards from an environment.",
    builder: "Compare PPO (critic), DPO (preference pairs), and GRPO (group verifiable rewards).",
    stage: {
      kind: "task-picker",
      prompt: "Tap an RL component or alignment algorithm to inspect how it works:",
      items: [
        { label: "5 RL Primitives", output: "Agent (LLM) · Environment · Action (tokens) · Reward · Policy" },
        { label: "RLHF Pipeline", output: "Human preference pairs -> Reward Model -> RL policy update" },
        { label: "PPO vs DPO", output: "PPO needs separate critic/RM; DPO classifies chosen vs rejected" },
        { label: "GRPO (RLVR)", output: "Compares groups of completions using any verifiable reward fn" },
      ],
    },
    reference: {
      hfTitle: "12.2 Introduction to Reinforcement Learning & GRPO + Quiz",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter12/2",
      cardlets: [
        "Five RL building blocks: **Agent** (the LLM), **Environment** (users or simulated grader), **Action** (generating tokens/responses), **Reward** (numerical score—positive treat or negative penalty), and **Policy** (strategy mapping prompts to actions).",
        "Five-step RL cycle: Observation -> Action -> Feedback (Reward) -> Learning (Policy update) -> Iteration.",
        "Why RL after pretraining & SFT? Pretraining teaches grammar/facts and SFT teaches formatting, but RL aligns models to be **Helpful, Harmless, and Honest** and lets them optimize verifiable correctness (RLVR).",
        "**GRPO vs PPO vs DPO**: PPO needs a separate critic/reward model; DPO needs static chosen/rejected pairs; **GRPO** generates a group of completions per prompt and scores them with *any* reward model or rule-based verifier (e.g., math solver, length check, factual check) for more stable gradients.",
        "Includes all 5 official Section 12.2 RL quiz questions below."
      ],
      table: {
        headers: ["Method", "Reward Source", "Needs Preference Pairs?", "Needs Separate Critic?"],
        rows: [
          ["PPO", "Learned Reward Model", "Yes (for RM)", "Yes (Value/Critic model)"],
          ["DPO", "Implicit (Classification)", "Yes (chosen vs rejected)", "No"],
          ["GRPO", "Any reward model or verifiable function (RLVR)", "No", "No (uses group mean/std)"],
        ],
      },
      quizzes: [
        {
          id: "ch12-rl-q1",
          question: "1. What are the key components of Reinforcement Learning?",
          options: [
            { text: "Agent, Environment, Action, Reward, and Policy", correct: true },
            { text: "Model, Data, Loss Function, and Optimizer", correct: false },
            { text: "Input, Output, and Hidden Layers", correct: false },
          ],
          explanation: "These five primitives define every reinforcement learning loop.",
        },
        {
          id: "ch12-rl-q2",
          question: "2. What is the main advantage of RLHF for training language models?",
          options: [
            { text: "It helps align models with human preferences and values", correct: true },
            { text: "It makes models generate text faster", correct: false },
            { text: "It reduces the model's memory usage", correct: false },
          ],
          explanation: "RLHF guides models toward helpful, harmless, and human-aligned responses.",
        },
        {
          id: "ch12-rl-q3",
          question: "3. In the context of RL for LLMs, what represents an 'action'?",
          options: [
            { text: "Generating words or choosing responses in a conversation", correct: true },
            { text: "Updating model weights", correct: false },
            { text: "Processing input tokens", correct: false },
          ],
          explanation: "Each token or response generated by the LLM policy is an action in the environment.",
        },
        {
          id: "ch12-rl-q4",
          question: "4. What is the role of the reward in RL training of language models?",
          options: [
            { text: "To provide feedback on how well the model's responses align with desired behavior", correct: true },
            { text: "To measure the model's vocabulary size", correct: false },
            { text: "To determine the model's training speed", correct: false },
          ],
          explanation: "Rewards tell the policy which generations should be reinforced or suppressed.",
        },
        {
          id: "ch12-rl-q5",
          question: "5. What is a reward in the context of RL for LLMs?",
          options: [
            { text: "A numerical score that measures the quality of a response", correct: true },
            { text: "A function that generates responses", correct: false },
            { text: "A model that evaluates the quality of responses", correct: false },
          ],
          explanation: "The reward is the scalar number returned by the reward model or verifier function.",
        },
      ],
    },
  },

  // =========================================================================
  // 12.3 The Aha Moment in the DeepSeek-R1 Paper
  // =========================================================================
  {
    id: "llm-12-3a-deepseek-r1",
    courseId: "llm-course",
    chapterNumber: 12,
    unitCode: "12.3a",
    unitTitle: "DeepSeek-R1 Paper & The 'Aha Moment'",
    hook: "Pure RL sparked unscripted self-correction inside DeepSeek-R1-Zero.",
    intuition: "R1-Zero proved pure RL builds reasoning; R1 added cold-start SFT for clean readability.",
    builder: "Four phases: Cold Start SFT -> Reasoning RLVR -> Rejection Sampling -> Diverse RL.",
    stage: {
      kind: "compare-pair",
      leftTitle: "DeepSeek-R1-Zero (Pure RL)",
      leftSubtitle: "No SFT · 71.0% AIME · emergent Aha Moment · messy style",
      rightTitle: "DeepSeek-R1 (Multi-Phase)",
      rightSubtitle: "Cold Start + RLVR + SFT · 79.8% AIME · 97.3% MATH-500",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "12.3 Understanding the DeepSeek-R1 Paper & Official Quiz",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter12/3",
      cardlets: [
        "**The 'Aha Moment'**: during pure RL training (`DeepSeek-R1-Zero`), the model spontaneously learned to pause, recognize mistakes, self-correct (`Wait... let me re-evaluate`), and explain why—without ever being supervised on self-correction traces.",
        "**Four-Phase DeepSeek-R1 Pipeline**: (1) **Cold Start**: SFT `DeepSeek-V3-Base` on thousands of high-quality readable R1-Zero samples, (2) **Reasoning RL (RLVR)**: rule-based verifiable rewards on math, coding, science, and logic (no reward model needed!), (3) **Rejection Sampling**: `DeepSeek-V3` filters quality completions across general tasks for SFT, (4) **Diverse RL**: hybrid rule-based + LLM-feedback rewards for broad alignment.",
        "**Distillation & Benchmarks**: DeepSeek-R1 scores `79.8%` AIME 2024, `97.3%` MATH-500, `2029` Codeforces, `90.8%` MMLU, `71.5%` GPQA Diamond, and distills strong reasoning down to `1.5B–70B` models (`7B` hits `55.5%` AIME; `70B` hits `94.5%` MATH-500).",
        "**GRPO Limitations**: higher generation cost (`4–16` completions per prompt), group batching complexity, sensitivity to reward-hacking, group-size tradeoffs, and KL penalty tuning.",
        "Includes all 5 official Section 12.3 quiz questions below."
      ],
      table: {
        headers: ["Feature", "DeepSeek-R1-Zero", "DeepSeek-R1"],
        rows: [
          ["Training Approach", "Pure RL (GRPO)", "Multi-phase (Cold-Start SFT + RL + Rejection Sampling)"],
          ["Reasoning", "Emergent ('Aha Moment')", "Enhanced + structured"],
          ["AIME 2024", "71.0%", "79.8%"],
          ["Readability", "Language mixing / rough formatting", "Clean, consistent language & structure"],
        ],
      },
      codeSnippet: `# Conceptual GRPO Algorithm (from DeepSeek-R1 section)
# Input: initial_policy, reward_function, training_prompts, group_size (4-16)
# 1. Snapshot reference_policy = initial_policy
# 2. For each prompt:
#    a. Generate group_size completions using initial_policy
#    b. Compute rewards with reward_function (verifiable rule or model)
#    c. Group relative advantage: A_i = (r_i - mean(rewards)) / std(rewards)
#    d. Maximize clipped ratio - kl_weight * KL(initial_policy || reference_policy)`,
      quizzes: [
        {
          id: "ch12-r1-q1",
          question: "1. What is the main innovation of the DeepSeek-R1 paper?",
          options: [
            { text: "The GRPO algorithm enabling RL learning with verifiable functions or preference signals without a separate critic/reward model", correct: true },
            { text: "Using more GPUs for training than any previous model", correct: false },
            { text: "Creating a larger language model than existing ones", correct: false },
          ],
          explanation: "GRPO eliminates the separate value/critic model and learns directly from group-normalized rewards.",
        },
        {
          id: "ch12-r1-q2",
          question: "2. What are the four phases of the DeepSeek-R1 training process?",
          options: [
            { text: "Cold Start, Reasoning RL, Rejection Sampling, and Diverse RL", correct: true },
            { text: "Pre-training, Fine-tuning, Testing, and Deployment", correct: false },
            { text: "Data Collection, Model Training, Evaluation, and Optimization", correct: false },
          ],
          explanation: "DeepSeek-R1 alternates Cold Start SFT -> Reasoning RL -> Rejection Sampling SFT -> Diverse RL.",
        },
        {
          id: "ch12-r1-q3",
          question: "3. What is the 'Aha Moment' phenomenon in R1-Zero's training?",
          options: [
            { text: "A process where the model recognizes errors, self-corrects, and explains its corrections", correct: true },
            { text: "The point where the model reaches human-level performance", correct: false },
            { text: "When the model completes its training process", correct: false },
          ],
          explanation: "Self-reflection and backtracking emerged naturally purely from reinforcement learning.",
        },
        {
          id: "ch12-r1-q4",
          question: "4. How does GRPO's group formation work?",
          options: [
            { text: "It generates multiple solutions (4–16) for the same problem and evaluates them together", correct: true },
            { text: "It combines multiple models into one ensemble", correct: false },
            { text: "It splits the training data into different groups", correct: false },
          ],
          explanation: "Generating G completions per prompt lets GRPO grade outputs relative to their group.",
        },
        {
          id: "ch12-r1-q5",
          question: "5. What is the key difference between DeepSeek-R1-Zero and DeepSeek-R1?",
          options: [
            { text: "R1-Zero uses pure RL while R1 combines RL with supervised fine-tuning", correct: true },
            { text: "R1-Zero is smaller than R1", correct: false },
            { text: "R1-Zero was trained on less data", correct: false },
          ],
          explanation: "Adding Cold Start SFT and Rejection Sampling SFT fixed R1-Zero's readability while lifting AIME from 71.0% to 79.8%.",
        },
      ],
    },
  },

  // =========================================================================
  // 12.3b Advanced Understanding of GRPO in DeepSeekMath
  // =========================================================================
  {
    id: "llm-12-3b-grpo-math",
    courseId: "llm-course",
    chapterNumber: 12,
    unitCode: "12.3b",
    unitTitle: "GRPO Internals: Advantage, Clipping & KL",
    hook: "Grade completions on a curve—and drop the expensive Critic model.",
    intuition: "GRPO normalizes rewards within each group, clips policy ratios, and anchors via KL.",
    builder: "Compute A_i = (r_i - mean)/std, clamp ratio to [1-eps, 1+eps], add beta*KL.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Group Sample (G=8)", detail: "2+2*6 -> {14 (ok), 16 (bad), 10 (bad)...}" },
        { label: "2. Group Advantage A_i", detail: "Correct: +0.94 · Wrong: -0.94 (z-score)" },
        { label: "3. Clipped Ratio", detail: "Clamp pi_theta / pi_old to [0.8, 1.2] (eps=0.2)" },
        { label: "4. KL Penalty (beta=0.04)", detail: "Stops policy drifting into gibberish" },
      ],
    },
    reference: {
      hfTitle: "12.3b Advanced Understanding of GRPO in DeepSeekMath",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter12/3b",
      cardlets: [
        "**Critic-free savings**: PPO trains a separate Value (Critic) network of equal size to estimate baselines. GRPO replaces the Critic by sampling `G` outputs `{o_1 ... o_G}` per prompt `q` and computing the **group-relative advantage**: `A_i = (r_i - mean(r)) / std(r)`.",
        "**Worked example** (`2 + 2 * 6 = 14`, `G = 8`, 4 correct with reward `1`, 4 wrong with reward `0`): `mean = 0.5`, `std = 0.53`, so `A_correct = +0.94` (boost probability) and `A_wrong = -0.94` (suppress probability).",
        "**Clipped Policy Objective**: clamps probability ratio `pi_theta(o_i|q) / pi_old(o_i|q)` to `[1 - eps, 1 + eps]` (with `eps = 0.2 -> [0.8, 1.2]`) and takes `min(ratio * A_i, clip * A_i)` so single gradient steps never destabilize the policy.",
        "**KL Divergence Penalty** (`beta * D_KL(pi_theta || pi_ref)`, `beta = 0.04` in DeepSeekMath): high `beta` keeps updates conservative near `pi_ref`; low `beta` speeds exploration but risks reward hacking and incoherent outputs."
      ],
      codeSnippet: `import torch
import torch.nn.functional as F

# 2 prompts, G=4 generations per prompt -> 8 total rewards
rewards = torch.tensor([1, 0, 0, 1, 0, 0, 1, 1], dtype=torch.float32)
num_generations = 4

rewards_grouped = rewards.view(-1, num_generations)
mean_r = rewards_grouped.mean(dim=1).repeat_interleave(num_generations, dim=0)
std_r = rewards_grouped.std(dim=1).repeat_interleave(num_generations, dim=0)

# Group-relative advantages reshaped to (B*G, 1) to match token logits
advantages = ((rewards - mean_r) / (std_r + 1e-8)).unsqueeze(1)

# Clipped GRPO policy loss + KL penalty
ratio = torch.exp(new_per_token_logps - per_token_logps)
eps, beta = 0.2, 0.04
pg_loss1 = -advantages * ratio
pg_loss2 = -advantages * torch.clamp(ratio, 1.0 - eps, 1.0 + eps)
per_token_loss = torch.max(pg_loss1, pg_loss2) + beta * per_token_kl`,
      summaryOutput: "Advantages: [+0.8659, -0.8660, -0.8660, +0.8659, ...]",
      rawOutput: `Grouped Rewards: tensor([[1., 0., 0., 1.], [0., 0., 1., 1.]])
Mean per group: tensor([0.5000, 0.5000]) | Std per group: tensor([0.5774, 0.5774])
Advantages: tensor([[ 0.8659], [-0.8660], [-0.8660], [ 0.8659], [-0.8660], [-0.8660], [ 0.8659], [ 0.8659]])`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 12.4 Implementing GRPO in TRL
  // =========================================================================
  {
    id: "llm-12-4-grpo-trl",
    courseId: "llm-course",
    chapterNumber: 12,
    unitCode: "12.4",
    unitTitle: "Implementing GRPO in TRL (GRPOTrainer)",
    hook: "Ship DeepSeek-style RLVR in 20 lines using TRL's GRPOTrainer.",
    intuition: "Provide a prompt dataset, a Python reward function, and GRPOConfig—TRL handles group rollouts.",
    builder: "Set num_generations (4-16), use_vllm=True, and combine length, math, and XML format rewards.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a TRL GRPO reward pattern or metric to inspect it:",
      items: [
        { label: "Length Reward", output: "-abs(ideal_length - len(c)) targets exact token length" },
        { label: "Rule-Based Math", output: "1.0 if extract_final_answer(c) == ground_truth else 0.0" },
        { label: "XML Format Reward", output: "Regex matches <think>...</think><answer>...</answer>" },
        { label: "Key TRL Metrics", output: "Watch reward (mean), reward_std (diversity), and kl" },
      ],
    },
    reference: {
      hfTitle: "12.4 Implementing GRPO in TRL",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter12/4",
      cardlets: [
        "Four steps to run GRPO in `trl`: (1) load a dataset of prompts, (2) write one or more `reward_funcs(completions, **kwargs) -> list[float]`, (3) configure `GRPOConfig` (`num_generations=4..16`, `per_device_train_batch_size`, `use_vllm=True`), (4) run `GRPOTrainer(...).train()`.",
        "Choosing group size (`num_generations`): `2–3` lacks diversity for advantage normalization; `4–8` suits simple tasks; `8–16` helps complex multi-step reasoning at higher compute cost.",
        "Three DeepSeek-R1 reward archetypes: **Length-based** (`-abs(ideal_length - len(completion))`), **Rule-based verifiable rewards (RLVR)** (`1.0` vs `0.0` against math/code ground truth), and **Format-based** (regex checking `<think>...</think>\\s*<answer>...</answer>` with partial `0.5` credit if tags exist but content is short).",
        "Monitor `reward` (average group reward), `reward_std` (spread across group completions), and `kl` (divergence from reference policy)."
      ],
      codeSnippet: `import re
from datasets import load_dataset
from trl import GRPOTrainer, GRPOConfig

dataset = load_dataset("your_dataset", split="train")

def format_reward(completions, **kwargs):
    pattern = r"<think>(.*?)</think>\\s*<answer>(.*?)</answer>"
    rewards = []
    for c in completions:
        m = re.search(pattern, c, re.DOTALL)
        if m and len(m.group(1).strip()) > 20 and len(m.group(2).strip()) > 0:
            rewards.append(1.0)
        elif m:
            rewards.append(0.5)
        else:
            rewards.append(0.0)
    return rewards

training_args = GRPOConfig(
    output_dir="output",
    num_train_epochs=3,
    num_generations=8,          # Group size G (4-16)
    per_device_train_batch_size=8,
    gradient_accumulation_steps=2,
    learning_rate=1e-5,
    use_vllm=True,              # Fast rollout generation
    logging_steps=10,
)

trainer = GRPOTrainer(
    model="Qwen/Qwen2-0.5B-Instruct",
    args=training_args,
    train_dataset=dataset,
    reward_funcs=format_reward,
)
trainer.train()`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 12.5 Practical Exercise: Fine-tune SmolLM with GRPO
  // =========================================================================
  {
    id: "llm-12-5-smollm-grpo",
    courseId: "llm-course",
    chapterNumber: 12,
    unitCode: "12.5",
    unitTitle: "Exercise: SmolLM-135M + LoRA + GRPO",
    hook: "Why does GRPO training loss rise while the model actually improves?",
    intuition: "As completions earn higher rewards, the policy diverges further from its baseline—raising KL loss.",
    builder: "Combine SmolLM-135M-Instruct, LoraConfig, adamw_8bit, bf16, and merge_and_unload().",
    stage: {
      kind: "compare-pair",
      leftTitle: "Reward Curve (Rises -> 0)",
      leftSubtitle: "-abs(50 - len) approaches 0 as outputs hit 50 tokens",
      rightTitle: "GRPO Loss Curve (Rises!)",
      rightSubtitle: "Proportional to KL divergence from initial policy—rising is healthy!",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "12.5 Practical Exercise: Fine-Tune a Model with GRPO (SmolGRPO-135M)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter12/5",
      cardlets: [
        "Hands-on recipe (authored by @mlabonne): fine-tune `HuggingFaceTB/SmolLM-135M-Instruct` with `flash_attention_2` on `mlabonne/smoltldr` so summaries target an ideal length of `50` tokens (`-abs(50 - len(completion))`).",
        "Pair GRPO with LoRA (`LoraConfig(task_type='CAUSAL_LM', r=16, lora_alpha=32, target_modules='all-linear')`) and 8-bit AdamW (`optim='adamw_8bit'`, `bf16=True`, `num_generations=8`, `max_prompt_length=512`, `max_completion_length=96`, `remove_unused_columns=False`).",
        "**Counterintuitive GRPO metric**: unlike supervised cross-entropy, GRPO loss starts near `0` and **increases** during training because loss tracks KL divergence from the initial policy as the model adapts toward the reward!",
        "Publish cleanly via `trainer.model.merge_and_unload().push_to_hub('SmolGRPO-135M', tags=['GRPO', 'Reasoning-Course'])` and test with `pipeline('text-generation')`."
      ],
      codeSnippet: `import torch
from datasets import load_dataset
from peft import LoraConfig, get_peft_model
from transformers import AutoModelForCausalLM, AutoTokenizer
from trl import GRPOConfig, GRPOTrainer

dataset = load_dataset("mlabonne/smoltldr")
model_id = "HuggingFaceTB/SmolLM-135M-Instruct"
model = AutoModelForCausalLM.from_pretrained(
    model_id, torch_dtype="auto", device_map="auto", attn_implementation="flash_attention_2"
)
tokenizer = AutoTokenizer.from_pretrained(model_id)

lora_config = LoraConfig(task_type="CAUSAL_LM", r=16, lora_alpha=32, target_modules="all-linear")
model = get_peft_model(model, lora_config)

ideal_length = 50
def reward_len(completions, **kwargs):
    return [-abs(ideal_length - len(completion)) for completion in completions]

training_args = GRPOConfig(
    output_dir="GRPO", learning_rate=2e-5, per_device_train_batch_size=8,
    gradient_accumulation_steps=2, max_prompt_length=512, max_completion_length=96,
    num_generations=8, optim="adamw_8bit", num_train_epochs=1, bf16=True,
    remove_unused_columns=False, logging_steps=1,
)

trainer = GRPOTrainer(model=model, reward_funcs=[reward_len], args=training_args, train_dataset=dataset["train"])
trainer.train()

merged_model = trainer.model.merge_and_unload()
merged_model.push_to_hub("SmolGRPO-135M", tags=["GRPO", "Reasoning-Course"])`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 12.6 Practical Exercise: GRPO Reasoning with Unsloth
  // =========================================================================
  {
    id: "llm-12-6-unsloth-grpo",
    courseId: "llm-course",
    chapterNumber: 12,
    unitCode: "12.6",
    unitTitle: "Exercise: Reasoning GRPO with Unsloth",
    hook: "Train a Gemma 3 1B math reasoner on a free Colab T4.",
    intuition: "Stack 5 verifiable rewards on GSM8K so 4-bit Gemma learns XML reasoning and accuracy.",
    builder: "Use FastLanguageModel(load_in_4bit=True, fast_inference=True), 5 rewards, export GGUF.",
    stage: {
      kind: "task-picker",
      prompt: "Tap one of the 5 stacked GSM8K reward functions to inspect its signal:",
      items: [
        { label: "correctness (+2.0)", output: "Matches extracted <answer> against GSM8K '####' ground truth" },
        { label: "int_reward (+0.5)", output: "Checks extracted answer .isdigit() for clean numeric output" },
        { label: "strict / soft (+0.5)", output: "Regex validates <reasoning>...</reasoning><answer>...</answer>" },
        { label: "xmlcount (<=0.5)", output: "Rewards exact XML tags & penalizes trailing junk text" },
      ],
    },
    reference: {
      hfTitle: "12.6 Practical Exercise: GRPO with Unsloth (Gemma 3 1B + GSM8K)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter12/6",
      cardlets: [
        "**Unsloth + vLLM speedup**: `FastLanguageModel.from_pretrained('google/gemma-3-1b-it', max_seq_length=1024, load_in_4bit=True, fast_inference=True, gpu_memory_utilization=0.6)` runs GRPO on a free 16 GB Colab T4 GPU.",
        "Apply 4-bit QLoRA (`r=32`, `lora_alpha=32`, `target_modules=['q_proj','k_proj','v_proj','o_proj','gate_proj','up_proj','down_proj']`, `use_gradient_checkpointing='unsloth'`).",
        "Format `openai/gsm8k` prompts with a system prompt enforcing `<reasoning>...</reasoning><answer>...</answer>` and extract ground-truth numbers after `####`.",
        "Stack 5 composable reward functions in `GRPOTrainer`: `xmlcount_reward_func`, `soft_format_reward_func`, `strict_format_reward_func`, `int_reward_func`, and `correctness_reward_func` (`num_generations=6`, `max_steps=250`, `optim='paged_adamw_8bit'`). Rewards typically stay flat for the first `150–200` steps before climbing!",
        "Inference & Export: test with `model.fast_generate(..., lora_request=model.load_lora('grpo_saved_lora'))` via vLLM `SamplingParams`, then export via `push_to_hub_merged(..., save_method='merged_16bit')` or `push_to_hub_gguf(..., quantization_method=['q4_k_m', 'q8_0', 'q5_k_m'])` for `llama.cpp`, Jan, or Open WebUI."
      ],
      table: {
        headers: ["Reward Function", "Score / Purpose"],
        rows: [
          ["correctness_reward_func", "+2.0 when extracted <answer> matches GSM8K ground truth"],
          ["int_reward_func", "+0.5 when extracted answer is a valid integer (.isdigit())"],
          ["strict_format_reward_func", "+0.5 for exact newline-formatted <reasoning>/<answer> XML"],
          ["soft_format_reward_func", "+0.5 for relaxed <reasoning>...</reasoning>\\s*<answer>...</answer>"],
          ["xmlcount_reward_func", "+0.125 per required tag minus 0.001/char trailing penalty"],
        ],
      },
      codeSnippet: `import re
from unsloth import FastLanguageModel
from datasets import load_dataset
from trl import GRPOConfig, GRPOTrainer

model, tokenizer = FastLanguageModel.from_pretrained(
    model_name="google/gemma-3-1b-it",
    max_seq_length=1024,
    load_in_4bit=True,
    fast_inference=True,
    max_lora_rank=32,
    gpu_memory_utilization=0.6,
)
model = FastLanguageModel.get_peft_model(
    model, r=32, lora_alpha=32, use_gradient_checkpointing="unsloth",
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj", "gate_proj", "up_proj", "down_proj"],
)

SYSTEM_PROMPT = "Respond in the following format:\\n<reasoning>\\n...\\n</reasoning>\\n<answer>\\n...\\n</answer>"
dataset = load_dataset("openai/gsm8k", "main")["train"].map(lambda x: {
    "prompt": [{"role": "system", "content": SYSTEM_PROMPT}, {"role": "user", "content": x["question"]}],
    "answer": x["answer"].split("####")[1].strip(),
})

training_args = GRPOConfig(
    learning_rate=5e-6, optim="paged_adamw_8bit", per_device_train_batch_size=1,
    num_generations=6, max_prompt_length=256, max_completion_length=768,
    max_steps=250, lr_scheduler_type="cosine", warmup_ratio=0.1, output_dir="outputs",
)
trainer = GRPOTrainer(
    model=model, processing_class=tokenizer, args=training_args, train_dataset=dataset,
    reward_funcs=[xmlcount_reward_func, soft_format_reward_func, strict_format_reward_func, int_reward_func, correctness_reward_func],
)
trainer.train()
model.save_lora("grpo_saved_lora")
# Export GGUF for llama.cpp:
# model.push_to_hub_gguf("user/gemma3-gsm8k-grpo", tokenizer, quantization_method=["q4_k_m", "q8_0", "q5_k_m"])`,
      quizzes: [],
    },
  },
];
