import type { LearningCard } from "../../../types/curriculum";

export const LLM_CHAPTER_02_CARDS: LearningCard[] = [
  // =========================================================================
  // 2.1 Introduction
  // =========================================================================
  {
    id: "llm-2-1-intro",
    courseId: "llm-course",
    chapterNumber: 2,
    unitCode: "2.1",
    unitTitle: "Introduction to 🤗 Transformers",
    hook: "Why can one Python API load, train, and hack any Transformer?",
    intuition: "One unified library lets you swap models without rewriting your training code.",
    builder: "Every model is a standalone PyTorch nn.Module kept in one hackable file.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a core design pillar of 🤗 Transformers:",
      items: [
        { label: "Ease of Use", output: "Download, load, and infer in two lines" },
        { label: "Flexibility", output: "Standard PyTorch nn.Module classes inside" },
        { label: "All in One File", output: "Full forward pass lives in one file" },
        { label: "Unified Auto API", output: "AutoTokenizer + AutoModel swap checkpoints cleanly" },
      ],
    },
    reference: {
      hfTitle: "2.1 Introduction — Design Philosophy of 🤗 Transformers",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter2/1",
      cardlets: [
        "Transformer models span millions to tens of billions of parameters, with new architectures releasing almost daily. 🤗 Transformers provides a single unified API to load, train, and save any of them.",
        "Three core principles: (1) Ease of use — load and run a SOTA model in two lines; (2) Flexibility — models are standard PyTorch `nn.Module` objects; (3) Simplicity — hardly any cross-file abstractions.",
        "The 'All in one file' rule means each model's forward pass and layers live in a single standalone file rather than shared inherited modules, making models easy to read, debug, and modify without breaking others."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.2a Behind the Pipeline: Tokenizer & Base Model
  // =========================================================================
  {
    id: "llm-2-2a-behind-pipeline-prep",
    courseId: "llm-course",
    chapterNumber: 2,
    unitCode: "2.2a",
    unitTitle: "Behind the Pipeline: Tokenizer & Model",
    hook: "What actually flows inside a single pipeline() call?",
    intuition: "First turn words into padded IDs, then compute rich contextual vectors.",
    builder: "AutoTokenizer produces input_ids and attention_mask; AutoModel outputs [batch, seq, hidden].",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. AutoTokenizer", detail: "input_ids + attention_mask [2, 16]" },
        { label: "2. AutoModel", detail: "Contextual hidden states" },
        { label: "3. Output Tensor", detail: "torch.Size([2, 16, 768])" },
      ],
    },
    reference: {
      hfTitle: "2.2 Behind the Pipeline — Preprocessing & Hidden States",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter2/2",
      cardlets: [
        "The default `sentiment-analysis` checkpoint is `distilbert-base-uncased-finetuned-sst-2-english`. Replicating `pipeline()` starts by loading its exact preprocessing rules with `AutoTokenizer.from_pretrained(checkpoint)` (cached locally after first download).",
        "Calling `tokenizer(raw_inputs, padding=True, truncation=True, return_tensors='pt')` returns a dictionary with `input_ids` (token integer IDs) and `attention_mask` (1 for real tokens, 0 for padding). Omitting `return_tensors` returns plain Python lists instead of tensors.",
        "`AutoModel.from_pretrained(checkpoint)` loads only the base Transformer body without a task head. Its `outputs.last_hidden_state` tensor has 3 dimensions: `(batch_size=2, sequence_length=16, hidden_size=768)`—often reaching 3072+ in larger models.",
        "Model outputs behave like namedtuples and dictionaries: access features via `outputs.last_hidden_state`, `outputs['last_hidden_state']`, or positional index `outputs[0]`."
      ],
      codeSnippet: `from transformers import AutoTokenizer, AutoModel

checkpoint = "distilbert-base-uncased-finetuned-sst-2-english"
tokenizer = AutoTokenizer.from_pretrained(checkpoint)

raw_inputs = [
    "I've been waiting for a HuggingFace course my whole life.",
    "I hate this so much!",
]
inputs = tokenizer(raw_inputs, padding=True, truncation=True, return_tensors="pt")

model = AutoModel.from_pretrained(checkpoint)
outputs = model(**inputs)
print(outputs.last_hidden_state.shape)`,
      summaryOutput: "torch.Size([2, 16, 768]) — 2 sequences, 16 tokens, 768 hidden dims",
      rawOutput: `{
  'input_ids': tensor([
    [  101,  1045,  1005,  2310,  2042,  3403,  2005,  1037, 17662, 12172,  2607,  2026,  2878,  2166,  1012,   102],
    [  101,  1045,  5223,  2023,  2061,  2172,   999,   102,     0,     0,     0,     0,     0,     0,     0,     0]
  ]),
  'attention_mask': tensor([
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0]
  ])
}
torch.Size([2, 16, 768])`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.2b Behind the Pipeline: Model Heads & Postprocessing
  // =========================================================================
  {
    id: "llm-2-2b-heads-postprocess",
    courseId: "llm-course",
    chapterNumber: 2,
    unitCode: "2.2b",
    unitTitle: "Model Heads & SoftMax Postprocessing",
    hook: "How do 768-dim vectors turn into POSITIVE or NEGATIVE scores?",
    intuition: "A linear head shrinks features to raw logits; SoftMax turns logits into probabilities.",
    builder: "Use AutoModelForSequenceClassification, apply torch.nn.functional.softmax(logits, dim=-1), map id2label.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Raw Logits (Model Output)",
      leftSubtitle: "[-1.5607, 1.6123] · unnormalized scores",
      rightTitle: "SoftMax + id2label",
      rightSubtitle: "[0.0402 NEG, 0.9598 POS] · sums to 1.0",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "2.2 Model Heads & Postprocessing Logits with SoftMax",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter2/2",
      cardlets: [
        "Model heads attach one or a few linear layers atop the Transformer's hidden states to project high-dimensional vectors onto task-specific outputs.",
        "Switching from `AutoModel` to `AutoModelForSequenceClassification` shrinks output shape from `[2, 16, 768]` to `[2, 2]` (2 sentences × 2 sentiment labels).",
        "All 🤗 Transformers models output raw unnormalized `logits`, NOT probabilities—because training losses like cross-entropy fuse SoftMax internally for numerical stability.",
        "Apply `torch.nn.functional.softmax(outputs.logits, dim=-1)` to normalize logits into probabilities summing to 1, then read `model.config.id2label` (`{0: 'NEGATIVE', 1: 'POSITIVE'}`) to match indices to label names."
      ],
      codeSnippet: `import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification

checkpoint = "distilbert-base-uncased-finetuned-sst-2-english"
tokenizer = AutoTokenizer.from_pretrained(checkpoint)
model = AutoModelForSequenceClassification.from_pretrained(checkpoint)

inputs = tokenizer(
    ["I've been waiting for a HuggingFace course my whole life.", "I hate this so much!"],
    padding=True, truncation=True, return_tensors="pt"
)
outputs = model(**inputs)
print(outputs.logits.shape)
print(outputs.logits)

predictions = torch.nn.functional.softmax(outputs.logits, dim=-1)
print(predictions)
print(model.config.id2label)`,
      summaryOutput: "logits [2, 2] -> softmax [[0.0402, 0.9598], [0.9995, 0.0005]]",
      rawOutput: `torch.Size([2, 2])
tensor([[-1.5607,  1.6123],
        [ 4.1692, -3.3464]], grad_fn=<AddmmBackward>)
tensor([[4.0195e-02, 9.5980e-01],
        [9.9946e-01, 5.4418e-04]], grad_fn=<SoftmaxBackward>)
{0: 'NEGATIVE', 1: 'POSITIVE'}`,
      table: {
        headers: ["Model Head Class", "Purpose"],
        rows: [
          ["*Model", "Retrieve raw contextual hidden states"],
          ["*ForCausalLM", "Autoregressive next-token generation"],
          ["*ForMaskedLM", "Predict masked tokens ([MASK] / <mask>)"],
          ["*ForMultipleChoice", "Score multiple candidate answers"],
          ["*ForQuestionAnswering", "Predict answer start/end span logits"],
          ["*ForSequenceClassification", "Classify whole sentences or pairs"],
          ["*ForTokenClassification", "Classify every token (NER, POS)"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.3 Models: Creating, Loading, Saving & Sharing
  // =========================================================================
  {
    id: "llm-2-3-models",
    courseId: "llm-course",
    chapterNumber: 2,
    unitCode: "2.3",
    unitTitle: "Models: Config, Weights & Saving",
    hook: "What two files capture an entire Transformer on your disk?",
    intuition: "One file holds the blueprint; the other holds every trained weight.",
    builder: "save_pretrained() writes config.json and model.safetensors; AutoModel reloads any checkpoint.",
    stage: {
      kind: "compare-pair",
      leftTitle: "config.json (Architecture)",
      leftSubtitle: "Layers, hidden size, heads & Transformers version",
      rightTitle: "model.safetensors (Weights)",
      rightSubtitle: "State dictionary containing trained parameters",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "2.3 Models — Instantiation, Saving, Tensor Shapes & Hub",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter2/3",
      cardlets: [
        "`AutoModel.from_pretrained('bert-base-cased')` inspects the Hub config and picks the right class automatically (12 layers, 768 hidden, 12 heads, case-sensitive). You can also instantiate `BertModel.from_pretrained('bert-base-cased')` directly when you know the architecture.",
        "`model.save_pretrained('dir')` writes two files: `config.json` (architecture blueprint + origin metadata) and `model.safetensors` (the state dictionary holding all learned weights). Reload later via `AutoModel.from_pretrained('dir')`.",
        "Share models to the Hub after logging in (`notebook_login()` or `huggingface-cli login`) with `model.push_to_hub('my-awesome-model')`, then anyone can load `AutoModel.from_pretrained('username/my-awesome-model')`.",
        "Passing rectangular token ID lists (`torch.tensor(encoded_sequences)`) directly into `model(model_inputs)` works because `input_ids` is the only strictly required model argument—though uneven sentences require `padding=True` and `truncation=True` (BERT max 512 tokens)."
      ],
      codeSnippet: `from transformers import AutoModel, BertModel

# Architecture-agnostic vs explicit class
auto_model = AutoModel.from_pretrained("bert-base-cased")
bert_model = BertModel.from_pretrained("bert-base-cased")

# Save architecture config + safetensors weights locally
auto_model.save_pretrained("directory_on_my_computer")

# Reload from local folder
reloaded = AutoModel.from_pretrained("directory_on_my_computer")`,
      summaryOutput: "Saved directory_on_my_computer -> config.json + model.safetensors",
      rawOutput: `$ ls directory_on_my_computer
config.json  model.safetensors`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.4a Tokenizers: Word, Character & Subword Algorithms
  // =========================================================================
  {
    id: "llm-2-4a-tokenization-algos",
    courseId: "llm-course",
    chapterNumber: 2,
    unitCode: "2.4a",
    unitTitle: "Word, Character & Subword Tokenizers",
    hook: "Why split 'annoyingly' into pieces instead of words or letters?",
    intuition: "Word lists explode and miss plurals; character streams lose meaning; subwords balance both.",
    builder: "Subword algorithms (BPE, WordPiece, Unigram) keep frequent words whole and split rare words.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a tokenization granularity to inspect its trade-offs:",
      items: [
        { label: "Word-Based", output: "500k+ vocab; 'dog' != 'dogs'; many [UNK]" },
        { label: "Character-Based", output: "Tiny vocab, few [UNK], 10x longer sequences" },
        { label: "Subword (Modern)", output: "'annoyingly' -> 'annoying' + 'ly'; compact" },
        { label: "Algorithms", output: "Byte-level BPE (GPT-2), WordPiece (BERT), Unigram" },
      ],
    },
    reference: {
      hfTitle: "2.4 Tokenization Granularities — Word, Character & Subword",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter2/4",
      cardlets: [
        "Word-based tokenizers split on whitespace/punctuation (`'Jim Henson was a puppeteer'.split()`). English needs 500,000+ IDs, fails to link `'dog'`/`'dogs'` or `'run'`/`'running'`, and drops unseen words to `[UNK]`/`<unk>`.",
        "Character-based tokenizers slash vocabulary size and `[UNK]` tokens, but single letters carry little semantic meaning (except logographic scripts like Chinese) and stretch a single word into 10+ tokens.",
        "Subword tokenization keeps common words whole while decomposing rare words into meaningful pieces (`'tokenization'` -> `'token'` + `'ization'`). This preserves semantics, keeps vocabularies small, and shines on agglutinative languages like Turkish.",
        "Major subword algorithms: Byte-level BPE (GPT-2), WordPiece (BERT), and SentencePiece/Unigram (multilingual & T5 models)."
      ],
      table: {
        headers: ["Approach", "Vocab Size", "OOV [UNK] Risk", "Sequence Length"],
        rows: [
          ["Word-based", "Huge (500k+)", "High", "Short"],
          ["Character-based", "Tiny (~100s)", "Very Low", "Very Long (10x+)"],
          ["Subword (BPE / WordPiece / Unigram)", "Balanced (30k–100k)", "Near Zero", "Compact"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.4b Tokenizers: Loading, Encoding & Decoding Pipeline
  // =========================================================================
  {
    id: "llm-2-4b-encoding-decoding",
    courseId: "llm-course",
    chapterNumber: 2,
    unitCode: "2.4b",
    unitTitle: "Encoding, Tokenize & Decode API",
    hook: "What happens between raw text and vocabulary IDs?",
    intuition: "Encoding splits text into subwords then looks up IDs; decoding stitches them back.",
    builder: "tokenize() splits subwords, convert_tokens_to_ids() maps ints, decode() regroups readable text.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. tokenize()", detail: "['Using', 'a', 'transform', '##er', ...]" },
        { label: "2. convert_tokens_to_ids()", detail: "[7993, 170, 11303, 1200, ...]" },
        { label: "3. decode()", detail: "'Using a Transformer network is simple'" },
      ],
    },
    reference: {
      hfTitle: "2.4 Loading, Saving, Encoding & Decoding Tokenizers",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter2/4",
      cardlets: [
        "Load and save tokenizers with the exact same `from_pretrained()` and `save_pretrained()` methods as models—saving both the tokenization algorithm rules and vocabulary (`BertTokenizer` or `AutoTokenizer`).",
        "Under the hood, encoding is a two-step pipeline: `tokenizer.tokenize(sequence)` splits text into subword strings (e.g., `'Transformer'` -> `'transform'` + `'##er'`), then `tokenizer.convert_tokens_to_ids(tokens)` maps each token to its vocabulary integer.",
        "Always instantiate the tokenizer from the exact same checkpoint as the model so tokenization rules and vocabulary indices match pretraining.",
        "`tokenizer.decode(ids)` reverses the process—not only mapping IDs back to strings, but regrouping split subwords into clean, readable sentences for generation, translation, and summarization."
      ],
      codeSnippet: `from transformers import AutoTokenizer

tokenizer = AutoTokenizer.from_pretrained("bert-base-cased")
sequence = "Using a Transformer network is simple"

tokens = tokenizer.tokenize(sequence)
print(tokens)

ids = tokenizer.convert_tokens_to_ids(tokens)
print(ids)

decoded_string = tokenizer.decode(ids)
print(decoded_string)`,
      summaryOutput: "'Transformer' -> ['transform', '##er'] -> [11303, 1200] -> decoded string",
      rawOutput: `['Using', 'a', 'transform', '##er', 'network', 'is', 'simple']
[7993, 170, 11303, 1200, 2443, 1110, 3014]
'Using a Transformer network is simple'`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.5 Handling Multiple Sequences
  // =========================================================================
  {
    id: "llm-2-5-multiple-sequences",
    courseId: "llm-course",
    chapterNumber: 2,
    unitCode: "2.5",
    unitTitle: "Batching, Padding & Attention Masks",
    hook: "Why did padding alone silently corrupt the second sentence's logits?",
    intuition: "Attention layers read pad tokens unless an attention mask marks them 0.",
    builder: "Add batch dimension [ids], pad to rectangular shape with pad_token_id, pass attention_mask.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Padded WITHOUT Mask",
      leftSubtitle: "[1.3373, -1.2163] · pad token skews attention",
      rightTitle: "Padded WITH Attention Mask",
      rightSubtitle: "[0.5803, -0.4125] · matches solo run",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "2.5 Handling Multiple Sequences — Batching, Padding, Masks & Length Limits",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter2/5",
      cardlets: [
        "Sending a 1D tensor `torch.tensor(ids)` directly to a model fails with `IndexError: Dimension out of range`—models expect a 2D batch dimension (`torch.tensor([ids])`).",
        "PyTorch tensors must be rectangular, so batching unequal sentences requires padding shorter rows with `tokenizer.pad_token_id`.",
        "Caveat: padding alone changes the model's logits for shorter sequences (`[1.3373, -1.2163]` vs `[0.5803, -0.4125]`) because self-attention attends to pad tokens! Passing an `attention_mask` (`1` for real tokens, `0` for padding) tells attention layers to ignore pads.",
        "Longer sequences: most Transformers cap inputs at 512 or 1024 tokens and crash above that. Either truncate (`sequence[:max_sequence_length]`) or pick a long-context architecture like Longformer or LED."
      ],
      codeSnippet: `import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification

checkpoint = "distilbert-base-uncased-finetuned-sst-2-english"
tokenizer = AutoTokenizer.from_pretrained(checkpoint)
model = AutoModelForSequenceClassification.from_pretrained(checkpoint)

batched_ids = [
    [200, 200, 200],
    [200, 200, tokenizer.pad_token_id],
]
attention_mask = [
    [1, 1, 1],
    [1, 1, 0],
]
outputs = model(torch.tensor(batched_ids), attention_mask=torch.tensor(attention_mask))
print(outputs.logits)`,
      summaryOutput: "With attention_mask: row 2 matches unpadded [0.5803, -0.4125]",
      rawOutput: `tensor([[ 1.5694, -1.3895],
        [ 0.5803, -0.4125]], grad_fn=<AddmmBackward>)`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.6 Putting It All Together
  // =========================================================================
  {
    id: "llm-2-6-putting-together",
    courseId: "llm-course",
    chapterNumber: 2,
    unitCode: "2.6",
    unitTitle: "The High-Level tokenizer() API",
    hook: "One tokenizer() call replaces manual splitting, padding, truncation, and special tokens.",
    intuition: "Calling the tokenizer directly handles batching, special tokens, masks, and tensor types.",
    builder: "Combine padding='longest'|'max_length', truncation=True, max_length, and return_tensors='pt'|'np'.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a tokenizer() option to see its exact effect:",
      items: [
        { label: "padding='longest'", output: "Pads batch to its longest sequence" },
        { label: "padding='max_length'", output: "Pads to 512 (or custom max_length=8)" },
        { label: "truncation=True", output: "Cuts sequences exceeding model/max limit" },
        { label: "return_tensors='pt'", output: "Outputs PyTorch tensors ('np' for NumPy)" },
      ],
    },
    reference: {
      hfTitle: "2.6 Putting It All Together — Calling tokenizer() End-to-End",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter2/6",
      cardlets: [
        "Calling `tokenizer(sequences, ...)` directly executes tokenization, ID lookup, special token insertion, padding, truncation, and attention mask creation in one step.",
        "Unlike `tokenize()` + `convert_tokens_to_ids()`, calling `tokenizer()` automatically inserts checkpoint-specific special tokens like `[CLS]` (101) at the start and `[SEP]` (102) at the end.",
        "Padding options: `padding=True` or `'longest'` pads to the longest sequence in the batch; `padding='max_length'` pads to the model limit (512 for BERT/DistilBERT) or a specified `max_length=8`.",
        "Set `return_tensors='pt'` for PyTorch tensors or `return_tensors='np'` for NumPy arrays, then unpack directly into the model via `model(**tokens)`."
      ],
      codeSnippet: `from transformers import AutoTokenizer, AutoModelForSequenceClassification

checkpoint = "distilbert-base-uncased-finetuned-sst-2-english"
tokenizer = AutoTokenizer.from_pretrained(checkpoint)
model = AutoModelForSequenceClassification.from_pretrained(checkpoint)

sequences = [
    "I've been waiting for a HuggingFace course my whole life.",
    "So have I!",
]
tokens = tokenizer(sequences, padding=True, truncation=True, return_tensors="pt")
output = model(**tokens)`,
      summaryOutput: "tokenizer() adds [CLS]/[SEP], pads, truncates, builds attention_mask -> model(**tokens)",
      rawOutput: `[101, 1045, 1005, 2310, 2042, 3403, 2005, 1037, 17662, 12172, 2607, 2026, 2878, 2166, 1012, 102]
'[CLS] i've been waiting for a huggingface course my whole life. [SEP]'`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.7 Basic Usage Completed!
  // =========================================================================
  {
    id: "llm-2-7-summary",
    courseId: "llm-course",
    chapterNumber: 2,
    unitCode: "2.7",
    unitTitle: "Basic Usage Completed!",
    hook: "You can now run any Transformer checkpoint without pipeline() training wheels.",
    intuition: "You know how text becomes padded tensors, logits, and decoded predictions.",
    builder: "Mastered AutoTokenizer, AutoModel heads, attention_mask, padding/truncation, and SoftMax.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "Text Batch", detail: "Single or multi-sequence strings" },
        { label: "tokenizer()", detail: "Special tokens + pad + mask" },
        { label: "AutoModelFor*", detail: "Forward pass -> logits" },
        { label: "Postprocess", detail: "SoftMax + id2label / decode()" },
      ],
    },
    reference: {
      hfTitle: "2.7 Basic Usage Completed! — Core Chapter 2 Recap",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter2/7",
      cardlets: [
        "Core building blocks: Transformer base modules output `[batch, seq_len, hidden_size]` hidden states; task heads project those features into task logits.",
        "Tokenization pipeline: normalization/splitting -> vocabulary ID lookup -> special tokens (`[CLS]`, `[SEP]`) -> rectangular batch padding with matching `attention_mask` (`0` on pads) and truncation.",
        "With `from_pretrained()`, `save_pretrained()`, `tokenizer()`, and `AutoModelFor*`, you can freely read and adapt any 🤗 Transformers documentation."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.8a Optimized Inference Deployment (TGI, vLLM, llama.cpp)
  // =========================================================================
  {
    id: "llm-2-8a-inference-engines",
    courseId: "llm-course",
    chapterNumber: 2,
    unitCode: "2.8a",
    unitTitle: "Production Serving: TGI, vLLM & llama.cpp",
    hook: "How do TGI, vLLM, and llama.cpp serve LLMs 24x faster?",
    intuition: "Smart memory engines stop KV-cache waste and pack GPUs or CPUs efficiently.",
    builder: "TGI uses Flash Attention 2; vLLM uses PagedAttention; llama.cpp runs quantized GGUF.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a serving framework to inspect its core engine:",
      items: [
        { label: "TGI (Enterprise)", output: "Flash Attention 2 + K8s + Prometheus" },
        { label: "vLLM (Throughput)", output: "PagedAttention virtual KV blocks (24x)" },
        { label: "llama.cpp (Edge/CPU)", output: "C/C++ GGUF 2–8bit quant + GPU offload" },
        { label: "Unified Clients", output: "InferenceClient or OpenAI /v1 SDK" },
      ],
    },
    reference: {
      hfTitle: "2.8 Optimized Inference Deployment — TGI, vLLM & llama.cpp",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter2/8",
      cardlets: [
        "Text Generation Inference (TGI): Hugging Face's enterprise Docker server using Flash Attention 2 (keeps attention calculations inside fast SRAM rather than repeatedly hitting HBM) and continuous batching, with Kubernetes, Prometheus/Grafana monitoring, content filtering, and rate limiting.",
        "vLLM: Python-first high-throughput server introducing PagedAttention—splitting the KV cache into fixed-size non-contiguous memory pages tracked by a page table, enabling prompt KV sharing and up to 24x higher throughput; integrates seamlessly with Ray and the OpenAI API.",
        "llama.cpp: Lightweight C/C++ runtime built for CPUs and edge devices with optional GPU offloading (`--n-gpu-layers`). Uses custom GGML/GGUF tensor formats with 8-bit, 4-bit, 3-bit, or 2-bit mixed-precision quantization plus AVX2/AVX-512/NEON kernels.",
        "All three expose OpenAI-compatible `/v1` endpoints—call them identically with `huggingface_hub.InferenceClient` or `openai.OpenAI(base_url=...)`."
      ],
      codeSnippet: `# 1. TGI (Docker)
# docker run --gpus all --shm-size 1g -p 8080:80 \\
#   ghcr.io/huggingface/text-generation-inference:latest \\
#   --model-id HuggingFaceTB/SmolLM2-360M-Instruct

# 2. vLLM (OpenAI-compatible server)
# python -m vllm.entrypoints.openai.api_server \\
#   --model HuggingFaceTB/SmolLM2-360M-Instruct --port 8000

# 3. Call either server via InferenceClient or OpenAI SDK
from huggingface_hub import InferenceClient
client = InferenceClient(model="http://localhost:8080")
resp = client.chat_completion(
    messages=[{"role": "user", "content": "Tell me a story"}],
    max_tokens=100, temperature=0.7, top_p=0.95,
)
print(resp.choices[0].message.content)`,
      table: {
        headers: ["Framework", "Key Memory Tech", "Best For"],
        rows: [
          ["TGI", "Flash Attention 2 + Continuous Batching", "Enterprise K8s, monitoring, safety"],
          ["vLLM", "PagedAttention (non-contiguous KV pages)", "Max GPU throughput, Ray clusters"],
          ["llama.cpp", "GGUF 2–8bit quantization + CPU kernels", "Laptops, edge, hybrid CPU/GPU"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.8b Advanced Generation Control & Memory Tuning
  // =========================================================================
  {
    id: "llm-2-8b-sampling-memory",
    courseId: "llm-course",
    chapterNumber: 2,
    unitCode: "2.8b",
    unitTitle: "Sampling Controls & Memory Tuning",
    hook: "How do you tune creativity, repetition, and VRAM across serving engines?",
    intuition: "Combine temperature, top-p/top-k, and penalties while bounding batch tokens and KV blocks.",
    builder: "Configure SamplingParams / InferenceClient / llama_cpp with penalties, stop sequences, and VRAM limits.",
    stage: {
      kind: "sampling-dial",
      prompt: "Write a creative story about ___",
      candidates: [
        { word: "space", logit: 3.2 },
        { word: "dragons", logit: 2.4 },
        { word: "clocks", logit: 1.1 },
        { word: "toaster", logit: -0.4 },
      ],
    },
    reference: {
      hfTitle: "2.8 Sampling, Repetition Penalties, Stop Sequences & Memory Tuning",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter2/8",
      cardlets: [
        "Token selection across TGI, vLLM, and llama.cpp combines `temperature` (randomness), `top_p` (nucleus cumulative mass, e.g. 0.95), and `top_k` (cap to top 50 tokens).",
        "Repetition & length control: use `repetition_penalty` (TGI/llama.cpp), `no_repeat_ngram_size=3` (TGI), or `frequency_penalty` / `presence_penalty` (vLLM/OpenAI API), alongside `min_tokens`, `max_tokens`, and `stop` sequences like `['\\n\\n', '###']`.",
        "Engine memory flags: TGI tunes `--max-total-tokens`, `--max-input-length`, `--max-batch-total-tokens`; vLLM tunes `gpu_memory_utilization=0.85`, `max_num_batched_tokens=8192`, `block_size=16`; llama.cpp tunes `-c 2048` (context), `--n-gpu-layers`, `--mlock`, and `--cont-batching`."
      ],
      codeSnippet: `from vllm import LLM, SamplingParams

llm = LLM(
    model="HuggingFaceTB/SmolLM2-360M-Instruct",
    gpu_memory_utilization=0.85,
    max_num_batched_tokens=8192,
    block_size=16,
)
sampling_params = SamplingParams(
    temperature=0.8,
    top_p=0.95,
    top_k=50,
    max_tokens=100,
    min_tokens=10,
    presence_penalty=0.1,
    frequency_penalty=0.1,
    stop=["\\n\\n", "###"],
)
outputs = llm.generate("Write a creative story", sampling_params)
print(outputs[0].outputs[0].text)`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.9 End-of-Chapter Quiz (All 10 Official Chapter 2 Questions)
  // =========================================================================
  {
    id: "llm-2-9-quiz",
    courseId: "llm-course",
    chapterNumber: 2,
    unitCode: "2.9",
    unitTitle: "Chapter 2 Official Quiz (10 Qs)",
    hook: "Can you pair bert-base-cased tokenizer with gpt2 model weights?",
    intuition: "Tokenizer and model must always come from the exact same checkpoint.",
    builder: "Open Quiz tab for all 10 official Chapter 2 checkpoints with explanations.",
    stage: {
      kind: "quiz-preview",
      question: "What is wrong with tokenizing with 'bert-base-cased' and feeding to 'gpt2'?",
      options: [
        { text: "Nothing, all tokenizers share IDs", correct: false },
        { text: "Tokenizer and model must share the same checkpoint", correct: true },
        { text: "It only works if padding=True is set", correct: false },
      ],
      explanation: "Each checkpoint has its own vocabulary and special tokens; mixing bert-base-cased IDs with gpt2 weights feeds meaningless indices.",
    },
    reference: {
      hfTitle: "2.9 Complete Hugging Face Chapter 2 Quiz (All 10 Questions)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter2/9",
      cardlets: [
        "All 10 official end-of-chapter questions from Chapter 2 ('Using 🤗 Transformers') are embedded in the Quiz tab."
      ],
      quizzes: [
        {
          id: "ch2-q1",
          question: "1. What is the order of the language modeling pipeline?",
          options: [
            { text: "First the model handles text and returns raw predictions, then the tokenizer converts them.", correct: false },
            { text: "First the tokenizer handles text and returns IDs; the model handles these IDs and outputs a prediction, which can be some text.", correct: false },
            { text: "The tokenizer handles text and returns IDs. The model handles these IDs and outputs a prediction. The tokenizer can then be used once again to convert these predictions back to some text.", correct: true },
          ],
          explanation: "The 3 stages are: Tokenizer (text -> IDs) -> Model (IDs -> logits/predictions) -> Tokenizer/post-processing (predictions -> text/labels).",
        },
        {
          id: "ch2-q2",
          question: "2. How many dimensions does the tensor output by the base Transformer model have, and what are they?",
          options: [
            { text: "2: The sequence length and the batch size", correct: false },
            { text: "2: The sequence length and the hidden size", correct: false },
            { text: "3: The sequence length, the batch size, and the hidden size", correct: true },
          ],
          explanation: "A base Transformer outputs `last_hidden_state` of shape `(batch_size, sequence_length, hidden_size)`.",
        },
        {
          id: "ch2-q3",
          question: "3. Which of the following are examples of subword tokenization? (Multi-select)",
          options: [
            { text: "WordPiece, BPE, and Unigram", correct: true },
            { text: "Character-based tokenization", correct: false },
            { text: "Splitting on whitespace and punctuation", correct: false },
            { text: "None of the above", correct: false },
          ],
          explanation: "WordPiece (BERT), Byte-Pair Encoding / BPE (GPT-2), and Unigram (T5/XLNet) are all subword tokenization algorithms.",
        },
        {
          id: "ch2-q4",
          question: "4. What is a model head?",
          options: [
            { text: "A component of the base Transformer network that redirects tensors to their correct layers", correct: false },
            { text: "Also known as the self-attention mechanism, it adapts the representation of a token according to the other tokens", correct: false },
            { text: "An additional component, usually made up of one or a few layers, to convert the transformer predictions to a task-specific output", correct: true },
          ],
          explanation: "A head sits on top of the base Transformer hidden states and projects them into logits for classification, QA, NER, or LM.",
        },
        {
          id: "ch2-q5",
          question: "5. What is an AutoModel?",
          options: [
            { text: "A model that automatically trains on your data", correct: false },
            { text: "An object that returns the correct architecture based on the checkpoint", correct: true },
            { text: "A model that automatically detects the language used for its inputs", correct: false },
          ],
          explanation: "`AutoModel.from_pretrained(checkpoint)` reads the checkpoint's `config.json` and instantiates the matching architecture class automatically.",
        },
        {
          id: "ch2-q6",
          question: "6. What are the techniques to be aware of when batching sequences of different lengths together?",
          options: [
            { text: "Truncating and returning tensors only", correct: false },
            { text: "Padding and attention masking (plus truncation if exceeding model max length)", correct: true },
            { text: "Returning NumPy arrays instead of PyTorch tensors", correct: false },
          ],
          explanation: "Padding makes uneven sequences rectangular, and attention masking prevents self-attention from attending to pad tokens (and truncation caps overly long inputs).",
        },
        {
          id: "ch2-q7",
          question: "7. What is the point of applying a SoftMax function to the logits output by a sequence classification model?",
          options: [
            { text: "It softens the logits so that they're more reliable.", correct: false },
            { text: "It applies a lower and upper bound so that they're understandable.", correct: false },
            { text: "The total sum of the output is then 1, resulting in a possible probabilistic interpretation.", correct: true },
          ],
          explanation: "SoftMax exponentiates and normalizes raw logits into positive probabilities between 0 and 1 that sum to 1.",
        },
        {
          id: "ch2-q8",
          question: "8. What method is most of the tokenizer API centered around?",
          options: [
            { text: "encode, as it can encode text into IDs and IDs into predictions", correct: false },
            { text: "Calling the tokenizer object directly.", correct: true },
            { text: "pad", correct: false },
            { text: "tokenize", correct: false },
          ],
          explanation: "Calling `tokenizer(...)` directly runs tokenization, special tokens, padding, truncation, attention masks, and tensor conversion in one call.",
        },
        {
          id: "ch2-q9",
          question: "9. What does `result` contain in: `tokenizer = AutoTokenizer.from_pretrained('bert-base-cased'); result = tokenizer.tokenize('Hello!')`?",
          codeContext: `from transformers import AutoTokenizer\ntokenizer = AutoTokenizer.from_pretrained("bert-base-cased")\nresult = tokenizer.tokenize("Hello!")`,
          options: [
            { text: "A list of strings, each string being a token", correct: true },
            { text: "A list of IDs", correct: false },
            { text: "A string containing all of the tokens", correct: false },
          ],
          explanation: "`tokenizer.tokenize()` performs only the first encoding step and returns a list of token strings like `['Hello', '!']`.",
        },
        {
          id: "ch2-q10",
          question: "10. Is there something wrong with using `AutoTokenizer.from_pretrained('bert-base-cased')` with `AutoModel.from_pretrained('gpt2')`?",
          codeContext: `from transformers import AutoTokenizer, AutoModel\ntokenizer = AutoTokenizer.from_pretrained("bert-base-cased")\nmodel = AutoModel.from_pretrained("gpt2")\nencoded = tokenizer("Hey!", return_tensors="pt")\nresult = model(**encoded)`,
          options: [
            { text: "No, it seems correct.", correct: false },
            { text: "The tokenizer and model should always be from the same checkpoint.", correct: true },
            { text: "It's good practice to pad and truncate as every input is a batch.", correct: false },
          ],
          explanation: "BERT and GPT-2 have completely different vocabularies, embedding tables, and special tokens—mismatched checkpoints produce garbage.",
        },
      ],
    },
  },
];
