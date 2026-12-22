import type { LearningCard } from "../../../types/curriculum";

export const LLM_CHAPTER_05_CARDS: LearningCard[] = [
  // =========================================================================
  // 5.1 Introduction
  // =========================================================================
  {
    id: "llm-5-1-intro",
    courseId: "llm-course",
    chapterNumber: 5,
    unitCode: "5.1",
    unitTitle: "Introduction to 🤗 Datasets",
    hook: "What if your dataset isn't on the Hub—or beats your RAM?",
    intuition: "🤗 Datasets loads local, remote, and 800GB+ corpora without blowing up your laptop.",
    builder: "Master Arrow memory-mapping, streaming IterableDataset, Pandas interop, Hub uploads, and FAISS.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a 🤗 Datasets superpower to preview Chapter 5:",
      items: [
        { label: "Local & Remote", output: "CSV, TSV, JSON, TXT, Parquet & URLs" },
        { label: "Slice & Wrangle", output: "shuffle, select, filter, map(batched=True)" },
        { label: "Big Data Arrow", output: "Memory-mapped disk access + streaming=True" },
        { label: "FAISS Search", output: "Semantic vector search in 3 lines" },
      ],
    },
    reference: {
      hfTitle: "5.1 Introduction — Deep Dive into 🤗 Datasets",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter5/1",
      cardlets: [
        "Chapter 3 introduced `load_dataset()` from the Hub and `Dataset.map()`. Chapter 5 unlocks the full library for real-world data engineering.",
        "Key topics: loading local/remote files, slicing and cleaning corpora, switching seamlessly to Pandas and back, handling multi-gigabyte datasets via Apache Arrow memory-mapping and streaming, creating and publishing custom datasets to the Hub, and building a semantic search engine with FAISS."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.2 What if My Dataset Isn't on the Hub?
  // =========================================================================
  {
    id: "llm-5-2-local-remote",
    courseId: "llm-course",
    chapterNumber: 5,
    unitCode: "5.2",
    unitTitle: "Loading Local & Remote Files",
    hook: "How do you load local CSV, JSON, or remote .gz data?",
    intuition: "Pass the file format script and a file path, glob, or URL to load_dataset().",
    builder: "Use csv, text, json (with field='data'), or pandas scripts; compressed archives auto-decompress.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Local Files & Globs",
      leftSubtitle: "data_files={'train': 'train.json', 'test': 'test.json'}",
      rightTitle: "Remote URLs + Auto-Unzip",
      rightSubtitle: "Streams & auto-decompresses .gz, .zip, .tar URLs",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "5.2 What If My Dataset Isn't on the Hub? — Local & Remote Loading",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter5/2",
      cardlets: [
        "🤗 Datasets ships built-in loading scripts for `csv` (CSV/TSV), `text` (`.txt`), `json` (JSON/JSONL), and `pandas` (`.pkl`). Pass `data_files` as a single path, list, Unix glob (`'*.json'`), or `{'train': ..., 'test': ...}` split dict.",
        "For nested JSON datasets like Italian SQuAD-it (where records sit inside a top-level `'data'` array), pass `field='data'` to `load_dataset('json', data_files=..., field='data')`.",
        "Automatic decompression: point `data_files` directly to `.gz`, `.zip`, or `.tar` files—or even remote HTTP/GitHub URLs—and 🤗 Datasets downloads, decompresses, and caches the `DatasetDict` automatically."
      ],
      codeSnippet: `from datasets import load_dataset

# Local JSON with nested 'data' field & split mapping
data_files = {"train": "SQuAD_it-train.json.gz", "test": "SQuAD_it-test.json.gz"}
squad_it = load_dataset("json", data_files=data_files, field="data")

# Directly from remote GitHub URLs (auto-decompressed!)
url = "https://github.com/crux82/squad-it/raw/master/"
remote_files = {"train": url + "SQuAD_it-train.json.gz", "test": url + "SQuAD_it-test.json.gz"}
squad_it_remote = load_dataset("json", data_files=remote_files, field="data")
print(squad_it_remote)`,
      summaryOutput: "DatasetDict: train (442 rows), test (48 rows) loaded directly from .json.gz URLs",
      rawOutput: `DatasetDict({
    train: Dataset({features: ['title', 'paragraphs'], num_rows: 442})
    test: Dataset({features: ['title', 'paragraphs'], num_rows: 48})
})`,
      table: {
        headers: ["Data Format", "Loading Script", "Example Call"],
        rows: [
          ["CSV & TSV", "csv", "load_dataset('csv', data_files='my_file.csv')"],
          ["Text files", "text", "load_dataset('text', data_files='my_file.txt')"],
          ["JSON & JSONL", "json", "load_dataset('json', data_files='my_file.jsonl')"],
          ["Pickled DataFrame", "pandas", "load_dataset('pandas', data_files='my_df.pkl')"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.3a Time to Slice and Dice: Cleaning, Filtering & Batched map()
  // =========================================================================
  {
    id: "llm-5-3a-slice-dice",
    courseId: "llm-course",
    chapterNumber: 5,
    unitCode: "5.3a",
    unitTitle: "Slicing, Filtering & Batched map()",
    hook: "How do fast batched maps achieve a 30x speedup—and handle split chunks?",
    intuition: "Filter dirty rows, vectorize in batches, and align expanded chunks with overflow mapping.",
    builder: "Use shuffle/select, filter/map(batched=True), and overflow_to_sample_mapping to avoid ArrowInvalid.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Sample & Clean", detail: "shuffle(seed=42).select() + rename_column" },
        { label: "2. Filter & Map", detail: "Drop Nones, lowercase, html.unescape()" },
        { label: "3. Batched Rust", detail: "10.8s fast batched vs 5m3s slow unbatched" },
        { label: "4. Chunk Expand", detail: "overflow_to_sample_mapping aligns rows" },
      ],
    },
    reference: {
      hfTitle: "5.3 Time to Slice and Dice — Wrangling, Speed Benchmarks & Overflow Mapping",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter5/3",
      cardlets: [
        "Load TSV files via `load_dataset('csv', data_files=..., delimiter='\\t')`. Inspect quickly with `.shuffle(seed=42).select(range(1000))`, verify IDs with `.unique()`, rename columns via `.rename_column()`, and sort with `.sort('review_length')`.",
        "Filter missing values before string transforms: `drug_dataset.filter(lambda x: x['condition'] is not None)` prevents `AttributeError: 'NoneType' object has no attribute 'lower'`. Return new dict keys in `.map()` (or use `.add_column()`) to add columns like `review_length`, and clean HTML entities with `html.unescape()`.",
        "Speed benchmarks on Drug Reviews: fast Rust tokenizer with `batched=True` takes **10.8s** vs **4m41s** (slow batched) and **5m3s** (slow unbatched)—a ~30x speedup! `num_proc=8` speeds slow tokenizers to **41.3s**, though Python multiprocessing often hurts fast tokenizers that already parallelize in Rust.",
        "1-to-many tokenization (`return_overflowing_tokens=True, max_length=128`) expands 1,000 rows into 1,463 features, causing `ArrowInvalid` length mismatch unless you pass `remove_columns` OR repeat metadata rows using `sample_map = result.pop('overflow_to_sample_mapping')`."
      ],
      codeSnippet: `import html
from datasets import load_dataset
from transformers import AutoTokenizer

data_files = {"train": "drugsComTrain_raw.tsv", "test": "drugsComTest_raw.tsv"}
drug_dataset = load_dataset("csv", data_files=data_files, delimiter="\\t")
drug_dataset = drug_dataset.rename_column("Unnamed: 0", "patient_id")

# Filter Nones, normalize, add word count, unescape HTML in batches
drug_dataset = drug_dataset.filter(lambda x: x["condition"] is not None)
drug_dataset = drug_dataset.map(lambda x: {"condition": x["condition"].lower()})
drug_dataset = drug_dataset.map(lambda x: {"review_length": len(x["review"].split())})
drug_dataset = drug_dataset.filter(lambda x: x["review_length"] > 30)
drug_dataset = drug_dataset.map(
    lambda x: {"review": [html.unescape(o) for o in x["review"]]}, batched=True
)

# Expand long reviews into 128-token chunks while keeping all columns aligned
tokenizer = AutoTokenizer.from_pretrained("bert-base-cased")
def tokenize_and_split(examples):
    result = tokenizer(examples["review"], truncation=True, max_length=128, return_overflowing_tokens=True)
    sample_map = result.pop("overflow_to_sample_mapping")
    for key, values in examples.items():
        result[key] = [values[i] for i in sample_map]
    return result

tokenized_dataset = drug_dataset.map(tokenize_and_split, batched=True)`,
      summaryOutput: "train rows: 161,297 -> filtered 138,514 -> chunked 206,772 features",
      rawOutput: `ArrowInvalid: Column 1 named condition expected length 1463 but got length 1000
# Fixed via overflow_to_sample_mapping:
DatasetDict({ train: Dataset(..., num_rows: 206772), test: Dataset(..., num_rows: 68876) })`,
      table: {
        headers: ["Options", "Fast Tokenizer (Rust)", "Slow Tokenizer (Python)"],
        rows: [
          ["batched=True", "10.8s", "4min 41s"],
          ["batched=False", "59.2s", "5min 3s"],
          ["batched=True, num_proc=8", "6.52s", "41.3s"],
          ["batched=False, num_proc=8", "9.49s", "45.2s"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.3b Pandas Interop, Validation Splits & Saving to Disk
  // =========================================================================
  {
    id: "llm-5-3b-pandas-splits-save",
    courseId: "llm-course",
    chapterNumber: 5,
    unitCode: "5.3b",
    unitTitle: "Pandas Interop, Splits & Saving",
    hook: "How do you jump into Pandas groupby without leaving Apache Arrow?",
    intuition: "set_format('pandas') changes only what indexing returns while keeping Arrow intact.",
    builder: "Slice [:] for DataFrames, convert back via Dataset.from_pandas(), split, and save_to_disk().",
    stage: {
      kind: "compare-pair",
      leftTitle: "Apache Arrow (On Disk)",
      leftSubtitle: "save_to_disk() + load_from_disk() · columnar",
      rightTitle: "Pandas Format (In Memory)",
      rightSubtitle: "set_format('pandas') + reset_format() · DataFrame",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "5.3 From Datasets to DataFrames, Validation Splits & Saving",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter5/3",
      cardlets: [
        "Calling `drug_dataset.set_format('pandas')` alters `__getitem__()` in place without copying or mutating the underlying Apache Arrow table. Slice `df = drug_dataset['train'][:]` to get a full `pandas.DataFrame` for `value_counts()` or `groupby()`, then convert results back via `Dataset.from_pandas(df)` and call `drug_dataset.reset_format()`.",
        "Never tune hyperparameters on your test split! Create a validation split with `train_test_split(train_size=0.8, seed=42)` and rename its `'test'` key to `'validation'` while preserving the untouched test set.",
        "Save datasets permanently in Arrow (`save_to_disk()` / `load_from_disk()`), CSV (`to_csv()`), or JSON Lines (`to_json('split.jsonl')` per split)."
      ],
      codeSnippet: `from datasets import Dataset, load_from_disk

# 1. Temporary Pandas interop
drug_dataset.set_format("pandas")
train_df = drug_dataset["train"][:]
frequencies = train_df["condition"].value_counts().to_frame().reset_index()
freq_dataset = Dataset.from_pandas(frequencies)
drug_dataset.reset_format()

# 2. Carve out a validation split cleanly
drug_clean = drug_dataset["train"].train_test_split(train_size=0.8, seed=42)
drug_clean["validation"] = drug_clean.pop("test")
drug_clean["test"] = drug_dataset["test"]

# 3. Save & reload as Arrow (or export JSONL per split)
drug_clean.save_to_disk("drug-reviews")
reloaded = load_from_disk("drug-reviews")
for split, ds in drug_clean.items():
    ds.to_json(f"drug-reviews-{split}.jsonl")`,
      table: {
        headers: ["Output Format", "Save Method", "Reload Method"],
        rows: [
          ["Apache Arrow", "dataset.save_to_disk('dir')", "load_from_disk('dir')"],
          ["CSV", "dataset.to_csv('file.csv')", "load_dataset('csv', data_files=...)"],
          ["JSON Lines", "dataset.to_json('file.jsonl')", "load_dataset('json', data_files=...)"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.4 Big Data? 🤗 Datasets to the Rescue!
  // =========================================================================
  {
    id: "llm-5-4-big-data",
    courseId: "llm-course",
    chapterNumber: 5,
    unitCode: "5.4",
    unitTitle: "Memory Mapping & Streaming Big Data",
    hook: "How can your laptop scan 20 GB or 825 GB without crashing?",
    intuition: "Memory mapping reads disk slices on demand; streaming skips downloading the disk file too.",
    builder: "Arrow mmap beats Pandas 5-10x RAM rule; streaming=True yields IterableDataset with take/skip/interleave.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Memory-Mapped (Arrow)",
      leftSubtitle: "19.54 GB PubMed on disk · ~5.68 GB RSS · random access",
      rightTitle: "Streaming (IterableDataset)",
      rightSubtitle: "825 GB Pile · 0 GB disk · next/take/skip/interleave",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "5.4 Big Data — Memory Mapping & Streaming The Pile (825 GB)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter5/4",
      cardlets: [
        "Pandas typically needs 5–10x as much RAM as a dataset's disk size. 🤗 Datasets avoids this by storing Apache Arrow (`pyarrow`) memory-mapped files on disk—mapping virtual RAM addresses directly to filesystem offsets so 15.5M PubMed Abstracts (19.54 GB) iterate at ~0.3 GB/s inside ~5.68 GB RSS and share zero-copy across `num_proc` workers.",
        "When even disk space runs out (e.g., EleutherAI's 825 GB Pile of `.jsonl.zst` files requiring `pip install zstandard`), pass `streaming=True` to `load_dataset()` (or `DownloadConfig(delete_extracted=True)` when storing locally).",
        "`streaming=True` returns an `IterableDataset` (not indexable via `ds[0]`). Consume elements with `next(iter(ds))`, transform on the fly via `.map()`, approximate shuffle via a buffer `.shuffle(buffer_size=10_000, seed=42)`, slice with `.take(1000)` / `.skip(1000)`, and mix corpora via `interleave_datasets([ds1, ds2])`."
      ],
      codeSnippet: `from itertools import islice
from datasets import load_dataset, interleave_datasets

pubmed_url = "https://the-eye.eu/public/AI/pile_preliminary_components/PUBMED_title_abstracts_2019_baseline.jsonl.zst"
law_url = "https://the-eye.eu/public/AI/pile_preliminary_components/FreeLaw_Opinions.jsonl.zst"

# Stream without downloading the full file
pubmed_stream = load_dataset("json", data_files=pubmed_url, split="train", streaming=True)
law_stream = load_dataset("json", data_files=law_url, split="train", streaming=True)

# Buffer shuffle + train/val split
shuffled = pubmed_stream.shuffle(buffer_size=10_000, seed=42)
val_ds = shuffled.take(1000)
train_ds = shuffled.skip(1000)

# Alternate across massive corpora on the fly
combined = interleave_datasets([pubmed_stream, law_stream])
print(list(islice(combined, 2)))`,
      summaryOutput: "15.5M rows (19.54 GB) in 5.68 GB RAM | 825 GB Pile streamed via IterableDataset",
      rawOutput: `RAM used: 5678.33 MB
Dataset size (cache file): 19.54 GB
Iterated over 15518009 examples (about 19.5 GB) in 64.2s, i.e. 0.304 GB/s`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.5 Creating Your Own Dataset
  // =========================================================================
  {
    id: "llm-5-5-create-dataset",
    courseId: "llm-course",
    chapterNumber: 5,
    unitCode: "5.5",
    unitTitle: "Creating & Publishing Custom Datasets",
    hook: "No dataset exists yet? Turn any REST API into a Hub dataset.",
    intuition: "Scrape GitHub issues with rate-limit hygiene, separate pull requests, fetch comments, and push.",
    builder: "Paginate REST JSONL -> load_dataset('json') -> filter PRs -> push_to_hub + YAML dataset card.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Poll REST API", detail: "requests.get + .env token (5,000 req/hr)" },
        { label: "2. Save JSONL", detail: "load_dataset('json') -> 3,019 rows" },
        { label: "3. Clean & Augment", detail: "Flag pull_request!=None + fetch comments" },
        { label: "4. Publish & Tag", detail: "push_to_hub() + datasets-tagging README" },
      ],
    },
    reference: {
      hfTitle: "5.5 Creating Your Own Dataset — GitHub Issues, Cleaning & Dataset Cards",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter5/5",
      cardlets: [
        "Use `requests.get` against the GitHub Issues REST API (`state=all`, `per_page=100`). Unauthenticated requests cap at 60/hr; adding a Personal Access Token (stored safely in `.env`, never hardcoded in shared notebooks!) raises the limit to 5,000/hr.",
        "Save paginated records to `.jsonl` and load with `load_dataset('json', data_files='datasets-issues.jsonl', split='train')`. Caveat: GitHub's `/issues` endpoint returns BOTH issues and pull requests—tag them via `is_pull_request = x['pull_request'] is not None`.",
        "Augment each issue with its discussion comments from `/issues/{number}/comments`, keep raw columns intact for flexibility, upload with `dataset.push_to_hub('github-issues')`, and author an informative `README.md` dataset card using `datasets-tagging` YAML metadata."
      ],
      codeSnippet: `import requests
from datasets import load_dataset

# Fetch GitHub issues (use token in Authorization header for 5,000 req/hr)
url = "https://api.github.com/repos/huggingface/datasets/issues?page=1&per_page=1"
resp = requests.get(url)  # 200 OK

# After saving paginated records to datasets-issues.jsonl:
issues_dataset = load_dataset("json", data_files="datasets-issues.jsonl", split="train")
issues_dataset = issues_dataset.map(
    lambda x: {"is_pull_request": False if x["pull_request"] is None else True}
)

# Augment with comments, then publish to Hub
# issues_with_comments.push_to_hub("github-issues")`,
      summaryOutput: "3,019 GitHub rows -> flagged PRs -> augmented comments -> Hub repo",
      rawOutput: `Dataset({features: ['url', ..., 'pull_request', 'body', 'is_pull_request'], num_rows: 2855})`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.6 Semantic Search with FAISS
  // =========================================================================
  {
    id: "llm-5-6-faiss-search",
    courseId: "llm-course",
    chapterNumber: 5,
    unitCode: "5.6",
    unitTitle: "Semantic Search with FAISS",
    hook: "Keyword search misses synonyms—how do you search 2,000 comments by meaning?",
    intuition: "Embed text into vectors with a Transformer, index them with FAISS, and find nearest neighbors.",
    builder: "Explode comments, CLS-pool multi-qa-mpnet-base-dot-v1, add_faiss_index(), query get_nearest_examples().",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Filter & Explode", detail: "Non-PRs with comments -> 2,098 rows" },
        { label: "2. CLS Embeddings", detail: "multi-qa-mpnet-base-dot-v1 -> [768] NumPy" },
        { label: "3. FAISS Index", detail: "add_faiss_index(column='embeddings')" },
        { label: "4. Nearest Query", detail: "get_nearest_examples(k=5) -> score 25.5" },
      ],
    },
    reference: {
      hfTitle: "5.6 Semantic Search with Embeddings & FAISS",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter5/6",
      cardlets: [
        "Prepare `lewtun/github-issues`: filter out PRs (`is_pull_request == False`) and empty comments (`len(comments) > 0`), explode the `comments` list via Pandas `df.explode('comments', ignore_index=True)` -> `Dataset.from_pandas()`, filter comments > 15 words (2,098 rows), and concatenate `title + body + comments`.",
        "Asymmetric semantic search (short query vs longer document): load `sentence-transformers/multi-qa-mpnet-base-dot-v1` on GPU and apply `[CLS]` pooling (`model_output.last_hidden_state[:, 0]`) to produce 768-dim vectors. Convert to `.detach().cpu().numpy()[0]` because FAISS indexes require NumPy arrays.",
        "Build and query the index in two lines: `embeddings_dataset.add_faiss_index(column='embeddings')` and `scores, samples = embeddings_dataset.get_nearest_examples('embeddings', question_embedding, k=5)`."
      ],
      codeSnippet: `import torch
from datasets import load_dataset, Dataset
from transformers import AutoTokenizer, AutoModel

issues = load_dataset("lewtun/github-issues", split="train")
issues = issues.filter(lambda x: x["is_pull_request"] == False and len(x["comments"]) > 0)
issues.set_format("pandas")
comments_df = issues[:].explode("comments", ignore_index=True)
comments_ds = Dataset.from_pandas(comments_df)
comments_ds = comments_ds.filter(lambda x: len(x["comments"].split()) > 15)
comments_ds = comments_ds.map(lambda x: {"text": x["title"] + " \\n " + x["body"] + " \\n " + x["comments"]})

ckpt = "sentence-transformers/multi-qa-mpnet-base-dot-v1"
tokenizer = AutoTokenizer.from_pretrained(ckpt)
model = AutoModel.from_pretrained(ckpt).to("cuda")

def get_embeddings(text_list):
    encoded = tokenizer(text_list, padding=True, truncation=True, return_tensors="pt")
    encoded = {k: v.to("cuda") for k, v in encoded.items()}
    return model(**encoded).last_hidden_state[:, 0]  # CLS pooling

emb_ds = comments_ds.map(lambda x: {"embeddings": get_embeddings(x["text"]).detach().cpu().numpy()[0]})
emb_ds.add_faiss_index(column="embeddings")

q_emb = get_embeddings(["How can I load a dataset offline?"]).cpu().detach().numpy()
scores, samples = emb_ds.get_nearest_examples("embeddings", q_emb, k=5)`,
      summaryOutput: "Top matches: offline mode issue #824 (scores 25.51, 24.56, 24.15)",
      rawOutput: `torch.Size([1, 768])
SCORE: 25.5050 | TITLE: Discussion using datasets in offline mode
URL: https://github.com/huggingface/datasets/issues/824`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.7 🤗 Datasets, Check!
  // =========================================================================
  {
    id: "llm-5-7-summary",
    courseId: "llm-course",
    chapterNumber: 5,
    unitCode: "5.7",
    unitTitle: "🤗 Datasets Summary",
    hook: "From raw messy files to FAISS semantic search—Datasets mastered.",
    intuition: "One library handles loading, cleaning, streaming, Hub publishing, and vector indexing.",
    builder: "Next in Chapter 6: rust-fast tokenizers, offset mapping, and BPE/WordPiece/Unigram internals.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a Chapter 5 skill to review:",
      items: [
        { label: "Any Source", output: "Hub, local CSV/JSON/TXT, or remote .gz URLs" },
        { label: "Map & Filter", output: "Batched transforms, splitting & saving" },
        { label: "Zero-Copy Arrow", output: "Memory-mapping & streaming IterableDataset" },
        { label: "FAISS Search", output: "CLS embeddings + add_faiss_index()" },
      ],
    },
    reference: {
      hfTitle: "5.7 🤗 Datasets, Check! — Chapter 5 Recap",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter5/7",
      cardlets: [
        "You can now load datasets from the Hub, local files, or remote servers; wrangle them with `map()` and `filter()`; switch between Arrow, Pandas, NumPy, and PyTorch via `set_format()`; publish custom datasets with dataset cards; and build semantic search with FAISS."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.8 End-of-Chapter Quiz (All 10 Official Chapter 5 Questions)
  // =========================================================================
  {
    id: "llm-5-8-quiz",
    courseId: "llm-course",
    chapterNumber: 5,
    unitCode: "5.8",
    unitTitle: "Chapter 5 Official Quiz (10 Qs)",
    hook: "Why does dataset[0] crash when streaming=True is enabled?",
    intuition: "Streaming returns an IterableDataset that yields sequentially rather than indexing by row.",
    builder: "Open Quiz tab for all 10 official Chapter 5 questions with explanations.",
    stage: {
      kind: "quiz-preview",
      question: "Why does `load_dataset('allocine', streaming=True, split='train')[0]` fail?",
      options: [
        { text: "It tries to stream a dataset too large for RAM", correct: false },
        { text: "It tries to index an IterableDataset instead of iterating", correct: true },
        { text: "The allocine dataset has no train split", correct: false },
      ],
      explanation: "With `streaming=True`, `load_dataset()` returns an `IterableDataset`—you must use `next(iter(dataset))` or `.take(1)` rather than `dataset[0]`.",
    },
    reference: {
      hfTitle: "5.8 Complete Hugging Face Chapter 5 Quiz (All 10 Questions)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter5/8",
      cardlets: [
        "All 10 official end-of-chapter questions from Chapter 5 ('The 🤗 Datasets library') are embedded in the Quiz tab."
      ],
      quizzes: [
        {
          id: "ch5-q1",
          question: "1. The `load_dataset()` function in 🤗 Datasets allows you to load a dataset from which locations?",
          options: [
            { text: "All three: locally on your laptop, the Hugging Face Hub, and a remote server", correct: true },
            { text: "Only from the Hugging Face Hub", correct: false },
            { text: "Only locally or from the Hub (not remote HTTP servers)", correct: false },
          ],
          explanation: "`load_dataset()` supports Hub repo IDs, local file paths/globs, and remote HTTP/HTTPS URLs.",
        },
        {
          id: "ch5-q2",
          question: "2. Given `dataset = load_dataset('glue', 'mrpc', split='train')`, which command produces a random sample of 50 elements?",
          codeContext: `from datasets import load_dataset\ndataset = load_dataset("glue", "mrpc", split="train")`,
          options: [
            { text: "dataset.sample(50)", correct: false },
            { text: "dataset.shuffle().select(range(50))", correct: true },
            { text: "dataset.select(range(50)).shuffle()", correct: false },
          ],
          explanation: "Shuffling first randomizes the full dataset, and `.select(range(50))` picks the first 50 elements from that shuffled order.",
        },
        {
          id: "ch5-q3",
          question: "3. Which approaches filter `pets_dataset` for pets whose `name` starts with `'L'`?",
          options: [
            { text: "Both `pets_dataset.filter(lambda x: x['name'].startswith('L'))` and passing a named `def filter_names(x)` function", correct: true },
            { text: "pets_dataset.filter(lambda x['name'].startswith('L'))", correct: false },
            { text: "Only passing a named function (lambdas are unsupported)", correct: false },
          ],
          explanation: "`.filter()` accepts any Python callable returning a boolean—either a valid `lambda x: ...` or a named `def` function.",
        },
        {
          id: "ch5-q4",
          question: "4. What is memory mapping?",
          options: [
            { text: "A mapping between CPU and GPU RAM", correct: false },
            { text: "A mapping between RAM and filesystem storage", correct: true },
            { text: "A mapping between two files in the 🤗 Datasets cache", correct: false },
          ],
          explanation: "Memory mapping maps virtual RAM addresses directly to Apache Arrow files on disk so slices are read on demand.",
        },
        {
          id: "ch5-q5",
          question: "5. Which are the main benefits of memory mapping?",
          options: [
            { text: "Faster than raw disk I/O AND lets apps access segments of huge files without loading the whole file into RAM", correct: true },
            { text: "Only that it consumes less battery energy", correct: false },
            { text: "It compresses text into GPU VRAM automatically", correct: false },
          ],
          explanation: "Apache Arrow memory-mapping gives fast zero-copy reads and lets multi-GB datasets run on modest RAM (plus easy multi-process sharing).",
        },
        {
          id: "ch5-q6",
          question: "6. Why does `dataset = load_dataset('allocine', streaming=True, split='train'); dataset[0]` fail?",
          codeContext: `from datasets import load_dataset\ndataset = load_dataset("allocine", streaming=True, split="train")\ndataset[0]`,
          options: [
            { text: "It tries to stream a dataset that's too large to fit in RAM.", correct: false },
            { text: "It tries to access (index) an IterableDataset.", correct: true },
            { text: "The allocine dataset doesn't have a train split.", correct: false },
          ],
          explanation: "`streaming=True` returns an `IterableDataset` which does not support random `dataset[0]` indexing—use `next(iter(dataset))` or `.take(1)`.",
        },
        {
          id: "ch5-q7",
          question: "7. What are the main benefits of creating a dataset card?",
          options: [
            { text: "Documents intended uses/tasks, highlights corpus biases, and increases community adoption", correct: true },
            { text: "It is strictly required or push_to_hub() fails", correct: false },
            { text: "It automatically cleans missing values in your Arrow file", correct: false },
          ],
          explanation: "Dataset cards inform users about provenance, tasks, biases/risks, and YAML search tags, boosting safe community reuse.",
        },
        {
          id: "ch5-q8",
          question: "8. What is semantic search?",
          options: [
            { text: "A way to search for exact matches between the words in a query and documents", correct: false },
            { text: "A way to search for matching documents by understanding the contextual meaning of a query", correct: true },
            { text: "A way to improve search accuracy only via SQL", correct: false },
          ],
          explanation: "Semantic search compares dense embedding vectors so paraphrases and related concepts match even without exact keyword overlap.",
        },
        {
          id: "ch5-q9",
          question: "9. For asymmetric semantic search, you usually have:",
          options: [
            { text: "A short query and a longer paragraph that answers the query", correct: true },
            { text: "Queries and paragraphs that are of about the same length", correct: false },
            { text: "A long query and a shorter paragraph that answers the query", correct: false },
          ],
          explanation: "Searching issue comments or FAQs pairs a short user question with longer answer passages—an asymmetric retrieval task.",
        },
        {
          id: "ch5-q10",
          question: "10. Can I use 🤗 Datasets to load data for use in other domains, like speech processing?",
          options: [
            { text: "No", correct: false },
            { text: "Yes", correct: true },
          ],
          explanation: "🤗 Datasets supports audio/speech, computer vision, tabular, and multimodal datasets alongside NLP text.",
        },
      ],
    },
  },
];
