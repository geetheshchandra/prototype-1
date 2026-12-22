import type { LearningCard } from "../../../types/curriculum";

export const LLM_CHAPTER_11_CARDS: LearningCard[] = [
  // =========================================================================
  // 11.1 Introduction to Fine-tuning LLMs
  // =========================================================================
  {
    id: "llm-11-1-intro",
    courseId: "llm-course",
    chapterNumber: 11,
    unitCode: "11.1",
    unitTitle: "Fine-Tuning Large Language Models",
    hook: "Turn raw next-token predictors into helpful, instruction-following assistants.",
    intuition: "Modern LLM fine-tuning combines chat templates, multi-task SFT, LoRA/QLoRA, and benchmark evaluation.",
    builder: "Stack: apply_chat_template() + TRL SFTTrainer + PEFT LoRA/QLoRA + LightEval.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Chat Templates", detail: "System / User / Assistant / Tool delimiters" },
        { label: "2. SFTTrainer (TRL)", detail: "Multi-task supervised fine-tuning + packing" },
        { label: "3. LoRA / QLoRA (PEFT)", detail: "Trainable low-rank adapters + 4-bit base" },
        { label: "4. Evaluation", detail: "MMLU, GSM8K, HumanEval, LightEval, Judge" },
      ],
    },
    reference: {
      hfTitle: "11.1 Supervised Fine-Tuning — Chapter Overview",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter11/1",
      cardlets: [
        "Unlike single-task fine-tuning in classical NLP, modern LLM fine-tuning trains simultaneously across broad instruction-following datasets (Supervised Fine-Tuning / SFT) so models behave like versatile assistants.",
        "Four core pillars in Chapter 11: (1) Chat Templates for consistent role-structured prompts, (2) SFT with `trl.SFTTrainer`, (3) Memory-efficient adaptation with LoRA and QLoRA (`peft`), and (4) Quantitative and qualitative LLM evaluation (`lighteval`)."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 11.2 Chat Templates
  // =========================================================================
  {
    id: "llm-11-2-chat-templates",
    courseId: "llm-course",
    chapterNumber: 11,
    unitCode: "11.2",
    unitTitle: "Chat Templates (ChatML, Mistral, Tools)",
    hook: "Use the wrong chat delimiter and your instruct model breaks silently.",
    intuition: "Chat templates wrap system, user, assistant, and tool turns in model-specific special tokens.",
    builder: "Always call tokenizer.apply_chat_template(messages, tokenize=False) for exact formatting.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a model family to inspect its exact chat template tokens:",
      items: [
        { label: "ChatML (SmolLM2/Qwen2)", output: "<|im_start|>system ... <|im_end|> <|im_start|>user ..." },
        { label: "Mistral Instruct", output: "<s>[INST] system + prompt [/INST] response</s>" },
        { label: "Llama 2 vs Llama 3", output: "Llama 2: <<SYS>> + [INST] | Llama 3: <|system|> + </s>" },
        { label: "Tools & Vision", output: "tool_calls / role:'tool' & image_url content lists" },
      ],
    },
    reference: {
      hfTitle: "11.2 Chat Templates (Base vs Instruct, Formats & Best Practices)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter11/2",
      cardlets: [
        "**Base vs Instruct**: Base models (`SmolLM2-135M`) predict raw next tokens; Instruct models (`SmolLM2-135M-Instruct`) are fine-tuned on structured conversational turns, system prompts, and tool calls.",
        "Using an incompatible template degrades outputs dramatically. Always check the Hub tokenizer config or let `tokenizer.apply_chat_template(messages, tokenize=False)` format the `messages` list (`{'role': ..., 'content': ...}`) automatically.",
        "Advanced features supported by modern chat templates: **Multimodal inputs** (`{'type': 'image', 'image_url': ...}`) and **Tool Use / Function Calling** (`assistant` turn with `tool_calls`, followed by `role: 'tool'` results).",
        "Pitfalls to avoid: mixing template formats in one app, exceeding context limits on multi-turn histories, unescaped special characters, and skipping message schema validation."
      ],
      codeSnippet: `from transformers import AutoTokenizer
from datasets import load_dataset

smol_tokenizer = AutoTokenizer.from_pretrained("HuggingFaceTB/SmolLM2-135M-Instruct")
mistral_tokenizer = AutoTokenizer.from_pretrained("mistralai/Mistral-7B-Instruct-v0.1")

messages = [
    {"role": "system", "content": "You are a helpful assistant."},
    {"role": "user", "content": "Hello!"},
]

print(smol_tokenizer.apply_chat_template(messages, tokenize=False))
print(mistral_tokenizer.apply_chat_template(messages, tokenize=False))

# Convert custom input/output dataset to ChatML messages
dataset = load_dataset("HuggingFaceTB/smoltalk")
def convert_to_chatml(example):
    return {"messages": [{"role": "user", "content": example["input"]}, {"role": "assistant", "content": example["output"]}]}`,
      summaryOutput: "ChatML: <|im_start|>system ... <|im_end|> | Mistral: <s>[INST] ... [/INST]",
      rawOutput: `<|im_start|>system
You are a helpful assistant.<|im_end|>
<|im_start|>user
Hello!<|im_end|>
<|im_start|>assistant`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 11.3a Fine-Tuning with SFTTrainer
  // =========================================================================
  {
    id: "llm-11-3a-sft-trainer",
    courseId: "llm-course",
    chapterNumber: 11,
    unitCode: "11.3a",
    unitTitle: "Supervised Fine-Tuning with SFTTrainer",
    hook: "When prompting hits a wall, SFT teaches strict schemas and domain style.",
    intuition: "Train on input-output conversation pairs with TRL's SFTTrainer and example packing.",
    builder: "Configure SFTConfig(max_steps, gradient_accumulation_steps, packing=True) + SFTTrainer.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Decide SFT", detail: "Prompting insufficient / strict schema / small model cost" },
        { label: "2. setup_chat_format", detail: "Attaches ChatML tokens to base SmolLM2-135M" },
        { label: "3. SFTConfig", detail: "max_steps, lr, warmup_ratio, packing=True" },
        { label: "4. SFTTrainer", detail: "Auto-applies chat template to 'messages' column" },
      ],
    },
    reference: {
      hfTitle: "11.3 Fine-Tuning with SFTTrainer (TRL)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter11/3",
      cardlets: [
        "**When to use SFT** (only after prompting fails): (1) need higher accuracy than prompting achieves, (2) want a cheaper smaller model instead of a huge frontier model, (3) need strict **Template Control** (JSON/chat schemas) or **Domain Adaptation** (medical/legal terminology & guidelines).",
        "Dataset `HuggingFaceTB/smoltalk` (1.1M rows across `numina-cot-100k`, `metamathqa-50k`, `self-oss-instruct`, `smol-summarize`, `apigen-80k`, etc.) stores conversations in a `messages` column—`SFTTrainer` automatically applies the model's chat template when `messages` is present.",
        "Key `SFTConfig` knobs: **Duration** (`num_train_epochs` 1–3 or `max_steps`), **Batch size** (`per_device_train_batch_size` + `gradient_accumulation_steps` to raise effective batch size without extra VRAM), **LR** (`learning_rate`, `warmup_ratio`), **Monitoring** (`logging_steps`, `eval_steps`, `save_steps`).",
        "**Example Packing**: `SFTConfig(packing=True)` packs multiple short conversations into one sequence for maximum GPU utilization (`eval_packing=False` for eval). For non-`messages` datasets, pass a `formatting_func(example)`."
      ],
      codeSnippet: `import torch
from datasets import load_dataset
from transformers import AutoModelForCausalLM, AutoTokenizer
from trl import SFTConfig, SFTTrainer, setup_chat_format

dataset = load_dataset("HuggingFaceTB/smoltalk", "all")
model_name = "HuggingFaceTB/SmolLM2-135M"
model = AutoModelForCausalLM.from_pretrained(model_name).to("cuda" if torch.cuda.is_available() else "cpu")
tokenizer = AutoTokenizer.from_pretrained(model_name)

# Attach chat template to base model
model, tokenizer = setup_chat_format(model=model, tokenizer=tokenizer)

training_args = SFTConfig(
    output_dir="./sft_output",
    max_steps=1000,
    per_device_train_batch_size=4,
    learning_rate=5e-5,
    logging_steps=10,
    save_steps=100,
    eval_strategy="steps",
    eval_steps=50,
    # packing=True, eval_packing=False  # Optional sequence packing
)

trainer = SFTTrainer(
    model=model,
    args=training_args,
    train_dataset=dataset["train"],
    eval_dataset=dataset["test"],
    processing_class=tokenizer,
)
trainer.train()`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 11.3b Monitoring SFT Loss Curves & Section 11.3 Quiz
  // =========================================================================
  {
    id: "llm-11-3b-sft-monitoring",
    courseId: "llm-course",
    chapterNumber: 11,
    unitCode: "11.3b",
    unitTitle: "Monitoring SFT Loss Curves & SFT Quiz",
    hook: "A falling training loss can hide overfitting or memorization.",
    intuition: "Healthy SFT keeps a small gap between training and validation loss alongside clean outputs.",
    builder: "Watch train vs eval loss, gradient norms, and qualitative generations; verify SFT quiz.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a training curve pattern to diagnose what is happening:",
      items: [
        { label: "Healthy Convergence", output: "Both train & val drop sharply, stabilize with small gap" },
        { label: "Overfitting", output: "Train loss drops while val loss rises -> cut steps / add data" },
        { label: "Underfitting", output: "Loss stays flat -> raise LR or inspect data/model capacity" },
        { label: "Memorization", output: "Near-zero loss, robotic/verbatim answers on new prompts" },
      ],
    },
    reference: {
      hfTitle: "11.3 Monitoring Training Progress & Section 11.3 Quiz",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter11/3",
      cardlets: [
        "Normal SFT loss goes through 3 phases: (1) Initial sharp drop (adapting to chat format/domain), (2) Gradual stabilization, (3) Convergence.",
        "Always inspect BOTH quantitative metrics (train loss, validation loss, learning rate, gradient norms) AND qualitative generated responses—low loss can still hide broken formatting or memorized outputs.",
        "Includes all 5 official Section 11.3 SFT quiz questions below."
      ],
      quizzes: [
        {
          id: "ch11-sft-q1",
          question: "1. What parameters control the training duration in SFT?",
          options: [
            { text: "num_train_epochs and max_steps", correct: true },
            { text: "batch_size and learning_rate", correct: false },
            { text: "gradient_checkpointing and warmup_ratio", correct: false },
          ],
          explanation: "`num_train_epochs` and `max_steps` directly control how long training runs.",
        },
        {
          id: "ch11-sft-q2",
          question: "2. Which pattern in the loss curves indicates potential overfitting?",
          options: [
            { text: "Validation loss increases while training loss continues to decrease", correct: true },
            { text: "Both training and validation loss decrease steadily", correct: false },
            { text: "Training loss remains constant while validation loss decreases", correct: false },
          ],
          explanation: "Divergence where validation loss climbs while training loss drops signals overfitting.",
        },
        {
          id: "ch11-sft-q3",
          question: "3. What is gradient_accumulation_steps used for?",
          options: [
            { text: "To increase effective batch size without using more memory", correct: true },
            { text: "To save checkpoints during training", correct: false },
            { text: "To control the learning rate schedule", correct: false },
          ],
          explanation: "It accumulates gradients across multiple small forward/backward passes before stepping the optimizer.",
        },
        {
          id: "ch11-sft-q4",
          question: "4. What should you monitor during SFT training?",
          options: [
            { text: "Both quantitative metrics and qualitative outputs", correct: true },
            { text: "Only the training loss", correct: false },
            { text: "Only the model's output quality", correct: false },
          ],
          explanation: "Combining loss/gradient metrics with manual output inspection catches both optimization bugs and formatting drift.",
        },
        {
          id: "ch11-sft-q5",
          question: "5. What indicates healthy convergence during training?",
          options: [
            { text: "A small gap between training and validation loss", correct: true },
            { text: "Training loss reaching zero", correct: false },
            { text: "Validation loss being lower than training loss", correct: false },
          ],
          explanation: "A small train-val gap shows the model learned generalizable patterns rather than memorizing examples.",
        },
      ],
    },
  },

  // =========================================================================
  // 11.4 LoRA & QLoRA (Low-Rank Adaptation)
  // =========================================================================
  {
    id: "llm-11-4-lora-qlora",
    courseId: "llm-course",
    chapterNumber: 11,
    unitCode: "11.4",
    unitTitle: "LoRA, QLoRA & Merging Adapters",
    hook: "Fine-tune billion-parameter models by training tiny low-rank matrices.",
    intuition: "Freeze base weights (optionally in 4-bit QLoRA) and train small rank-r adapters.",
    builder: "Configure LoraConfig(r, lora_alpha, target_modules), train via SFTTrainer, call merge_and_unload().",
    stage: {
      kind: "compare-pair",
      leftTitle: "Full Fine-Tuning",
      leftSubtitle: "Updates 100% weights & optimizer states · huge VRAM",
      rightTitle: "LoRA / QLoRA (PEFT)",
      rightSubtitle: "Freezes base (16-bit or 4-bit) · 10,000x fewer trainable params",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "11.4 LoRA (Low-Rank Adaptation) & QLoRA with PEFT + TRL",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter11/4",
      cardlets: [
        "LoRA freezes pretrained weights and injects trainable low-rank decomposition matrices (`W + BA`) into linear layers (e.g., attention projections). On GPT-3 175B, LoRA cut trainable parameters by 10,000x and GPU memory by 3x.",
        "**QLoRA (Quantized LoRA)**: loads the frozen base model in 4-bit precision (via `bitsandbytes` / `load_in_4bit=True`) while training float16/bfloat16 LoRA adapters—enabling large LLM fine-tuning on single consumer GPUs.",
        "Managing multiple adapters at inference with `peft`: load with `PeftModel.from_pretrained()`, hot-swap tasks with `load_adapter()` / `set_adapter()`, and restore the base model via `unload()`.",
        "Zero inference latency overhead: call `peft_model.merge_and_unload()` (matching `torch_dtype=torch.float16` and saving both merged model and tokenizer) to fold adapter weights directly into the base model."
      ],
      table: {
        headers: ["Parameter", "Role & Recommended Range"],
        rows: [
          ["r (rank)", "Rank of update matrices (4–32; smaller = more compression, 4–8 good start)"],
          ["lora_alpha", "Scaling factor, typically 2× r (higher = stronger adaptation)"],
          ["lora_dropout", "Dropout on LoRA layers (0.05–0.1 to curb overfitting)"],
          ["bias", "'none' (most memory-efficient), 'all', or 'lora_only'"],
          ["target_modules", "'all-linear' or specific projections like ['q_proj', 'v_proj']"],
        ],
      },
      codeSnippet: `import torch
from transformers import AutoModelForCausalLM, AutoTokenizer, BitsAndBytesConfig
from peft import LoraConfig, PeftModel
from trl import SFTTrainer

# Optional QLoRA 4-bit base quantization config:
# bnb_config = BitsAndBytesConfig(load_in_4bit=True, bnb_4bit_quant_type="nf4", bnb_4bit_compute_dtype=torch.float16)

peft_config = LoraConfig(
    r=6,                        # Rank dimension (4-32)
    lora_alpha=8,               # Scaling factor (~2x r)
    lora_dropout=0.05,
    bias="none",
    target_modules="all-linear",
    task_type="CAUSAL_LM",
)

trainer = SFTTrainer(
    model=model,
    args=args,
    train_dataset=dataset["train"],
    peft_config=peft_config,
    max_seq_length=1024,
    processing_class=tokenizer,
)

# Merging adapter weights back into base model for deployment:
base_model = AutoModelForCausalLM.from_pretrained("base_model_name", torch_dtype=torch.float16, device_map="auto")
peft_model = PeftModel.from_pretrained(base_model, "path/to/adapter", torch_dtype=torch.float16)
merged_model = peft_model.merge_and_unload()
merged_model.save_pretrained("path/to/save/merged_model")
tokenizer.save_pretrained("path/to/save/merged_model")`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 11.5 Evaluation
  // =========================================================================
  {
    id: "llm-11-5-evaluation",
    courseId: "llm-course",
    chapterNumber: 11,
    unitCode: "11.5",
    unitTitle: "LLM Evaluation (Benchmarks & LightEval)",
    hook: "High benchmark scores don't guarantee your model works in production.",
    intuition: "Combine standard suites (MMLU, GSM8K, HumanEval) with LLM-as-Judge and domain test sets.",
    builder: "Run lighteval accelerate with {suite}|{task}|{num_few_shot}|{auto_reduce} task strings.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a benchmark or evaluation method to inspect what it measures:",
      items: [
        { label: "MMLU & TruthfulQA", output: "57 academic subjects & tendency to repeat misconceptions" },
        { label: "GSM8K, MATH & BBH", output: "Grade-school/competition math & hard logic reasoning" },
        { label: "HumanEval & AlpacaEval", output: "164 Python test-case tasks & 805 GPT-4 judged prompts" },
        { label: "Arena & Custom Suites", output: "Crowdsourced battles + internal domain edge-case sets" },
      ],
    },
    reference: {
      hfTitle: "11.5 Evaluation (Benchmarks, LLM-as-Judge & LightEval)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter11/5",
      cardlets: [
        "**Standard Benchmarks**: `MMLU` (57 subjects), `TruthfulQA` (misconceptions), `BBH` (Big Bench Hard logic/planning), `GSM8K` (grade-school math), `MATH` (12,500 competition problems), `HumanEval` (164 coding tasks verified by unit tests), `HELM` (holistic), `AlpacaEval` (805 prompts judged by GPT-4).",
        "**Limitations**: academic benchmarks don't always reflect real-world or domain-specific effectiveness. Complement them with **LLM-as-Judge**, **Chatbot Arena** pairwise battles, human/domain-expert review, and custom internal test suites (real queries + edge cases).",
        "**LightEval CLI** task syntax: `{suite}|{task}|{num_few_shot}|{auto_reduce}` (e.g., `mmlu|abstract_algebra|0|0` for zero-shot MMLU Abstract Algebra).",
        "Supports vLLM / Accelerate backends and outputs tabular accuracy + standard error per subtask (`--save_generations true`)."
      ],
      table: {
        headers: ["LightEval Field", "Meaning"],
        rows: [
          ["suite", "Benchmark suite (e.g. 'mmlu', 'truthfulqa')"],
          ["task", "Specific subtask (e.g. 'abstract_algebra', 'anatomy')"],
          ["num_few_shot", "Number of few-shot prompt examples (0 = zero-shot)"],
          ["auto_reduce", "Auto-reduce few-shot examples if prompt exceeds context (0 or 1)"],
        ],
      },
      codeSnippet: `# Evaluate a fine-tuned medical LLM on 4 MMLU subtasks with LightEval:
lighteval accelerate \\
  "pretrained=your-model-name" \\
  "mmlu|anatomy|0|0" \\
  "mmlu|high_school_biology|0|0" \\
  "mmlu|high_school_chemistry|0|0" \\
  "mmlu|professional_medicine|0|0" \\
  --max_samples 40 \\
  --batch_size 1 \\
  --output_path "./results" \\
  --save_generations true`,
      summaryOutput: "LightEval MMLU anatomy: 0.4500 ± 0.1141 | overall acc: 0.3333",
      rawOutput: `| Task                                   |Version|Metric|Value | |Stderr|
|----------------------------------------|------:|------|-----:|---|-----:|
|all                                     |       |acc   |0.3333|±  |0.1169|
|leaderboard:mmlu:_average:5             |       |acc   |0.3400|±  |0.1121|
|leaderboard:mmlu:anatomy:5               |      0|acc   |0.4500|±  |0.1141|
|leaderboard:mmlu:high_school_biology:5   |      0|acc   |0.1500|±  |0.0819|`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 11.7 Evaluation Quiz, Conclusion & Exam Time
  // =========================================================================
  {
    id: "llm-11-7-quiz",
    courseId: "llm-course",
    chapterNumber: 11,
    unitCode: "11.7",
    unitTitle: "Chapter 11 Evaluation Quiz & Exam Recap",
    hook: "Verify your LLM fine-tuning and evaluation judgment.",
    intuition: "Benchmarks standardize comparison, while custom datasets verify real production behavior.",
    builder: "Complete all 6 official Section 11.5 Evaluation quiz questions & Exam recap.",
    stage: {
      kind: "quiz-preview",
      question: "Which benchmark specifically tests knowledge across 57 different academic subjects?",
      options: [
        { text: "MMLU (Massive Multitask Language Understanding)", correct: true },
        { text: "GSM8K", correct: false },
        { text: "BBH (Big Bench Hard)", correct: false },
      ],
      explanation: "MMLU tests knowledge across 57 subjects from science to humanities; GSM8K tests math and BBH tests hard reasoning.",
    },
    reference: {
      hfTitle: "11.6 Conclusion & 11.7 Exam Time + Section 11.5 Official Quiz",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter11/7",
      cardlets: [
        "11.6 Conclusion: combining Chat Templates + SFTTrainer + LoRA/QLoRA + Evaluation lets you ship specialized, resource-efficient assistants.",
        "11.7 Exam Time: the official HF portal includes a Multiple Choice Quiz on SFT concepts and an interactive Code Quiz testing `datasets`, `transformers`, `peft`, and `trl`.",
        "All 6 official Evaluation quiz questions from Section 11.5 are embedded below."
      ],
      quizzes: [
        {
          id: "ch11-eval-q1",
          question: "1. What are the main advantages of using automatic benchmarks for model evaluation?",
          options: [
            { text: "They provide perfect real-world performance metrics", correct: false },
            { text: "They allow for standardized comparison between models and provide reproducible results", correct: true },
            { text: "They eliminate the need for any other form of evaluation", correct: false },
          ],
          explanation: "Automatic benchmarks provide reproducible, apples-to-apples comparisons across models.",
        },
        {
          id: "ch11-eval-q2",
          question: "2. Which benchmark specifically tests knowledge across 57 different subjects?",
          options: [
            { text: "BBH (Big Bench Hard)", correct: false },
            { text: "GSM8K", correct: false },
            { text: "MMLU", correct: true },
          ],
          explanation: "MMLU spans 57 subjects across STEM, humanities, and social sciences.",
        },
        {
          id: "ch11-eval-q3",
          question: "3. What is LLM-as-Judge?",
          options: [
            { text: "Using one language model to evaluate another's outputs", correct: true },
            { text: "A benchmark that tests judicial reasoning", correct: false },
            { text: "A method for training models on legal datasets", correct: false },
          ],
          explanation: "LLM-as-Judge uses a strong reference LLM (as in AlpacaEval) to score helpfulness, nuance, and quality.",
        },
        {
          id: "ch11-eval-q4",
          question: "4. What should be included in a comprehensive evaluation strategy?",
          options: [
            { text: "Only standard benchmarks", correct: false },
            { text: "Standard benchmarks, custom evaluation datasets, and domain-specific testing", correct: true },
            { text: "Only custom datasets specific to your use case", correct: false },
          ],
          explanation: "Layered evaluation pairs standard baselines with domain-specific tests, human review, and A/B testing.",
        },
        {
          id: "ch11-eval-q5",
          question: "5. What is a limitation of automatic benchmarks?",
          options: [
            { text: "They are too expensive to run", correct: false },
            { text: "Benchmark performance doesn't always translate directly to real-world effectiveness", correct: true },
            { text: "They can only evaluate small models", correct: false },
          ],
          explanation: "Models can score highly on academic datasets while still failing domain nuances or production edge cases.",
        },
        {
          id: "ch11-eval-q6",
          question: "6. What is the purpose of creating custom evaluation datasets?",
          options: [
            { text: "To reflect your specific use case and include real user queries from your domain", correct: true },
            { text: "To replace standard benchmarks entirely", correct: false },
            { text: "To make evaluation easier", correct: false },
          ],
          explanation: "Custom datasets complement standard benchmarks by testing real user queries and domain edge cases.",
        },
      ],
    },
  },
];
