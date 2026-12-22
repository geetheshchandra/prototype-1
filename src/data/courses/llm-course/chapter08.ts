import type { LearningCard } from "../../../types/curriculum";

export const LLM_CHAPTER_08_CARDS: LearningCard[] = [
  // =========================================================================
  // 8.1 Introduction
  // =========================================================================
  {
    id: "llm-8-1-intro",
    courseId: "llm-course",
    chapterNumber: 8,
    unitCode: "8.1",
    unitTitle: "Debugging & Getting Community Help",
    hook: "Every ML engineer hits bugs—great ones isolate them systematically.",
    intuition: "Read tracebacks bottom-up, step through training stages, and share minimal reproducers.",
    builder: "Workflow: parse traceback -> isolate DataLoader/CPU pass -> forum post -> GitHub issue.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Read Traceback", detail: "Bottom-to-top + expand Colab frames" },
        { label: "2. Stage Isolation", detail: "Dataset -> DataLoader -> CPU -> Eval" },
        { label: "3. Forum Post", detail: "Descriptive title + full trace + MRE" },
        { label: "4. GitHub Issue", detail: "transformers-cli env + dummy repro" },
      ],
    },
    reference: {
      hfTitle: "8.1 Introduction to Debugging & Asking for Help",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter8/1",
      cardlets: [
        "Chapter 8 teaches generalizable open-source debugging habits applicable across 🤗 Transformers, Datasets, PyTorch, and beyond.",
        "Four core skills: (1) Reading Python tracebacks and debugging inference pipelines, (2) Writing effective Hugging Face Forum posts, (3) Step-by-step debugging of `Trainer` crashes and silent training failures, (4) Filing high-signal GitHub bug reports with minimal reproducible examples."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 8.2a What to Do When You Get an Error (Pipeline & Hub Repo)
  // =========================================================================
  {
    id: "llm-8-2a-pipeline-errors",
    courseId: "llm-course",
    chapterNumber: 8,
    unitCode: "8.2a",
    unitTitle: "Reading Tracebacks & Hub Config Errors",
    hook: "Why should you always read Python tracebacks from bottom to top?",
    intuition: "The bottom line names the exact exception; higher frames trace the call path.",
    builder: "Inspect Hub repos with list_repo_files() and fix missing config.json via AutoConfig.",
    stage: {
      kind: "compare-pair",
      leftTitle: "1. Broken Repo / Typo",
      leftSubtitle: "OSError: Can't load config.json (distillbert typo or missing file)",
      rightTitle: "2. Hub Inspection Fix",
      rightSubtitle: "list_repo_files() -> AutoConfig.push_to_hub()",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "8.2 What to Do When You Get an Error — Debugging Pipelines",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter8/2",
      cardlets: [
        "Python tracebacks list the call stack chronologically from top to bottom—so always start at the **bottom line** to see the exception type (e.g., `OSError`) and message.",
        "In Google Colab, compressed sections like '6 frames' hide intermediate calls; always expand them before diagnosing or sharing an error.",
        "Case study 1: `OSError: Can't load config for 'lewtun/distillbert-base-uncased-finetuned-squad-d5716d28'` — first search the Hub to catch typos (`distillbert` vs `distilbert`).",
        "Case study 2: Even with the right ID, `list_repo_files(repo_id=...)` reveals `config.json` is missing! Fix by loading `AutoConfig.from_pretrained('distilbert-base-uncased')` and pushing `config.push_to_hub(model_checkpoint)` (verify with author if custom config edits were made)."
      ],
      codeSnippet: `from huggingface_hub import list_repo_files
from transformers import AutoConfig, pipeline

model_checkpoint = "lewtun/distilbert-base-uncased-finetuned-squad-d5716d28"
print(list_repo_files(repo_id=model_checkpoint))
# ['.gitattributes', 'README.md', 'pytorch_model.bin', 'tokenizer_config.json', 'vocab.txt'] -> missing config.json!

config = AutoConfig.from_pretrained("distilbert-base-uncased")
config.push_to_hub(model_checkpoint, commit_message="Add config.json")

reader = pipeline("question-answering", model=model_checkpoint, revision="main")`,
      summaryOutput: "QA pipeline fixed: {'score': 0.387, 'answer': 'the task of extracting an answer...'}",
      rawOutput: `OSError: Can't load config for 'lewtun/distilbert-base-uncased-finetuned-squad-d5716d28'.
# After pushing config.json:
{'score': 0.38669535517692566, 'start': 34, 'end': 95, 'answer': 'the task of extracting an answer from a text given a question'}`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 8.2b Debugging the Forward Pass
  // =========================================================================
  {
    id: "llm-8-2b-forward-pass",
    courseId: "llm-course",
    chapterNumber: 8,
    unitCode: "8.2b",
    unitTitle: "Debugging the Model Forward Pass",
    hook: "AttributeError: 'list' object has no attribute 'size'—spot the bug?",
    intuition: "Tokenizers return Python lists by default; PyTorch models require tensor inputs.",
    builder: "Inspect variable types, use pdb, and pass return_tensors='pt' to tokenizer().",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Error Line", detail: "input_shape = input_ids.size() -> AttributeError" },
        { label: "2. Inspect Type", detail: "type(inputs['input_ids']) == list" },
        { label: "3. Fix Call", detail: "tokenizer(..., return_tensors='pt')" },
        { label: "4. Decode Answer", detail: "'pytorch, tensorflow, and jax'" },
      ],
    },
    reference: {
      hfTitle: "8.2 Debugging the Forward Pass of Your Model",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter8/2",
      cardlets: [
        "When moving from `pipeline()` to manual `model(**inputs)` inference, forgetting `return_tensors='pt'` causes `tokenizer()` to return plain Python `list`s, triggering `AttributeError: 'list' object has no attribute 'size'` inside `modeling_distilbert.py`.",
        "Debug interactively using `pdb` (Python debugger in terminal or notebook), printing slices/types (`type(inputs['input_ids'])`), or pasting the exact exception into Google / Stack Overflow.",
        "Passing `return_tensors='pt'` returns PyTorch tensors so `input_ids.size()` and `outputs.start_logits` / `outputs.end_logits` succeed."
      ],
      codeSnippet: `import torch

# Buggy: inputs = tokenizer(question, context, add_special_tokens=True) -> returns Python lists!
# Fix: add return_tensors="pt"
inputs = tokenizer(question, context, add_special_tokens=True, return_tensors="pt")
input_ids = inputs["input_ids"][0]
outputs = model(**inputs)

answer_start = torch.argmax(outputs.start_logits)
answer_end = torch.argmax(outputs.end_logits) + 1
answer = tokenizer.convert_tokens_to_string(
    tokenizer.convert_ids_to_tokens(input_ids[answer_start:answer_end])
)
print(f"Question: {question}\\nAnswer: {answer}")`,
      summaryOutput: "Question: Which frameworks can I use? | Answer: pytorch, tensorflow, and jax",
      rawOutput: `AttributeError: 'list' object has no attribute 'size'
# Fixed output:
Question: Which frameworks can I use?
Answer: pytorch, tensorflow, and jax`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 8.3 Asking for Help on the Forums
  // =========================================================================
  {
    id: "llm-8-3-forums",
    courseId: "llm-course",
    chapterNumber: 8,
    unitCode: "8.3",
    unitTitle: "Asking for Help on the Forums",
    hook: "A great forum question gets solved in minutes—a vague one sits empty.",
    intuition: "Pick the right category, write a clear title, format code, and share full tracebacks.",
    builder: "Include Markdown code blocks, full traceback (not just last line), and minimal repro.",
    stage: {
      kind: "task-picker",
      prompt: "Tap an ingredient of a high-response Hugging Face Forum topic:",
      items: [
        { label: "Right Category", output: "Beginners, library-specific (Transformers), or Course" },
        { label: "Descriptive Title", output: "'Source of IndexError in AutoModel forward pass?'" },
        { label: "Full Traceback", output: "Exposes warning: seq len 583 > max 512!" },
        { label: "Reproducible Code", output: "Self-contained snippet in ```python blocks; polite tone" },
      ],
    },
    reference: {
      hfTitle: "8.3 Asking for Help on the Hugging Face Forums",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter8/3",
      cardlets: [
        "Choose the best HF Forum category: `Beginners` (general start), library-specific categories (`🤗 Transformers`, `🤗 Datasets`), `Intermediate` / `Research` (advanced topics), or `Course` (course questions).",
        "Four rules for great posts: (1) **Descriptive title** naming the exception/symptom (`Source of IndexError in the AutoModel forward pass?`), (2) **Markdown formatting** using triple backticks (```) for code & tracebacks and single backticks for symbols, (3) **Complete traceback** (often reveals clues above the last line, such as `sequence length 583 > 512`), (4) **Reproducible example** + polite tone without demanding or tagging maintainers unnecessarily.",
        "Running example: feeding >512 tokens into `distilbert-base-uncased` without `truncation=True` throws `IndexError: index out of range in self` on positional embeddings."
      ],
      codeSnippet: `from transformers import AutoTokenizer, AutoModel

tokenizer = AutoTokenizer.from_pretrained("distilbert-base-uncased")
model = AutoModel.from_pretrained("distilbert-base-uncased")

# Passing a 583-token Wikipedia paragraph without truncation=True:
inputs = tokenizer(long_text, return_tensors="pt")
logits = model(**inputs).logits  # -> IndexError: index out of range in self`,
      summaryOutput: "Full traceback reveals: Token indices sequence length (583 > 512)",
      rawOutput: `Token indices sequence length is longer than the specified maximum sequence length for this model (583 > 512). Running this sequence through the model will result in indexing errors.
IndexError: index out of range in self`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 8.4a Debugging the Training Pipeline
  // =========================================================================
  {
    id: "llm-8-4a-training-pipeline",
    courseId: "llm-course",
    chapterNumber: 8,
    unitCode: "8.4a",
    unitTitle: "Debugging Trainer Crashes Step-by-Step",
    hook: "Never wait an hour for trainer.train() to crash—test each stage manually.",
    intuition: "Walk dataset, dataloader, CPU forward pass, backward step, and evaluate() in order.",
    builder: "Debug async CUDA errors on CPU; test trainer.evaluate() before full training.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Check Data", detail: "Decode trainer.train_dataset[0]['input_ids']" },
        { label: "2. Test DataLoader", detail: "next(iter(trainer.get_train_dataloader()))" },
        { label: "3. CPU Forward Pass", detail: "trainer.model.cpu()(**batch) -> clear error" },
        { label: "4. Pre-flight Eval", detail: "trainer.evaluate() catches argmax bugs" },
      ],
    },
    reference: {
      hfTitle: "8.4 Debugging the Training Pipeline",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter8/4",
      cardlets: [
        "Stage 1 — Check `trainer.train_dataset[0]`: passing `raw_datasets` instead of `tokenized_datasets` makes Trainer strip unused string columns and fail with `ValueError: You have to specify either input_ids or inputs_embeds`. Always decode `input_ids` with `tokenizer.decode()`, verify `len(attention_mask) == len(input_ids)`, and check label mappings (`features['label'].names`).",
        "Stage 2 — Check `trainer.get_train_dataloader()`: forgetting `tokenizer` or `data_collator` defaults to `default_data_collator` instead of `DataCollatorWithPadding`, raising `ValueError: expected sequence of length 45 at dim 1 (got 76)`. Test collators manually with `trainer._remove_unused_columns()`.",
        "Stage 3 — Model forward pass: asynchronous GPU kernels delay CUDA errors to unrelated lines (e.g., `RuntimeError: CUDA error: CUBLAS_STATUS_ALLOC_FAILED` during backward). **Move `trainer.model.cpu()(**batch)` to CPU** to reveal the real cause: `IndexError: Target 2 is out of bounds` (`num_labels=2` default vs 3 MNLI classes).",
        "Stage 4 — Optimization & OOM: test `loss.backward()`, `trainer.create_optimizer()`, `trainer.optimizer.step()`. For `CUDA out of memory`, restart kernel, ensure only one model is on GPU, reduce batch size, or pick a smaller model.",
        "Stage 5 — Always run `trainer.evaluate()` BEFORE `trainer.train()`! Catches `TypeError: only size-1 arrays can be converted to Python scalars` caused by forgetting `np.argmax(predictions, axis=1)` in `compute_metrics()`."
      ],
      codeSnippet: `# Step-by-step Trainer debugging checklist:
# 1. Inspect processed dataset
print(tokenizer.decode(trainer.train_dataset[0]["input_ids"]))
assert len(trainer.train_dataset[0]["attention_mask"]) == len(trainer.train_dataset[0]["input_ids"])

# 2. Form one batch & check collator
for batch in trainer.get_train_dataloader():
    break
print(trainer.get_train_dataloader().collate_fn)

# 3. Debug non-OOM CUDA errors on CPU!
outputs = trainer.model.cpu()(**batch)

# 4. Verify optimization step
loss = outputs.loss
loss.backward()
trainer.create_optimizer()
trainer.optimizer.step()

# 5. Pre-flight evaluation before long train()
trainer.evaluate()`,
      summaryOutput: "Caught 4 MNLI bugs: raw_datasets, missing DataCollatorWithPadding, num_labels=3, argmax",
      rawOutput: `Bug 1: ValueError: You have to specify either input_ids or inputs_embeds
Bug 2: ValueError: expected sequence of length 43 at dim 1 (got 37)
Bug 3 (on GPU): RuntimeError: CUDA error: CUBLAS_STATUS_ALLOC_FAILED -> (on CPU): IndexError: Target 2 is out of bounds
Bug 4: TypeError: only size-1 arrays can be converted to Python scalars -> fixed with np.argmax(predictions, axis=1)`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 8.4b Debugging Silent Errors & Overfit One Batch
  // =========================================================================
  {
    id: "llm-8-4b-silent-errors",
    courseId: "llm-course",
    chapterNumber: 8,
    unitCode: "8.4b",
    unitTitle: "Silent Failures & Overfitting One Batch",
    hook: "Training finished with zero crashes—yet your model predicts garbage.",
    intuition: "Verify decoded labels, then overfit one single batch to 100% accuracy first.",
    builder: "Run a 20-step single-batch loop; recreate model afterward; get baseline before tuning.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Overfit One Batch (Sanity Check)",
      leftSubtitle: "20 steps on 1 batch -> loss -> 0, accuracy 1.0",
      rightTitle: "Full Baseline Before Tuning",
      rightSubtitle: "Recreate fresh model -> default Trainer LR -> then tune",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "8.4 Debugging Silent Errors During Training",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter8/4",
      cardlets: [
        "Re-check data & labels: inspect decoded samples, verify label distribution isn't collapsed to one class, compare initial loss against random-prediction baseline, and in distributed training verify every rank sees the same deterministic dataset.",
        "Overfit your model on **one batch**: loop 20 optimization steps on a single balanced batch. A healthy pipeline should drive loss near zero and achieve `{'accuracy': 1.0}` on that batch—proving the model architecture, loss, and shapes can actually learn.",
        "Important: always **recreate your model and Trainer** after the single-batch overfit test so memorized weights don't poison full training.",
        "Don't tune hyperparameters until you have a working baseline (Trainer defaults usually perform well). When tweaking, change one hyperparameter at a time and re-run the overfit test.",
        "Manual PyTorch loop reminders: never forget `model.train()`, `model.eval()`, and `optimizer.zero_grad()`."
      ],
      codeSnippet: `for batch in trainer.get_train_dataloader():
    break
batch = {k: v.to(device) for k, v in batch.items()}
trainer.create_optimizer()

for _ in range(20):
    outputs = trainer.model(**batch)
    loss = outputs.loss
    loss.backward()
    trainer.optimizer.step()
    trainer.optimizer.zero_grad()

with torch.no_grad():
    outputs = trainer.model(**batch)
print(compute_metrics((outputs.logits.cpu().numpy(), batch["labels"].cpu().numpy())))
# Expect {'accuracy': 1.0} — then re-instantiate model & trainer!`,
      summaryOutput: "Single-batch sanity check reaches {'accuracy': 1.0} in 20 steps",
      rawOutput: `{'accuracy': 1.0}`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 8.5 How to Write a Good Issue (+ Part 2 Completed)
  // =========================================================================
  {
    id: "llm-8-5-github-issues",
    courseId: "llm-course",
    chapterNumber: 8,
    unitCode: "8.5",
    unitTitle: "Writing a Great GitHub Issue",
    hook: "Maintainers can't fix bugs they can't reproduce on their machines.",
    intuition: "Replace private data with dummy tensors and paste transformers-cli env output.",
    builder: "Provide MRE, full traceback, transformers-cli env, expected behavior, and <=3 tags.",
    stage: {
      kind: "task-picker",
      prompt: "Tap an item in the GitHub Issue checklist to inspect best practice:",
      items: [
        { label: "Minimal Repro (MRE)", output: "Self-contained snippet using dummy data, zero private files" },
        { label: "Environment Info", output: "Run `transformers-cli env` (or `!transformers-cli env`)" },
        { label: "Full Traceback", output: "Expand Colab frames & fence with ```python / ```" },
        { label: "Courteous Tagging", output: "Check git blame; tag at most 3 people; wait ~1 week" },
      ],
    },
    reference: {
      hfTitle: "8.5 How to Write a Good Issue & 8.6 Part 2 Completed",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter8/5",
      cardlets: [
        "First confirm on the forums whether the bug is in your script or the library. Once confirmed as a library bug, build a **Minimal Reproducible Example (MRE)**: shortest self-contained script using synthetic/dummy values instead of private files.",
        "Run `transformers-cli env` (or `!transformers-cli env` in notebooks) and fill in whether you use a GPU and distributed setup—this reports exact library versions, OS, PyTorch/TF/JAX versions.",
        "Inspect the offending line in source code on GitHub using 'View git blame' to understand the root cause (or even open a PR!). Tag at most **3** relevant maintainers, stay courteous, state expected behavior clearly, and wait before politely nudging.",
        "Part 2 (Chapters 5–8) complete! You can now curate datasets, build tokenizers, train all classical NLP tasks, and debug like an open-source maintainer."
      ],
      codeSnippet: `# Run in terminal (or prefix with ! in Colab/Jupyter):
transformers-cli env

# Sample output to paste in GitHub issue template:
# - \`transformers\` version: 4.12.0.dev0
# - Platform: Linux-5.10.61-1-MANJARO-x86_64
# - Python version: 3.7.9
# - PyTorch version (GPU?): 1.8.1+cu111 (True)
# - Using GPU in script?: <fill in>
# - Using distributed or parallel set-up in script?: <fill in>`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 8.7 End-of-Chapter Quiz (All 8 Official Questions)
  // =========================================================================
  {
    id: "llm-8-7-quiz",
    courseId: "llm-course",
    chapterNumber: 8,
    unitCode: "8.7",
    unitTitle: "Chapter 8 Official Quiz (8 Qs)",
    hook: "Can you diagnose a broken training script from one clue?",
    intuition: "Review tracebacks, MREs, CPU debugging, single-batch overfitting, and environment reports.",
    builder: "Complete all 8 official Chapter 8 debugging quiz questions offline.",
    stage: {
      kind: "quiz-preview",
      question: "What is the best way to debug a cryptic non-OOM CUDA error?",
      options: [
        { text: "Execute the same code on the CPU to get an accurate traceback", correct: true },
        { text: "Restart the Jupyter kernel and re-run", correct: false },
        { text: "Reduce the batch size immediately", correct: false },
      ],
      explanation: "GPU operations are asynchronous, so CUDA tracebacks point to the wrong line. Moving the batch and model to CPU exposes the true exception.",
    },
    reference: {
      hfTitle: "8.7 Chapter 8 Official Quiz (All 8 Questions)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter8/7",
      cardlets: [
        "All 8 official Hugging Face Chapter 8 questions are included below with complete explanations."
      ],
      quizzes: [
        {
          id: "ch8-q1",
          question: "1. In which order should you read a Python traceback?",
          options: [
            { text: "From top to bottom", correct: false },
            { text: "From bottom to top", correct: true },
          ],
          explanation: "Python prints the final exception type and message at the bottom, which is immediately visible in terminal output.",
        },
        {
          id: "ch8-q2",
          question: "2. What is a minimal reproducible example?",
          options: [
            { text: "A simple implementation of a Transformer architecture from a research article", correct: false },
            { text: "A compact and self-contained block of code that can be run without any external dependencies on private files or data", correct: true },
            { text: "A screenshot of the Python traceback", correct: false },
            { text: "A notebook containing your whole analysis, including parts unrelated to the error", correct: false },
          ],
          explanation: "An MRE lets maintainers run and reproduce your exact bug quickly without needing private files.",
        },
        {
          id: "ch8-q3",
          question: "3. Which might be a good title for a forum topic asking about `ImportError: cannot import name 'GPT3ForSequenceClassification'`? (Select all that apply)",
          codeContext: "from transformers import GPT3ForSequenceClassification\n# ImportError: cannot import name 'GPT3ForSequenceClassification' from 'transformers'",
          options: [
            { text: "ImportError: cannot import name 'GPT3ForSequenceClassification' from 'transformers' (/Users/.../__init__.py)", correct: false },
            { text: "Problem with from transformers import GPT3ForSequenceClassification", correct: false },
            { text: "Why can't I import GPT3ForSequenceClassification?", correct: true },
            { text: "Is GPT-3 supported in 🤗 Transformers?", correct: true },
          ],
          explanation: "Concise question-style titles tell readers the core issue immediately; full tracebacks belong in the post body.",
        },
        {
          id: "ch8-q4",
          question: "4. Suppose trainer.train() throws a cryptic error. Which is the FIRST place you should look in your training pipeline?",
          options: [
            { text: "The optimization step where we compute gradients and perform backpropagation", correct: false },
            { text: "The evaluation step where we compute metrics", correct: false },
            { text: "The datasets", correct: true },
            { text: "The dataloaders", correct: false },
          ],
          explanation: "Always inspect `trainer.train_dataset[0]` first (decoded tokens, features, labels) before checking dataloaders, model forward pass, or optimizer.",
        },
        {
          id: "ch8-q5",
          question: "5. What is the best way to debug a CUDA error?",
          options: [
            { text: "Post the error message on the forums or GitHub", correct: false },
            { text: "Execute the same code on the CPU", correct: true },
            { text: "Read the traceback to find out what caused the error", correct: false },
            { text: "Reduce the batch size", correct: false },
            { text: "Restart the Jupyter kernel", correct: false },
          ],
          explanation: "Because CUDA execution is asynchronous, running on CPU reveals the exact synchronous line and error (unless it is an OOM error).",
        },
        {
          id: "ch8-q6",
          question: "6. What is the best way to get an issue on GitHub fixed? (Select all that apply)",
          options: [
            { text: "Post a full reproducible example of the bug", correct: true },
            { text: "Ask every day for an update", correct: false },
            { text: "Inspect the source code around the bug, try to find why it happens, and post the results", correct: true },
          ],
          explanation: "A self-contained reproducer plus source-code investigation helps maintainers diagnose and fix bugs quickly.",
        },
        {
          id: "ch8-q7",
          question: "7. Why is overfitting to one batch usually a good debugging technique?",
          options: [
            { text: "It isn't; overfitting is always bad and should be avoided", correct: false },
            { text: "It allows us to verify that the model is able to reduce the loss to zero", correct: true },
            { text: "It allows us to verify that tensor shapes are correct", correct: false },
          ],
          explanation: "Driving loss to zero on a single small batch proves the model and data setup are capable of learning.",
        },
        {
          id: "ch8-q8",
          question: "8. Why include details from `transformers-cli env` when creating a new issue? (Select all that apply)",
          options: [
            { text: "It shows which library versions you are using", correct: true },
            { text: "It shows whether you are running on Windows, macOS, or Linux", correct: true },
            { text: "It shows whether you are running code on a GPU or CPU", correct: true },
          ],
          explanation: "API differences, OS quirks, and CPU/GPU hardware all affect reproduction—`transformers-cli env` captures them all.",
        },
      ],
    },
  },
];
