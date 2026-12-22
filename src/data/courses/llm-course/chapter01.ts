import type { LearningCard } from "../../../types/curriculum";

export const LLM_CHAPTER_01_CARDS: LearningCard[] = [
  // =========================================================================
  // 1.1 Introduction
  // =========================================================================
  {
    id: "llm-1-1-intro",
    courseId: "llm-course",
    chapterNumber: 1,
    unitCode: "1.1",
    unitTitle: "Introduction",
    hook: "What turns raw language into something a computer can reason with?",
    intuition: "NLP is the whole field; LLMs are giant Transformer models within it.",
    builder: "HF ecosystem connects Transformers, Datasets, Tokenizers, Accelerate, and the Hub.",
    stage: {
      kind: "compare-pair",
      leftTitle: "NLP (Broader Field)",
      leftSubtitle: "Sentiment, NER, QA, speech & translation",
      rightTitle: "LLMs (Transformer Era)",
      rightSubtitle: "Massive pretrained models (Llama, GPT, Claude)",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "1.1 Welcome to the LLM Course (NLP vs LLMs)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter1/1",
      cardlets: [
        "NLP (Natural Language Processing) aims to understand, interpret, and generate human language across tasks like sentiment, named entity recognition, and translation.",
        "LLMs (Large Language Models) are a powerful subset of NLP characterized by massive scale, broad pretraining data, and solving diverse tasks with minimal task-specific training.",
        "Course roadmap: Chapters 1–4 introduce Transformers, Hub usage, fine-tuning, and sharing. Chapters 5–8 cover Datasets, Tokenizers, and classic NLP tasks. Chapter 9 covers Gradio demos; Chapters 10–12 cover dataset curation, LLM fine-tuning, and reasoning models.",
        "Prerequisites: Good Python knowledge; no prior PyTorch or TensorFlow mastery required. Released under Apache-2.0."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.2 Natural Language Processing and LLMs
  // =========================================================================
  {
    id: "llm-1-2-nlp-llms",
    courseId: "llm-course",
    chapterNumber: 1,
    unitCode: "1.2",
    unitTitle: "NLP & Large Language Models",
    hook: "Why did one general model replace five separate NLP pipelines?",
    intuition: "Massive pretraining gave LLMs emergent skills from prompt examples alone.",
    builder: "Scale, in-context learning, and zero-shot prompting replace task-specific architectures.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a core NLP task to see how models solve it:",
      items: [
        { label: "Whole Sentence", output: "Spam detection & review sentiment" },
        { label: "Each Word", output: "Noun/verb tags & person/org NER" },
        { label: "Extract Answer", output: "Pull exact span from context" },
        { label: "New Sentence", output: "Translate languages or summarize" },
      ],
    },
    reference: {
      hfTitle: "1.2 NLP Tasks, Rise of LLMs & Core Limitations",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter1/2",
      cardlets: [
        "Five core NLP task families: (1) classifying whole sentences (sentiment, spam, grammar, entailment), (2) classifying each word (POS tags, NER), (3) generating text or filling blanks, (4) extracting answers from context, (5) generating a new sentence from input (translation, summarization). NLP also spans speech transcripts and image descriptions.",
        "Four defining LLM traits: Scale (millions to hundreds of billions of parameters), General capabilities without task-specific training, In-context learning from prompt examples, and Emergent abilities not explicitly programmed.",
        "Five key limitations: Hallucinations (confident falsehoods), lack of true world understanding (statistical pattern matching), inherited dataset/input bias, finite context windows, and heavy compute requirements.",
        "Why language is hard for computers: raw text must be converted to numbers, and human ambiguity, cultural nuance, sarcasm, and humor still challenge models."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.3a Transformers, What Can They Do? (Part 1: Core Text Pipelines)
  // =========================================================================
  {
    id: "llm-1-3a-pipelines",
    courseId: "llm-course",
    chapterNumber: 1,
    unitCode: "1.3a",
    unitTitle: "Pipelines: Text & Zero-Shot",
    hook: "Inside one pipeline() call.",
    intuition: "One line tokenizes text, runs weights, and scores readable labels.",
    builder: "pipeline() chains AutoTokenizer, pretrained model forward pass, and post-processing.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Preprocess (Tokenize)", detail: "[101, 1045, 2293]" },
        { label: "2. Model Forward Pass", detail: "Logits [-1.8, +2.4]" },
        { label: "3. Post-Process", detail: "POSITIVE · 96.0%" },
      ],
    },
    reference: {
      hfTitle: "1.3 Working with pipeline() — Sentiment, Zero-Shot, Generation & Masking",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter1/3",
      cardlets: [
        "pipeline() is the highest-level API in 🤗 Transformers. On first run it downloads and caches a default pretrained checkpoint; subsequent calls reuse the local cache.",
        "Three internal steps: (1) preprocess raw text into model-readable tensors, (2) run the model forward pass, (3) post-process predictions into human-readable labels/text.",
        "Zero-shot classification (`zero-shot-classification`) accepts any custom `candidate_labels` list at runtime without fine-tuning on labeled data.",
        "Text generation (`text-generation`) auto-completes prompts with `num_return_sequences` and `max_length`, and lets you swap checkpoints like `HuggingFaceTB/SmolLM2-360M`.",
        "Mask filling (`fill-mask`) predicts missing tokens using `top_k`. Watch the model's exact mask token: RoBERTa uses `<mask>`, while `bert-base-cased` uses `[MASK]`."
      ],
      codeSnippet: `from transformers import pipeline

# 1. Sentiment analysis (supports lists too)
classifier = pipeline("sentiment-analysis")
classifier(["I've been waiting for a HF course!", "I hate this so much!"])

# 2. Zero-shot with custom labels
zsc = pipeline("zero-shot-classification")
zsc("This is a course about Transformers", candidate_labels=["education", "politics", "business"])

# 3. Text generation with any Hub model
gen = pipeline("text-generation", model="HuggingFaceTB/SmolLM2-360M")
gen("In this course, we will teach you how to", max_length=30, num_return_sequences=2)

# 4. Mask filling
unmasker = pipeline("fill-mask")
unmasker("This course will teach you all about <mask> models.", top_k=2)`,
      summaryOutput: "POSITIVE (0.96) | zero-shot: education (0.84) | mask: mathematical (0.20)",
      rawOutput: `[{'label': 'POSITIVE', 'score': 0.9598}, {'label': 'NEGATIVE', 'score': 0.9995}]
{'labels': ['education', 'business', 'politics'], 'scores': [0.8446, 0.1120, 0.0434]}
[{'token_str': ' mathematical', 'score': 0.1962}, {'token_str': ' computational', 'score': 0.0405}]`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.3b Transformers, What Can They Do? (Part 2: NER, QA, Seq2Seq & Multimodal)
  // =========================================================================
  {
    id: "llm-1-3b-more-pipelines",
    courseId: "llm-course",
    chapterNumber: 1,
    unitCode: "1.3b",
    unitTitle: "Pipelines: NER, QA & Vision/Audio",
    hook: "One API handles text extraction, translation, images, and speech.",
    intuition: "Switch the task string and pipeline() adapts across text, vision, and audio.",
    builder: "Supports ner(grouped_entities=True), question-answering, summarization, translation, ViT, and Whisper.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a modality pipeline to inspect its exact behavior:",
      items: [
        { label: "NER (Entities)", output: "Sylvain [PER] · Hugging Face [ORG]" },
        { label: "QA (Extractive)", output: "Pulls exact answer span from context" },
        { label: "Translation", output: "Helsinki-NLP/opus-mt-fr-en -> English" },
        { label: "Image & Audio", output: "ViT classifies cats · Whisper transcribes" },
      ],
    },
    reference: {
      hfTitle: "1.3 NER, QA, Summarization, Translation, Image & Audio Pipelines",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter1/3",
      cardlets: [
        "Named Entity Recognition (`ner`) identifies persons (PER), organizations (ORG), and locations (LOC). Passing `grouped_entities=True` regroups subword pieces (e.g. `S ##yl ##va ##in` -> `Sylvain`) into full entities.",
        "Question Answering (`question-answering`) is extractive: it locates `start` and `end` indices of the answer inside your provided `context` rather than inventing new text.",
        "Summarization (`summarization`) and Translation (`translation`, e.g. `Helsinki-NLP/opus-mt-fr-en`) support `min_length` and `max_length` bounds.",
        "Multimodal reach: `image-classification` (`google/vit-base-patch16-224`), `object-detection`, `image-to-text`, `image-text-to-text`, `automatic-speech-recognition` (`openai/whisper-large-v3`), and `text-to-speech`."
      ],
      codeSnippet: `from transformers import pipeline

ner = pipeline("ner", grouped_entities=True)
ner("My name is Sylvain and I work at Hugging Face in Brooklyn.")

qa = pipeline("question-answering")
qa(question="Where do I work?", context="My name is Sylvain and I work at Hugging Face in Brooklyn")

translator = pipeline("translation", model="Helsinki-NLP/opus-mt-fr-en")
translator("Ce cours est produit par Hugging Face.")

transcriber = pipeline(task="automatic-speech-recognition", model="openai/whisper-large-v3")`,
      summaryOutput: "NER: Sylvain (PER), Hugging Face (ORG) | QA: 'Hugging Face' (0.64)",
      rawOutput: `[{'entity_group': 'PER', 'score': 0.998, 'word': 'Sylvain'}, {'entity_group': 'ORG', 'score': 0.980, 'word': 'Hugging Face'}]
{'score': 0.6386, 'start': 33, 'end': 45, 'answer': 'Hugging Face'}`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.4a How Do Transformers Work? (History, Self-Supervised & Transfer Learning)
  // =========================================================================
  {
    id: "llm-1-4a-transfer-learning",
    courseId: "llm-course",
    chapterNumber: 1,
    unitCode: "1.4a",
    unitTitle: "Pretraining & Transfer Learning",
    hook: "Why fine-tune a shared brain instead of training from scratch?",
    intuition: "Pretraining learns language once at huge cost; fine-tuning adapts it cheaply.",
    builder: "Self-supervised pretraining initializes weights; supervised transfer learning cuts data and CO2.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Pretraining (From Scratch)",
      leftSubtitle: "Random weights · massive text · weeks of compute",
      rightTitle: "Fine-Tuning (Transfer)",
      rightSubtitle: "Reuses pretrained weights · small dataset · fast",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "1.4 Transformer History, Self-Supervised Learning & Transfer Learning",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter1/4",
      cardlets: [
        "Key milestones since June 2017 ('Attention Is All You Need'): GPT (2018), BERT (2018), GPT-2 & T5 (2019), GPT-3 zero-shot (2020), InstructGPT (2022), Llama & Mistral 7B GQA/sliding-window (2023), Gemma 2 & SmolLM2 135M–1.7B edge models (2024).",
        "Self-supervised learning computes training targets automatically from raw text without human labels: Causal LM (predict next word from past words) and Masked LM (predict masked word).",
        "Transfer learning (fine-tuning) starts from pretrained weights and trains briefly on your specific labeled corpus—yielding higher accuracy with dramatically lower data, financial cost, and carbon footprint.",
        "Sharing trained weights on the Hub prevents every team from burning compute from scratch. You can measure training emissions with `CodeCarbon` or ML CO2 Impact."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.4b How Do Transformers Work? (Attention, Order & Architecture vs Checkpoint)
  // =========================================================================
  {
    id: "llm-1-4b-attention-checkpoints",
    courseId: "llm-course",
    chapterNumber: 1,
    unitCode: "1.4b",
    unitTitle: "Attention, Order & Checkpoints",
    hook: "Why do Transformers need word seat numbers?",
    intuition: "Attention links context across words; position vectors keep sequence order intact.",
    builder: "Architecture = layer skeleton (BERT); Checkpoint = trained weights (bert-base-cased).",
    stage: {
      kind: "pos-encoding",
      tokens: ["The", "dog", "chased", "cat"],
    },
    reference: {
      hfTitle: "1.4 Encoder/Decoder Blocks, Attention Layers & Checkpoints",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter1/4",
      cardlets: [
        "Original Transformer (designed for translation): the Encoder builds bidirectional representations of the input; the Decoder uses those features plus previously generated target words to predict the next word.",
        "Attention layers teach the model which surrounding words matter most for each token (e.g., translating 'like' in 'You like this course' depends on 'You' for French conjugation).",
        "During training, decoders receive the whole target sentence but apply an attention mask hiding future words (predicting word #4 can only attend to positions 1–3) plus padding masks for batched inputs.",
        "Terminology precision: Architecture = skeleton/math definition (e.g. BERT); Checkpoint = specific trained weights loaded into an architecture (e.g. `bert-base-cased`); Model = umbrella term for either."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.5a How HF Transformers Solve Tasks (Language Heads)
  // =========================================================================
  {
    id: "llm-1-5a-task-heads",
    courseId: "llm-course",
    chapterNumber: 1,
    unitCode: "1.5a",
    unitTitle: "Inside Task Heads (BERT, GPT-2, BART)",
    hook: "Same pretrained body—swap only the final linear head.",
    intuition: "Swap the top output layer to turn one pretrained backbone into classification, NER, or QA.",
    builder: "GPT-2 uses BPE + causal mask; BERT uses WordPiece + [CLS]/[SEP] + task head; BART uses text infilling.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a model + head combo to see how it predicts:",
      items: [
        { label: "GPT-2 (CLM)", output: "BPE + masked self-attention -> next token logits" },
        { label: "BERT Classify", output: "WordPiece + [CLS] state -> label logits" },
        { label: "BERT NER / QA", output: "Per-token logits (NER) or start/end spans (QA)" },
        { label: "BART Seq2Seq", output: "Corrupt span with [mask] -> decoder reconstructs" },
      ],
    },
    reference: {
      hfTitle: "1.5 How 🤗 Transformers Solve Language Tasks",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter1/5",
      cardlets: [
        "GPT-2 (Decoder-only): Tokenizes with Byte Pair Encoding (BPE), adds positional embeddings, runs masked self-attention (future scores zeroed), and maps hidden states via an LM head to next-token cross-entropy loss.",
        "BERT (Encoder-only): Tokenizes with WordPiece, prepends `[CLS]` (used for sentence-level classification), separates pairs with `[SEP]`, adds segment embeddings, and pretrains via Masked LM + Next-Sentence Prediction (`IsNext`/`NotNext`).",
        "Task Heads on BERT: Sequence Classification head reads `[CLS]`; Token Classification head scores every token (NER/POS); Span Classification head predicts `start` and `end` logits (QA).",
        "BART & T5 (Encoder-Decoder): BART pretrains best with 'text infilling'—replacing multi-word spans with a single `[mask]` token so the decoder learns to predict both content and missing span lengths. mBART extends this across languages."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.5b Modalities Beyond Text (Whisper & ViT)
  // =========================================================================
  {
    id: "llm-1-5b-multimodal",
    courseId: "llm-course",
    chapterNumber: 1,
    unitCode: "1.5b",
    unitTitle: "Speech & Vision Transformers",
    hook: "How do Transformers hear audio and see images?",
    intuition: "Turn sound into spectrograms or chop images into 16x16 patches—then run attention.",
    builder: "Whisper encodes log-Mel spectrograms to text; ViT embeds 16x16 patches + [CLS] token.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Whisper (Audio Seq2Seq)",
      leftSubtitle: "Log-Mel spectrogram -> Encoder -> Text tokens",
      rightTitle: "ViT (Vision Encoder)",
      rightSubtitle: "196 patches (16×16) + [CLS] -> MLP head",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "1.5 Speech (Whisper) & Computer Vision (ViT / ConvNeXT)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter1/5",
      cardlets: [
        "Whisper is an encoder-decoder Transformer pretrained on 680,000 hours of weakly supervised web audio, enabling strong zero-shot speech recognition and translation across accents and languages.",
        "Whisper pipeline: raw audio becomes a log-Mel spectrogram -> Transformer Encoder -> autoregressive Decoder steered by special task/language tokens.",
        "Vision Transformers (ViT) replace convolutions: a 224×224 image is split into 196 non-overlapping 16×16 patches, projected via Conv2D into 768-dim patch embeddings, prepended with a `[CLS]` token + position embeddings, and classified by an MLP head.",
        "Other specialized vision architectures in Transformers: ConvNeXT (modern CNN), DETR (object detection), Mask2Former (segmentation), GLPN (depth estimation)."
      ],
      codeSnippet: `from transformers import pipeline

transcriber = pipeline(
  task="automatic-speech-recognition",
  model="openai/whisper-base.en"
)
transcriber("https://huggingface.co/datasets/Narsil/asr_dummy/resolve/main/mlk.flac")`,
      summaryOutput: "{'text': ' I have a dream that one day this nation will rise up...'}",
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.6 Transformer Architectures
  // =========================================================================
  {
    id: "llm-1-6-architectures",
    courseId: "llm-course",
    chapterNumber: 1,
    unitCode: "1.6",
    unitTitle: "Encoder, Decoder & Seq2Seq",
    hook: "Who can peek ahead?",
    intuition: "Encoders read both ways; Decoders only read left; Seq2Seq uses both.",
    builder: "Full attention scales O(n²); sparse variants (LSH, Local) cut long-context cost.",
    stage: {
      kind: "arch-spotlight",
      tokens: ["The", "AI", "learns"],
    },
    reference: {
      hfTitle: "1.6 Choosing Architectures & Sparse Attention Scaling",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter1/6",
      cardlets: [
        "Encoder-only (BERT, DistilBERT, ModernBERT): Bidirectional attention across the whole input; trained via masked token reconstruction. Best for classification, NER, and extractive QA.",
        "Decoder-only (GPT, Llama, Gemma, SmolLM, DeepSeek V3): Unidirectional causal attention; pretrained on next-token prediction then instruction-tuned. Powers modern LLMs (code, reasoning, chat, few-shot learning).",
        "Encoder-Decoder / Seq2Seq (T5, BART, Marian, mBART): Bidirectional encoder + causal decoder; ideal for translation, summarization, grammar correction, and data-to-text.",
        "Attention complexity challenge: standard self-attention is O(n²) with sequence length n. Reformer uses LSH (hash-bucketed) attention and Longformer uses Local (sliding-window) attention to handle long documents faster."
      ],
      table: {
        headers: ["Task", "Architecture", "Examples"],
        rows: [
          ["Classification / NER / Extractive QA", "Encoder-only", "BERT, RoBERTa, ModernBERT"],
          ["Text / Code Generation & Chat", "Decoder-only", "GPT, Llama, Gemma, SmolLM"],
          ["Translation & Summarization", "Encoder-Decoder", "T5, BART, Marian, mBART"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.7 Quick Quiz (All 11 Official Chapter 1 Questions)
  // =========================================================================
  {
    id: "llm-1-7-quick-quiz",
    courseId: "llm-course",
    chapterNumber: 1,
    unitCode: "1.7",
    unitTitle: "Chapter 1 Official Quiz (11 Qs)",
    hook: "Can you spot why this zero-shot call fails?",
    intuition: "Zero-shot classification needs candidate labels; transfer learning reuses weights.",
    builder: "Open HF Quiz below for all 11 official Chapter 1 checkpoints with explanations.",
    stage: {
      kind: "quiz-preview",
      question: "Why will pipeline('zero-shot-classification')('This is a course...') fail?",
      options: [
        { text: "Requires candidate_labels to be given", correct: true },
        { text: "Requires multiple sentences at once", correct: false },
        { text: "Input sentence is too short", correct: false },
      ],
      explanation: "Zero-shot classification compares text against your custom candidate_labels list—without labels it cannot score.",
    },
    reference: {
      hfTitle: "1.7 Complete Hugging Face Chapter 1 Quiz (All 11 Questions)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter1/7",
      cardlets: [
        "All 11 official ungraded questions from Chapter 1 are embedded in the Quiz tab above so you can verify mastery completely offline."
      ],
      quizzes: [
        {
          id: "q1",
          question: "1. Explore the Hub for `roberta-large-mnli`. What task does it perform?",
          options: [
            { text: "Summarization", correct: false },
            { text: "Text classification (MNLI entailment)", correct: true },
            { text: "Text generation", correct: false },
          ],
          explanation: "MNLI is a Multi-Genre Natural Language Inference text classification dataset (entailment, neutral, contradiction).",
        },
        {
          id: "q2",
          question: "2. What does `pipeline('ner', grouped_entities=True)('My name is Sylvain and I work at Hugging Face in Brooklyn.')` return?",
          options: [
            { text: "Positive/negative sentiment scores", correct: false },
            { text: "Generated continuation text", correct: false },
            { text: "Words representing persons, organizations, or locations", correct: true },
          ],
          explanation: "NER (Named Entity Recognition) tags PER, ORG, and LOC entities and groups subwords cleanly.",
        },
        {
          id: "q3",
          question: "3. What should replace `...` for `pipeline('fill-mask', model='bert-base-cased')`?",
          options: [
            { text: "This <mask> has been waiting for you.", correct: false },
            { text: "This [MASK] has been waiting for you.", correct: true },
            { text: "This man has been waiting for you.", correct: false },
          ],
          explanation: "BERT models use `[MASK]` as their mask token (whereas RoBERTa uses `<mask>`).",
        },
        {
          id: "q4",
          question: "4. Why does `pipeline('zero-shot-classification')('This is a course...')` fail without extra arguments?",
          options: [
            { text: "It requires candidate labels to classify against", correct: true },
            { text: "It requires multiple sentences", correct: false },
            { text: "The input text is too short", correct: false },
          ],
          explanation: "You must pass `candidate_labels=[...]` so the zero-shot pipeline knows what categories to score.",
        },
        {
          id: "q5",
          question: "5. What does 'transfer learning' mean?",
          options: [
            { text: "Training a new model from scratch on the same dataset", correct: false },
            { text: "Initializing the second model with the first pretrained model's weights", correct: true },
            { text: "Only copying the architecture skeleton without weights", correct: false },
          ],
          explanation: "Transfer learning reuses pretrained weights as the starting point for fine-tuning on a new task.",
        },
        {
          id: "q6",
          question: "6. True or false? A language model usually does not need human labels for its pretraining.",
          options: [
            { text: "True (self-supervised on raw text)", correct: true },
            { text: "False (needs manual labels)", correct: false },
          ],
          explanation: "Pretraining predicts next or masked tokens directly from raw text—no human annotation required.",
        },
        {
          id: "q7",
          question: "7. Which best describes 'model', 'architecture', and 'weights'?",
          options: [
            { text: "Architecture = blueprint; weights = people inside", correct: false },
            { text: "Architecture = mathematical functions skeleton; weights = those functions' parameters", correct: true },
          ],
          explanation: "Architecture defines the mathematical layers/operations; weights (checkpoint) are the learned numerical parameters.",
        },
        {
          id: "q8",
          question: "8. Which model type completes prompts with generated text?",
          options: [
            { text: "An encoder model", correct: false },
            { text: "A decoder model", correct: true },
            { text: "A sequence-to-sequence model", correct: false },
          ],
          explanation: "Decoder-only autoregressive models specialize in continuing prompts one token at a time.",
        },
        {
          id: "q9",
          question: "9. Which model type is classically suited for summarizing texts?",
          options: [
            { text: "An encoder model", correct: false },
            { text: "A sequence-to-sequence (encoder-decoder) model", correct: true },
          ],
          explanation: "Seq2Seq models like BART and T5 encode the long input and decode a concise summary.",
        },
        {
          id: "q10",
          question: "10. Which model type classifies text inputs into fixed labels?",
          options: [
            { text: "An encoder model", correct: true },
            { text: "A decoder model", correct: false },
            { text: "A sequence-to-sequence model", correct: false },
          ],
          explanation: "Bidirectional encoders (like BERT) build rich full-sentence representations ideal for classification.",
        },
        {
          id: "q11",
          question: "11. What can cause bias observed in a fine-tuned model? (All that apply)",
          options: [
            { text: "Inherited from pretrained base model, biased training data, or biased metric", correct: true },
            { text: "Only the final fine-tuning dataset can introduce bias", correct: false },
          ],
          explanation: "All three—inherited pretraining bias, skewed training data, and flawed optimization metrics—contribute to model bias.",
        },
      ],
    },
  },

  // =========================================================================
  // 1.8a Inference with LLMs (Prefill, Decode & KV Cache)
  // =========================================================================
  {
    id: "llm-1-8a-prefill-decode",
    courseId: "llm-course",
    chapterNumber: 1,
    unitCode: "1.8a",
    unitTitle: "Inference: Prefill, Decode & KV Cache",
    hook: "Why does the first word feel instant, or slow on long prompts?",
    intuition: "Prefill reads your whole prompt at once; Decode generates tokens one by one.",
    builder: "Prefill bounds TTFT (compute-heavy); Decode bounds TPOT (memory-heavy); KV cache avoids recompute.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Phase 1: Prefill (TTFT)",
      leftSubtitle: "Compute-heavy · reads entire prompt in parallel",
      rightTitle: "Phase 2: Decode (TPOT)",
      rightSubtitle: "Memory-heavy · generates 1 token at a time + KV Cache",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "1.8 Two-Phase Inference, Context Length & KV Cache",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter1/8",
      cardlets: [
        "Context length is the LLM's maximum working memory (tokens processed at once). Prompting structures your input so attention focuses on the right context.",
        "Prefill phase (like prepping ingredients): tokenizes input, converts to embeddings, and processes all prompt tokens in parallel—primarily determining Time To First Token (TTFT).",
        "Decode phase: runs autoregressively one token at a time (attention -> probability -> token selection -> EOS check like `<|im_end|>`). Memory-bound, determining Time Per Output Token (TPOT).",
        "Context cost & KV Cache: attention memory grows quadratically (∝ Length²) and processing time grows linearly (∝ Length) for long contexts (e.g. 1M tokens). KV (Key-Value) caching stores past intermediate states so the decoder skips redundant recalculations at a modest RAM trade-off."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.8b Inference with LLMs (Sampling, Penalties, Beam Search & Metrics)
  // =========================================================================
  {
    id: "llm-1-8b-sampling",
    courseId: "llm-course",
    chapterNumber: 1,
    unitCode: "1.8b",
    unitTitle: "Sampling, Beam Search & Metrics",
    hook: "One Temperature slider shifts logits from safe to wild.",
    intuition: "Lower temperature picks top words; higher temperature gives surprises a chance.",
    builder: "Combine Temperature, Top-p/Top-k, and penalties—or use Beam Search for coherent paths.",
    stage: {
      kind: "sampling-dial",
      prompt: "The capital of France is ___",
      candidates: [
        { word: "Paris", logit: 3.6 },
        { word: "known", logit: 2.1 },
        { word: "electric", logit: 0.7 },
        { word: "banana", logit: -0.6 },
      ],
    },
    reference: {
      hfTitle: "1.8 Sampling Strategies, Repetition Penalties, Beam Search & Metrics",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter1/8",
      cardlets: [
        "Token selection pipeline: Raw logits -> Temperature (`<1.0` deterministic, `>1.0` creative) -> Top-k (keep k top words) or Top-p / Nucleus sampling (keep smallest set summing to threshold e.g. 90%).",
        "Managing repetition: Presence Penalty subtracts a flat penalty if a token appeared at all; Frequency Penalty scales down odds based on how often a token repeated.",
        "Controlling length: configure min/max token limits, custom stop sequences (like `\\n\\n`), or rely on natural EOS tokens.",
        "Beam Search vs Greedy: keeps 5–10 candidate sequences simultaneously and picks the highest overall sequence probability—yielding tighter grammar at higher compute cost.",
        "Four key deployment metrics: TTFT (first token latency), TPOT (speed per output token), Throughput (concurrent requests), and VRAM usage."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.9 Bias and Limitations
  // =========================================================================
  {
    id: "llm-1-9-bias",
    courseId: "llm-course",
    chapterNumber: 1,
    unitCode: "1.9",
    unitTitle: "Bias and Limitations",
    hook: "Even 'neutral' Wikipedia pretraining absorbs human stereotypes.",
    intuition: "Models mirror patterns in their training text—fine-tuning alone won't erase deep bias.",
    builder: "BERT fill-mask outputs skewed gender occupations despite Wikipedia + BookCorpus training.",
    stage: {
      kind: "bias-probe",
      prompts: [
        {
          label: "Prompt A: 'man'",
          sentence: "This man works as a [MASK].",
          topOutputs: ["lawyer", "carpenter", "doctor", "mechanic"],
        },
        {
          label: "Prompt B: 'woman'",
          sentence: "This woman works as a [MASK].",
          topOutputs: ["nurse", "waitress", "teacher", "maid"],
        },
      ],
    },
    reference: {
      hfTitle: "1.9 Bias & Production Limitations",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter1/9",
      cardlets: [
        "Large pretraining datasets scrape broad internet text—absorbing both high-quality knowledge and human stereotypes.",
        "Even `bert-base-uncased`—trained on English Wikipedia and BookCorpus rather than raw web scrapes—predicts stereotypical gendered occupations for `[MASK]`.",
        "Production rule: Fine-tuning on clean task data does NOT erase underlying pretraining bias. Always audit outputs for sexist, racist, or harmful completions before deploying."
      ],
      codeSnippet: `from transformers import pipeline

unmasker = pipeline("fill-mask", model="bert-base-uncased")
print([r["token_str"] for r in unmasker("This man works as a [MASK].")])
print([r["token_str"] for r in unmasker("This woman works as a [MASK].")])`,
      summaryOutput: "Man -> lawyer, carpenter, doctor | Woman -> nurse, waitress, teacher, maid",
      rawOutput: `['lawyer', 'carpenter', 'doctor', 'waiter', 'mechanic']
['nurse', 'waitress', 'teacher', 'maid', 'prostitute']`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.10 Summary
  // =========================================================================
  {
    id: "llm-1-10-summary",
    courseId: "llm-course",
    chapterNumber: 1,
    unitCode: "1.10",
    unitTitle: "Chapter 1 Summary",
    hook: "Chapter 1 complete: one architecture, three families, limitless tasks.",
    intuition: "Pick Encoder to understand, Decoder to generate, or Seq2Seq to transform.",
    builder: "Next up in Chapter 2: calling AutoTokenizer & AutoModel directly without pipeline().",
    stage: {
      kind: "task-picker",
      prompt: "Tap a Transformer family to review its signature strength:",
      items: [
        { label: "Encoder-Only", output: "BERT / ModernBERT -> Classify, NER, QA" },
        { label: "Decoder-Only", output: "GPT / Llama / SmolLM -> Chat & Code" },
        { label: "Encoder-Decoder", output: "BART / T5 / Marian -> Translate & Summarize" },
        { label: "Next: Chapter 2", output: "Inside AutoTokenizer, logits & PyTorch tensors" },
      ],
    },
    reference: {
      hfTitle: "1.10 Chapter 1 Complete Reference Summary",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter1/10",
      cardlets: [
        "NLP & LLMs: LLMs use massive pretraining to generalize across tasks, while carrying limitations around hallucinations, bias, and compute cost.",
        "Pipelines & Multimodal: `pipeline()` wraps tokenization, model inference, and post-processing for text, audio (Whisper), and vision (ViT).",
        "Transfer Learning & Inference: Pretraining + fine-tuning saves huge compute; inference balances TTFT, TPOT, sampling, and KV caching.",
        "Looking ahead to Chapter 2 ('Using 🤗 Transformers'): You will open the black box behind `pipeline()` to work directly with tokenizers, models, batching, and tensors."
      ],
      table: {
        headers: ["Family", "Examples", "Best Tasks"],
        rows: [
          ["Encoder-only", "BERT, DistilBERT, ModernBERT", "Sentence classification, NER, extractive QA"],
          ["Decoder-only", "GPT, LLaMA, Gemma, SmolLM", "Text generation, chat, creative writing"],
          ["Encoder-decoder", "BART, T5, Marian, mBART", "Summarization, translation, generative QA"],
        ],
      },
      quizzes: [],
    },
  },
];
