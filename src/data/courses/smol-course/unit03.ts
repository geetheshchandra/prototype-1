import type { LearningCard } from "../../../types/curriculum";

export const SMOL_UNIT_03_CARDS: LearningCard[] = [
  // =========================================================================
  // 3.1 Introduction to Vision Language Models
  // =========================================================================
  {
    id: "smol-3-1-vlm-intro",
    courseId: "smol-course",
    chapterNumber: 3,
    unitCode: "3.1",
    unitTitle: "Vision Language Models (VLMs) Intro",
    hook: "How does a next-token language model learn to read charts and photos?",
    intuition: "VLMs connect a vision encoder to a text decoder so images become tokens.",
    builder: "Adapt SmolVLM2-2.2B-Instruct with SFT or DPO and evaluate on MMMU, MathVista, and OCRBench.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a modern VLM trend or benchmark suite:",
      items: [
        { label: "Reasoning VLMs", output: "Multi-step visual math & logic (MMMU, MathVista)" },
        { label: "Agentic VLMs", output: "Navigate UIs & docs from screenshots (MMT-Bench)" },
        { label: "VLA Models", output: "Vision-Language-Action control for robotics" },
        { label: "Document OCR", output: "ChartQA, AI2D diagrams & OCRBench parsing" },
      ],
    },
    reference: {
      hfTitle: "3.1 Introduction to Vision Language Models & Benchmarks",
      hfUrl: "https://huggingface.co/learn/smol-course/unit3/1",
      cardlets: [
        "What Are VLMs: Vision Language Models process images alongside text for image captioning, visual question answering (VQA), document OCR, and multimodal reasoning—still trained to predict the next token.",
        "SmolVLM2 Family: `HuggingFaceTB/SmolVLM2-2.2B-Base` handles general multimodal foundations, while `HuggingFaceTB/SmolVLM2-2.2B-Instruct` is chat-tuned for user instructions.",
        "Key Benchmarks: General (`MMMU`/`MMMU-Pro`, `MMBench` 3k+ MCQs, `MMT-Bench`) and domain-specific (`MathVista`, `AI2D` diagrams, `ScienceQA`, `OCRBench`), unified under the OpenVLM Leaderboard toolkit.",
        "Efficiency Imperative: Image tokens inflate sequence length and memory, making quantization (4-bit/8-bit) and PEFT/LoRA essential for fine-tuning VLMs on single GPUs."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.2 Using Pretrained VLMs & Architecture
  // =========================================================================
  {
    id: "smol-3-2-vlm-architecture",
    courseId: "smol-course",
    chapterNumber: 3,
    unitCode: "3.2",
    unitTitle: "VLM Architecture & AutoProcessor",
    hook: "Why does a VLM need an AutoProcessor instead of just AutoTokenizer?",
    intuition: "AutoProcessor resizes image patches and tokenizes text into one aligned multimodal prompt.",
    builder: "Combine Vision Encoder (CLIP/SigLIP), Projection/Fusion MLP, and Text Decoder via AutoProcessor.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Vision Encoder", detail: "CLIP / SigLIP extracts image patch embeddings" },
        { label: "2. Embedding Projector", detail: "Linear / MLP maps pixels into LLM space" },
        { label: "3. Fusion / Context", detail: "Interleaves <image> tokens with chat text" },
        { label: "4. Text Decoder", detail: "Autoregressively generates grounded answer" },
      ],
    },
    reference: {
      hfTitle: "3.2 Using Pretrained VLMs (Architecture, Processor & Chat Format)",
      hfUrl: "https://huggingface.co/learn/smol-course/unit3/2",
      cardlets: [
        "Four Architectural Blocks: (1) Image/Vision Encoder (e.g., CLIP, SigLIP) converts pixels into compact features, (2) Embedding Projector (MLP/linear) aligns visual vectors with text embeddings, (3) Multimodal Fusion Module enables cross-modal interaction, (4) Text Decoder generates answers.",
        "Multimodal Chat Format: Messages place structured content blocks containing `{\"type\": \"image\"}` alongside `{\"type\": \"text\", \"text\": ...}`, while actual PIL images pass separately into `processor(images=..., text=...)`.",
        "Memory-Efficient Inference: Load `AutoModelForImageTextToText` with `BitsAndBytesConfig` 4-bit quantization (`torch.bfloat16`) and `AutoProcessor` for low-VRAM inference."
      ],
      codeSnippet: `from transformers import AutoProcessor, AutoModelForImageTextToText
import torch

model_name = "HuggingFaceTB/SmolVLM2-2.2B-Instruct"
processor = AutoProcessor.from_pretrained(model_name)
model = AutoModelForImageTextToText.from_pretrained(
    model_name, dtype=torch.bfloat16, device_map="auto"
)

messages = [
    {
        "role": "user",
        "content": [
            {"type": "image", "image": image},
            {"type": "text", "text": "Describe what is happening in this image."},
        ],
    }
]
prompt = processor.apply_chat_template(messages, add_generation_prompt=True)
inputs = processor(images=[image], text=prompt, return_tensors="pt").to(model.device)
output = model.generate(**inputs, max_new_tokens=64)`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.3 Fine-Tuning VLMs (SFT vs DPO & max_length=None)
  // =========================================================================
  {
    id: "smol-3-3-vlm-finetuning",
    courseId: "smol-course",
    chapterNumber: 3,
    unitCode: "3.3",
    unitTitle: "Fine-Tuning VLMs: SFT, DPO & Traps",
    hook: "What single SFTConfig setting silently breaks VLM training if left at default?",
    intuition: "Truncating sequences deletes special image tokens—always set max_length=None for VLMs.",
    builder: "Pair SFTConfig(max_length=None, bf16=True) with LoRA and an images dataset column.",
    stage: {
      kind: "compare-pair",
      leftTitle: "VLM SFT (ChartQA)",
      leftSubtitle: "Labeled image-text pairs · domain & vocabulary adaptation",
      rightTitle: "VLM DPO (Preference)",
      rightSubtitle: "Image + chosen/rejected pairs · tone & hallucination control",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "3.3 Fine-Tuning VLMs (Quantization, SFT vs DPO & HF Jobs)",
      hfUrl: "https://huggingface.co/learn/smol-course/unit3/3",
      cardlets: [
        "Critical `max_length=None` Rule: Each image expands into hundreds of visual tokens; setting a finite `max_length` truncates image tokens and crashes or corrupts alignment. Always pass `max_length=None` (or `--max_length -1` in CLI).",
        "SFT vs DPO for VLMs: Use SFT on labeled image-text datasets (`images` + `messages`) for VQA, captioning, and chart reading; use DPO on `(image + prompt, chosen, rejected)` pairs for subjective style or refusal tuning.",
        "HF Jobs Shortcut: Launch `trl/scripts/sft.py` on `--flavor a100-large` with `--model_name_or_path HuggingFaceTB/SmolVLM2-2.2B-Instruct --dataset_name HuggingFaceM4/ChartQA --report_to trackio`."
      ],
      codeSnippet: `from trl import SFTConfig, SFTTrainer

# Critical: max_length=None prevents truncating image tokens!
training_args = SFTConfig(
    output_dir="./fine_tuned_vlm",
    per_device_train_batch_size=4,
    gradient_accumulation_steps=16,
    num_train_epochs=3,
    learning_rate=5e-5,
    bf16=True,
    gradient_checkpointing=True,
    max_length=None,
)

trainer = SFTTrainer(
    model=model,
    args=training_args,
    train_dataset=vlm_dataset,  # must include 'images' and 'messages'
    peft_config=lora_config,
)`,
      table: {
        headers: ["Feature", "VLM SFT", "VLM DPO"],
        rows: [
          ["Input", "Labeled image-text pairs", "Image-text + chosen/rejected outputs"],
          ["Loss", "Standard supervised cross-entropy", "Preference-based binary loss"],
          ["Goal", "Task & domain adaptation", "Human-aligned, grounded responses"],
          ["Use Case", "ChartQA, VQA, OCR specialization", "Subjective or multi-choice preference"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.4 Hands-On Fine-Tuning SmolVLM2 on ChartQA & Unit 3 Quiz
  // =========================================================================
  {
    id: "smol-3-4-vlm-hands-on-quiz",
    courseId: "smol-course",
    chapterNumber: 3,
    unitCode: "3.4",
    unitTitle: "Hands-On: SmolVLM2 on ChartQA & Quiz",
    hook: "Zero-shot SmolVLM2 guesses '3.' instead of '6'—LoRA on ChartQA fixes it.",
    intuition: "Format ChartQA images and labels into chat messages, then train q_proj/v_proj with LoRA.",
    builder: "Run SFTTrainer on ChartQA or trl sft --max_length -1 on llava-instruct-mix, then quiz.",
    stage: {
      kind: "quiz-preview",
      question: "Why must SFTConfig set max_length=None when fine-tuning SmolVLM2?",
      options: [
        { text: "To avoid truncating embedded image tokens during training", correct: true },
        { text: "Because VLM tokenizers do not have an EOS token", correct: false },
        { text: "To disable LoRA weight merging automatically", correct: false },
      ],
      explanation: "Images expand into many special tokens; truncating sequences clips image tokens and breaks multimodal alignment.",
    },
    reference: {
      hfTitle: "3.4 Hands-On Exercises: Fine-Tuning SmolVLM2-2.2B-Instruct & Quiz",
      hfUrl: "https://huggingface.co/learn/smol-course/unit4/4",
      cardlets: [
        "Baseline Check on `HuggingFaceM4/ChartQA`: On `train[1]` ('How many values are below 40 in Unfavorable graph?', ground truth `'6'`), zero-shot `SmolVLM2-2.2B-Instruct` outputs `'3.'`—motivating domain fine-tuning.",
        "Dataset Formatting: Map each sample into `{'images': [sample['image']], 'messages': [system, user(image + query), assistant(label[0])]}` for `SFTTrainer`.",
        "LoRA & Production CLI: Target `['q_proj', 'v_proj']` (`r=8`, `lora_alpha=16`, `optim='adamw_torch_fused'`, `learning_rate=1e-4`), or run `trl sft --dataset_name trl-lib/llava-instruct-mix --max_length -1 --bf16 True` on HF Jobs (`--with num2words==0.5.14`)."
      ],
      codeSnippet: `from datasets import load_dataset
from peft import LoraConfig
from trl import SFTConfig, SFTTrainer

train_ds, eval_ds = load_dataset("HuggingFaceM4/ChartQA", split=["train[:10%]", "val[:10%]"])

def format_data(sample):
    return {
        "images": [sample["image"]],
        "messages": [
            {"role": "user", "content": [{"type": "image", "image": sample["image"]}, {"type": "text", "text": sample["query"]}]},
            {"role": "assistant", "content": [{"type": "text", "text": sample["label"][0]}]},
        ],
    }

peft_config = LoraConfig(r=8, lora_alpha=16, lora_dropout=0.05, target_modules=["q_proj", "v_proj"], task_type="CAUSAL_LM")
trainer = SFTTrainer(
    model=model,
    args=SFTConfig(output_dir="smolvlm2-chartqa", per_device_train_batch_size=4, gradient_accumulation_steps=4, learning_rate=1e-4, bf16=True, max_length=None),
    train_dataset=[format_data(s) for s in train_ds],
    eval_dataset=[format_data(s) for s in eval_ds],
    peft_config=peft_config,
)`,
      rawOutput: `Query: How many values are below 40 in Unfavorable graph?
Ground truth: 6
Prompt template: <|im_start|>User:<image>How many values are below 40 in Unfavorable graph?<end_of_utterance>\nAssistant:
Zero-shot SmolVLM2-2.2B-Instruct output: 3.`,
      quizzes: [
        {
          id: "smol-u3-q1",
          question: "1. What are the core architectural components of a typical Vision Language Model (VLM)?",
          options: [
            { text: "A vision encoder (e.g. CLIP/SigLIP), an embedding projector/fusion module, and a text decoder.", correct: true },
            { text: "Only a CNN classifier followed by a softmax layer.", correct: false },
            { text: "A speech-to-text encoder paired with a diffusion UNet.", correct: false },
          ],
          explanation: "VLMs extract image embeddings via a vision encoder, project them into text embedding space, and generate tokens with an LLM decoder.",
        },
        {
          id: "smol-u3-q2",
          question: "2. What two top-level columns must a VLM SFT dataset provide to TRL's `SFTTrainer`?",
          options: [
            { text: "`images` and `messages`", correct: true },
            { text: "`chosen` and `rejected`", correct: false },
            { text: "`pixels` and `labels`", correct: false },
          ],
          explanation: "TRL's VLM SFT pipeline expects `images` (the visual inputs) alongside structured multimodal `messages`.",
        },
        {
          id: "smol-u3-q3",
          question: "3. In `trl sft` CLI, which flag prevents truncating image tokens when training SmolVLM2?",
          options: [
            { text: "`--max_length -1`", correct: true },
            { text: "`--max_length 512`", correct: false },
            { text: "`--disable_image_tokens True`", correct: false },
          ],
          explanation: "CLI `--max_length -1` corresponds to Python `SFTConfig(max_length=None)`, disabling truncation so image tokens remain intact.",
        },
      ],
    },
  },
];
