import type { LearningCard } from "../../../types/curriculum";

export const LLM_CHAPTER_03_CARDS: LearningCard[] = [
  // =========================================================================
  // 3.1 Introduction
  // =========================================================================
  {
    id: "llm-3-1-intro",
    courseId: "llm-course",
    chapterNumber: 3,
    unitCode: "3.1",
    unitTitle: "Fine-Tuning Roadmap",
    hook: "Ready to adapt a pretrained BERT to your own labeled task?",
    intuition: "Fine-tune with the fast Trainer API or write a full custom PyTorch loop.",
    builder: "Chapter 3 pairs Datasets, Trainer, Evaluate, and Accelerate in pure PyTorch.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Trainer API (High-Level)",
      leftSubtitle: "Built-in eval, fp16, gradient accumulation & Hub push",
      rightTitle: "PyTorch + Accelerate",
      rightSubtitle: "Full custom loop control + multi-GPU/TPU scaling",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "3.1 Introduction — Fine-Tuning a Pretrained Model",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter3/1",
      cardlets: [
        "Chapter 3 focuses exclusively on PyTorch to fine-tune a `bert-base-uncased` text classifier using the full Hugging Face ecosystem: 🤗 Datasets, 🤗 Transformers, 🤗 Tokenizers, 🤗 Evaluate, and 🤗 Accelerate.",
        "You will learn three stages: (1) modern data preprocessing with `Dataset.map()` and dynamic padding, (2) fine-tuning via the high-level `Trainer` API, and (3) writing a custom PyTorch loop scaled with `Accelerator`.",
        "You will also learn how to read learning curves (loss and accuracy) to diagnose overfitting, underfitting, and erratic training runs."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.2a Loading & Inspecting Datasets (GLUE MRPC)
  // =========================================================================
  {
    id: "llm-3-2a-loading-mrpc",
    courseId: "llm-course",
    chapterNumber: 3,
    unitCode: "3.2a",
    unitTitle: "Loading Datasets (GLUE MRPC)",
    hook: "Two sentences aren't enough—how do you load 5,801 paraphrase pairs?",
    intuition: "load_dataset() downloads, caches on disk, and splits into train, validation, and test.",
    builder: "load_dataset('glue', 'mrpc') returns a DatasetDict backed by Apache Arrow in HF_HOME.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a piece of the MRPC DatasetDict to inspect it:",
      items: [
        { label: "train (3,668)", output: "sentence1, sentence2, label, idx" },
        { label: "validation (408)", output: "Held-out split for epoch evaluation" },
        { label: "test (1,725)", output: "Final benchmark split after tuning" },
        { label: "ClassLabel", output: "0 = not_equivalent · 1 = equivalent" },
      ],
    },
    reference: {
      hfTitle: "3.2 Processing the Data — Loading GLUE MRPC from the Hub",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter3/2",
      cardlets: [
        "Training on one tiny batch (`loss = model(**batch).loss; loss.backward(); optimizer.step()`) works mechanically, but real generalization needs a full dataset like MRPC (Microsoft Research Paraphrase Corpus): 5,801 sentence pairs labeled for semantic equivalence.",
        "MRPC is one of 10 tasks in the GLUE academic benchmark. `load_dataset('glue', 'mrpc')` returns a `DatasetDict` containing `train` (3,668 rows), `validation` (408 rows), and `test` (1,725 rows).",
        "Datasets are cached as Apache Arrow files on disk under `~/.cache/huggingface/datasets` (customizable via the `HF_HOME` environment variable).",
        "Inspecting `raw_train_dataset.features` reveals `label` is a `ClassLabel(num_classes=2, names=['not_equivalent', 'equivalent'])`, meaning `0` = not equivalent and `1` = equivalent."
      ],
      codeSnippet: `from datasets import load_dataset

raw_datasets = load_dataset("glue", "mrpc")
print(raw_datasets)

raw_train_dataset = raw_datasets["train"]
print(raw_train_dataset[0])
print(raw_train_dataset.features)`,
      summaryOutput: "DatasetDict: train (3,668), validation (408), test (1,725) | ClassLabel 0/1",
      rawOutput: `DatasetDict({
    train: Dataset({features: ['sentence1', 'sentence2', 'label', 'idx'], num_rows: 3668})
    validation: Dataset({features: ['sentence1', 'sentence2', 'label', 'idx'], num_rows: 408})
    test: Dataset({features: ['sentence1', 'sentence2', 'label', 'idx'], num_rows: 1725})
})
{'idx': 0, 'label': 1, 'sentence1': 'Amrozi accused his brother...', 'sentence2': 'Referring to him as only...'}`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.2b Preprocessing: Sentence Pairs, map() & Dynamic Padding + Section Quiz
  // =========================================================================
  {
    id: "llm-3-2b-pairs-map-padding",
    courseId: "llm-course",
    chapterNumber: 3,
    unitCode: "3.2b",
    unitTitle: "Sentence Pairs, map() & Dynamic Padding",
    hook: "Why wait until batch time to pad your tokenized sentences?",
    intuition: "Padding each batch to its own longest sample avoids wasting compute on huge blanks.",
    builder: "Use tokenizer(s1, s2), Dataset.map(batched=True), and DataCollatorWithPadding for dynamic batches.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Pair Encode", detail: "[CLS] s1 [SEP] s2 [SEP] + token_type_ids" },
        { label: "2. map(batched=True)", detail: "Fast Rust tokenization on disk" },
        { label: "3. DataCollatorWithPadding", detail: "Pads batch [8, 67] dynamically" },
      ],
    },
    reference: {
      hfTitle: "3.2 Sentence Pairs, Dataset.map(), Dynamic Padding & Quiz (5 Qs)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter3/2",
      cardlets: [
        "Pass sentence pairs together as `tokenizer(s1, s2)` so BERT formats them as `[CLS] sentence1 [SEP] sentence2 [SEP]` with `token_type_ids` (`0` for first sentence + `[CLS]`/`[SEP]`, `1` for second sentence + final `[SEP]`). Note: DistilBERT does not use `token_type_ids` because it wasn't pretrained with Next Sentence Prediction.",
        "Calling `tokenizer()` directly on all strings loads everything into RAM as lists. Instead, define `tokenize_function` with `truncation=True` (no padding yet!) and run `raw_datasets.map(tokenize_function, batched=True)` to stream through Apache Arrow on disk using multi-threaded Rust tokenizers.",
        "Dynamic padding: `DataCollatorWithPadding(tokenizer=tokenizer)` pads each batch only to the longest sample in THAT batch (e.g. length 67 instead of 512), drastically speeding up GPU training. Caveat: TPUs prefer fixed shapes (`padding='max_length'`)."
      ],
      codeSnippet: `from datasets import load_dataset
from transformers import AutoTokenizer, DataCollatorWithPadding

raw_datasets = load_dataset("glue", "mrpc")
tokenizer = AutoTokenizer.from_pretrained("bert-base-uncased")

def tokenize_function(example):
    return tokenizer(example["sentence1"], example["sentence2"], truncation=True)

tokenized_datasets = raw_datasets.map(tokenize_function, batched=True)
data_collator = DataCollatorWithPadding(tokenizer=tokenizer)

samples = tokenized_datasets["train"][:8]
samples = {k: v for k, v in samples.items() if k not in ["idx", "sentence1", "sentence2"]}
batch = data_collator(samples)
print({k: v.shape for k, v in batch.items()})`,
      summaryOutput: "Batch padded dynamically to max length in batch: [8, 67]",
      rawOutput: `[50, 59, 47, 67, 59, 50, 62, 32]
{'attention_mask': torch.Size([8, 67]), 'input_ids': torch.Size([8, 67]), 'token_type_ids': torch.Size([8, 67]), 'labels': torch.Size([8])}`,
      quizzes: [
        {
          id: "ch3-2-q1",
          question: "1. What is the main advantage of using `Dataset.map()` with `batched=True`?",
          options: [
            { text: "It uses less memory.", correct: false },
            { text: "It processes multiple examples at once, making tokenization much faster.", correct: true },
            { text: "It automatically handles padding for you.", correct: false },
            { text: "It converts the data to PyTorch tensors.", correct: false },
          ],
          explanation: "Fast Rust-backed tokenizers parallelize across batches, delivering huge speedups when given lists of texts via `batched=True`.",
        },
        {
          id: "ch3-2-q2",
          question: "2. Why do we use dynamic padding instead of padding all sequences to the maximum length in the dataset?",
          options: [
            { text: "Dynamic padding is required by the model architecture.", correct: false },
            { text: "It reduces computational overhead by only padding to the maximum length in each batch.", correct: true },
            { text: "It improves model accuracy.", correct: false },
            { text: "It's required when using the DataCollatorWithPadding.", correct: false },
          ],
          explanation: "Padding every sample to 512 wastes attention compute on pad tokens; batch-level padding keeps sequences tight (on GPU/CPU).",
        },
        {
          id: "ch3-2-q3",
          question: "3. What does the `token_type_ids` field represent in BERT tokenization?",
          options: [
            { text: "The position of each token in the sequence.", correct: false },
            { text: "Which sentence each token belongs to when processing sentence pairs.", correct: true },
            { text: "The attention mask for each token.", correct: false },
            { text: "The vocabulary ID of each token.", correct: false },
          ],
          explanation: "`0` marks tokens from the first sentence (`[CLS] s1 [SEP]`), and `1` marks tokens from the second sentence (`s2 [SEP]`).",
        },
        {
          id: "ch3-2-q4",
          question: "4. When loading a dataset with `load_dataset('glue', 'mrpc')`, what does the second argument specify?",
          options: [
            { text: "The version of the dataset to load.", correct: false },
            { text: "The specific task or subset within the GLUE benchmark.", correct: true },
            { text: "The split of the dataset (train/validation/test).", correct: false },
            { text: "The format to return the data in.", correct: false },
          ],
          explanation: "GLUE contains 10 benchmark tasks; `'mrpc'` selects the Microsoft Research Paraphrase Corpus configuration.",
        },
        {
          id: "ch3-2-q5",
          question: "5. What is the purpose of removing columns like `'sentence1'` and `'sentence2'` before training?",
          options: [
            { text: "To save memory during training.", correct: false },
            { text: "The model doesn't expect these raw text columns and would throw an error.", correct: true },
            { text: "These columns are not needed for evaluation.", correct: false },
            { text: "It improves training speed significantly.", correct: false },
          ],
          explanation: "PyTorch models and `DataCollatorWithPadding` can only collate numerical tensors, not raw string columns.",
        },
      ],
    },
  },

  // =========================================================================
  // 3.3 Fine-tuning a Model with the Trainer API + Section Quiz
  // =========================================================================
  {
    id: "llm-3-3-trainer-api",
    courseId: "llm-course",
    chapterNumber: 3,
    unitCode: "3.3",
    unitTitle: "Fine-Tuning with the Trainer API",
    hook: "How do you fine-tune BERT to 89.97 F1 in ten lines?",
    intuition: "Trainer automates batching, training steps, evaluation, mixed precision, and Hub uploads.",
    builder: "Wire TrainingArguments(eval_strategy='epoch'), AutoModelForSequenceClassification, processing_class, and compute_metrics.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. TrainingArguments", detail: "dir, eval_strategy, fp16, lr_scheduler" },
        { label: "2. Sequence Head", detail: "New random 2-label head warning" },
        { label: "3. Trainer.train()", detail: "Runs train + epoch eval loops" },
        { label: "4. compute_metrics", detail: "evaluate('glue', 'mrpc') -> 89.97 F1" },
      ],
    },
    reference: {
      hfTitle: "3.3 Fine-Tuning with Trainer, Evaluate & Quiz (6 Qs)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter3/3",
      cardlets: [
        "`TrainingArguments('test-trainer')` defines the output/checkpoint directory and hyperparameters (`eval_strategy='epoch'` or `'steps'`, `push_to_hub=True`, `fp16=True`, `per_device_train_batch_size`, `gradient_accumulation_steps`, `learning_rate=2e-5`, `lr_scheduler_type='cosine'`).",
        "Loading `AutoModelForSequenceClassification.from_pretrained('bert-base-uncased', num_labels=2)` logs a warning: BERT's pretraining MLM/NSP head was dropped and a fresh 2-class head was randomly initialized—that's expected and why we fine-tune!",
        "Pass `processing_class=tokenizer` to `Trainer` (which automatically defaults `data_collator` to `DataCollatorWithPadding`). Calling `trainer.predict(val)` returns logits `(408, 2)` and `label_ids` `(408,)`.",
        "Build `compute_metrics(eval_preds)` with `np.argmax(logits, axis=-1)` and `evaluate.load('glue', 'mrpc')` to compute accuracy (~85.78%) and F1 (~89.97%) every epoch. Always instantiate a fresh model when starting a new `Trainer` run."
      ],
      codeSnippet: `import numpy as np
import evaluate
from transformers import (
    AutoModelForSequenceClassification,
    Trainer,
    TrainingArguments,
)

def compute_metrics(eval_preds):
    metric = evaluate.load("glue", "mrpc")
    logits, labels = eval_preds
    predictions = np.argmax(logits, axis=-1)
    return metric.compute(predictions=predictions, references=labels)

training_args = TrainingArguments(
    "test-trainer",
    eval_strategy="epoch",
    fp16=True,
    learning_rate=2e-5,
    lr_scheduler_type="cosine",
)
model = AutoModelForSequenceClassification.from_pretrained(checkpoint, num_labels=2)
trainer = Trainer(
    model,
    training_args,
    train_dataset=tokenized_datasets["train"],
    eval_dataset=tokenized_datasets["validation"],
    data_collator=data_collator,
    processing_class=tokenizer,
    compute_metrics=compute_metrics,
)
trainer.train()`,
      summaryOutput: "Validation: accuracy 0.8578 · f1 0.8997",
      rawOutput: `(408, 2) (408,)
{'accuracy': 0.8578431372549019, 'f1': 0.8996539792387542}`,
      quizzes: [
        {
          id: "ch3-3-q1",
          question: "1. What is the purpose of the `processing_class` parameter in the `Trainer`?",
          options: [
            { text: "It specifies which model architecture to use.", correct: false },
            { text: "It tells the Trainer which tokenizer to use for processing data.", correct: true },
            { text: "It determines the batch size for training.", correct: false },
            { text: "It controls the evaluation frequency.", correct: false },
          ],
          explanation: "`processing_class=tokenizer` attaches the tokenizer (so `Trainer` can auto-pad with `DataCollatorWithPadding` and save it with checkpoints).",
        },
        {
          id: "ch3-3-q2",
          question: "2. Which `TrainingArguments` parameter controls how often evaluation occurs during training?",
          options: [
            { text: "eval_frequency", correct: false },
            { text: "eval_strategy", correct: true },
            { text: "evaluation_steps", correct: false },
            { text: "do_eval", correct: false },
          ],
          explanation: "`eval_strategy` accepts `'no'`, `'steps'` (paired with `eval_steps`), or `'epoch'`.",
        },
        {
          id: "ch3-3-q3",
          question: "3. What does `fp16=True` in `TrainingArguments` enable?",
          options: [
            { text: "16-bit integer precision for faster training.", correct: false },
            { text: "Mixed precision training with 16-bit floating-point numbers for faster training and reduced memory usage.", correct: true },
            { text: "Training for exactly 16 epochs.", correct: false },
            { text: "Using 16 GPUs for distributed training.", correct: false },
          ],
          explanation: "FP16 mixed precision halves activation/gradient memory and accelerates tensor-core math on modern GPUs.",
        },
        {
          id: "ch3-3-q4",
          question: "4. What is the role of the `compute_metrics` function in the `Trainer`?",
          options: [
            { text: "It calculates the loss during training.", correct: false },
            { text: "It converts logits to predictions and calculates evaluation metrics like accuracy and F1.", correct: true },
            { text: "It determines which optimizer to use.", correct: false },
            { text: "It preprocesses the training data.", correct: false },
          ],
          explanation: "`compute_metrics` receives `EvalPrediction(predictions, label_ids)` and returns a dict of metric names to floats.",
        },
        {
          id: "ch3-3-q5",
          question: "5. What happens when you don't provide an `eval_dataset` to the `Trainer`?",
          options: [
            { text: "Training will fail with an error.", correct: false },
            { text: "The Trainer will automatically split the training data for evaluation.", correct: false },
            { text: "You won't get evaluation metrics during training, but training will still work.", correct: true },
            { text: "The model will use the training data for evaluation.", correct: false },
          ],
          explanation: "`eval_dataset` is optional; training proceeds normally and logs training loss without validation metrics.",
        },
        {
          id: "ch3-3-q6",
          question: "6. What is gradient accumulation and how do you enable it?",
          options: [
            { text: "It saves gradients to disk, enabled with save_gradients=True.", correct: false },
            { text: "It accumulates gradients over multiple batches before updating, enabled with gradient_accumulation_steps.", correct: true },
            { text: "It speeds up gradient computation, enabled automatically with fp16.", correct: false },
            { text: "It prevents gradient overflow, enabled with gradient_clipping=True.", correct: false },
          ],
          explanation: "Accumulating gradients across `N` mini-batches simulates an effective batch size of `per_device_train_batch_size * N` within tight VRAM.",
        },
      ],
    },
  },

  // =========================================================================
  // 3.4a Full Custom PyTorch Training & Evaluation Loop
  // =========================================================================
  {
    id: "llm-3-4a-pytorch-loop",
    courseId: "llm-course",
    chapterNumber: 3,
    unitCode: "3.4a",
    unitTitle: "Custom PyTorch Training Loop",
    hook: "What 5 lines inside a PyTorch loop replace the entire Trainer?",
    intuition: "Prep tensor columns, loop forward-backward-step-zero, then evaluate with no_grad().",
    builder: "Clean columns, rename label->labels, set_format('torch'), use AdamW + linear get_scheduler.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Prep Dataset", detail: "remove_columns + rename + set_format('torch')" },
        { label: "2. Forward + Loss", detail: "outputs = model(**batch); loss.backward()" },
        { label: "3. Step + Zero", detail: "optimizer.step(); lr_scheduler.step(); zero_grad()" },
        { label: "4. Eval Loop", detail: "model.eval() + torch.no_grad() + add_batch()" },
      ],
    },
    reference: {
      hfTitle: "3.4 A Full Training Loop — Pure PyTorch Prep, Training & Evaluation",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter3/4",
      cardlets: [
        "Manual PyTorch loops require three dataset prep steps that `Trainer` did automatically: (1) `remove_columns(['sentence1', 'sentence2', 'idx'])`, (2) `rename_column('label', 'labels')`, and (3) `set_format('torch')`, then wrap in `DataLoader(..., collate_fn=data_collator)`.",
        "Use `AdamW(model.parameters(), lr=5e-5)` (Adam with decoupled weight decay regularization) and `get_scheduler('linear', optimizer=optimizer, num_warmup_steps=0, num_training_steps=num_epochs * len(train_dataloader))` (3 epochs = 1,377 steps).",
        "Move both model and every batch dict to GPU (`cuda` if available). Inside each step: `outputs = model(**batch)` -> `loss.backward()` -> (optional `clip_grad_norm_`) -> `optimizer.step()` -> `lr_scheduler.step()` -> `optimizer.zero_grad()`.",
        "Evaluation loop: switch to `model.eval()` (disables dropout/updates batchnorm), wrap inference in `with torch.no_grad():` (saves VRAM/compute), accumulate predictions via `metric.add_batch()`, and compute final metrics (`0.843` acc / `0.891` F1)."
      ],
      codeSnippet: `import torch
import evaluate
from torch.utils.data import DataLoader
from torch.optim import AdamW
from transformers import AutoModelForSequenceClassification, get_scheduler

tokenized_datasets = tokenized_datasets.remove_columns(["sentence1", "sentence2", "idx"])
tokenized_datasets = tokenized_datasets.rename_column("label", "labels")
tokenized_datasets.set_format("torch")

train_dataloader = DataLoader(tokenized_datasets["train"], shuffle=True, batch_size=8, collate_fn=data_collator)
eval_dataloader = DataLoader(tokenized_datasets["validation"], batch_size=8, collate_fn=data_collator)

model = AutoModelForSequenceClassification.from_pretrained(checkpoint, num_labels=2)
optimizer = AdamW(model.parameters(), lr=5e-5)
num_epochs = 3
num_training_steps = num_epochs * len(train_dataloader)  # 1377
lr_scheduler = get_scheduler("linear", optimizer=optimizer, num_warmup_steps=0, num_training_steps=num_training_steps)

device = torch.device("cuda") if torch.cuda.is_available() else torch.device("cpu")
model.to(device)

model.train()
for epoch in range(num_epochs):
    for batch in train_dataloader:
        batch = {k: v.to(device) for k, v in batch.items()}
        outputs = model(**batch)
        loss = outputs.loss
        loss.backward()
        optimizer.step()
        lr_scheduler.step()
        optimizer.zero_grad()

metric = evaluate.load("glue", "mrpc")
model.eval()
for batch in eval_dataloader:
    batch = {k: v.to(device) for k, v in batch.items()}
    with torch.no_grad():
        outputs = model(**batch)
    predictions = torch.argmax(outputs.logits, dim=-1)
    metric.add_batch(predictions=predictions, references=batch["labels"])
print(metric.compute())`,
      summaryOutput: "1,377 steps -> accuracy: 0.8431, f1: 0.8908",
      rawOutput: `{'attention_mask': torch.Size([8, 65]), 'input_ids': torch.Size([8, 65]), 'labels': torch.Size([8]), 'token_type_ids': torch.Size([8, 65])}
{'accuracy': 0.8431372549019608, 'f1': 0.8907849829351535}`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.4b Distributed Training with 🤗 Accelerate + Section Quiz
  // =========================================================================
  {
    id: "llm-3-4b-accelerate",
    courseId: "llm-course",
    chapterNumber: 3,
    unitCode: "3.4b",
    unitTitle: "Scaling Loops with 🤗 Accelerate",
    hook: "How do four lines turn your PyTorch loop multi-GPU and TPU ready?",
    intuition: "Accelerate wraps your loaders, model, and optimizer so one script runs anywhere.",
    builder: "Use Accelerator(), accelerator.prepare(), accelerator.backward(loss), and accelerate launch train.py.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Single-Device PyTorch",
      leftSubtitle: "Manual .to(device) + loss.backward() · 1 GPU/CPU",
      rightTitle: "🤗 Accelerate Loop",
      rightSubtitle: "accelerator.prepare() + .backward() · multi-GPU/TPU",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "3.4 Distributed Training with 🤗 Accelerate & Quiz (7 Qs)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter3/4",
      cardlets: [
        "Instantiate `accelerator = Accelerator()` to auto-detect CPU, multi-GPU, or TPU environments and handle device placement and mixed precision.",
        "Wrap `train_dl, eval_dl, model, optimizer = accelerator.prepare(train_dataloader, eval_dataloader, model, optimizer)`, remove manual `.to(device)` calls, and replace `loss.backward()` with `accelerator.backward(loss)`.",
        "Run `accelerate config` once and `accelerate launch train.py` on clusters, or `notebook_launcher(training_function)` inside Jupyter/Colab notebooks. Note: on Cloud TPUs, pad samples to fixed shapes (`padding='max_length'`)."
      ],
      codeSnippet: `from accelerate import Accelerator
from torch.optim import AdamW
from transformers import AutoModelForSequenceClassification, get_scheduler

accelerator = Accelerator()
model = AutoModelForSequenceClassification.from_pretrained(checkpoint, num_labels=2)
optimizer = AdamW(model.parameters(), lr=3e-5)

train_dl, eval_dl, model, optimizer = accelerator.prepare(
    train_dataloader, eval_dataloader, model, optimizer
)
num_epochs = 3
num_training_steps = num_epochs * len(train_dl)
lr_scheduler = get_scheduler("linear", optimizer=optimizer, num_warmup_steps=0, num_training_steps=num_training_steps)

model.train()
for epoch in range(num_epochs):
    for batch in train_dl:
        outputs = model(**batch)
        loss = outputs.loss
        accelerator.backward(loss)
        optimizer.step()
        lr_scheduler.step()
        optimizer.zero_grad()`,
      quizzes: [
        {
          id: "ch3-4-q1",
          question: "1. What is the main difference between `Adam` and `AdamW` optimizers?",
          options: [
            { text: "AdamW uses a different learning rate schedule.", correct: false },
            { text: "AdamW includes decoupled weight decay regularization.", correct: true },
            { text: "AdamW only works with transformer models.", correct: false },
            { text: "AdamW requires less memory than Adam.", correct: false },
          ],
          explanation: "Loshchilov & Hutter's `AdamW` decouples L2 weight decay from the adaptive gradient moment updates, making regularization effective.",
        },
        {
          id: "ch3-4-q2",
          question: "2. In a training loop, what is the correct order of operations?",
          options: [
            { text: "Forward pass -> Backward pass -> Optimizer step -> Zero gradients", correct: false },
            { text: "Forward pass -> Backward pass -> Optimizer step -> Scheduler step -> Zero gradients", correct: true },
            { text: "Zero gradients -> Forward pass -> Optimizer step -> Backward pass", correct: false },
            { text: "Forward pass -> Zero gradients -> Backward pass -> Optimizer step", correct: false },
          ],
          explanation: "Compute outputs/loss, backpropagate gradients, step optimizer and LR scheduler, then clear gradients before the next batch.",
        },
        {
          id: "ch3-4-q3",
          question: "3. What does the 🤗 Accelerate library primarily help with?",
          options: [
            { text: "Making your models train faster by optimizing the forward pass.", correct: false },
            { text: "Automatically selecting the best hyperparameters.", correct: false },
            { text: "Enabling distributed training across multiple GPUs/TPUs with minimal code changes.", correct: true },
            { text: "Converting models to different frameworks like TensorFlow.", correct: false },
          ],
          explanation: "Accelerate handles device placement, distributed sharding/DDP, and mixed precision with just `Accelerator()`, `prepare()`, and `backward()`.",
        },
        {
          id: "ch3-4-q4",
          question: "4. Why do we move batches to the device in a training loop?",
          options: [
            { text: "To make the training faster.", correct: false },
            { text: "Because the model and data must be on the same device (CPU/GPU) for computation.", correct: true },
            { text: "To save memory.", correct: false },
            { text: "It's required by the DataLoader.", correct: false },
          ],
          explanation: "PyTorch throws a device mismatch error if CPU tensors are passed to a CUDA model (or vice versa).",
        },
        {
          id: "ch3-4-q5",
          question: "5. What does `model.eval()` do before evaluation?",
          options: [
            { text: "It freezes the model parameters so they can't be updated.", correct: false },
            { text: "It changes the behavior of layers like dropout and batch normalization for inference.", correct: true },
            { text: "It enables gradient computation for evaluation metrics.", correct: false },
            { text: "It automatically calculates evaluation metrics.", correct: false },
          ],
          explanation: "`model.eval()` disables dropout randomness and switches normalization layers to use running evaluation statistics.",
        },
        {
          id: "ch3-4-q6",
          question: "6. What is the purpose of `torch.no_grad()` during evaluation?",
          options: [
            { text: "To prevent the model from making predictions.", correct: false },
            { text: "To save memory and speed up computation by disabling gradient tracking.", correct: true },
            { text: "To enable evaluation mode for the model.", correct: false },
            { text: "To ensure consistent results across runs.", correct: false },
          ],
          explanation: "Disabling autograd stops PyTorch from storing intermediate activations needed for backpropagation.",
        },
        {
          id: "ch3-4-q7",
          question: "7. What changes when you use 🤗 Accelerate in your training loop?",
          options: [
            { text: "You must rewrite your entire training loop from scratch.", correct: false },
            { text: "You wrap key objects with accelerator.prepare() and use accelerator.backward() instead of loss.backward().", correct: true },
            { text: "You need to specify the number of GPUs in your code.", correct: false },
            { text: "You must use a different optimizer and scheduler.", correct: false },
          ],
          explanation: "You also remove manual `.to(device)` calls so Accelerate manages placement seamlessly across hardware.",
        },
      ],
    },
  },

  // =========================================================================
  // 3.5 Understanding Learning Curves + Section Quiz
  // =========================================================================
  {
    id: "llm-3-5-learning-curves",
    courseId: "llm-course",
    chapterNumber: 3,
    unitCode: "3.5",
    unitTitle: "Reading Learning Curves",
    hook: "Why did loss drop smoothly while accuracy jumped in jagged steps?",
    intuition: "Loss measures continuous error; accuracy jumps only when probabilities cross the decision threshold.",
    builder: "Track curves in W&B; fix overfitting with EarlyStoppingCallback and erratic runs via lower LR.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a learning curve pattern to diagnose and fix it:",
      items: [
        { label: "Healthy Curves", output: "Train & val loss fall together and converge" },
        { label: "Overfitting", output: "Train drops, val rises -> EarlyStoppingCallback(3)" },
        { label: "Underfitting", output: "Both high & flat -> bigger model / more epochs" },
        { label: "Erratic Spikes", output: "Wild swings -> lower LR, bigger batch, clip grad" },
      ],
    },
    reference: {
      hfTitle: "3.5 Understanding Learning Curves — Loss, Accuracy, Diagnostics & Quiz (5 Qs)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter3/5",
      cardlets: [
        "Loss curves decline smoothly as predicted probabilities move closer to true targets (e.g. 0.3 -> 0.4 for class 1). Accuracy curves look 'steppy' with plateaus because discrete thresholded accuracy only changes once predictions cross 0.5.",
        "Convergence occurs when both training and validation curves stabilize with a small generalization gap. Log metrics seamlessly with `report_to='wandb'` in `TrainingArguments`.",
        "Overfitting (train loss drops, validation loss rises): fix with `EarlyStoppingCallback(early_stopping_patience=3)` + `load_best_model_at_end=True`, dropout/weight decay, data augmentation, or smaller models.",
        "Underfitting (both train and val stay poor) -> train longer, increase capacity, tune LR, verify preprocessing. Erratic oscillating curves -> lower learning rate, increase batch size, add gradient clipping, and clean noisy inputs."
      ],
      codeSnippet: `from transformers import EarlyStoppingCallback, Trainer, TrainingArguments

training_args = TrainingArguments(
    output_dir="./results",
    eval_strategy="steps",
    eval_steps=100,
    save_strategy="steps",
    save_steps=100,
    logging_steps=10,
    load_best_model_at_end=True,
    metric_for_best_model="eval_loss",
    greater_is_better=False,
    num_train_epochs=10,
    report_to="wandb",
)
trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=tokenized_datasets["train"],
    eval_dataset=tokenized_datasets["validation"],
    data_collator=data_collator,
    processing_class=tokenizer,
    compute_metrics=compute_metrics,
    callbacks=[EarlyStoppingCallback(early_stopping_patience=3)],
)`,
      table: {
        headers: ["Curve Pattern", "Visual Symptom", "Primary Fixes"],
        rows: [
          ["Healthy", "Train & val fall smoothly, small gap, converge", "Ready to evaluate on test set"],
          ["Overfitting", "Train loss falls; val loss climbs / large gap", "EarlyStoppingCallback, weight decay, dropout, more data"],
          ["Underfitting", "Both train & val stay high / early plateau", "More epochs, higher capacity model, tune LR"],
          ["Erratic", "High-variance spikes and oscillations", "Lower LR, larger batch size, gradient clipping"],
        ],
      },
      quizzes: [
        {
          id: "ch3-5-q1",
          question: "1. What does it typically mean when training loss decreases but validation loss starts increasing?",
          options: [
            { text: "The model is learning successfully and will continue to improve.", correct: false },
            { text: "The model is overfitting to the training data.", correct: true },
            { text: "The learning rate is too low.", correct: false },
            { text: "The dataset is too small.", correct: false },
          ],
          explanation: "Diverging train and validation curves show the model is memorizing training examples instead of generalizing.",
        },
        {
          id: "ch3-5-q2",
          question: "2. Why do accuracy curves often show a 'steppy' or plateau-like pattern rather than smooth increases?",
          options: [
            { text: "There's an error in the accuracy calculation.", correct: false },
            { text: "Accuracy is a discrete metric that only changes when predictions cross decision boundaries.", correct: true },
            { text: "The model is not learning effectively.", correct: false },
            { text: "The batch size is too small.", correct: false },
          ],
          explanation: "Moving from 0.3 to 0.4 lowers continuous cross-entropy loss, yet still rounds to class 0 until crossing 0.5.",
        },
        {
          id: "ch3-5-q3",
          question: "3. What is the best approach when you observe erratic, highly fluctuating learning curves?",
          options: [
            { text: "Increase the learning rate to speed up convergence.", correct: false },
            { text: "Reduce the learning rate and possibly increase the batch size.", correct: true },
            { text: "Stop training immediately as the model won't improve.", correct: false },
            { text: "Switch to a completely different model architecture.", correct: false },
          ],
          explanation: "High learning rates overshoot minima and tiny batches give noisy gradients—lower LR, larger batches, and gradient clipping stabilize training.",
        },
        {
          id: "ch3-5-q4",
          question: "4. When should you consider using early stopping?",
          options: [
            { text: "Always, as it prevents any form of overfitting.", correct: false },
            { text: "When validation performance stops improving or starts degrading.", correct: true },
            { text: "Only when training loss is still decreasing rapidly.", correct: false },
            { text: "Never, as it prevents the model from reaching its full potential.", correct: false },
          ],
          explanation: "`EarlyStoppingCallback` halts training once validation loss/metrics stop improving for `patience` evaluations.",
        },
        {
          id: "ch3-5-q5",
          question: "5. What indicates that your model might be underfitting?",
          options: [
            { text: "Training accuracy is much higher than validation accuracy.", correct: false },
            { text: "Both training and validation performance are poor and plateau early.", correct: true },
            { text: "The learning curves are very smooth with no fluctuations.", correct: false },
            { text: "Validation loss is decreasing faster than training loss.", correct: false },
          ],
          explanation: "Underfitting means the model lacks capacity, epochs, or proper LR/data to capture patterns even on the training split.",
        },
      ],
    },
  },

  // =========================================================================
  // 3.6 Fine-Tuning, Check! & End-of-Chapter Summary
  // =========================================================================
  {
    id: "llm-3-6-summary",
    courseId: "llm-course",
    chapterNumber: 3,
    unitCode: "3.6",
    unitTitle: "Fine-Tuning Summary & Next Steps",
    hook: "Chapter 3 complete: Trainer baselines, Accelerate loops, and curve diagnostics.",
    intuition: "Start with Trainer for clean baselines; drop to Accelerate when you need custom logic.",
    builder: "Scale further with Optuna/Ray Tune, PEFT/LoRA, quantization, and Hub sharing in Chapter 4.",
    stage: {
      kind: "quiz-preview",
      question: "Which workflow order matches 🤗 fine-tuning best practice?",
      options: [
        { text: "Write custom CUDA kernels before loading the dataset", correct: false },
        { text: "Start with Trainer API baseline, then customize with Accelerate if needed", correct: true },
        { text: "Evaluate only on the training split to save compute", correct: false },
      ],
      explanation: "HF recommends establishing a strong baseline with Trainer + Evaluate before writing custom PyTorch/Accelerate loops.",
    },
    reference: {
      hfTitle: "3.6–3.7 Fine-Tuning, Check! & End-of-Chapter Review",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter3/6",
      cardlets: [
        "Chapter 3 mastery checklist: load & preprocess Hub datasets with `Dataset.map(batched=True)` and `DataCollatorWithPadding`, fine-tune via `Trainer` + `compute_metrics`, build pure PyTorch loops scaled with `Accelerator`, and diagnose training using learning curves.",
        "Production next steps: tune hyperparameters with Optuna or Ray Tune, evaluate across multiple metrics (`evaluate`), apply LoRA/PEFT or quantization for large models, and share your trained artifacts on the Hugging Face Hub (Chapter 4).",
        "Note on Chapter 3.7: HF hosts a sign-in-gated certificate quiz on chapter3/7; all 23 official Chapter 3 section quiz questions are embedded offline across units 3.2b, 3.3, 3.4b, and 3.5."
      ],
      quizzes: [],
    },
  },
];
