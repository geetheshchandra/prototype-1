import type { LearningCard } from "../../../types/curriculum";

export const SMOL_UNIT_01_CARDS: LearningCard[] = [
  // =========================================================================
  // 1.1 Welcome & Instruction Tuning with SmolLM3
  // =========================================================================
  {
    id: "smol-1-1-intro",
    courseId: "smol-course",
    chapterNumber: 1,
    unitCode: "1.1",
    unitTitle: "Instruction Tuning & SmolLM3 Intro",
    hook: "Why fine-tune a 3B model instead of calling a giant frontier API?",
    intuition: "Small models run cheaply, stay private, and specialize fast with instruction tuning.",
    builder: "Adapt SmolLM3-3B-Base into an instruction-following assistant using ChatML, TRL, and SmolTalk2.",
    stage: {
      kind: "compare-pair",
      leftTitle: "SmolLM3-3B-Base",
      leftSubtitle: "Pretrained on 11T tokens · predicts next text continuation",
      rightTitle: "SmolLM3-3B (Instruct)",
      rightSubtitle: "SFT + APO aligned · follows instructions, tools & /think mode",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "0 & 1.1 Welcome to a smol course & Instruction Tuning with SmolLM3",
      hfUrl: "https://huggingface.co/learn/smol-course/unit1/1",
      cardlets: [
        "Why Small Language Models (SLMs): Built around `SmolLM3-3B` and `SmolVLM2-2.2B`, small models cut GPU cost, run locally for privacy, reduce carbon footprint, and fit single consumer GPUs (8–16 GB VRAM).",
        "Course Syllabus: Unit 1 (Instruction Tuning & SFT), Unit 2 (Preference Alignment with DPO/ORPO), Unit 3 (Vision Language Models), Unit 4 (Model Evaluation), plus community leaderboard challenges.",
        "What Instruction Tuning Does: Transforms a next-token completion base model (`SmolLM3-3B-Base`) into an assistant that follows instructions, holds multi-turn chat, uses tools/MCP servers, and respects safety rules.",
        "Why SmolLM3: 3B parameters, multilingual, 8k–128k context, dual-mode reasoning (`/think` vs `/no_think`), and open training recipes (11T-token base -> SmolTalk2 SFT -> Anchored Preference Optimization)."
      ],
      table: {
        headers: ["Unit", "Topic", "Core Stack"],
        rows: [
          ["Unit 1", "Instruction Tuning", "ChatML, SFTTrainer, LoRA/PEFT, SmolTalk2, HF Jobs"],
          ["Unit 2", "Preference Alignment", "DPOTrainer, ORPO, Anthropic/hh-rlhf, LightEval"],
          ["Unit 3", "Vision Language Models", "SmolVLM2-2.2B, AutoProcessor, ChartQA, LoRA"],
          ["Unit 4", "Model Evaluation", "LightEval + vLLM, custom benchmarks, leaderboard"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.2 Chat Templates & Dual-Mode Reasoning
  // =========================================================================
  {
    id: "smol-1-2-chat-templates",
    courseId: "smol-course",
    chapterNumber: 1,
    unitCode: "1.2",
    unitTitle: "Chat Templates & ChatML Format",
    hook: "How do raw message dictionaries become tokens an LLM understands?",
    intuition: "Chat templates wrap system, user, assistant, and tool turns in special delimiters.",
    builder: "Use tokenizer.apply_chat_template with add_generation_prompt or continue_final_message.",
    stage: {
      kind: "pos-encoding",
      tokens: ["<|im_start|>system", "<|im_end|>", "<|im_start|>user", "<|im_start|>assistant", "<|thinking|>", "<tool_call>"],
    },
    reference: {
      hfTitle: "1.2 Chat Templates (ChatML, Reasoning Modes & Tool Calling)",
      hfUrl: "https://huggingface.co/learn/smol-course/unit1/2",
      cardlets: [
        "ChatML Structure: SmolLM3 delineates speakers with `<|im_start|>role` and `<|im_end|>` across `system`, `user`, `assistant`, and `tool` roles. `pipeline('text-generation', 'HuggingFaceTB/SmolLM3-3B')` applies this automatically.",
        "Generation Prompt Control: Pass `add_generation_prompt=True` during inference/evaluation to append `<|im_start|>assistant`, and `add_generation_prompt=False` when formatting completed training conversations.",
        "Prefilling with `continue_final_message=True`: Removes the closing `<|im_end|>` from the last `assistant` turn so the model continues structured JSON, code, or step-by-step reasoning seamlessly (never combine with `add_generation_prompt=True`).",
        "Dual-Mode Reasoning & Tools: Toggle `think` (`<|thinking|>...<|/|thinking|>`) vs `no_think` per task, and pass OpenAI-style `tools=[...]` schemas to render `<tools>` in the system prompt and `<tool_call>` JSON in assistant turns."
      ],
      codeSnippet: `from transformers import AutoTokenizer

tokenizer = AutoTokenizer.from_pretrained("HuggingFaceTB/SmolLM3-3B")

messages = [
    {"role": "system", "content": "You are a helpful assistant focused on technical topics."},
    {"role": "user", "content": "Can you explain what a chat template is?"},
    {"role": "assistant", "content": "A chat template structures multi-role conversations consistently."},
]

# Training: add_generation_prompt=False | Inference: add_generation_prompt=True
formatted = tokenizer.apply_chat_template(
    messages,
    tokenize=False,
    add_generation_prompt=True,
)
print(formatted)`,
      rawOutput: `<|im_start|>system
You are a helpful assistant focused on technical topics.<|im_end|>
<|im_start|>user
Can you explain what a chat template is?<|im_end|>
<|im_start|>assistant
A chat template structures multi-role conversations consistently.<|im_end|>
<|im_start|>assistant`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.3 Supervised Fine-Tuning (SFT) with TRL
  // =========================================================================
  {
    id: "smol-1-3-supervised-fine-tuning",
    courseId: "smol-course",
    chapterNumber: 1,
    unitCode: "1.3",
    unitTitle: "Supervised Fine-Tuning with SFTTrainer",
    hook: "Does SFT teach new facts, or reshape existing model behavior?",
    intuition: "Pretraining stores facts; SFT reshapes style, format, and instruction following.",
    builder: "Configure SFTTrainer with SFTConfig, SmolTalk2 datasets, cosine LR, and Trackio metrics.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Curate Dataset", detail: "1k–10k+ messages or prompt/completion pairs" },
        { label: "2. Apply Chat Template", detail: "SFTTrainer formats & masks padding" },
        { label: "3. Cross-Entropy Loss", detail: "Minimize -sum log p(y_t | y_<t)" },
        { label: "4. Track in Trackio", detail: "Watch train/val loss, entropy & token accuracy" },
      ],
    },
    reference: {
      hfTitle: "1.3 Supervised Fine-Tuning with SmolLM3 & TRL",
      hfUrl: "https://huggingface.co/learn/smol-course/unit1/3",
      cardlets: [
        "When to Use SFT: Try prompting an instruct model first; pursue SFT when you need consistent output formats, specialized domain behavior, or custom tone with 1,000–10,000+ high-quality examples.",
        "SmolLM3 Hyperparameters: Learning rate `5e-5` (conservative) to `1e-4` (balanced), effective batch size 16 (`per_device_train_batch_size=4`, `gradient_accumulation_steps=4`), `max_length` 2048–4096, ~10% warmup steps.",
        "Reading Loss Curves: Healthy training shows an initial sharp drop (2–4 down to 0.5–1.5), gradual stabilization, and convergence with a small train-val gap. Rising validation loss signals overfitting; near-zero loss risks memorization.",
        "Dataset Formats in `SFTTrainer`: Accepts standard `{\"text\": ...}`, conversational `{\"messages\": [...]}`, or `{\"prompt\": ..., \"completion\": ...}` pairs, and logs `loss`, `entropy`, `mean_token_accuracy`, and `grad_norm` to Trackio."
      ],
      codeSnippet: `from transformers import AutoModelForCausalLM, AutoTokenizer
from trl import SFTTrainer, SFTConfig
from datasets import load_dataset
import trackio

trackio.init(project="smollm3-sft", name="my-first-sft-run")

model = AutoModelForCausalLM.from_pretrained("HuggingFaceTB/SmolLM3-3B-Base")
tokenizer = AutoTokenizer.from_pretrained("HuggingFaceTB/SmolLM3-3B-Base")
dataset = load_dataset("HuggingFaceTB/smoltalk2_everyday_convs_think")

config = SFTConfig(
    output_dir="./smollm3-finetuned",
    per_device_train_batch_size=4,
    gradient_accumulation_steps=4,
    learning_rate=5e-5,
    max_steps=1000,
    report_to="trackio",
)

trainer = SFTTrainer(
    model=model,
    train_dataset=dataset["train"],
    processing_class=tokenizer,
    args=config,
)
trainer.train()`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.4 LoRA and PEFT: Efficient Fine-Tuning
  // =========================================================================
  {
    id: "smol-1-4-lora-peft",
    courseId: "smol-course",
    chapterNumber: 1,
    unitCode: "1.4",
    unitTitle: "LoRA, OLoRA & PEFT Adapters",
    hook: "How do you fine-tune billions of parameters on one small GPU?",
    intuition: "Freeze base weights and train tiny low-rank adapter matrices instead.",
    builder: "Pass LoraConfig(r=8, lora_alpha=16) to SFTTrainer, then merge_and_unload() for deployment.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Adapter Inference (PeftModel)",
      leftSubtitle: "Swap lightweight multi-task adapters onto one frozen base",
      rightTitle: "Merged Deployment (merge_and_unload)",
      rightSubtitle: "Fold LoRA deltas into base weights · zero latency overhead",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "1.3a LoRA and PEFT: Efficient Fine-Tuning",
      hfUrl: "https://huggingface.co/learn/smol-course/unit1/3a",
      cardlets: [
        "How LoRA Works: Low-Rank Adaptation freezes pretrained weights and injects trainable rank-decomposition matrices into attention/linear layers—cutting trainable parameters by ~90% (up to 10,000x params and 3x VRAM on GPT-3 175B).",
        "Starter Rank & OLoRA: Start with small ranks (`r=4` to `16`, `lora_alpha=2*r`). `OLoRA` initializes adapters via QR decomposition of base weights for faster convergence and stability.",
        "Dynamic Adapter Switching: Load a base model once and swap domain adapters with `PeftModel.from_pretrained()`, `load_adapter()`, `set_adapter()`, and `unload()`.",
        "Merging for Production: Call `peft_model.merge_and_unload()` at consistent precision (`bfloat16`/`float16`) and save both model and tokenizer so deployment adds zero inference latency."
      ],
      codeSnippet: `from peft import LoraConfig, PeftModel
from transformers import AutoModelForCausalLM, AutoTokenizer
from trl import SFTTrainer, SFTConfig
import torch

peft_config = LoraConfig(
    r=8,
    lora_alpha=16,
    lora_dropout=0.05,
    bias="none",
    task_type="CAUSAL_LM",
)

trainer = SFTTrainer(
    model="HuggingFaceTB/SmolLM3-3B-Base",
    args=SFTConfig(output_dir="lora-adapter", num_train_epochs=1, per_device_train_batch_size=2),
    train_dataset=dataset["train"],
    peft_config=peft_config,
)
trainer.train()

# Merge adapter into base weights for zero-overhead serving
base_model = AutoModelForCausalLM.from_pretrained("HuggingFaceTB/SmolLM3-3B-Base", dtype=torch.bfloat16)
peft_model = PeftModel.from_pretrained(base_model, "lora-adapter", dtype=torch.bfloat16)
merged_model = peft_model.merge_and_unload()
merged_model.save_pretrained("./merged_smollm3")`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.5 Hands-On Exercises: Base vs Instruct & SmolTalk2
  // =========================================================================
  {
    id: "smol-1-5-hands-on-sft",
    courseId: "smol-course",
    chapterNumber: 1,
    unitCode: "1.5",
    unitTitle: "Hands-On: SmolLM3 Reasoning & SmolTalk2",
    hook: "What happens when the same prompt hits Base vs Instruct?",
    intuition: "Base models autocomplete raw text; instruct models follow system rules and think tags.",
    builder: "Inspect HuggingFaceTB/smoltalk2 (25 splits, 3.38M rows) and standardize messages schemas.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a hands-on exercise step to inspect SmolLM3 behavior:",
      items: [
        { label: "Base Completion", output: "Continues prompt as prose ('Why is it thought...')" },
        { label: "/no_think Mode", output: "Emits empty <think></think> then direct answer" },
        { label: "/think Mode", output: "Reasons step-by-step inside <think>...</think>" },
        { label: "SmolTalk2 SFT", output: "25 splits (3,383,242 rows) across tool, math & chat" },
      ],
    },
    reference: {
      hfTitle: "1.4 Hands-On Exercises: Fine-Tuning SmolLM3",
      hfUrl: "https://huggingface.co/learn/smol-course/unit1/4",
      cardlets: [
        "Exercise 1 (Base vs Instruct & Reasoning): `SmolLM3-3B-Base` continues prompts statistically without chat delimiters, whereas `SmolLM3-3B` parses ChatML roles and switches between `/no_think` (empty `<think></think>`) and `/think` (step-by-step trace).",
        "Exercise 2 (SmolTalk2 Exploration): `load_dataset('HuggingFaceTB/smoltalk2', 'SFT')` exposes 25 splits totaling 3,383,242 rows—including `smolagents_toolcalling_traces_think`, `OpenThoughts3_1.2M_think`, `hermes_function_calling_v1_no_think`, and `xlam_traces_no_think`.",
        "Standardizing Custom Datasets: Map Q&A or instruction columns into unified `[{'role': 'user', 'content': ...}, {'role': 'assistant', 'content': ...}]` lists before feeding `SFTTrainer`."
      ],
      codeSnippet: `from datasets import load_dataset
from transformers import AutoTokenizer

# Explore SmolTalk2 SFT mixture (25 splits, 3.38M rows)
dataset_dict = load_dataset("HuggingFaceTB/smoltalk2", "SFT")
print("Total splits:", len(dataset_dict))
print("Total rows:", sum(dataset_dict[s].num_rows for s in dataset_dict))

# Standardize custom QA datasets into chat messages
def process_qa_dataset(examples, question_col, answer_col):
    return {
        "messages": [
            [{"role": "user", "content": q}, {"role": "assistant", "content": a}]
            for q, a in zip(examples[question_col], examples[answer_col])
        ]
    }`,
      summaryOutput: "Total splits: 25 | Total rows: 3,383,242 | /no_think vs /think verified",
      rawOutput: `Using CUDA GPU: NVIDIA A100-SXM4-40GB (42.5GB)
Total splits: 25
Number of total rows: 3383242
/no_think -> <think>\n\n</think> 15 * 24 = 360
/think    -> <think> Okay, let's see. Break 24 into 20 + 4... </think> 360`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.6 HF Jobs, Leaderboard Submission & Unit 1 Quiz
  // =========================================================================
  {
    id: "smol-1-6-hf-jobs-quiz",
    courseId: "smol-course",
    chapterNumber: 1,
    unitCode: "1.6",
    unitTitle: "HF Jobs, Leaderboard & Unit 1 Quiz",
    hook: "No local GPU? Launch TRL scripts straight to Hugging Face Jobs.",
    intuition: "PEP 723 inline dependencies let hf jobs uv run train, push, and eval cleanly.",
    builder: "Run trl/scripts/sft.py on a10g-large, evaluate with lighteval vllm, and pass the Unit 1 quiz.",
    stage: {
      kind: "quiz-preview",
      question: "Which add_generation_prompt setting is right when formatting training conversations?",
      options: [
        { text: "add_generation_prompt=False (completed conversations)", correct: true },
        { text: "add_generation_prompt=True (appends trailing assistant tag)", correct: false },
        { text: "continue_final_message=True for every training row", correct: false },
      ],
      explanation: "Training uses completed conversations (`add_generation_prompt=False`); inference/evaluation sets `True` so the model starts an assistant reply.",
    },
    reference: {
      hfTitle: "1.5–1.6 Training with HF Jobs, Leaderboard Submission & Unit 1 Quiz",
      hfUrl: "https://huggingface.co/learn/smol-course/unit1/5",
      cardlets: [
        "Hugging Face Jobs (`hf jobs uv run`): Runs Python scripts with inline `# /// script` PEP 723 dependencies on managed GPUs (`t4-small` 16GB, `l4x1`/`a10g-large` 24GB, `a100-large` 40GB) using `--secrets HF_TOKEN`.",
        "Zero-Code TRL Training: Pass TRL's maintained `sft.py` URL directly with `--use_peft --lora_r 8 --lora_alpha 16 --report_to trackio --push_to_hub`.",
        "Leaderboard Submission Flow: (1) Train & push to Hub, (2) Evaluate via `hf jobs uv run --with 'lighteval[vllm]'` on `lighteval|gsm8k|0|0`, (3) Open a PR adding your model and `--results-org` dataset to `submissions.json`."
      ],
      codeSnippet: `# Launch TRL SFT with LoRA on Hugging Face Jobs
hf jobs uv run \\
  --flavor a10g-large \\
  --timeout 2h \\
  --secrets HF_TOKEN \\
  "https://raw.githubusercontent.com/huggingface/trl/main/trl/scripts/sft.py" \\
  --model_name_or_path HuggingFaceTB/SmolLM3-3B-Base \\
  --dataset_name HuggingFaceTB/smoltalk2_everyday_convs_think \\
  --learning_rate 5e-5 \\
  --per_device_train_batch_size 4 \\
  --max_steps 1000 \\
  --use_peft --lora_r 8 --lora_alpha 16 \\
  --report_to trackio --push_to_hub \\
  --hub_model_id your-username/smollm3-lora-sft`,
      quizzes: [
        {
          id: "smol-u1-q1",
          question: "1. What is the key difference between SmolLM3-3B-Base and SmolLM3-3B during inference?",
          options: [
            { text: "Base models statistically continue raw text; Instruct models follow ChatML turns and instructions.", correct: true },
            { text: "Base models use fewer parameters than Instruct models.", correct: false },
            { text: "Instruct models cannot accept system prompts.", correct: false },
          ],
          explanation: "SmolLM3-3B is supervised fine-tuned on chat-templated instruction datasets like SmolTalk2 so it answers instructions rather than continuing prose.",
        },
        {
          id: "smol-u1-q2",
          question: "2. When should you set `add_generation_prompt=True` in `tokenizer.apply_chat_template()`?",
          options: [
            { text: "During inference or evaluation so the prompt ends with `<|im_start|>assistant`.", correct: true },
            { text: "When formatting completed multi-turn conversations for SFT training.", correct: false },
            { text: "Together with `continue_final_message=True`.", correct: false },
          ],
          explanation: "`add_generation_prompt=True` signals the model to begin an assistant response at inference time; it cannot be combined with `continue_final_message=True`.",
        },
        {
          id: "smol-u1-q3",
          question: "3. What happens during SFT if validation loss rises while training loss keeps dropping?",
          options: [
            { text: "The model is overfitting to training examples.", correct: true },
            { text: "The learning rate is too low and the model is underfitting.", correct: false },
            { text: "Padding tokens are missing from the dataset.", correct: false },
          ],
          explanation: "A growing gap with rising validation loss indicates overfitting—reduce epochs/steps, increase data diversity, or apply early stopping.",
        },
        {
          id: "smol-u1-q4",
          question: "4. Why do we call `peft_model.merge_and_unload()` after LoRA training?",
          options: [
            { text: "It folds the low-rank adapter deltas back into the base weights for zero-latency deployment.", correct: true },
            { text: "It deletes the base model weights to save disk space.", correct: false },
            { text: "It converts float16 weights into 4-bit QLoRA automatically.", correct: false },
          ],
          explanation: "Merging combines base + adapter weights into one standalone model so serving needs no separate adapter runtime overhead.",
        },
      ],
    },
  },
];
