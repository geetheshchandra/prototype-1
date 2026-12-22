import type { LearningCard } from "../../../types/curriculum";

export const LLM_CHAPTER_04_CARDS: LearningCard[] = [
  // =========================================================================
  // 4.1 The Hugging Face Hub
  // =========================================================================
  {
    id: "llm-4-1-hub",
    courseId: "llm-course",
    chapterNumber: 4,
    unitCode: "4.1",
    unitTitle: "The Hugging Face Hub",
    hook: "How do 10,000+ models stay versioned, testable, and free to share?",
    intuition: "Every Hub model is a Git repository with a live interactive Inference API.",
    builder: "Hub hosts Transformers, Flair, AllenNLP, Asteroid, pyannote, and timm via Git.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a Hugging Face Hub capability to inspect it:",
      items: [
        { label: "Git Repositories", output: "Full version history & reproducibility" },
        { label: "Beyond NLP", output: "Flair, AllenNLP, Asteroid, pyannote, timm" },
        { label: "Hosted Inference API", output: "Instant live widgets on every model page" },
        { label: "Free Public Hosting", output: "Unlimited public models; paid private tiers" },
      ],
    },
    reference: {
      hfTitle: "4.1 The Hugging Face Hub — Ecosystem & Repositories",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter4/1",
      cardlets: [
        "The Hugging Face Hub hosts 10,000+ public models across NLP, speech, and vision—spanning 🤗 Transformers as well as Flair, AllenNLP, Asteroid, pyannote, timm, and more.",
        "Every model lives inside a Git repository, giving ML teams full versioning, commit diffs, and reproducibility out of the box.",
        "Sharing a model publicly on the Hub automatically deploys a hosted Inference API with interactive browser widgets—completely free for public repos (with paid plans for private repos)."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.2 Using Pretrained Models
  // =========================================================================
  {
    id: "llm-4-2-using-pretrained",
    courseId: "llm-course",
    chapterNumber: 4,
    unitCode: "4.2",
    unitTitle: "Using Pretrained Hub Models",
    hook: "Why did camembert-base work for fill-mask yet fail at sentiment?",
    intuition: "Each checkpoint's trained head fits one task; Auto* classes swap checkpoints cleanly.",
    builder: "Check task tags and model cards; prefer AutoTokenizer and AutoModelFor* over specific classes.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Specific Class (Camembert*)",
      leftSubtitle: "CamembertTokenizer + CamembertForMaskedLM · locked",
      rightTitle: "Auto* Classes (Recommended)",
      rightSubtitle: "AutoTokenizer + AutoModelForMaskedLM · agnostic",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "4.2 Using Pretrained Models from the Hub",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter4/2",
      cardlets: [
        "Use the Hub's task selector to match checkpoints to your task. `pipeline('fill-mask', model='camembert-base')` predicts `'délicieux'` (0.491) for `'Le camembert est <mask> :)'`—whereas loading `camembert-base` into `text-classification` fails because its head wasn't trained for classification.",
        "While model-specific classes (`CamembertTokenizer`, `CamembertForMaskedLM`) work, always prefer architecture-agnostic `AutoTokenizer` and `AutoModelFor*` classes so switching checkpoints requires changing only one string.",
        "Before deploying any Hub checkpoint, inspect its model card to verify training datasets, known limitations, and inherited biases."
      ],
      codeSnippet: `from transformers import pipeline, AutoTokenizer, AutoModelForMaskedLM

# 1. Pipeline usage with a French checkpoint
camembert_fill_mask = pipeline("fill-mask", model="camembert-base")
results = camembert_fill_mask("Le camembert est <mask> :)")

# 2. Architecture-agnostic Auto* loading (recommended)
tokenizer = AutoTokenizer.from_pretrained("camembert-base")
model = AutoModelForMaskedLM.from_pretrained("camembert-base")`,
      summaryOutput: "'Le camembert est délicieux :)' (score: 0.4909)",
      rawOutput: `[{'sequence': 'Le camembert est délicieux :)', 'score': 0.49091005325317383, 'token': 7200, 'token_str': 'délicieux'},
 {'sequence': 'Le camembert est excellent :)', 'score': 0.1055697426199913, 'token': 2183, 'token_str': 'excellent'}]`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.3a Sharing Pretrained Models: push_to_hub API
  // =========================================================================
  {
    id: "llm-4-3a-push-to-hub",
    courseId: "llm-course",
    chapterNumber: 4,
    unitCode: "4.3a",
    unitTitle: "Sharing Models with push_to_hub()",
    hook: "How do you publish a trained model and tokenizer in two calls?",
    intuition: "Log in once, then call push_to_hub() from Trainer, models, or tokenizers.",
    builder: "Use notebook_login() or huggingface-cli login, then push_to_hub=True or model.push_to_hub().",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Authenticate", detail: "huggingface-cli login / notebook_login()" },
        { label: "2. TrainingArguments", detail: "push_to_hub=True + hub_model_id" },
        { label: "3. Direct Push", detail: "model.push_to_hub() + tokenizer" },
        { label: "4. Auto Model Card", detail: "Hyperparams & eval metrics added" },
      ],
    },
    reference: {
      hfTitle: "4.3 Sharing Pretrained Models — The push_to_hub API",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter4/3",
      cardlets: [
        "Three ways to create and populate Hub repos: (1) `push_to_hub()` API, (2) `huggingface_hub` Python library, or (3) the web interface at `huggingface.co/new`.",
        "First authenticate via `notebook_login()` (in Colab/Jupyter) or `huggingface-cli login` (terminal) to cache your write access token.",
        "Inside `Trainer`: set `push_to_hub=True` (and optional `hub_model_id='org/repo'`) in `TrainingArguments` to upload checkpoints every save step, then call `trainer.push_to_hub()` at the end to push final weights plus an auto-generated model card with hyperparameters and evaluation scores.",
        "Outside `Trainer`: call `model.push_to_hub('dummy-model')` and `tokenizer.push_to_hub('dummy-model', organization='huggingface')` directly—this auto-creates the repo and uploads all config, weight, and tokenizer files."
      ],
      codeSnippet: `from huggingface_hub import notebook_login
from transformers import AutoModelForMaskedLM, AutoTokenizer, TrainingArguments

# Authenticate in notebook (or run: huggingface-cli login)
notebook_login()

# Option A: Trainer automatic Hub sync
training_args = TrainingArguments(
    "bert-finetuned-mrpc",
    save_strategy="epoch",
    push_to_hub=True,
)
# After training: trainer.push_to_hub()

# Option B: Direct model & tokenizer upload
model = AutoModelForMaskedLM.from_pretrained("camembert-base")
tokenizer = AutoTokenizer.from_pretrained("camembert-base")
model.push_to_hub("dummy-model")
tokenizer.push_to_hub("dummy-model")`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.3b huggingface_hub Python Library, Repository & Git LFS
  // =========================================================================
  {
    id: "llm-4-3b-hub-api-git",
    courseId: "llm-course",
    chapterNumber: 4,
    unitCode: "4.3b",
    unitTitle: "huggingface_hub, Repository & Git LFS",
    hook: "How does the Hub version 400MB+ weight binaries alongside tiny JSON configs?",
    intuition: "Git tracks small config files; Git LFS tracks giant model weight binaries.",
    builder: "Use create_repo, upload_file (<5GB HTTP), Repository wrapper, or git + git-lfs directly.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a Hub upload method to see when to use it:",
      items: [
        { label: "upload_file()", output: "HTTP POST, no git needed, max 5GB/file" },
        { label: "Repository Class", output: "git_pull, git_add, git_commit, git_push" },
        { label: "Raw Git + LFS", output: "git lfs install + clone + push any size" },
        { label: ".gitattributes", output: "Auto-routes .bin/.h5 weights to Git LFS" },
      ],
    },
    reference: {
      hfTitle: "4.3 huggingface_hub Library, Repository Class & Git LFS Workflow",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter4/3",
      cardlets: [
        "The `huggingface_hub` package provides programmatic Hub control: `login`/`logout`/`whoami`, `create_repo`/`delete_repo`/`update_repo_visibility` (supporting `private=True` and `repo_type='dataset'|'space'`), `list_models`/`list_datasets`/`list_repo_files`, and `upload_file`/`delete_file`.",
        "`upload_file` pushes files via HTTP POST without requiring `git` or `git-lfs` installed—ideal for single files under 5 GB.",
        "For full Git control (and files >5 GB), either use `Repository(local_dir, clone_from=...)` (`git_pull`, `git_add`, `git_commit`, `git_push`, `git_tag`) or run raw `git lfs install`, `git clone`, `save_pretrained`, `git add .`, `git commit`, and `git push`.",
        "Hub repos include a `.gitattributes` file that automatically registers large extensions (`.bin`, `.h5`) with Git LFS—verify via `git lfs status` (`pytorch_model.bin` and `sentencepiece.bpe.model` under LFS; `config.json` and `tokenizer.json` under standard Git)."
      ],
      codeSnippet: `from huggingface_hub import create_repo, upload_file, Repository

# 1. Create repo & upload a single file (<5GB) via HTTP POST
create_repo("dummy-model", private=False)
upload_file(
    "<path_to_file>/config.json",
    path_in_repo="config.json",
    repo_id="<namespace>/dummy-model",
)

# 2. Or manage a local git + git-lfs clone via Repository
repo = Repository("<path_to_dummy_folder>", clone_from="<namespace>/dummy-model")
repo.git_pull()
model.save_pretrained("<path_to_dummy_folder>")
tokenizer.save_pretrained("<path_to_dummy_folder>")
repo.git_add()
repo.git_commit("Add model and tokenizer files")
repo.git_push()`,
      rawOutput: `$ git lfs status
Objects to be committed:
    config.json (Git: bc20ff2)
    pytorch_model.bin (LFS: 35686c2)
    sentencepiece.bpe.model (LFS: 988bc5a)
    special_tokens_map.json (Git: cb23931)
    tokenizer.json (Git: 851ff3e)
    tokenizer_config.json (Git: f0f7783)`,
      table: {
        headers: ["Upload Method", "Git/LFS Needed?", "Max File Size", "Best For"],
        rows: [
          ["push_to_hub()", "No (handled via API)", "API-managed", "Transformers models, tokenizers & Trainer"],
          ["upload_file()", "No (HTTP POST)", "5 GB", "Uploading individual files cleanly"],
          ["Repository class", "Yes (git + git-lfs)", "Unlimited", "Pythonic git_commit / git_push workflows"],
          ["git + git-lfs CLI", "Yes (git + git-lfs)", "Unlimited", "Full manual branch/tag/diff control"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.4 Building a Model Card
  // =========================================================================
  {
    id: "llm-4-4-model-card",
    courseId: "llm-course",
    chapterNumber: 4,
    unitCode: "4.4",
    unitTitle: "Building a Model Card",
    hook: "What makes a shared model trustworthy, searchable, and safe to reuse?",
    intuition: "A great README model card documents intended uses, biases, training data, and benchmarks.",
    builder: "Add YAML metadata tags (language, license, datasets) at the top of README.md.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a Model Card section to see what to document:",
      items: [
        { label: "YAML Metadata", output: "language, license, datasets -> Hub search" },
        { label: "Uses & Biases", output: "In-scope tasks, out-of-scope risks & bias" },
        { label: "Training Details", output: "Corpus, preprocessing, epochs, LR, batch" },
        { label: "Eval Results", output: "Metrics, splits, and decision thresholds" },
      ],
    },
    reference: {
      hfTitle: "4.4 Building a Model Card — Reproducibility, Fairness & Metadata",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter4/4",
      cardlets: [
        "Inspired by 'Model Cards for Model Reporting' (Margaret Mitchell et al.), a model card (`README.md`) is just as crucial as the weights—enabling reproducibility, reusability, and responsible evaluation of bias and limitations.",
        "Recommended sections: (1) Model description (architecture, paper, copyright), (2) Intended uses & limitations (domains, languages, out-of-scope failures), (3) How to use (pipeline & Auto* snippets), (4) Limitations & bias, (5) Training data, (6) Training procedure (preprocessing, epochs, batch size, LR), (7) Variables, metrics & evaluation results (including thresholds).",
        "YAML frontmatter at the top of `README.md` (`language`, `license`, `datasets`, `tags`, `metrics`) is parsed by the Hub so users can filter and discover your model. Model cards are optional, yet high-impact—check `bert-base-cased`, `gpt2`, and `distilbert` for templates."
      ],
      codeSnippet: `---
language: fr
license: mit
datasets:
- oscar
---

# Model Card: camembert-base

## Model description
French RoBERTa-based masked language model...`,
      table: {
        headers: ["Section", "Key Information Included"],
        rows: [
          ["YAML Header", "language, license, datasets, tags, metrics"],
          ["Model description", "Architecture, version, paper, author, copyright"],
          ["Intended uses & bias", "Target languages/domains, out-of-scope risks"],
          ["Training & evaluation", "Dataset, hyperparams, splits, thresholds, scores"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.5 Part 1 Completed!
  // =========================================================================
  {
    id: "llm-4-5-part1-complete",
    courseId: "llm-course",
    chapterNumber: 4,
    unitCode: "4.5",
    unitTitle: "Part 1 Completed: Chapters 1–4 Recap",
    hook: "Part 1 complete: from Transformer theory to fine-tuning and Hub sharing.",
    intuition: "You can now load, fine-tune, evaluate, document, and publish Transformers end-to-end.",
    builder: "Part 2 ahead dives deep into 🤗 Datasets (Ch 5) and 🤗 Tokenizers (Ch 6).",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "Ch 1: Concepts", detail: "Encoder, Decoder, Seq2Seq & pipelines" },
        { label: "Ch 2: Transformers", detail: "AutoTokenizer, AutoModel, masks, serving" },
        { label: "Ch 3: Fine-Tuning", detail: "Trainer, Accelerate & learning curves" },
        { label: "Ch 4: Hub Sharing", detail: "push_to_hub, Git LFS & model cards" },
      ],
    },
    reference: {
      hfTitle: "4.5 Part 1 Completed! — Bridge to Part 2",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter4/5",
      cardlets: [
        "Completing Chapter 4 wraps up Part 1 of the Hugging Face LLM Course: understanding Transformer architectures, using tokenizers/models directly, fine-tuning with `Trainer` and `Accelerate`, and sharing documented models on the Hub.",
        "Part 2 (Chapters 5–8) goes deeper under the hood—mastering 🤗 Datasets for large-scale data wrangling and semantic search, and 🤗 Tokenizers for fast Rust tokenization and training custom tokenizers from scratch."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.6 End-of-Chapter Quiz (All 8 Official Chapter 4 Questions)
  // =========================================================================
  {
    id: "llm-4-6-quiz",
    courseId: "llm-course",
    chapterNumber: 4,
    unitCode: "4.6",
    unitTitle: "Chapter 4 Official Quiz (8 Qs)",
    hook: "Which 🤗 Transformers objects can push directly with push_to_hub()?",
    intuition: "Models, tokenizers, configs, and Trainers all share directly to Git-backed Hub repos.",
    builder: "Open Quiz tab for all 8 official Chapter 4 questions with explanations.",
    stage: {
      kind: "quiz-preview",
      question: "What is the primary purpose of a model card on the Hugging Face Hub?",
      options: [
        { text: "A rough optional note less important than weights", correct: false },
        { text: "To ensure reproducibility, reusability, and fairness", correct: true },
        { text: "A Python script that downloads the checkpoint", correct: false },
      ],
      explanation: "Model cards document training data, hyperparameters, evaluation results, intended uses, and biases for reproducible and fair reuse.",
    },
    reference: {
      hfTitle: "4.6 Complete Hugging Face Chapter 4 Quiz (All 8 Questions)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter4/6",
      cardlets: [
        "All 8 official end-of-chapter questions from Chapter 4 ('Sharing models and tokenizers') are embedded in the Quiz tab."
      ],
      quizzes: [
        {
          id: "ch4-q1",
          question: "1. What are models on the Hub limited to?",
          options: [
            { text: "Models from the 🤗 Transformers library.", correct: false },
            { text: "All models with a similar interface to 🤗 Transformers.", correct: false },
            { text: "There are no limits.", correct: true },
            { text: "Models that are in some way related to NLP.", correct: false },
          ],
          explanation: "The Hub hosts models from any ML library or modality—including Flair, AllenNLP, Asteroid, pyannote, timm, speech, and vision.",
        },
        {
          id: "ch4-q2",
          question: "2. How can you manage models on the Hub?",
          options: [
            { text: "Through a GCP account.", correct: false },
            { text: "Through peer-to-peer distribution.", correct: false },
            { text: "Through git and git-lfs.", correct: true },
          ],
          explanation: "Every Hub repository is backed by standard Git for configs/code and Git LFS for large binary weights.",
        },
        {
          id: "ch4-q3",
          question: "3. What can you do using the Hugging Face Hub web interface?",
          options: [
            { text: "Create a new model repository, manage/edit files, upload files, and see diffs across versions", correct: true },
            { text: "Only download model weights as zip archives", correct: false },
            { text: "Only view README files without editing", correct: false },
          ],
          explanation: "The web UI lets you create repos, upload and edit files directly, and inspect commit diffs across versions (forking is not a direct button like GitHub).",
        },
        {
          id: "ch4-q4",
          question: "4. What is a model card?",
          options: [
            { text: "A rough description of the model, therefore less important than the model and tokenizer files.", correct: false },
            { text: "A way to ensure reproducibility, reusability, and fairness.", correct: true },
            { text: "A Python file that can be run to retrieve information about the model.", correct: false },
          ],
          explanation: "Model cards (`README.md`) document how a model was trained, evaluated, and where its limits or biases lie.",
        },
        {
          id: "ch4-q5",
          question: "5. Which of these objects of the 🤗 Transformers library can be directly shared on the Hub with `push_to_hub()`?",
          options: [
            { text: "All four: A tokenizer, a model configuration, a model, and a Trainer", correct: true },
            { text: "Only a model and a Trainer", correct: false },
            { text: "Only a model", correct: false },
          ],
          explanation: "Tokenizers, `PretrainedConfig` objects, models, and `Trainer` all implement `.push_to_hub()`.",
        },
        {
          id: "ch4-q6",
          question: "6. What is the first step when using the `push_to_hub()` method or the CLI tools?",
          options: [
            { text: "Log in on the website only.", correct: false },
            { text: "Run `huggingface-cli login` in a terminal or `notebook_login()` in a notebook.", correct: true },
            { text: "Install TensorFlow.", correct: false },
          ],
          explanation: "You must authenticate your local environment with your HF write token using `huggingface-cli login` or `notebook_login()`.",
        },
        {
          id: "ch4-q7",
          question: "7. You're using a model and a tokenizer — how can you upload them to the Hub?",
          options: [
            { text: "By calling the push_to_hub method directly on the model and the tokenizer (or wrapping them via huggingface_hub).", correct: true },
            { text: "By saving them to disk and calling transformers-cli upload-model.", correct: false },
          ],
          explanation: "Calling `model.push_to_hub(...)` and `tokenizer.push_to_hub(...)` (or using `huggingface_hub` APIs like `Repository`/`upload_file`) uploads both cleanly.",
        },
        {
          id: "ch4-q8",
          question: "8. Which git operations can you do with the `Repository` class?",
          options: [
            { text: "A commit, a pull, and a push (git_commit, git_pull, git_push)", correct: true },
            { text: "Only git_clone and git_status", correct: false },
            { text: "None, it is read-only", correct: false },
          ],
          explanation: "`Repository` wraps `git_pull()`, `git_add()`, `git_commit()`, `git_push()`, and `git_tag()` (no `git_merge` helper).",
        },
      ],
    },
  },
];
