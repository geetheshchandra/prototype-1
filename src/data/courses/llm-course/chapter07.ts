import type { LearningCard } from "../../../types/curriculum";

export const LLM_CHAPTER_07_CARDS: LearningCard[] = [
  // =========================================================================
  // 7.1 Introduction
  // =========================================================================
  {
    id: "llm-7-1-intro",
    courseId: "llm-course",
    chapterNumber: 7,
    unitCode: "7.1",
    unitTitle: "Classical NLP Tasks Overview",
    hook: "Six foundational NLP tasks power every modern language system.",
    intuition: "Token tagging, masking, translation, summarization, causal generation, and QA share one toolkit.",
    builder: "Train every task two ways: fast Trainer API or custom Accelerate loops.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Trainer API (High-Level)",
      leftSubtitle: "Built-in loops, Hub push, logging & evaluation",
      rightTitle: "Accelerate Loop (Custom)",
      rightSubtitle: "Full PyTorch control, custom losses & TPU/multi-GPU",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "7.1 Introduction to Classical NLP Tasks",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter7/1",
      cardlets: [
        "Chapter 7 brings together Transformers, Trainer, Accelerate (Ch 3), Hub sharing (Ch 4), Datasets (Ch 5), and Tokenizers (Ch 6).",
        "Six core tasks covered: (1) Token classification (NER/POS/Chunking), (2) Masked language modeling (BERT domain adaptation), (3) Translation, (4) Summarization, (5) Causal language modeling from scratch (GPT-2), (6) Extractive question answering (SQuAD).",
        "Each section can be read independently and demonstrates both the high-level `Trainer` / `Seq2SeqTrainer` API and a custom distributed PyTorch training loop using 🤗 `Accelerate`.",
        "Understanding these fundamental objectives, data collators, and metrics is essential for working effectively with modern LLMs."
      ],
      table: {
        headers: ["Task", "Model Class", "Data Collator", "Primary Metric"],
        rows: [
          ["Token Classification", "AutoModelForTokenClassification", "DataCollatorForTokenClassification", "seqeval (F1)"],
          ["Masked LM", "AutoModelForMaskedLM", "DataCollatorForLanguageModeling (mlm=True)", "Perplexity"],
          ["Translation", "AutoModelForSeq2SeqLM", "DataCollatorForSeq2Seq", "SacreBLEU"],
          ["Summarization", "AutoModelForSeq2SeqLM", "DataCollatorForSeq2Seq", "ROUGE"],
          ["Causal LM", "GPT2LMHeadModel / AutoModelForCausalLM", "DataCollatorForLanguageModeling (mlm=False)", "Loss / Perplexity"],
          ["Extractive QA", "AutoModelForQuestionAnswering", "default_data_collator (max_length padded)", "Exact Match & F1"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 7.2 Token Classification
  // =========================================================================
  {
    id: "llm-7-2-token-classification",
    courseId: "llm-course",
    chapterNumber: 7,
    unitCode: "7.2",
    unitTitle: "Token Classification (NER, POS, Chunking)",
    hook: "How do labels survive when one word splits into subwords?",
    intuition: "Subword tokenizers split words; align entity tags with word_ids() and ignore specials.",
    builder: "Use is_split_into_words=True, -100 masks, DataCollatorForTokenClassification, and seqeval.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Pre-tokenized Words", detail: "['British', 'lamb'] -> [7, 0]" },
        { label: "2. Subword + word_ids()", detail: "['la', '##mb'] -> word_ids [7, 7]" },
        { label: "3. Align & -100 Mask", detail: "[CLS]->-100, B-XXX -> I-XXX" },
        { label: "4. seqeval Metric", detail: "Precision · Recall · F1 strings" },
      ],
    },
    reference: {
      hfTitle: "7.2 Token Classification (NER on CoNLL-2003)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter7/2",
      cardlets: [
        "Token classification assigns a label to each token in a sentence: Named Entity Recognition (NER), Part-of-Speech tagging (POS), and Chunking (BIO tags: `B-` beginning, `I-` inside, `O` outside).",
        "Dataset `conll2003` stores pre-tokenized word lists in `tokens` and integer tag sequences in `ner_tags` (`['O', 'B-PER', 'I-PER', 'B-ORG', 'I-ORG', 'B-LOC', 'I-LOC', 'B-MISC', 'I-MISC']`).",
        "Tokenize pre-split words using a fast tokenizer (`tokenizer.is_fast == True`) with `tokenizer(examples['tokens'], truncation=True, is_split_into_words=True)`.",
        "Alignment rule in `align_labels_with_tokens()`: special tokens (`word_id is None`) receive `-100` (ignored by PyTorch cross-entropy loss). When a word splits into multiple subwords, keep the first subword's `B-XXX` label and shift subsequent subwords to `I-XXX` (`label += 1` if `label % 2 == 1`).",
        "`DataCollatorForTokenClassification(tokenizer=tokenizer)` dynamically pads both `input_ids` and `labels` (padding labels with `-100`, unlike `DataCollatorWithPadding`).",
        "Evaluation uses `evaluate.load('seqeval')`, which requires string labels (not ints) after stripping `-100` entries and taking `np.argmax(logits, axis=-1)`.",
        "Always pass `id2label` and `label2id` into `AutoModelForTokenClassification.from_pretrained()` and verify `model.config.num_labels`—a mismatch triggers `CUDA error: device-side assert triggered`.",
        "In a custom `Accelerate` loop, use `accelerator.pad_across_processes(..., dim=1, pad_index=-100)` before `accelerator.gather()` so distributed batches share identical shapes, and `accelerator.unwrap_model(model).save_pretrained(..., save_function=accelerator.save)`."
      ],
      codeSnippet: `from datasets import load_dataset
from transformers import AutoTokenizer, DataCollatorForTokenClassification, AutoModelForTokenClassification, TrainingArguments, Trainer
import evaluate, numpy as np

raw_datasets = load_dataset("conll2003")
label_names = raw_datasets["train"].features["ner_tags"].feature.names
tokenizer = AutoTokenizer.from_pretrained("bert-base-cased")

def align_labels_with_tokens(labels, word_ids):
    new_labels, current_word = [], None
    for word_id in word_ids:
        if word_id != current_word:
            current_word = word_id
            new_labels.append(-100 if word_id is None else labels[word_id])
        elif word_id is None:
            new_labels.append(-100)
        else:
            label = labels[word_id]
            if label % 2 == 1:  # Convert B-XXX to I-XXX for inner subwords
                label += 1
            new_labels.append(label)
    return new_labels

def tokenize_and_align_labels(examples):
    tokenized = tokenizer(examples["tokens"], truncation=True, is_split_into_words=True)
    tokenized["labels"] = [
        align_labels_with_tokens(labels, tokenized.word_ids(i))
        for i, labels in enumerate(examples["ner_tags"])
    ]
    return tokenized

tokenized_datasets = raw_datasets.map(tokenize_and_align_labels, batched=True, remove_columns=raw_datasets["train"].column_names)
data_collator = DataCollatorForTokenClassification(tokenizer=tokenizer)
metric = evaluate.load("seqeval")

id2label = {i: l for i, l in enumerate(label_names)}
label2id = {v: k for k, v in id2label.items()}
model = AutoModelForTokenClassification.from_pretrained("bert-base-cased", id2label=id2label, label2id=label2id)

# Inference with aggregation_strategy="simple"
from transformers import pipeline
token_classifier = pipeline("token-classification", model="huggingface-course/bert-finetuned-ner", aggregation_strategy="simple")
token_classifier("My name is Sylvain and I work at Hugging Face in Brooklyn.")`,
      summaryOutput: "PER: Sylvain (0.999) | ORG: Hugging Face (0.965) | LOC: Brooklyn (0.999)",
      rawOutput: `[{'entity_group': 'PER', 'score': 0.9988506, 'word': 'Sylvain', 'start': 11, 'end': 18},
 {'entity_group': 'ORG', 'score': 0.9647625, 'word': 'Hugging Face', 'start': 33, 'end': 45},
 {'entity_group': 'LOC', 'score': 0.9986118, 'word': 'Brooklyn', 'start': 49, 'end': 57}]`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 7.3 Fine-tuning a Masked Language Model
  // =========================================================================
  {
    id: "llm-7-3-masked-lm",
    courseId: "llm-course",
    chapterNumber: 7,
    unitCode: "7.3",
    unitTitle: "Masked LM & Domain Adaptation",
    hook: "Teach Wikipedia-trained BERT to speak fluent movie reviews.",
    intuition: "Chunk raw domain text into equal blocks and randomly mask 15% of tokens.",
    builder: "Use AutoModelForMaskedLM, group_texts(), DataCollatorForLanguageModeling, and Perplexity.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Pretrained DistilBERT (Wiki)",
      leftSubtitle: "Perplexity 21.75 · 'great deal / success / feat'",
      rightTitle: "IMDb-Adapted DistilBERT",
      rightSubtitle: "Perplexity 11.32 · 'great movie / film / story'",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "7.3 Fine-Tuning a Masked Language Model (Domain Adaptation)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter7/3",
      cardlets: [
        "Domain adaptation (popularized by ULMFiT in 2018) continues pretraining a language model on unlabeled in-domain text (e.g., legal contracts, science papers, IMDb reviews) before downstream classification.",
        "`distilbert-base-uncased` (67M params, knowledge-distilled from 110M BERT) trains ~2x faster with minimal performance loss.",
        "Concatenate-and-chunk preprocessing (`group_texts()`): tokenize without truncation (`word_ids` saved for whole-word masking), concatenate all reviews into one stream, split into fixed `chunk_size=128` blocks (model max is `tokenizer.model_max_length=512`), drop the remainder chunk, and set `labels = input_ids.copy()`.",
        "`DataCollatorForLanguageModeling(tokenizer=tokenizer, mlm_probability=0.15)` randomly inserts `[MASK]` tokens on the fly per batch.",
        "Whole Word Masking (`whole_word_masking_data_collator`): uses `word_ids` to mask all subwords of a word together (`wwm_probability=0.2`); requires `remove_unused_columns=False` in `TrainingArguments` so `word_ids` isn't stripped.",
        "Perplexity = `math.exp(eval_loss)` measures how surprised the model is by unseen domain text (lower is better: drops from `21.75` to `11.32` on IMDb).",
        "Deterministic evaluation in `Accelerate`: random masking on each eval run fluctuates perplexity; fix this by running `insert_random_mask()` once on the test set and evaluating with `default_data_collator`."
      ],
      codeSnippet: `import math, torch
from datasets import load_dataset
from transformers import AutoModelForMaskedLM, AutoTokenizer, DataCollatorForLanguageModeling, TrainingArguments, Trainer

model_checkpoint = "distilbert-base-uncased"
model = AutoModelForMaskedLM.from_pretrained(model_checkpoint)
tokenizer = AutoTokenizer.from_pretrained(model_checkpoint)
imdb_dataset = load_dataset("imdb")

def tokenize_function(examples):
    result = tokenizer(examples["text"])
    if tokenizer.is_fast:
        result["word_ids"] = [result.word_ids(i) for i in range(len(result["input_ids"]))]
    return result

tokenized_datasets = imdb_dataset.map(tokenize_function, batched=True, remove_columns=["text", "label"])
chunk_size = 128

def group_texts(examples):
    concatenated = {k: sum(examples[k], []) for k in examples.keys()}
    total_len = (len(concatenated[list(examples.keys())[0]]) // chunk_size) * chunk_size
    result = {k: [t[i : i + chunk_size] for i in range(0, total_len, chunk_size)] for k, t in concatenated.items()}
    result["labels"] = result["input_ids"].copy()
    return result

lm_datasets = tokenized_datasets.map(group_texts, batched=True)
downsampled = lm_datasets["train"].train_test_split(train_size=10_000, test_size=1_000, seed=42)
data_collator = DataCollatorForLanguageModeling(tokenizer=tokenizer, mlm_probability=0.15)

args = TrainingArguments(
    output_dir="distilbert-base-uncased-finetuned-imdb",
    evaluation_strategy="epoch", learning_rate=2e-5, weight_decay=0.01,
    per_device_train_batch_size=64, per_device_eval_batch_size=64, fp16=True, push_to_hub=True,
)
trainer = Trainer(model=model, args=args, train_dataset=downsampled["train"], eval_dataset=downsampled["test"], data_collator=data_collator, tokenizer=tokenizer)
print(f">>> Perplexity before: {math.exp(trainer.evaluate()['eval_loss']):.2f}")
trainer.train()
print(f">>> Perplexity after: {math.exp(trainer.evaluate()['eval_loss']):.2f}")`,
      summaryOutput: "Perplexity: 21.75 -> 11.32 | 'This is a great [MASK].' -> movie, film, story",
      rawOutput: `>>> Perplexity: 21.75
>>> Perplexity: 11.32
# Epoch-by-epoch Accelerate fixed-mask perplexity:
>>> Epoch 0: Perplexity: 11.3975
>>> Epoch 1: Perplexity: 10.9049
>>> Epoch 2: Perplexity: 10.7295
# fill-mask output:
>>> this is a great movie. / film. / story. / movies. / character.`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 7.4 Translation
  // =========================================================================
  {
    id: "llm-7-4-translation",
    courseId: "llm-course",
    chapterNumber: 7,
    unitCode: "7.4",
    unitTitle: "Translation (Seq2Seq & SacreBLEU)",
    hook: "Why does translating targets with the source tokenizer break French?",
    intuition: "Source and target languages need separate vocabularies—plus right-shifted decoder inputs.",
    builder: "Pass text_target=targets, DataCollatorForSeq2Seq, Seq2SeqTrainer, and SacreBLEU.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Generic Marian (OPUS)",
      leftSubtitle: "'threads' -> 'threads' · BLEU 39.27",
      rightTitle: "KDE4 Fine-Tuned Marian",
      rightSubtitle: "'threads' -> 'fils de discussion' · BLEU 52.94",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "7.4 Translation (Marian EN-FR on KDE4)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter7/4",
      cardlets: [
        "Sequence-to-sequence models map one sequence to another (translation, style transfer, generative QA). Fine-tuning `Helsinki-NLP/opus-mt-en-fr` on `kde4` adapts technical terms (`threads` -> `fils de discussion`, `plugin` -> `module d'extension`).",
        "Always pass target texts via `tokenizer(inputs, text_target=targets, max_length=128, truncation=True)` so the target-side SentencePiece vocabulary is used instead of shredding target words with the source tokenizer.",
        "Notes for other models: multilingual tokenizers (`mBART`, `M2M100`) require `tokenizer.src_lang` and `tokenizer.tgt_lang`; `T5` expects task prefixes like `translate: English to French:`.",
        "`DataCollatorForSeq2Seq(tokenizer, model=model)` pads inputs with `pad_token_id`, pads `labels` with `-100`, and automatically creates `decoder_input_ids` by shifting `labels` one token right with a leading decoder start/pad token.",
        "`Seq2SeqTrainer` + `Seq2SeqTrainingArguments(predict_with_generate=True)` calls `model.generate()` during evaluation instead of teacher-forced logits.",
        "SacreBLEU (`evaluate.load('sacrebleu')`) standardizes tokenization across models (score 0–100, penalizes repetitions and overly short outputs); `references` must be a list of lists of strings (`[[ref]]`). Fine-tuning boosts BLEU from `39.27` to `52.94` (and `54.44` with Accelerate)."
      ],
      codeSnippet: `from datasets import load_dataset
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM, DataCollatorForSeq2Seq, Seq2SeqTrainingArguments, Seq2SeqTrainer
import evaluate, numpy as np

split_datasets = load_dataset("kde4", lang1="en", lang2="fr")["train"].train_test_split(train_size=0.9, seed=20)
split_datasets["validation"] = split_datasets.pop("test")

model_checkpoint = "Helsinki-NLP/opus-mt-en-fr"
tokenizer = AutoTokenizer.from_pretrained(model_checkpoint)

def preprocess_function(examples):
    inputs = [ex["en"] for ex in examples["translation"]]
    targets = [ex["fr"] for ex in examples["translation"]]
    return tokenizer(inputs, text_target=targets, max_length=128, truncation=True)

tokenized_datasets = split_datasets.map(preprocess_function, batched=True, remove_columns=split_datasets["train"].column_names)
model = AutoModelForSeq2SeqLM.from_pretrained(model_checkpoint)
data_collator = DataCollatorForSeq2Seq(tokenizer, model=model)
metric = evaluate.load("sacrebleu")

def compute_metrics(eval_preds):
    preds, labels = eval_preds
    if isinstance(preds, tuple):
        preds = preds[0]
    decoded_preds = [p.strip() for p in tokenizer.batch_decode(preds, skip_special_tokens=True)]
    labels = np.where(labels != -100, labels, tokenizer.pad_token_id)
    decoded_labels = [[l.strip()] for l in tokenizer.batch_decode(labels, skip_special_tokens=True)]
    return {"bleu": metric.compute(predictions=decoded_preds, references=decoded_labels)["score"]}

args = Seq2SeqTrainingArguments(
    "marian-finetuned-kde4-en-to-fr", evaluation_strategy="no", save_strategy="epoch",
    learning_rate=2e-5, per_device_train_batch_size=32, per_device_eval_batch_size=64,
    weight_decay=0.01, save_total_limit=3, num_train_epochs=3, predict_with_generate=True, fp16=True, push_to_hub=True,
)
trainer = Seq2SeqTrainer(model, args, train_dataset=tokenized_datasets["train"], eval_dataset=tokenized_datasets["validation"], data_collator=data_collator, tokenizer=tokenizer, compute_metrics=compute_metrics)
trainer.train()`,
      summaryOutput: "eval_bleu: 39.27 -> 52.94 (Trainer) | 54.44 (Accelerate)",
      rawOutput: `Before: {'eval_loss': 1.6964, 'eval_bleu': 39.2687}
After 3 epochs: {'eval_loss': 0.8559, 'eval_bleu': 52.9416, 'epoch': 3.0}
Accelerate loop: epoch 0: 53.47 -> epoch 1: 54.24 -> epoch 2: 54.44`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 7.5 Summarization
  // =========================================================================
  {
    id: "llm-7-5-summarization",
    courseId: "llm-course",
    chapterNumber: 7,
    unitCode: "7.5",
    unitTitle: "Summarization (mT5 & ROUGE)",
    hook: "Exact match fails summarization—so how do we score gist quality?",
    intuition: "ROUGE measures unigram, bigram, and longest-sequence overlap against a Lead-3 baseline.",
    builder: "Fine-tune google/mt5-small with max_target_length=30, nltk sentence splits, and ROUGE.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a ROUGE variant or baseline to inspect what it measures:",
      items: [
        { label: "ROUGE-1", output: "Unigram (single word) overlap precision, recall & F1" },
        { label: "ROUGE-2", output: "Bigram (2-word pair) overlap for phrasing fluency" },
        { label: "ROUGE-L / Lsum", output: "Longest common subsequence (sentence vs full summary)" },
        { label: "Lead-3 Baseline", output: "First 3 sentences via nltk -> 16.74 ROUGE-1" },
      ],
    },
    reference: {
      hfTitle: "7.5 Bilingual Text Summarization (mT5 & ROUGE)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter7/5",
      cardlets: [
        "Dataset construction: load English and Spanish subsets of `amazon_reviews_multi`, filter for `book` and `digital_ebook_purchase` categories, combine with `concatenate_datasets()` + `shuffle()`, and filter out ultra-short titles (`len(review_title.split()) > 2`) so the model doesn't learn 1-word summaries.",
        "mT5 (`google/mt5-small`) uses SentencePiece Unigram segmentation (`▁` prefix, `</s>` EOS), making it effective across 101 languages without needing T5 task prefixes like `summarize:`.",
        "Tokenize inputs (`max_input_length=512`) and target summaries (`max_target_length=30`) cleanly; remove original string columns before passing batches to `DataCollatorForSeq2Seq`.",
        "ROUGE (Recall-Oriented Understudy for Gisting Evaluation): Recall = overlapping words / reference words; Precision = overlapping words / generated words (penalizes verbose summaries); F1 = harmonic mean. `rougeLsum` expects `\\n` between sentences via `nltk.sent_tokenize()`.",
        "Always establish a simple baseline first: Lead-3 (`three_sentence_summary`) scores `rouge1: 16.74`, `rouge2: 8.83`, `rougeL: 15.6`, `rougeLsum: 15.96`. Fine-tuned `mt5-small` beats it on `rouge1: 16.97`, `rougeL: 16.84`, `rougeLsum: 16.85`.",
        "Set `save_total_limit=3` (mT5-small checkpoints are ~1 GB each) and `trainer.push_to_hub(tags='summarization')` so the Hub displays a summarization widget."
      ],
      table: {
        headers: ["Model", "Pretraining Objective", "Multilingual?"],
        rows: [
          ["GPT-2", "Causal LM (append 'TL;DR' for few-shot)", "No"],
          ["PEGASUS", "Predict masked sentences in multi-sentence texts", "No"],
          ["T5", "Text-to-text with prefix prompts (summarize:)", "No"],
          ["mT5", "Multilingual T5 on mC4 (101 languages)", "Yes"],
          ["BART", "Denoising autoencoder (encoder + decoder)", "No"],
          ["mBART-50", "Multilingual BART on 50 languages", "Yes"],
        ],
      },
      codeSnippet: `from transformers import AutoTokenizer, AutoModelForSeq2SeqLM, DataCollatorForSeq2Seq, Seq2SeqTrainingArguments, Seq2SeqTrainer
import evaluate, nltk, numpy as np
nltk.download("punkt")

model_checkpoint = "google/mt5-small"
tokenizer = AutoTokenizer.from_pretrained(model_checkpoint)
rouge_score = evaluate.load("rouge")

def preprocess_function(examples):
    model_inputs = tokenizer(examples["review_body"], max_length=512, truncation=True)
    labels = tokenizer(examples["review_title"], max_length=30, truncation=True)
    model_inputs["labels"] = labels["input_ids"]
    return model_inputs

def compute_metrics(eval_pred):
    predictions, labels = eval_pred
    decoded_preds = tokenizer.batch_decode(predictions, skip_special_tokens=True)
    labels = np.where(labels != -100, labels, tokenizer.pad_token_id)
    decoded_labels = tokenizer.batch_decode(labels, skip_special_tokens=True)
    decoded_preds = ["\\n".join(nltk.sent_tokenize(p.strip())) for p in decoded_preds]
    decoded_labels = ["\\n".join(nltk.sent_tokenize(l.strip())) for l in decoded_labels]
    result = rouge_score.compute(predictions=decoded_preds, references=decoded_labels, use_stemmer=True)
    return {k: round(v.mid.fmeasure * 100, 4) for k, v in result.items()}`,
      summaryOutput: "Lead-3 rouge1: 16.74 -> Fine-tuned mT5 rouge1: 16.97, rougeL: 16.84",
      rawOutput: `Lead-3 baseline: {'rouge1': 16.74, 'rouge2': 8.83, 'rougeL': 15.6, 'rougeLsum': 15.96}
mT5 Seq2SeqTrainer eval: {'eval_loss': 3.0285, 'eval_rouge1': 16.9728, 'eval_rouge2': 8.2969, 'eval_rougeL': 16.8366, 'eval_rougeLsum': 16.851}`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 7.6 Training a Causal Language Model from Scratch
  // =========================================================================
  {
    id: "llm-7-6-causal-lm",
    courseId: "llm-course",
    chapterNumber: 7,
    unitCode: "7.6",
    unitTitle: "Causal LM from Scratch (CodeParrot)",
    hook: "When pretraining beats fine-tuning: building GPT-2 for Python code.",
    intuition: "Stream and filter 180 GB of GitHub Python, chunk to 128 tokens, train fresh weights.",
    builder: "Initialize GPT2LMHeadModel(config), set mlm=False, accumulate gradients, weight key tokens.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Stream & Filter", detail: "180 GB -> 3.26% DS stack (606k files)" },
        { label: "2. Chunk (128 tokens)", detail: "return_overflowing_tokens -> 2.1B tokens" },
        { label: "3. Fresh GPT-2 Init", detail: "GPT2LMHeadModel(config) · 124.2M params" },
        { label: "4. Custom Loss (Accelerate)", detail: "keytoken_weighted_loss (plt, pd, sk)" },
      ],
    },
    reference: {
      hfTitle: "7.6 Training a Causal Language Model from Scratch (CodeParrot GPT-2)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter7/6",
      cardlets: [
        "Train from scratch when your data domain differs sharply from standard pretrained corpora (e.g., music, DNA sequences, or programming languages) and you have massive unlabeled text.",
        "Streaming filtering: stream `transformersbook/codeparrot-train` and keep files mentioning `pandas`, `sklearn`, `matplotlib`, or `seaborn` (keeps `3.26%`, ~6 GB / 606,720 scripts).",
        "Tokenization with `return_overflowing_tokens=True` and `return_length=True` at `context_length=128`: filter chunks where `length == context_length` to yield 16.7M chunks (~2.1B tokens).",
        "Fresh initialization: load `AutoConfig.from_pretrained('gpt2', vocab_size=len(tokenizer), n_ctx=128, bos_token_id=..., eos_token_id=...)` and instantiate `GPT2LMHeadModel(config)` (124.2M parameters) instead of `.from_pretrained()`.",
        "`DataCollatorForLanguageModeling(tokenizer, mlm=False)` copies `input_ids` to `labels` (the causal shift happens internally inside the model).",
        "Gradient accumulation (`per_device_train_batch_size=32`, `gradient_accumulation_steps=8` -> effective batch 256) with cosine LR schedule (`warmup_steps=1000`, `lr=5e-4`).",
        "Custom `Accelerate` twist: `keytoken_weighted_loss()` computes per-sample CrossEntropyLoss (`reduce=False`), weights each sample by `alpha * (1.0 + count(keytoken_ids))` for `plt`, `pd`, `sk`, `fit`, `predict`, excludes `bias` & `LayerNorm.weight` from weight decay via `get_grouped_params()`, and clips gradients with `accelerator.clip_grad_norm_(model.parameters(), 1.0)`."
      ],
      codeSnippet: `from transformers import AutoTokenizer, GPT2LMHeadModel, AutoConfig, DataCollatorForLanguageModeling, Trainer, TrainingArguments

context_length = 128
tokenizer = AutoTokenizer.from_pretrained("huggingface-course/code-search-net-tokenizer")

def tokenize(element):
    outputs = tokenizer(element["content"], truncation=True, max_length=context_length, return_overflowing_tokens=True, return_length=True)
    return {"input_ids": [ids for l, ids in zip(outputs["length"], outputs["input_ids"]) if l == context_length]}

config = AutoConfig.from_pretrained(
    "gpt2", vocab_size=len(tokenizer), n_ctx=context_length,
    bos_token_id=tokenizer.bos_token_id, eos_token_id=tokenizer.eos_token_id,
)
model = GPT2LMHeadModel(config)  # 124.2M random-init parameters

tokenizer.pad_token = tokenizer.eos_token
data_collator = DataCollatorForLanguageModeling(tokenizer, mlm=False)

# Custom Accelerate keytoken loss excerpt:
# shift_labels = inputs[..., 1:].contiguous()
# shift_logits = logits[..., :-1, :].contiguous()
# weights = alpha * (1.0 + torch.stack([(inputs == kt).float() for kt in keytoken_ids]).sum(axis=[0, 2]))`,
      summaryOutput: "Completes plt.scatter(x, y), pd.DataFrame(...), and RandomForestRegressor(...)",
      rawOutput: `GPT-2 size: 124.2M parameters
DatasetDict({ train: 16,702,061 rows, valid: 93,164 rows })
Untrained eval(): (loss=10.9341, perplexity=56057.14)
Prompt: "# create scatter plot with x, y" -> plt.scatter(x, y)`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 7.7 Question Answering
  // =========================================================================
  {
    id: "llm-7-7-question-answering",
    courseId: "llm-course",
    chapterNumber: 7,
    unitCode: "7.7",
    unitTitle: "Extractive Question Answering (SQuAD)",
    hook: "Finding an exact answer span across sliding context windows.",
    intuition: "Long contexts split into overlapping chunks; map answer characters to token start/end indices.",
    builder: "Use return_overflowing_tokens, offset_mapping, sequence_ids(), (0,0) fallback, and n_best decoding.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Sliding Window", detail: "max_length=384, stride=128, only_second" },
        { label: "2. Offset -> Token Span", detail: "sequence_ids()==1 & answer_start..end" },
        { label: "3. Not-in-Chunk Label", detail: "(start=0, end=0) points to [CLS]" },
        { label: "4. n_best Post-Process", detail: "Top 20 start+end logits -> SQuAD EM/F1" },
      ],
    },
    reference: {
      hfTitle: "7.7 Extractive Question Answering (BERT on SQuAD)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter7/7",
      cardlets: [
        "Extractive QA (`AutoModelForQuestionAnswering`) predicts `start_logits` and `end_logits` over `[CLS] question [SEP] context [SEP]` on SQuAD (87,599 train, 10,570 validation).",
        "Handle long contexts with `max_length=384`, `stride=128`, `truncation='only_second'`, `return_overflowing_tokens=True`, `return_offsets_mapping=True`, and `padding='max_length'`.",
        "One example creates multiple features mapped via `overflow_to_sample_mapping`. Use `inputs.sequence_ids(i)` (`1` = context, `0` = question, `None` = special/pad) to find `context_start` and `context_end`.",
        "Training label assignment: if the answer's character span `(start_char, end_char)` is not fully inside `[offset[context_start][0], offset[context_end][1]]`, label `(0, 0)` (`[CLS]`); otherwise walk `offset_mapping` to locate `(start_positions, end_positions)`.",
        "Validation preprocessing stores `example_id` and masks non-context offsets to `None` so post-processing never picks tokens from the question.",
        "Post-processing skips softmax and ranks `(start_index, end_index)` pairs among the top `n_best=20` logits where `0 <= end - start + 1 <= max_answer_length` (`30`) by `start_logit + end_logit` (`log(ab) = log(a) + log(b)`), then maps back to `context[offsets[start][0]:offsets[end][1]]`.",
        "`Trainer` skips mid-training eval (`evaluation_strategy='no'`) because `compute_metrics()` needs `features` + `examples`; `Accelerate` evaluates every epoch (`exact_match: 81.18`, `f1: 88.67`)."
      ],
      codeSnippet: `def preprocess_training_examples(examples):
    questions = [q.strip() for q in examples["question"]]
    inputs = tokenizer(
        questions, examples["context"], max_length=384, truncation="only_second",
        stride=128, return_overflowing_tokens=True, return_offsets_mapping=True, padding="max_length",
    )
    offset_mapping = inputs.pop("offset_mapping")
    sample_map = inputs.pop("overflow_to_sample_mapping")
    answers = examples["answers"]
    start_positions, end_positions = [], []

    for i, offset in enumerate(offset_mapping):
        answer = answers[sample_map[i]]
        start_char = answer["answer_start"][0]
        end_char = start_char + len(answer["text"][0])
        seq_ids = inputs.sequence_ids(i)
        idx = 0
        while seq_ids[idx] != 1: idx += 1
        context_start = idx
        while seq_ids[idx] == 1: idx += 1
        context_end = idx - 1

        if offset[context_start][0] > start_char or offset[context_end][1] < end_char:
            start_positions.append(0); end_positions.append(0)
        else:
            idx = context_start
            while idx <= context_end and offset[idx][0] <= start_char: idx += 1
            start_positions.append(idx - 1)
            idx = context_end
            while idx >= context_start and offset[idx][1] >= end_char: idx -= 1
            end_positions.append(idx + 1)

    inputs["start_positions"], inputs["end_positions"] = start_positions, end_positions
    return inputs`,
      summaryOutput: "SQuAD Validation: exact_match = 81.18, F1 = 88.67",
      rawOutput: `{'exact_match': 81.18259224219489, 'f1': 88.67381321905516}`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 7.8 Mastering LLMs
  // =========================================================================
  {
    id: "llm-7-8-mastering-llms",
    courseId: "llm-course",
    chapterNumber: 7,
    unitCode: "7.8",
    unitTitle: "Mastering LLMs & Collator Recap",
    hook: "From specialized NLP pipelines to general instruction-following LLMs.",
    intuition: "Classical tokenization, architectures, and metrics still underpin modern instruction-tuned LLMs.",
    builder: "Match every task to its exact architecture, collator, and evaluation metric.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a task to review its exact HF data collator:",
      items: [
        { label: "Token Classify", output: "DataCollatorForTokenClassification (pads labels with -100)" },
        { label: "Masked / Causal LM", output: "DataCollatorForLanguageModeling (mlm=True vs False)" },
        { label: "Seq2Seq", output: "DataCollatorForSeq2Seq (shifts decoder_input_ids right)" },
        { label: "Fixed-Length QA", output: "default_data_collator (samples padded to max_length)" },
      ],
    },
    reference: {
      hfTitle: "7.8 Mastering LLMs — From Classical NLP to LLMs",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter7/8",
      cardlets: [
        "Modern LLMs extend classical NLP: they handle multiple tasks zero-shot without task-specific heads, follow instructions, generate coherent context-aware text, and perform chain-of-thought reasoning.",
        "Foundational skills from Chapter 7—subword tokenization, encoder/decoder/seq2seq selection, Trainer vs Accelerate loops, and generation metrics (BLEU, ROUGE, Perplexity)—remain essential when scaling to LLMs.",
        "Next up in Chapter 8: how to systematically debug Transformer errors, training loops, and ask for help on the Hugging Face forums and GitHub."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 7.9 End-of-Chapter Quiz (All 13 Official Questions)
  // =========================================================================
  {
    id: "llm-7-9-quiz",
    courseId: "llm-course",
    chapterNumber: 7,
    unitCode: "7.9",
    unitTitle: "Chapter 7 Official Quiz (13 Qs)",
    hook: "Test your mastery across all six classical NLP tasks.",
    intuition: "Check label alignment, target tokenization, Seq2SeqTrainer, pretraining, and QA windows.",
    builder: "Complete all 13 official Chapter 7 quiz questions offline below.",
    stage: {
      kind: "quiz-preview",
      question: "Why is there a specific Seq2SeqTrainer subclass for sequence-to-sequence problems?",
      options: [
        { text: "Sequence-to-sequence problems require a special evaluation loop using generate()", correct: true },
        { text: "They use a custom loss to ignore -100 labels", correct: false },
        { text: "They always use two separate models", correct: false },
      ],
      explanation: "Seq2SeqTrainer supports predict_with_generate=True so evaluation runs autoregressive generate() instead of single-step logits.",
    },
    reference: {
      hfTitle: "7.9 Chapter 7 Official Quiz (All 13 Questions)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter7/9",
      cardlets: [
        "All 13 official Hugging Face Chapter 7 questions (including multi-select checkpoints) are included below with complete explanations."
      ],
      quizzes: [
        {
          id: "ch7-q1",
          question: "1. Which of the following tasks can be framed as a token classification problem? (Select all that apply)",
          options: [
            { text: "Find the grammatical components in a sentence (POS tagging)", correct: true },
            { text: "Find whether a sentence is grammatically correct or not", correct: false },
            { text: "Find the persons mentioned in a sentence (NER)", correct: true },
            { text: "Find the chunk of words in a sentence that answers a question", correct: false },
          ],
          explanation: "POS tagging and NER assign a class label per word/token; grammaticality is sequence classification and answer extraction is QA.",
        },
        {
          id: "ch7-q2",
          question: "2. What part of the preprocessing for token classification differs from other preprocessing pipelines? (Select all that apply)",
          options: [
            { text: "There is no need to do anything; the texts are already tokenized", correct: false },
            { text: "The texts are given as words, so we only need to apply subword tokenization", correct: true },
            { text: "We use -100 to label the special tokens", correct: false },
            { text: "We need to truncate or pad the labels to the same size as the inputs", correct: true },
          ],
          explanation: "Inputs arrive pre-split into words (`is_split_into_words=True`), and label sequences must be padded/truncated to match token length.",
        },
        {
          id: "ch7-q3",
          question: "3. What problem arises when we tokenize the words in a token classification problem and want to label the tokens?",
          options: [
            { text: "The tokenizer adds special tokens and we have no labels for them", correct: false },
            { text: "Each word can produce several tokens, so we end up with more tokens than we have labels", correct: true },
            { text: "The added tokens have no labels, so there is no problem", correct: false },
          ],
          explanation: "Subword splitting produces more tokens than original word labels, requiring `word_ids()` alignment.",
        },
        {
          id: "ch7-q4",
          question: "4. What does 'domain adaptation' mean?",
          options: [
            { text: "Running a model on a dataset to get predictions for each sample", correct: false },
            { text: "Training a model on a dataset from scratch", correct: false },
            { text: "Fine-tuning a pretrained model on a new dataset so predictions adapt to that domain", correct: true },
            { text: "Adding misclassified samples to make a model more robust", correct: false },
          ],
          explanation: "Domain adaptation fine-tunes a pretrained language model (e.g., via MLM on IMDb) so its weights specialize to the new corpus.",
        },
        {
          id: "ch7-q5",
          question: "5. What are the labels in a masked language modeling problem?",
          options: [
            { text: "Some tokens in the input sentence are randomly masked and the labels are the original input tokens", correct: true },
            { text: "Some tokens are masked and the labels are the original tokens shifted to the left", correct: false },
            { text: "Some tokens are masked and the label is whether the sentence is positive or negative", correct: false },
            { text: "Some tokens are masked and the label is whether two sentences are similar", correct: false },
          ],
          explanation: "MLM reconstructs the original unmasked tokens at masked positions (whereas left-shifted labels are causal LM).",
        },
        {
          id: "ch7-q6",
          question: "6. Which of these tasks can be seen as a sequence-to-sequence problem? (Select all that apply)",
          options: [
            { text: "Writing short reviews of long documents (Summarization)", correct: true },
            { text: "Answering questions about a document (Generative QA)", correct: true },
            { text: "Translating a text in Chinese into English (Translation)", correct: true },
            { text: "Fixing messages so they are in proper English (Style/Grammar transfer)", correct: true },
          ],
          explanation: "All four map an input text sequence to a generated output text sequence.",
        },
        {
          id: "ch7-q7",
          question: "7. What is the proper way to preprocess the data for a sequence-to-sequence problem?",
          options: [
            { text: "Inputs and targets must be sent together with inputs=... and targets=...", correct: false },
            { text: "Inputs and targets are preprocessed in two separate calls without target mode", correct: false },
            { text: "As usual, we just have to tokenize the inputs", correct: false },
            { text: "Process inputs normally and targets in target mode (`text_target=...` / target context manager)", correct: true },
          ],
          explanation: "Target texts must be tokenized in target mode (`text_target=` in modern Transformers or `as_target_tokenizer()`) so the decoder vocabulary is used.",
        },
        {
          id: "ch7-q8",
          question: "8. Why is there a specific subclass of Trainer for sequence-to-sequence problems?",
          options: [
            { text: "Because seq2seq problems use a custom loss to ignore -100", correct: false },
            { text: "Because sequence-to-sequence problems require a special evaluation loop (using generate())", correct: true },
            { text: "Because the targets are texts in sequence-to-sequence problems", correct: false },
            { text: "Because we use two separate models", correct: false },
          ],
          explanation: "`Seq2SeqTrainer` enables `predict_with_generate=True` to generate sequences during evaluation.",
        },
        {
          id: "ch7-q9",
          question: "9. (Keras track) Why is it often unnecessary to specify a loss when calling compile() on a Transformer model?",
          options: [
            { text: "Because Transformer models are trained with unsupervised learning", correct: false },
            { text: "Because the model's internal loss output is used by default", correct: true },
            { text: "Because we compute metrics after training instead", correct: false },
            { text: "Because loss is specified in model.fit() instead", correct: false },
          ],
          explanation: "Hugging Face Transformer models compute task-appropriate loss internally when labels are provided.",
        },
        {
          id: "ch7-q10",
          question: "10. When should you pretrain a new model? (Select all that apply)",
          options: [
            { text: "When there is no pretrained model available for your specific language", correct: true },
            { text: "Whenever you have lots of data, even if a pretrained model already works", correct: false },
            { text: "When you have serious concerns about bias in existing pretrained models", correct: true },
            { text: "When available pretrained models perform poorly before debugging", correct: false },
          ],
          explanation: "Pretrain from scratch only when no suitable pretrained model exists for your language/domain or when eliminating inherited pretraining bias with cleaner data.",
        },
        {
          id: "ch7-q11",
          question: "11. Why is it easy to pretrain a language model on lots and lots of texts?",
          options: [
            { text: "Because there are plenty of texts available on the internet", correct: false },
            { text: "Because the pretraining objective does not require humans to label the data", correct: true },
            { text: "Because Transformers only requires a few lines of code", correct: false },
          ],
          explanation: "Self-supervised objectives (MLM/CLM) derive training labels automatically from raw unlabeled text.",
        },
        {
          id: "ch7-q12",
          question: "12. What are the main challenges when preprocessing data for a question answering task? (Select all that apply)",
          options: [
            { text: "You need to tokenize the inputs", correct: false },
            { text: "Dealing with very long contexts that split into multiple features that may or may not contain the answer", correct: true },
            { text: "Tokenizing answers as separate target sequences", correct: false },
            { text: "Mapping the character answer span to start and end token indices in the tokenized input", correct: true },
          ],
          explanation: "Extractive QA must chunk long contexts with sliding windows and convert character offsets into token `(start_position, end_position)` labels.",
        },
        {
          id: "ch7-q13",
          question: "13. How is post-processing usually done in question answering?",
          options: [
            { text: "The model gives start/end token positions and you decode those tokens", correct: false },
            { text: "Decode tokens from the single highest-scoring feature", correct: false },
            { text: "Take the start/end positions from the highest-scoring feature and match them back to the original context span", correct: true },
            { text: "The model generates an answer directly and you decode it", correct: false },
          ],
          explanation: "Using `offset_mapping`, we slice the original `context` string for the highest-scoring valid `(start, end)` span across all features of that example.",
        },
      ],
    },
  },
];
