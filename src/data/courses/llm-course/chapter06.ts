import type { LearningCard } from "../../../types/curriculum";

export const LLM_CHAPTER_06_CARDS: LearningCard[] = [
  // =========================================================================
  // 6.1 Introduction
  // =========================================================================
  {
    id: "llm-6-1-intro",
    courseId: "llm-course",
    chapterNumber: 6,
    unitCode: "6.1",
    unitTitle: "Introduction to 🤗 Tokenizers",
    hook: "When must you train a brand-new tokenizer instead of reusing GPT-2's?",
    intuition: "When pretraining on a new language or domain like Python code or Japanese.",
    builder: "Rust-backed 🤗 Tokenizers deliver fast batching, offset mapping, and modular BPE/WordPiece/Unigram.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Fine-Tuning Existing Model",
      leftSubtitle: "Must keep original tokenizer so vocab IDs match",
      rightTitle: "Pretraining New Domain/Language",
      rightSubtitle: "Train custom tokenizer (e.g., code or Japanese)",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "6.1 Introduction — The 🤗 Tokenizers Library",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter6/1",
      cardlets: [
        "When fine-tuning an existing pretrained model (Chapter 3), you must reuse its exact tokenizer. However, when pretraining from scratch on a different language (like Japanese) or specialized domain (like Python source code), an English prose tokenizer fragments text inefficiently.",
        "The 🤗 Tokenizers library powers the 'fast' Rust-backed tokenizers inside 🤗 Transformers—providing parallel training, offset mapping, and composable building blocks for BPE, WordPiece, and Unigram."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.2 Training a New Tokenizer from an Old One
  // =========================================================================
  {
    id: "llm-6-2-train-from-old",
    courseId: "llm-course",
    chapterNumber: 6,
    unitCode: "6.2",
    unitTitle: "Training a Tokenizer From an Old One",
    hook: "How do you adapt GPT-2's tokenizer to Python code in 76 seconds?",
    intuition: "Feed a batched Python generator into train_new_from_iterator() to learn code-specific tokens.",
    builder: "Deterministic Rust training learns indentation tokens (ĊĠĠĠ), shrinking code from 36 to 27 tokens.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Generator Corpus", detail: "Yields 1,000 functions without RAM spike" },
        { label: "2. train_new_from_iterator", detail: "Fast Rust tokenizer · 52,000 vocab" },
        { label: "3. Learned Tokens", detail: "ĊĠĠĠ indents & Ġ\"\"\" docstrings (36 -> 27)" },
        { label: "4. Save & Share", detail: "save_pretrained / push_to_hub" },
      ],
    },
    reference: {
      hfTitle: "6.2 Training a New Tokenizer from an Old One (CodeSearchNet Python)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter6/2",
      cardlets: [
        "Training a tokenizer is a deterministic statistical process (not randomized SGD like model training): running the same algorithm on the same corpus always produces the identical vocabulary.",
        "Assemble `code_search_net` (`'python'`, 412,178 functions) as a generator function `get_training_corpus()` yielding slices of 1,000 `whole_func_string` texts—unlike a single-use generator expression `(x for x in ...)`, a function returns a fresh iterator whenever needed without loading 1.6 GB into RAM.",
        "Load `old_tokenizer = AutoTokenizer.from_pretrained('gpt2')` (fast Rust tokenizer required!) and call `old_tokenizer.train_new_from_iterator(training_corpus, 52000)`. While GPT-2 splits every space into `'Ġ'` and newline into `'Ċ'`, the trained Python tokenizer learns `'ĊĠĠĠ'` (indent), `'ĊĠĠĠĠĠĠĠ'` (double indent), `'Ġ\"\"\"'`, and splits `LinearLayer` cleanly as `['ĠLinear', 'Layer']`—cutting token count from 36 down to 27.",
        "Persist with `tokenizer.save_pretrained('code-search-net-tokenizer')` or `tokenizer.push_to_hub(...)`."
      ],
      codeSnippet: `from datasets import load_dataset
from transformers import AutoTokenizer

raw_datasets = load_dataset("code_search_net", "python")

def get_training_corpus():
    dataset = raw_datasets["train"]
    for start_idx in range(0, len(dataset), 1000):
        yield dataset[start_idx : start_idx + 1000]["whole_func_string"]

training_corpus = get_training_corpus()
old_tokenizer = AutoTokenizer.from_pretrained("gpt2")
tokenizer = old_tokenizer.train_new_from_iterator(training_corpus, 52000)

example = '''def add_numbers(a, b):
    """Add the two numbers a and b."""
    return a + b'''
print(len(old_tokenizer.tokenize(example)), len(tokenizer.tokenize(example)))
tokenizer.save_pretrained("code-search-net-tokenizer")`,
      summaryOutput: "GPT-2 English: 36 tokens -> Python-trained: 27 tokens (learns ĊĠĠĠ indents)",
      rawOutput: `['def', 'Ġadd', '_', 'numbers', '(', 'a', ',', 'Ġb', '):', 'ĊĠĠĠ', 'Ġ"""', 'Add', 'Ġthe', 'Ġtwo', 'Ġnumbers', 'Ġa', 'Ġand', 'Ġb', '."""', 'ĊĠĠĠ', 'Ġreturn', 'Ġa', 'Ġ+', 'Ġb']
36 27`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.3 Fast Tokenizers' Special Powers (BatchEncoding, Offsets & NER)
  // =========================================================================
  {
    id: "llm-6-3-fast-powers",
    courseId: "llm-course",
    chapterNumber: 6,
    unitCode: "6.3",
    unitTitle: "Fast Tokenizers, Offsets & NER",
    hook: "How do fast tokenizers map subword tokens back to exact character spans?",
    intuition: "BatchEncoding tracks offset mappings linking every token directly to its original text.",
    builder: "Use word_ids(), word_to_chars(), and return_offsets_mapping=True to rebuild NER grouping.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. BatchEncoding", detail: "is_fast=True · tokens() & word_ids()" },
        { label: "2. Token Logits", detail: "torch.Size([1, 19, 9]) · IOB1/IOB2" },
        { label: "3. Offset Mapping", detail: "return_offsets_mapping=True -> (33, 45)" },
        { label: "4. Group Entity", detail: "example[33:45] -> 'Hugging Face'" },
      ],
    },
    reference: {
      hfTitle: "6.3 Fast Tokenizers' Special Powers — BatchEncoding, Offsets & NER",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter6/3",
      cardlets: [
        "Fast tokenizers (Rust, `is_fast == True`, default in `AutoTokenizer`) can actually be slower on 1 single sentence, yet run ~30x faster on `batched=True` inputs. Their killer feature is **offset mapping**, exposed on the `BatchEncoding` output.",
        "`BatchEncoding` provides `.tokens()`, `.word_ids()` (maps `[CLS]`/`[SEP]` to `None` and subwords like `S ##yl ##va ##in` all to word `3`, independent of `##` syntax!), `.sentence_ids()`, `.word_to_chars(3)` -> `'Sylvain'`, `.token_to_chars()`, and `.char_to_word()`.",
        "Reproducing the `token-classification` pipeline (`dbmdz/bert-large-cased-finetuned-conll03-english`): model outputs logits `[1, 19, 9]` for 9 NER tags (`O`, `B-/I-MISC`, `PER`, `ORG`, `LOC`). Note IOB1 vs IOB2: CoNLL-03 uses IOB1, so `S` gets `I-PER` (whereas IOB2 uses `B-PER` to start every entity).",
        "Using `return_offsets_mapping=True`, grouping multi-token entities like `Hu ##gging Face` requires zero tokenizer-specific `##` hacks—simply slice `example[start:end]` (`example[33:45] == 'Hugging Face'`). Aggregation strategies: `'simple'`/`'average'`, `'first'`, and `'max'`."
      ],
      codeSnippet: `from transformers import AutoTokenizer, AutoModelForTokenClassification
import torch

ckpt = "dbmdz/bert-large-cased-finetuned-conll03-english"
tokenizer = AutoTokenizer.from_pretrained(ckpt)
model = AutoModelForTokenClassification.from_pretrained(ckpt)

example = "My name is Sylvain and I work at Hugging Face in Brooklyn."
inputs = tokenizer(example, return_offsets_mapping=True, return_tensors="pt")
offsets = inputs.pop("offset_mapping")[0]
outputs = model(**inputs)

probs = torch.nn.functional.softmax(outputs.logits, dim=-1)[0].tolist()
preds = outputs.logits.argmax(dim=-1)[0].tolist()

print("word_ids:", inputs.word_ids())
print("span 3:", example[slice(*inputs.word_to_chars(3))])`,
      summaryOutput: "word_ids maps S/##yl/##va/##in -> 3 | offset slice [33:45] -> 'Hugging Face'",
      rawOutput: `['[CLS]', 'My', 'name', 'is', 'S', '##yl', '##va', '##in', 'and', 'I', 'work', 'at', 'Hu', '##gging', 'Face', 'in', 'Brooklyn', '.', '[SEP]']
[None, 0, 1, 2, 3, 3, 3, 3, 4, 5, 6, 7, 8, 8, 9, 10, 11, 12, None]
'Sylvain'`,
      table: {
        headers: ["Aggregation Strategy", "Grouped Entity Score Calculation"],
        rows: [
          ["simple", "Mean of token probabilities in the entity"],
          ["first", "Score of the first token in the entity"],
          ["max", "Maximum score among tokens in the entity"],
          ["average", "Mean of word-level scores in the entity"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.3b Fast Tokenizers in the QA Pipeline
  // =========================================================================
  {
    id: "llm-6-3b-qa-pipeline",
    courseId: "llm-course",
    chapterNumber: 6,
    unitCode: "6.3b",
    unitTitle: "Fast Tokenizers in the QA Pipeline",
    hook: "How does Question Answering find answers buried at token 450 of 461?",
    intuition: "Slide an overlapping window across long contexts and score every valid start <= end span.",
    builder: "Mask non-context logits (-10000), apply torch.triu, chunk with stride=128 & return_overflowing_tokens.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Mask Question", detail: "sequence_ids != 1 (keep [CLS]) -> -10000" },
        { label: "2. Triu Span Score", detail: "start_p[:, None] * end_p[None, :] -> triu" },
        { label: "3. Stride=128 Chunks", detail: "truncation='only_second', max_length=384" },
        { label: "4. Pick Max & Map", detail: "Best score 0.9715 -> context[1892:1919]" },
      ],
    },
    reference: {
      hfTitle: "6.3b Fast Tokenizers in the QA Pipeline — Span Scoring & Long Contexts",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter6/3b",
      cardlets: [
        "`AutoModelForQuestionAnswering` (`distilbert-base-cased-distilled-squad`) takes `(question, context)` formatted as `[CLS] question [SEP] context [SEP]` and outputs two logit tensors: `start_logits` and `end_logits`.",
        "Before SoftMax, mask out tokens not in the context (`i != 1` in `inputs.sequence_ids()`) plus `[PAD]` tokens by setting their logits to `-10000` (while keeping `[CLS]` at index 0 unmasked for 'no answer' signals).",
        "Prevent invalid `start > end` spans: compute outer product `scores = start_probs[:, None] * end_probs[None, :]`, zero the lower triangle via `torch.triu(scores)`, take flattened `argmax()` (`start = idx // W`, `end = idx % W`), and slice `context[start_char:end_char]` using `offset_mapping`.",
        "Long contexts (>384 tokens, e.g. 461): set `truncation='only_second'`, `max_length=384`, `stride=128`, `padding='longest'`, `return_overflowing_tokens=True`, and `return_offsets_mapping=True`—producing overlapping chunks scored independently so the highest-confidence chunk (`0.9715` vs `0.3387`) wins!"
      ],
      codeSnippet: `import torch
from transformers import AutoTokenizer, AutoModelForQuestionAnswering

ckpt = "distilbert-base-cased-distilled-squad"
tokenizer = AutoTokenizer.from_pretrained(ckpt)
model = AutoModelForQuestionAnswering.from_pretrained(ckpt)

inputs = tokenizer(
    question, long_context,
    stride=128, max_length=384, padding="longest",
    truncation="only_second", return_overflowing_tokens=True, return_offsets_mapping=True,
)
_ = inputs.pop("overflow_to_sample_mapping")
offsets = inputs.pop("offset_mapping")
inputs = inputs.convert_to_tensors("pt")

outputs = model(**inputs)
start_logits, end_logits = outputs.start_logits, outputs.end_logits

sequence_ids = inputs.sequence_ids()
mask = [i != 1 for i in sequence_ids]
mask[0] = False
mask = torch.logical_or(torch.tensor(mask)[None], (inputs["attention_mask"] == 0))
start_logits[mask] = -10000
end_logits[mask] = -10000

start_probs = torch.nn.functional.softmax(start_logits, dim=-1)
end_probs = torch.nn.functional.softmax(end_logits, dim=-1)

for start_p, end_p, offset in zip(start_probs, end_probs, offsets):
    scores = torch.triu(start_p[:, None] * end_p[None, :])
    idx = scores.argmax().item()
    s_tok, e_tok = idx // scores.shape[1], idx % scores.shape[1]
    print(long_context[offset[s_tok][0] : offset[e_tok][1]], scores[s_tok, e_tok].item())`,
      summaryOutput: "Chunk 1: 0.3387 (header) | Chunk 2: 0.9715 -> 'Jax, PyTorch and TensorFlow'",
      rawOutput: `torch.Size([2, 384])
[(0, 18, 0.33867), (173, 184, 0.97149)]
{'answer': 'Jax, PyTorch and TensorFlow', 'start': 1892, 'end': 1919, 'score': 0.97149}`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.4 Normalization, Pre-Tokenization & SentencePiece
  // =========================================================================
  {
    id: "llm-6-4-norm-pretok",
    courseId: "llm-course",
    chapterNumber: 6,
    unitCode: "6.4",
    unitTitle: "Normalization, Pre-Tokenization & SentencePiece",
    hook: "What cleanup happens before a single subword rule even runs?",
    intuition: "Normalization cleans accents and case; pre-tokenization splits raw text into word boundaries.",
    builder: "Inspect normalizer.normalize_str() and pre_tokenizer.pre_tokenize_str() across BERT, GPT-2, and T5.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a preprocessing step or model rule to inspect its output:",
      items: [
        { label: "BERT Normalizer", output: "'Héllò hôw are ü?' -> 'hello how are u?'" },
        { label: "BERT PreTokenizer", output: "Splits whitespace & punctuation; drops 2 spaces" },
        { label: "GPT-2 PreTokenizer", output: "Keeps spaces as 'Ġ' (preserves double space)" },
        { label: "T5 SentencePiece", output: "Replaces spaces with '▁' · reversible decode" },
      ],
    },
    reference: {
      hfTitle: "6.4 Normalization, Pre-Tokenization, SentencePiece & Algorithm Overview",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter6/4",
      cardlets: [
        "Full tokenization pipeline: (1) Normalization (whitespace cleanup, lowercasing, accent stripping, Unicode NFC/NFKC), (2) Pre-tokenization (splitting into word boundaries so subwords don't cross words), (3) Model (BPE, WordPiece, or Unigram), (4) Post-processing (special tokens & type IDs).",
        "Access the Rust backend via `tokenizer.backend_tokenizer`: `bert-base-uncased` lowercases and strips accents (`'Héllò hôw are ü?'` -> `'hello how are u?'`), splits on whitespace + punctuation, and collapses double spaces (so tokenization is NOT reversible).",
        "GPT-2 splits whitespace + punctuation yet preserves every space as `'Ġ'` (so double spaces become `'Ġ'` + `'Ġ you'`). T5 (SentencePiece) splits only on whitespace, keeps punctuation attached (`'▁Hello,'`), and prepends `'▁'`.",
        "SentencePiece treats raw Unicode text directly with `'▁'` for spaces—meaning reversible decoding (`''.join(tokens).replace('▁', ' ')`) and no pre-tokenization needed for space-less scripts like Chinese or Japanese."
      ],
      codeSnippet: `from transformers import AutoTokenizer

bert_tok = AutoTokenizer.from_pretrained("bert-base-uncased")
print(bert_tok.backend_tokenizer.normalizer.normalize_str("Héllò hôw are ü?"))
print(bert_tok.backend_tokenizer.pre_tokenizer.pre_tokenize_str("Hello, how  are you?"))

gpt2_tok = AutoTokenizer.from_pretrained("gpt2")
print(gpt2_tok.backend_tokenizer.pre_tokenizer.pre_tokenize_str("Hello, how  are you?"))

t5_tok = AutoTokenizer.from_pretrained("t5-small")
print(t5_tok.backend_tokenizer.pre_tokenizer.pre_tokenize_str("Hello, how  are you?"))`,
      summaryOutput: "BERT drops extra spaces | GPT-2 keeps 'Ġ' | T5 uses '▁' & keeps punctuation",
      rawOutput: `'hello how are u?'
[('hello', (0, 5)), (',', (5, 6)), ('how', (7, 10)), ('are', (12, 15)), ('you', (16, 19)), ('?', (19, 20))]
[('Hello', (0, 5)), (',', (5, 6)), ('Ġhow', (6, 10)), ('Ġ', (11, 12)), ('Ġare', (12, 16)), ('Ġyou', (17, 21)), ('?', (21, 22))]
[('▁Hello,', (0, 6)), ('▁how', (7, 10)), ('▁are', (12, 15)), ('▁you?', (16, 20))]`,
      table: {
        headers: ["Aspect", "BPE (GPT-2)", "WordPiece (BERT)", "Unigram (T5 / XLNet)"],
        rows: [
          ["Training", "Small vocab -> merge tokens", "Small vocab -> merge tokens", "Large vocab -> prune tokens"],
          ["Step Rule", "Most frequent pair", "Best frequency/(f1*f2) score", "Minimal corpus loss increase"],
          ["Learns", "Merge rules + vocabulary", "Vocabulary only", "Vocabulary + token scores"],
          ["Encoding", "Split to chars + apply merges", "Greedy longest prefix match", "Most likely split (Viterbi)"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.5 Byte-Pair Encoding (BPE) Tokenization
  // =========================================================================
  {
    id: "llm-6-5-bpe",
    courseId: "llm-course",
    chapterNumber: 6,
    unitCode: "6.5",
    unitTitle: "Byte-Pair Encoding (BPE)",
    hook: "How does GPT-2 encode every emoji and word without [UNK] tokens?",
    intuition: "Byte-level BPE starts with 256 raw bytes and greedily merges the most frequent pairs.",
    builder: "BPE learns ordered merge rules by pair frequency, then replays those merges on character splits.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Base Vocab", detail: "Characters or 256 raw bytes (no [UNK])" },
        { label: "2. Count Pairs", detail: "('u','g'): 20 beats ('h','u'): 15" },
        { label: "3. Merge Top Pair", detail: "Add 'ug', 'un', 'hug' in order" },
        { label: "4. Replay Merges", detail: "Encode new words via ordered rules" },
      ],
    },
    reference: {
      hfTitle: "6.5 Byte-Pair Encoding (BPE) Tokenization & Full Python Implementation",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter6/5",
      cardlets: [
        "Used by GPT, GPT-2, RoBERTa, BART, and DeBERTa. BPE starts from unique characters in the corpus—or all 256 bytes in **byte-level BPE** (GPT-2/RoBERTa), guaranteeing zero `[UNK]` tokens even for rare Unicode or emojis.",
        "Training repeats until `vocab_size` is reached: split words into characters, count consecutive token pair frequencies across the corpus (`('u','g')` appears 20 times in `hug(10), pug(5), hugs(5)`), merge the most frequent pair (`-> 'ug'`), and record the merge rule.",
        "Encoding a new word: normalize -> pre-tokenize -> split into base characters -> apply learned merge rules **in the exact order learned**. Any character missing from a non-byte alphabet becomes `[UNK]` (e.g. `'mug'` -> `['[UNK]', 'ug']`)."
      ],
      codeSnippet: `from collections import defaultdict

# Core BPE pair-counting & merging loop
def compute_pair_freqs(splits, word_freqs):
    pair_freqs = defaultdict(int)
    for word, freq in word_freqs.items():
        split = splits[word]
        for i in range(len(split) - 1):
            pair_freqs[(split[i], split[i + 1])] += freq
    return pair_freqs

def merge_pair(a, b, splits, word_freqs):
    for word in word_freqs:
        split = splits[word]
        i = 0
        while i < len(split) - 1:
            if split[i] == a and split[i + 1] == b:
                split = split[:i] + [a + b] + split[i + 2 :]
            else:
                i += 1
        splits[word] = split
    return splits`,
      summaryOutput: "Learned merges: ('Ġ','t')->'Ġt', ('i','s')->'is' ... -> ['This','Ġis','Ġ','n','o','t','Ġa','Ġtoken','.']",
      rawOutput: `{('Ġ', 't'): 'Ġt', ('i', 's'): 'is', ('e', 'r'): 'er', ('Ġ', 'a'): 'Ġa', ('Ġt', 'o'): 'Ġto', ...}
['This', 'Ġis', 'Ġ', 'n', 'o', 't', 'Ġa', 'Ġtoken', '.']`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.6 WordPiece Tokenization
  // =========================================================================
  {
    id: "llm-6-6-wordpiece",
    courseId: "llm-course",
    chapterNumber: 6,
    unitCode: "6.6",
    unitTitle: "WordPiece Tokenization",
    hook: "Why does BERT merge rare pairs instead of the most frequent pair?",
    intuition: "WordPiece divides pair frequency by each part's frequency, avoiding greedy common prefixes.",
    builder: "Score = freq(pair)/(freq(a)*freq(b)); saves vocabulary only and encodes via longest-prefix match.",
    stage: {
      kind: "compare-pair",
      leftTitle: "BPE (OpenAI / GPT)",
      leftSubtitle: "Merges highest raw count · saves merges + vocab",
      rightTitle: "WordPiece (Google / BERT)",
      rightSubtitle: "Maximizes freq/(f1*f2) · saves vocab only · whole-word [UNK]",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "6.6 WordPiece Tokenization — Scoring Formula & Longest-Prefix Encoding",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter6/6",
      cardlets: [
        "Developed by Google for BERT (and reused in DistilBERT, MobileBERT, Funnel, MPNet). Non-initial characters start prefixed with `'##'` (`w ##o ##r ##d`).",
        "Instead of raw frequency, WordPiece picks the merge maximizing `score = freq_of_pair / (freq_of_first * freq_of_second)`, prioritizing pairs whose individual pieces are less frequent (so `'hu' + '##gging'` beats `'un' + '##able'`).",
        "Unlike BPE, WordPiece saves **only the final vocabulary**—no merge rules! Encoding greedily matches the longest subword from the left (`'hugs'` -> `['hug', '##s']`). If any remaining piece isn't in the vocab, the **entire word** collapses to `['[UNK]']` (e.g. `'bum'` -> `['[UNK]']`, not `['b','##u','[UNK]']`)."
      ],
      codeSnippet: `def compute_pair_scores(splits, word_freqs):
    letter_freqs, pair_freqs = defaultdict(int), defaultdict(int)
    for word, freq in word_freqs.items():
        split = splits[word]
        if len(split) == 1:
            letter_freqs[split[0]] += freq
            continue
        for i in range(len(split) - 1):
            letter_freqs[split[i]] += freq
            pair_freqs[(split[i], split[i + 1])] += freq
        letter_freqs[split[-1]] += freq
    return {
        pair: freq / (letter_freqs[pair[0]] * letter_freqs[pair[1]])
        for pair, freq in pair_freqs.items()
    }

def encode_word(word, vocab):
    tokens = []
    while len(word) > 0:
        i = len(word)
        while i > 0 and word[:i] not in vocab:
            i -= 1
        if i == 0:
            return ["[UNK]"]
        tokens.append(word[:i])
        word = f"##{word[i:]}" if len(word[i:]) > 0 else ""
    return tokens`,
      summaryOutput: "encode_word('Hugging') -> ['Hugg','##i','##n','##g'] | encode_word('HOgging') -> ['[UNK]']",
      rawOutput: `['Hugg', '##i', '##n', '##g']
['[UNK]']`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.7 Unigram Tokenization
  // =========================================================================
  {
    id: "llm-6-7-unigram",
    courseId: "llm-course",
    chapterNumber: 6,
    unitCode: "6.7",
    unitTitle: "Unigram Tokenization & Viterbi",
    hook: "What if a tokenizer starts huge and prunes the least useful subwords?",
    intuition: "Unigram trims a giant vocabulary down by keeping tokens whose removal hurts corpus loss.",
    builder: "Prunes p% lowest-loss-delta tokens; Viterbi finds the highest-probability token segmentation.",
    stage: {
      kind: "compare-pair",
      leftTitle: "BPE & WordPiece (Bottom-Up)",
      leftSubtitle: "Grow small alphabet via iterative merges",
      rightTitle: "Unigram (Top-Down)",
      rightSubtitle: "Prune large substring vocab via Viterbi + NLL loss",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "6.7 Unigram Tokenization — Top-Down Pruning & Viterbi Decoding",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter6/7",
      cardlets: [
        "Used with SentencePiece in AlBERT, T5, mBART, Big Bird, and XLNet. Unigram starts with a huge substring vocabulary (built via Enhanced Suffix Array in SentencePiece) and iteratively prunes the bottom `p%` (e.g. 10–20%) of tokens whose removal increases corpus negative log-likelihood loss the least—never dropping single characters.",
        "Each token has independent probability `P(x) = freq(x) / total_freq`. Word segmentation probability is the product of its tokens' probabilities—naturally favoring fewer, longer tokens (`['pu','g']` 0.00227 > `['p','u','g']` 0.00039).",
        "At inference, the **Viterbi algorithm** (dynamic programming summing `-log(P)` along a character DAG) finds the exact maximum-likelihood segmentation in linear time (`'unhug'` -> `['un', 'hug']`)."
      ],
      codeSnippet: `from math import log

# Viterbi segmentation minimizing negative log-probability
def encode_word(word, model):
    best = [{"start": 0, "score": 0}] + [{"start": None, "score": None} for _ in word]
    for start_idx in range(len(word)):
        best_at_start = best[start_idx]["score"]
        for end_idx in range(start_idx + 1, len(word) + 1):
            token = word[start_idx:end_idx]
            if token in model and best_at_start is not None:
                score = model[token] + best_at_start
                if best[end_idx]["score"] is None or best[end_idx]["score"] > score:
                    best[end_idx] = {"start": start_idx, "score": score}
    if best[-1]["score"] is None:
        return ["<unk>"], None
    tokens, end, start = [], len(word), best[-1]["start"]
    while start != 0:
        tokens.insert(0, word[start:end])
        end, start = start, best[start]["start"]
    tokens.insert(0, word[0:end])
    return tokens, best[-1]["score"]`,
      summaryOutput: "encode_word('This') -> (['This'], 6.29) | SentencePiece tokens join via '▁'->' '",
      rawOutput: `(['H', 'o', 'p', 'e', 'f', 'u', 'll', 'y'], 41.5157494601402)
(['This'], 6.288267030694535)
['▁This', '▁is', '▁the', '▁Hugging', '▁Face', '▁', 'c', 'ou', 'r', 's', 'e', '.']`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.8 Building a Tokenizer, Block by Block
  // =========================================================================
  {
    id: "llm-6-8-block-by-block",
    courseId: "llm-course",
    chapterNumber: 6,
    unitCode: "6.8",
    unitTitle: "Building Tokenizers Block by Block",
    hook: "Mix six modular Rust blocks to assemble BERT, GPT-2, or XLNet.",
    intuition: "Snap together normalizer, pre-tokenizer, model, trainer, post-processor, and decoder.",
    builder: "Wrap your custom tokenizers.Tokenizer in PreTrainedTokenizerFast for Transformers.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Normalizer", detail: "BertNormalizer / NFD+Lower+Strip" },
        { label: "2. PreTokenizer", detail: "Whitespace / ByteLevel / Metaspace" },
        { label: "3. Model + Trainer", detail: "WordPiece / BPE / Unigram on WikiText-2" },
        { label: "4. Post + Decoder", detail: "TemplateProcessing + *TokenizerFast" },
      ],
    },
    reference: {
      hfTitle: "6.8 Building a Tokenizer, Block by Block (BERT, GPT-2 & XLNet)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter6/8",
      cardlets: [
        "🤗 Tokenizers composes a `Tokenizer` from 6 submodules: `normalizers` (remember `NFD()` before `StripAccents()`!), `pre_tokenizers` (`Whitespace()` vs `WhitespaceSplit()` vs `ByteLevel` vs `Metaspace`), `models` (`WordPiece`, `BPE`, `Unigram`), `trainers` (always pass `special_tokens`!), `post_processors` (`TemplateProcessing` / `ByteLevel`), and `decoders`.",
        "WordPiece (BERT): `WordPiece(unk_token='[UNK]')`, `TemplateProcessing(single='[CLS]:0 $A:0 [SEP]:0', pair='[CLS]:0 $A:0 [SEP]:0 $B:1 [SEP]:1')`, `decoders.WordPiece(prefix='##')`, wrapped in `BertTokenizerFast`.",
        "BPE (GPT-2): no normalizer, `pre_tokenizers.ByteLevel(add_prefix_space=False)`, `BpeTrainer`, `processors.ByteLevel(trim_offsets=False)` (keeps leading space in offsets), `decoders.ByteLevel()`, wrapped in `GPT2TokenizerFast`.",
        "Unigram (XLNet): `Sequence` normalizer, `Metaspace()`, `UnigramTrainer(unk_token='<unk>')`, `TemplateProcessing` placing `<cls>:2` at the **end**, `decoders.Metaspace()`, and `PreTrainedTokenizerFast(..., padding_side='left')` or `XLNetTokenizerFast`."
      ],
      codeSnippet: `from tokenizers import Tokenizer, models, normalizers, pre_tokenizers, processors, trainers, decoders
from transformers import PreTrainedTokenizerFast

tokenizer = Tokenizer(models.WordPiece(unk_token="[UNK]"))
tokenizer.normalizer = normalizers.Sequence([normalizers.NFD(), normalizers.Lowercase(), normalizers.StripAccents()])
tokenizer.pre_tokenizer = pre_tokenizers.Whitespace()

special_tokens = ["[UNK]", "[PAD]", "[CLS]", "[SEP]", "[MASK]"]
trainer = trainers.WordPieceTrainer(vocab_size=25000, special_tokens=special_tokens)
tokenizer.train_from_iterator(get_training_corpus(), trainer=trainer)

cls_id, sep_id = tokenizer.token_to_id("[CLS]"), tokenizer.token_to_id("[SEP]")
tokenizer.post_processor = processors.TemplateProcessing(
    single="[CLS]:0 $A:0 [SEP]:0",
    pair="[CLS]:0 $A:0 [SEP]:0 $B:1 [SEP]:1",
    special_tokens=[("[CLS]", cls_id), ("[SEP]", sep_id)],
)
tokenizer.decoder = decoders.WordPiece(prefix="##")
tokenizer.save("tokenizer.json")

wrapped = PreTrainedTokenizerFast(
    tokenizer_object=tokenizer, unk_token="[UNK]", pad_token="[PAD]",
    cls_token="[CLS]", sep_token="[SEP]", mask_token="[MASK]",
)`,
      table: {
        headers: ["Checkpoint Style", "PreTokenizer", "PostProcessor", "Decoder"],
        rows: [
          ["BERT (WordPiece)", "BertPreTokenizer / Whitespace", "TemplateProcessing ([CLS] $A [SEP])", "decoders.WordPiece('##')"],
          ["GPT-2 (Byte-BPE)", "ByteLevel(add_prefix_space=False)", "ByteLevel(trim_offsets=False)", "decoders.ByteLevel()"],
          ["XLNet (Unigram)", "Metaspace()", "TemplateProcessing ($A <sep>:0 <cls>:2)", "decoders.Metaspace()"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.9 Tokenizers, Check!
  // =========================================================================
  {
    id: "llm-6-9-summary",
    courseId: "llm-course",
    chapterNumber: 6,
    unitCode: "6.9",
    unitTitle: "Tokenizers Summary",
    hook: "Chapter 6 complete: fast offsets, three algorithms, and modular builds.",
    intuition: "You can adapt old tokenizers, align NER/QA spans, and build custom pipelines in Rust.",
    builder: "Next in Chapter 7: applying Datasets + Tokenizers to fine-tune every classic NLP task.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a Chapter 6 mastery skill:",
      items: [
        { label: "Adapt Old Tokenizer", output: "train_new_from_iterator() on generators" },
        { label: "Offset Mapping", output: "Powers NER entity grouping & strided QA" },
        { label: "3 Subword Algos", output: "BPE (merges), WordPiece (prefix), Unigram (prune)" },
        { label: "Modular Build", output: "6 Rust blocks -> PreTrainedTokenizerFast" },
      ],
    },
    reference: {
      hfTitle: "6.9 Tokenizers, Check! — Chapter 6 Recap",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter6/9",
      cardlets: [
        "Chapter 6 accomplishments: training domain-specific tokenizers via `train_new_from_iterator()`, using fast-tokenizer `BatchEncoding` offsets for NER and long-context QA, comparing BPE, WordPiece, and Unigram mechanics, and assembling custom `Tokenizer` pipelines wrapped in `PreTrainedTokenizerFast`."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.10 End-of-Chapter Quiz (All 10 Official Chapter 6 Questions)
  // =========================================================================
  {
    id: "llm-6-10-quiz",
    courseId: "llm-course",
    chapterNumber: 6,
    unitCode: "6.10",
    unitTitle: "Chapter 6 Official Quiz (10 Qs)",
    hook: "How does the QA pipeline avoid losing answers in long documents?",
    intuition: "It splits long contexts into overlapping chunks and picks the highest-scoring span.",
    builder: "Open Quiz tab for all 10 official Chapter 6 questions with explanations.",
    stage: {
      kind: "quiz-preview",
      question: "How does the question-answering pipeline handle long contexts?",
      options: [
        { text: "It truncates the long context at the model's max length", correct: false },
        { text: "It splits into overlapping parts and picks the max-score answer", correct: true },
        { text: "It averages predictions across non-overlapping chunks", correct: false },
      ],
      explanation: "Using `stride` and `return_overflowing_tokens=True` creates overlapping chunks so answers near boundaries aren't cut in half.",
    },
    reference: {
      hfTitle: "6.10 Complete Hugging Face Chapter 6 Quiz (All 10 Questions)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter6/10",
      cardlets: [
        "All 10 official end-of-chapter questions from Chapter 6 ('The 🤗 Tokenizers library') are embedded in the Quiz tab."
      ],
      quizzes: [
        {
          id: "ch6-q1",
          question: "1. When should you train a new tokenizer?",
          options: [
            { text: "When your dataset is similar to an existing model's and you want to pretrain a new model", correct: false },
            { text: "When your dataset is similar to an existing model's and you want to fine-tune it", correct: false },
            { text: "When your dataset is different from an existing model's, and you want to pretrain a new model", correct: true },
            { text: "When your dataset is different from an existing model's, and you want to fine-tune it", correct: false },
          ],
          explanation: "Fine-tuning requires keeping the pretrained model's original tokenizer; train a new tokenizer only when pretraining from scratch on a new language or domain.",
        },
        {
          id: "ch6-q2",
          question: "2. What is the advantage of using a generator of lists of texts compared to a list of lists of texts with `train_new_from_iterator()`?",
          options: [
            { text: "That's the only type train_new_from_iterator() accepts.", correct: false },
            { text: "You will avoid loading the whole dataset into memory at once.", correct: true },
            { text: "This will allow 🤗 Tokenizers to use multiprocessing.", correct: false },
            { text: "The tokenizer you train will generate better texts.", correct: false },
          ],
          explanation: "A Python generator yields batches lazily on demand so huge corpora don't exhaust RAM.",
        },
        {
          id: "ch6-q3",
          question: "3. What are the advantages of using a 'fast' tokenizer?",
          options: [
            { text: "Processes batched inputs much faster (in Rust) AND tracks offsets mapping tokens to original text spans", correct: true },
            { text: "Always tokenizes single sentences faster than slow tokenizers", correct: false },
            { text: "Only fast tokenizers can apply padding and truncation", correct: false },
          ],
          explanation: "Rust-backed fast tokenizers excel at batched parallel speed and expose `offset_mapping`, `word_ids()`, and span conversions (though a single short sentence may be slightly slower).",
        },
        {
          id: "ch6-q4",
          question: "4. How does the token-classification pipeline handle entities that span over several tokens?",
          options: [
            { text: "All entities with the same label anywhere in the sentence are merged", correct: false },
            { text: "Consecutive tokens with the same entity label are grouped together unless a new B-XXX start tag begins", correct: true },
            { text: "Only the first token's label determines the whole word", correct: false },
          ],
          explanation: "Grouping merges consecutive `I-XXX` tokens (starting from `B-XXX` or `I-XXX`) until `O`, a different entity type, or a new `B-XXX` boundary appears.",
        },
        {
          id: "ch6-q5",
          question: "5. How does the question-answering pipeline handle long contexts?",
          options: [
            { text: "It truncates the long context at the model max length.", correct: false },
            { text: "It splits the context into parts and averages the results.", correct: false },
            { text: "It splits the context into several parts (with overlap) and finds the maximum score for an answer across parts.", correct: true },
            { text: "It splits the context without overlap for efficiency.", correct: false },
          ],
          explanation: "Overlapping `stride` windows (`return_overflowing_tokens=True`) ensure candidate answers straddling a chunk boundary remain intact.",
        },
        {
          id: "ch6-q6",
          question: "6. What is normalization?",
          options: [
            { text: "It's any cleanup the tokenizer performs on the texts in the initial stages.", correct: true },
            { text: "It's a data augmentation technique removing rare words.", correct: false },
            { text: "It's the final post-processing step adding special tokens.", correct: false },
            { text: "It's making embeddings have mean 0 and std 1.", correct: false },
          ],
          explanation: "Normalization handles initial cleanup like lowercasing, whitespace normalization, Unicode NFC/NFKD, and accent stripping.",
        },
        {
          id: "ch6-q7",
          question: "7. What is pre-tokenization for a subword tokenizer?",
          options: [
            { text: "The step before tokenization where data augmentation is applied.", correct: false },
            { text: "The step before tokenization where cleanup operations are applied.", correct: false },
            { text: "The step before the tokenizer model is applied, to split the input into words.", correct: true },
            { text: "The step before the model is applied, to split into final tokens.", correct: false },
          ],
          explanation: "Pre-tokenization splits raw text into initial word/punctuation boundaries so subword merges don't cross spaces.",
        },
        {
          id: "ch6-q8",
          question: "8. Which statements accurately describe the BPE tokenization model?",
          options: [
            { text: "Starts with a small vocab, learns merge rules for the most frequent pair, and encodes by splitting to chars then applying merges", correct: true },
            { text: "Starts with a large vocab and prunes tokens minimizing corpus loss", correct: false },
            { text: "Learns a vocabulary only (no merges) and encodes via longest prefix match", correct: false },
          ],
          explanation: "BPE builds bottom-up by merging the most frequent consecutive pair and replays those learned merge rules during encoding.",
        },
        {
          id: "ch6-q9",
          question: "9. Which statements accurately describe the WordPiece tokenization model?",
          options: [
            { text: "Starts with small vocab, merges pairs maximizing pair_freq/(f1*f2), and encodes via greedy longest-prefix match from start", correct: true },
            { text: "Merges the single most frequent pair and replays merge rules", correct: false },
            { text: "Starts with a large vocab and uses Viterbi decoding", correct: false },
          ],
          explanation: "WordPiece privileges pairs with rarer individual pieces during training, saves only the final vocab, and tokenizes left-to-right by longest prefix.",
        },
        {
          id: "ch6-q10",
          question: "10. Which statements accurately describe the Unigram tokenization model?",
          options: [
            { text: "Starts with a large vocab, prunes tokens minimizing whole-corpus loss, and encodes via most likely segmentation (Viterbi)", correct: true },
            { text: "Starts with a small vocab and learns ordered BPE merge rules", correct: false },
            { text: "Encodes words via greedy longest-prefix match without scores", correct: false },
          ],
          explanation: "Unigram works top-down—pruning tokens that minimally raise corpus NLL loss and decoding via Viterbi maximum-probability segmentation.",
        },
      ],
    },
  },
];
