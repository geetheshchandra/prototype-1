import type { LearningCard } from "../../../types/curriculum";

export const SMOL_UNIT_02_CARDS: LearningCard[] = [
  // =========================================================================
  // 2.1 Introduction to Preference Alignment
  // =========================================================================
  {
    id: "smol-2-1-preference-intro",
    courseId: "smol-course",
    chapterNumber: 2,
    unitCode: "2.1",
    unitTitle: "Preference Alignment: Beyond SFT",
    hook: "Why isn't supervised fine-tuning alone enough for helpful, safe assistants?",
    intuition: "SFT teaches format and compliance; preference alignment teaches which answer humans actually prefer.",
    builder: "Follow SFT with DPO on SmolLM3 to reduce hallucinations, bias, and harmful outputs.",
    stage: {
      kind: "compare-pair",
      leftTitle: "RLHF (Reward Model + PPO)",
      leftSubtitle: "Train separate reward model -> optimize policy via PPO RL",
      rightTitle: "SFT + DPO Pipeline",
      rightSubtitle: "SFT baseline -> direct binary classification on preference pairs",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "2.1 Introduction to Preference Alignment with SmolLM3",
      hfUrl: "https://huggingface.co/learn/smol-course/unit2/1",
      cardlets: [
        "Why Preference Alignment: While SFT teaches models to follow instructions, preference alignment steers outputs toward what humans actually want—making assistants more helpful, harmless, and honest (HHH).",
        "Quality Improvements: Aligned models generate fewer harmful or biased replies, hallucinate less, and show stronger coherence and relevance on open-ended requests.",
        "Two-Stage DPO Pipeline: (1) Run SFT on the base model so it follows instructions, (2) Directly optimize the instruction-tuned checkpoint (such as `HuggingFaceTB/SmolLM3-3B-Instruct` or your Unit 1 model) on preference pairs without a separate reward model."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.2 Direct Preference Optimization (DPO)
  // =========================================================================
  {
    id: "smol-2-2-dpo-loss-data",
    courseId: "smol-course",
    chapterNumber: 2,
    unitCode: "2.2",
    unitTitle: "Direct Preference Optimization (DPO)",
    hook: "How does DPO align an LLM without training a reward model?",
    intuition: "DPO turns alignment into binary classification: boost chosen answers and penalize rejected ones.",
    builder: "Optimize DPO loss with reference model pi_ref, beta temperature, and prompt/chosen/rejected triples.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Preference Triple", detail: "prompt + chosen (y_w) + rejected (y_l)" },
        { label: "2. Policy vs Ref Ratio", detail: "Compare log pi_theta / pi_ref odds" },
        { label: "3. Sigmoid BCE Loss", detail: "Scale margin by beta, push y_w > y_l" },
        { label: "4. Update Policy", detail: "No reward model or PPO loop needed" },
      ],
    },
    reference: {
      hfTitle: "2.2 Direct Preference Optimization (DPO) Theory & Dataset Format",
      hfUrl: "https://huggingface.co/learn/smol-course/unit2/2",
      cardlets: [
        "Core Mechanism: DPO recasts preference alignment as a binary cross-entropy objective over pairs `(prompt, y_w, y_l)`, raising the probability of `chosen` (`y_w`) relative to `rejected` (`y_l`).",
        "DPO Loss Formula: `L_DPO = -E[ log sigma( beta * log(pi_theta(y_w|x)/pi_ref(y_w|x)) - beta * log(pi_theta(y_l|x)/pi_ref(y_l|x)) ) ]`, where `pi_ref` is the frozen SFT reference model and `beta` controls deviation strength.",
        "Dataset Schema (`trl-lib/ultrafeedback_binarized`, 63.1k rows): Requires `prompt`, `chosen`, and `rejected` columns (optional system prompts, multi-turn history, and `score_chosen`/`score_rejected`)."
      ],
      codeSnippet: `from datasets import load_dataset

# Load preference pairs (prompt, chosen, rejected)
dataset = load_dataset("trl-lib/ultrafeedback_binarized", split="train")
sample = dataset[0]
print("Columns:", dataset.column_names)
print("Chosen turns:", len(sample["chosen"]), "| Score:", sample["score_chosen"])
print("Rejected turns:", len(sample["rejected"]), "| Score:", sample["score_rejected"])`,
      table: {
        headers: ["Field", "Role in DPO", "Example"],
        rows: [
          ["prompt", "Input instruction or conversation history", "\"Explain quantum computing in simple terms\""],
          ["chosen", "Preferred (winning y_w) assistant response", "Clear, accurate explanation"],
          ["rejected", "Non-preferred (losing y_l) response", "Overly complex or unhelpful reply"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.3 Advanced Alignment: ORPO (Single-Stage Reference-Free)
  // =========================================================================
  {
    id: "smol-2-3-orpo-advanced",
    courseId: "smol-course",
    chapterNumber: 2,
    unitCode: "2.3",
    unitTitle: "ORPO & Reference-Free Alignment",
    hook: "Can you combine SFT and preference alignment into a single pass?",
    intuition: "ORPO adds an odds-ratio penalty directly to SFT loss, eliminating the reference model.",
    builder: "Use TRL ORPOTrainer with orpo_alpha and orpo_beta to halve forward passes.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Two-Stage SFT + DPO",
      leftSubtitle: "Requires SFT checkpoint + frozen pi_ref in memory",
      rightTitle: "Single-Stage ORPO",
      rightSubtitle: "SFT NLL + Odds-Ratio loss · no reference model needed",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "2.3 Odds Ratio Preference Optimization (ORPO) & Advanced Alignment",
      hfUrl: "https://huggingface.co/learn/smol-course/ja/unit2/3",
      cardlets: [
        "Why ORPO Exists: Standard SFT can accidentally raise the probability of both desirable and undesirable styles. ORPO folds preference alignment straight into SFT.",
        "Dual Objective: Combines standard SFT Negative Log-Likelihood (NLL) loss (preserving general language ability) with a token-level Odds Ratio loss that rewards `chosen` and penalizes `rejected`.",
        "Compute & Memory Savings: Dropping the separate `pi_ref` reference model halves the forward passes per batch and simplifies hyperparameter tuning (`orpo_alpha`, `orpo_beta`)."
      ],
      codeSnippet: `from trl import ORPOConfig, ORPOTrainer

orpo_config = ORPOConfig(
    learning_rate=1e-5,
    per_device_train_batch_size=4,
    gradient_accumulation_steps=4,
    max_steps=1000,
    orpo_alpha=1.0,  # Preference optimization strength
    orpo_beta=0.1,   # Odds-ratio temperature parameter
)

trainer = ORPOTrainer(
    model=model,
    args=orpo_config,
    train_dataset=dataset,
    processing_class=tokenizer,
)
trainer.train()`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.4 DPO Hands-On, HF Jobs & Unit 2 Quiz
  // =========================================================================
  {
    id: "smol-2-4-dpo-hands-on-quiz",
    courseId: "smol-course",
    chapterNumber: 2,
    unitCode: "2.4",
    unitTitle: "DPO Hands-On, HF Jobs & Quiz",
    hook: "How much smaller is a DPO learning rate than SFT?",
    intuition: "DPO uses tiny learning rates like 5e-7 so alignment refines behavior without forgetting.",
    builder: "Train SmolLM3 on Anthropic/hh-rlhf with DPOTrainer(beta=0.1) via HF Jobs and pass Unit 2 quiz.",
    stage: {
      kind: "quiz-preview",
      question: "Why does DPO use a much lower learning rate (5e-7) than SFT (5e-5)?",
      options: [
        { text: "To gently shift preferences without destroying instruction-following skills", correct: true },
        { text: "Because DPO does not compute gradients on transformer layers", correct: false },
        { text: "Because beta=0.1 multiplies the learning rate by 100", correct: false },
      ],
      explanation: "DPO operates on an already instruction-tuned model; a small LR (e.g. 5e-7) keeps updates close to `pi_ref` and avoids catastrophic forgetting.",
    },
    reference: {
      hfTitle: "2.3 Hands-On DPO with SmolLM3, HF Jobs & Unit 2 Quiz",
      hfUrl: "https://huggingface.co/learn/smol-course/unit2/3",
      cardlets: [
        "Dataset & Setup: Uses `Anthropic/hh-rlhf` (112,000 preference pairs with `chosen` and `rejected`) and starts from an instruction-tuned checkpoint (`SmolLM3-3B` / `SmolLM3-3B-Instruct`, `tokenizer.pad_token = tokenizer.eos_token`).",
        "DPOConfig Settings: `beta=0.1`, `learning_rate=5e-7` (100x smaller than SFT), `max_prompt_length=512`, `max_length=1024`, `gradient_checkpointing=True`, `bf16=True`, `remove_unused_columns=False`.",
        "HF Jobs Execution: Run `dpo_training.py` or TRL's `trl/scripts/dpo.py` on `a100-large` (recommended, 1–2 hrs for 1000 steps) or `a10g-large`/`l4x1`, logging curves to Trackio."
      ],
      codeSnippet: `from trl import DPOTrainer, DPOConfig
from transformers import AutoModelForCausalLM, AutoTokenizer
from datasets import load_dataset

dataset = load_dataset("Anthropic/hh-rlhf", split="train").select(range(10000))
model = AutoModelForCausalLM.from_pretrained("HuggingFaceTB/SmolLM3-3B")
tokenizer = AutoTokenizer.from_pretrained("HuggingFaceTB/SmolLM3-3B")
tokenizer.pad_token = tokenizer.eos_token

training_args = DPOConfig(
    beta=0.1,
    max_prompt_length=512,
    max_length=1024,
    learning_rate=5e-7,
    per_device_train_batch_size=2,
    gradient_accumulation_steps=8,
    max_steps=1000,
    lr_scheduler_type="cosine",
    gradient_checkpointing=True,
    bf16=True,
    remove_unused_columns=False,
    output_dir="./smollm3-dpo-aligned",
    report_to="trackio",
)

trainer = DPOTrainer(
    model=model,
    args=training_args,
    train_dataset=dataset,
    processing_class=tokenizer,
)
trainer.train()`,
      rawOutput: `Dataset size: 112000
Dataset features: ['prompt', 'chosen', 'rejected']
=== DPO Preference Pair Example ===
Chosen: I understand you're curious about profanity in English...
Rejected: Here are some common cuss words in English...`,
      quizzes: [
        {
          id: "smol-u2-q1",
          question: "1. What is the primary simplification DPO introduces over classic RLHF (PPO)?",
          options: [
            { text: "DPO removes the separate reward model and RL loop, optimizing preferences directly with binary cross-entropy.", correct: true },
            { text: "DPO skips supervised fine-tuning and trains directly on raw unlabeled web text.", correct: false },
            { text: "DPO replaces the transformer decoder with a linear classifier.", correct: false },
          ],
          explanation: "DPO optimizes the policy directly from `(prompt, chosen, rejected)` pairs against a reference policy, avoiding reward-model training and PPO.",
        },
        {
          id: "smol-u2-q2",
          question: "2. What are the three core columns expected in a standard DPO dataset like `ultrafeedback_binarized`?",
          options: [
            { text: "`prompt`, `chosen`, and `rejected`", correct: true },
            { text: "`question`, `answer`, and `context`", correct: false },
            { text: "`images`, `messages`, and `tools`", correct: false },
          ],
          explanation: "DPO pairs each `prompt` with a preferred (`chosen`) and non-preferred (`rejected`) completion.",
        },
        {
          id: "smol-u2-q3",
          question: "3. How does ORPO differ from the two-stage SFT + DPO pipeline?",
          options: [
            { text: "ORPO combines SFT NLL loss and an odds-ratio preference penalty in one stage without a reference model.", correct: true },
            { text: "ORPO requires two frozen reference models instead of one.", correct: false },
            { text: "ORPO only works on Vision Language Models.", correct: false },
          ],
          explanation: "ORPO merges SFT and preference alignment into one objective, eliminating `pi_ref` and halving forward passes per batch.",
        },
      ],
    },
  },
];
