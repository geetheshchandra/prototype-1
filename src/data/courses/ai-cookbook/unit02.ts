import type { LearningCard } from "../../../types/curriculum";

export const COOKBOOK_UNIT_02_CARDS: LearningCard[] = [
  // =========================================================================
  // 2.1 Why Prompt-Only JSON Breaks
  // =========================================================================
  {
    id: "cb-2-1-prompting-vs-grammar",
    courseId: "ai-cookbook",
    chapterNumber: 2,
    unitCode: "2.1",
    unitTitle: "Prompting vs. Constrained Decoding",
    hook: "Begging an LLM for 'valid JSON only' breaks the moment temperature rises.",
    intuition: "Prompt instructions are soft hints; grammar constraints mask invalid tokens at the logits layer.",
    builder: "Replace brittle literal_eval parsing with Pydantic schemas compiled into finite-state token grammars.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Prompt-Only JSON",
      leftSubtitle: "Soft prompt hints · fails at temp > 1.0 or on small models",
      rightTitle: "Constrained Decoding",
      rightSubtitle: "Logit masking via grammar · 100% schema-valid keys & types",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "Why Prompt-Only Structured Output Fails vs. Constrained Decoding",
      hfUrl: "https://huggingface.co/learn/cookbook/structured_generation",
      cardlets: [
        "The Prompting Trap: Prompting Llama-3-8B to emit JSON + `ast.literal_eval` works at low temperature on easy inputs—but collapses into malformed gibberish when temperature increases (`temperature=1.6`) or smaller models are used.",
        "How Constrained Decoding Works: At every decoding step, a grammar engine (like `outlines` or TGI grammar mode) inspects the partial output, computes which next tokens keep the JSON/regex valid, and masks all invalid logits to `-inf`.",
        "Guaranteed Structure, Not Guaranteed Truth: Grammar constraints guarantee valid JSON keys, ranges, and types even at `temperature=1.6`, though semantic quality still depends on model capability and low temperature.",
        "Production Payoff: Eliminates downstream `JSONDecodeError` crashes in RAG citations, LLM judges, and API tool callers."
      ],
      codeSnippet: `# Unconstrained high-temperature sampling breaks JSON immediately:
# -> '{ "answer": Canter_pass_each_losses... }'  (SyntaxError on literal_eval)

# Constrained grammar forces valid schema keys & types every single time:
# -> '{ "answer": "...", "confidence": 0.9, "source_snippets": [...] }'`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.2 Constrained Decoding with Pydantic, TGI & Outlines
  // =========================================================================
  {
    id: "cb-2-2-constrained-decoding",
    courseId: "ai-cookbook",
    chapterNumber: 2,
    unitCode: "2.2",
    unitTitle: "Pydantic Grammars with TGI & Outlines",
    hook: "Turn any Pydantic BaseModel into an unbreakable LLM output contract.",
    intuition: "Define field bounds in Pydantic and pass its JSON schema to InferenceClient or Outlines.",
    builder: "Pass grammar={'type':'json','value':Model.schema()} to InferenceClient or use outlines.generate.json.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Pydantic Model", detail: "StringConstraints & confloat(0.0, 1.0)" },
        { label: "2. JSON Schema", detail: "Model.schema() compiles field rules" },
        { label: "3. Logit Masking", detail: "TGI grammar or local Outlines FSM" },
        { label: "4. Typed Output", detail: "Guaranteed JSON ready for downstream code" },
      ],
    },
    reference: {
      hfTitle: "Constrained Generation via InferenceClient Grammar & Outlines",
      hfUrl: "https://huggingface.co/learn/cookbook/structured_generation",
      cardlets: [
        "Schema Constraints in Pydantic: Use `Annotated[str, StringConstraints(min_length=10, max_length=100)]`, `confloat(ge=0.0, le=1.0)`, and typed lists to bound string length and numeric ranges.",
        "Serverless / TGI Endpoint Mode: Pass `grammar={'type': 'json', 'value': AnswerWithSnippets.schema()}` directly to `InferenceClient.text_generation(...)`.",
        "Local Pipeline Mode (`outlines`): Load any local model with `outlines.models.transformers(repo_id)` and call `outlines.generate.json(model, schema_str)` for local logit biasing.",
        "Beyond RAG: The same JSON schema trick makes LLM-as-a-Judge outputs (`{'score': 1..4, 'rationale': '...'}`) trivial to parse."
      ],
      codeSnippet: `from typing import Annotated, List
from pydantic import BaseModel, StringConstraints, confloat
from huggingface_hub import InferenceClient
import outlines, json

class AnswerWithSnippets(BaseModel):
    answer: Annotated[str, StringConstraints(min_length=10, max_length=100)]
    confidence: Annotated[float, confloat(ge=0.0, le=1.0)]
    source_snippets: List[Annotated[str, StringConstraints(max_length=30)]]

client = InferenceClient(model="meta-llama/Meta-Llama-3-8B-Instruct")
out = client.text_generation(prompt, grammar={"type": "json", "value": AnswerWithSnippets.schema()})`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.3 RAG Source Highlighting, NuExtract & PII Gateway
  // =========================================================================
  {
    id: "cb-2-3-rag-extraction",
    courseId: "ai-cookbook",
    chapterNumber: 2,
    unitCode: "2.3",
    unitTitle: "Source Highlighting, NuExtract & PII",
    hook: "Force RAG models to return verbatim source spans and strip PII automatically.",
    intuition: "Extract short exact snippets for UI highlighting, or run NuExtract and PII gateways in pipelines.",
    builder: "Combine RAG source highlighting, Haystack + NuExtract entity extraction, and PII detection gateways.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a Cookbook extraction recipe to inspect its structured workflow:",
      items: [
        { label: "RAG Source Highlight", output: "Returns answer + confidence + exact source_snippets[]" },
        { label: "Haystack + NuExtract", output: "Zero-shot JSON template extraction from raw text" },
        { label: "LLM PII Gateway", output: "Detects & redacts names, emails & secrets pre-LLM" },
        { label: "Short Span Constraint", output: "max_length=30 forces pinpointed citations, not paragraphs" },
      ],
    },
    reference: {
      hfTitle: "RAG Source Highlighting, Information Extraction (NuExtract) & PII Gateway",
      hfUrl: "https://huggingface.co/learn/cookbook/en/information_extraction_haystack_nuextract",
      cardlets: [
        "RAG Source Highlighting (`structured_generation`): Constrain `source_snippets` to short verbatim phrases (`max_length=30`) so your UI can highlight exact evidence inside the original source documents.",
        "Information Extraction with Haystack & NuExtract (`information_extraction_haystack_nuextract`): Uses a specialized extraction LLM (`numind/NuExtract`) inside a Haystack pipeline to populate nested JSON schemas accurately.",
        "LLM Gateway for PII Detection: Runs lightweight NER / classification filters at the API gateway layer to mask personally identifiable information before prompts reach external LLMs.",
        "UI Grounding Benefit: Returning confidence scores + verbatim spans builds user trust and makes RAG hallucinations immediately inspectable."
      ],
      codeSnippet: `# Highlight verbatim extracted snippets inside source text
def highlight(s: str) -> str:
    return f"\\x1b[1;32m{s}\\x1b[0m"

for snippet in parsed_answer["source_snippets"]:
    source_text = source_text.replace(snippet.strip(), highlight(snippet.strip()))`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.4 Structured Generation from Images & PDFs with VLMs
  // =========================================================================
  {
    id: "cb-2-4-vlm-structured",
    courseId: "ai-cookbook",
    chapterNumber: 2,
    unitCode: "2.4",
    unitTitle: "VLM Structured Extraction from Images",
    hook: "Extract typed Pydantic JSON straight from scanned PDFs and photos—zero OCR needed.",
    intuition: "Wrap SmolVLM-Instruct with outlines.models.transformers_vision to emit guaranteed JSON from images.",
    builder: "Use pdf2image + AutoModelForImageTextToText + outlines.generate.json to build structured Hub datasets.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. PDF -> Images", detail: "pdf2image.convert_from_path renders pages" },
        { label: "2. Load VLM", detail: "outlines.models.transformers_vision(SmolVLM)" },
        { label: "3. Schema Prompt", detail: "apply_chat_template([image, text])" },
        { label: "4. Structured JSON", detail: "Returns typed ImageData Pydantic object" },
      ],
    },
    reference: {
      hfTitle: "Structured Generation from Images or Documents Using Vision Language Models",
      hfUrl: "https://huggingface.co/learn/cookbook/structured_generation_vision_language_models",
      cardlets: [
        "Multimodal Structured Extraction: Wraps `HuggingFaceTB/SmolVLM-Instruct` (`AutoModelForImageTextToText` + `AutoProcessor`) using `outlines.models.transformers_vision`.",
        "Synthetic Dataset Generation: Applies `structured_generator(formatted_prompt, [row['image']])` across `openbmb/RLAIF-V-Dataset` via `dataset.map(...)` to generate `synthetic_question`, `synthetic_description`, and `synthetic_quality` columns and push to Hub.",
        "PDF Document Extraction: Convert multi-page PDFs with `pdf2image.convert_from_path(pdf_path)` and run the same Pydantic extractor page-by-page.",
        "Device Portability: Automatically targets `cuda`, Apple `mps`, or `cpu` with `torch.bfloat16`."
      ],
      codeSnippet: `from outlines.models.transformers_vision import transformers_vision
from transformers import AutoModelForImageTextToText, AutoProcessor
from pydantic import BaseModel
import outlines, torch

class ImageData(BaseModel):
    quality: str
    description: str
    question: str

model = transformers_vision(
    "HuggingFaceTB/SmolVLM-Instruct",
    model_class=AutoModelForImageTextToText,
    processor_class=AutoProcessor,
    device="cuda",
    model_kwargs={"torch_dtype": torch.bfloat16},
)
generator = outlines.generate.json(model, ImageData)`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.5 Fine-Tuning for JSON Catalogs & T5 LoRA Tag Generation
  // =========================================================================
  {
    id: "cb-2-5-ft-structured",
    courseId: "ai-cookbook",
    chapterNumber: 2,
    unitCode: "2.5",
    unitTitle: "Fine-Tuning for JSON & Tag Generation",
    hook: "When grammar alone isn't enough, fine-tune small models for domain schemas.",
    intuition: "Fine-tune LLMs for domain JSON catalogs or T5-small with LoRA for clean tag extraction.",
    builder: "Apply LoraConfig(task_type='SEQ_2_SEQ_LM', r=16) on t5-small and deduplicate tags at inference.",
    stage: {
      kind: "pos-encoding",
      tokens: ["input: repo summary", "T5 Encoder", "LoRA (q, v, r=16)", "T5 Decoder", "deduped tags"],
    },
    reference: {
      hfTitle: "Fine-Tuning for JSON Product Catalogs & T5 + PEFT GitHub Tag Generation",
      hfUrl: "https://huggingface.co/learn/cookbook/finetune_t5_for_search_tag_generation",
      cardlets: [
        "Structured Fine-Tuning Recipes: Cookbook includes fine-tuning an LLM to emit Persian Product Catalogs as valid JSON, plus `t5-small` + PEFT (LoRA) for automatic GitHub repository tag generation.",
        "LoRA Seq2Seq Setup: Wraps `T5ForConditionalGeneration('t5-small')` with `LoraConfig(r=16, lora_alpha=32, target_modules=['q', 'v'], task_type='SEQ_2_SEQ_LM')` and `DataCollatorForSeq2Seq`.",
        "Training Signal: Across 25 epochs on `zamal/github-meta-data` (1,725 steps), training loss drops from `8.9 -> 1.06` and validation loss drops from `7.9 -> 0.95`.",
        "Inference Post-Processing: Decodes with `num_beams=5` and uses `dict.fromkeys(...)` + stopword filtering to eliminate noisy duplicate tags like `pytorch, pytorch`."
      ],
      codeSnippet: `from peft import LoraConfig, get_peft_model
from transformers import T5ForConditionalGeneration

model = T5ForConditionalGeneration.from_pretrained("t5-small")
lora_config = LoraConfig(
    r=16, lora_alpha=32, target_modules=["q", "v"],
    lora_dropout=0.05, bias="none", task_type="SEQ_2_SEQ_LM",
)
model = get_peft_model(model, lora_config)
# Inference dedup: list(dict.fromkeys(t.strip().lower() for t in decoded.split(",")))`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.6 Unit 2 Quiz
  // =========================================================================
  {
    id: "cb-2-6-quiz",
    courseId: "ai-cookbook",
    chapterNumber: 2,
    unitCode: "2.6",
    unitTitle: "Unit 2 Structured Generation Quiz",
    hook: "Can you guarantee valid JSON from both text LLMs and VLMs?",
    intuition: "Check constrained decoding mechanics, Pydantic schemas, Outlines vision, and T5 LoRA tagging.",
    builder: "Answer 5 questions on Cookbook structured generation & extraction.",
    stage: {
      kind: "quiz-preview",
      question: "How does Outlines enforce a Pydantic JSON schema on a local Hugging Face model?",
      options: [
        { text: "By applying a logit bias/mask at each decoding step so only grammar-valid tokens can be sampled", correct: true },
        { text: "By running a regex find-and-replace after generation finishes", correct: false },
        { text: "By retraining the tokenizer vocabulary before every prompt", correct: false },
      ],
      explanation: "Constrained decoding masks invalid token probabilities during sampling, guaranteeing valid JSON structure by construction.",
    },
    reference: {
      hfTitle: "Unit 2 Checkpoint Quiz: Structured Generation & Extraction",
      hfUrl: "https://huggingface.co/learn/cookbook/structured_generation",
      cardlets: [
        "Tests logit-level constrained decoding, InferenceClient grammar, VLM PDF extraction, NuExtract, and T5 LoRA tagging."
      ],
      quizzes: [
        {
          id: "cb-u2-q1",
          question: "1. What happens in the Cookbook experiment when you rely only on prompting for JSON and raise temperature to 1.6?",
          options: [
            { text: "The output breaks JSON syntax completely, crashing ast.literal_eval", correct: true },
            { text: "Prompting always enforces valid JSON regardless of temperature", correct: false },
            { text: "The model refuses to generate any tokens", correct: false },
          ],
          explanation: "High temperature samples low-probability non-JSON tokens unless constrained decoding masks them out.",
        },
        {
          id: "cb-u2-q2",
          question: "2. Which parameter do you pass to huggingface_hub.InferenceClient.text_generation() to enforce a Pydantic schema?",
          options: [
            { text: "grammar={'type': 'json', 'value': Model.schema()}", correct: true },
            { text: "force_python=True", correct: false },
            { text: "top_k=1_000_000", correct: false },
          ],
          explanation: "TGI and HF InferenceClient accept a grammar dictionary containing the compiled JSON schema.",
        },
        {
          id: "cb-u2-q3",
          question: "3. In RAG with source highlighting, why constrain source_snippets with StringConstraints(max_length=30)?",
          options: [
            { text: "To extract short verbatim spans that can be matched and highlighted inside original source documents", correct: true },
            { text: "To prevent the retriever from indexing more than 30 documents", correct: false },
            { text: "To force the LLM to answer in 30 different languages", correct: false },
          ],
          explanation: "Short verbatim phrases match cleanly against source context strings for visual highlighting.",
        },
        {
          id: "cb-u2-q4",
          question: "4. How does the VLM structured generation recipe extract JSON from multi-page PDFs without OCR?",
          options: [
            { text: "Converts pages with pdf2image and runs SmolVLM wrapped in outlines.models.transformers_vision", correct: true },
            { text: "Passes raw PDF binary bytes into T5-small", correct: false },
            { text: "Uses FAISS cosine distance to guess JSON fields", correct: false },
          ],
          explanation: "Rendering PDF pages to images lets a VLM read tables, charts, and layouts directly under an Outlines JSON schema.",
        },
        {
          id: "cb-u2-q5",
          question: "5. Which PEFT task_type and post-processing trick are used in the T5 GitHub tag generator recipe?",
          options: [
            { text: "task_type='SEQ_2_SEQ_LM' with LoRA on ['q', 'v'] and dict.fromkeys() tag deduplication", correct: true },
            { text: "task_type='IMAGE_CLASSIFICATION' with K-means clustering", correct: false },
            { text: "Full 70B pretraining without deduplication", correct: false },
          ],
          explanation: "T5 is an encoder-decoder Seq2Seq model, and dict.fromkeys() removes repeated noisy tags while preserving beam-search order.",
        },
      ],
    },
  },
];
