import type { LearningCard } from "../../../types/curriculum";

export const COOKBOOK_UNIT_06_CARDS: LearningCard[] = [
  // =========================================================================
  // 6.1 Building & Calibrating an LLM-as-a-Judge
  // =========================================================================
  {
    id: "cb-6-1-llm-judge",
    courseId: "ai-cookbook",
    chapterNumber: 6,
    unitCode: "6.1",
    unitTitle: "Calibrating an LLM-as-a-Judge",
    hook: "One prompt fix jumped LLM-judge human agreement from 0.567 to 0.843.",
    intuition: "Benchmark against human raters first, use small integer scales, and require rationale before scores.",
    builder: "Replace 0–10 float scales with 1–4 rubrics, Evaluation-first reasoning, or additive atomic criteria.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Naive Judge (0–10 Float)",
      leftSubtitle: "Continuous score first · Pearson 0.567 with human raters",
      rightTitle: "Calibrated Judge (1–4 Rubric)",
      rightSubtitle: "Evaluation rationale before score · Pearson 0.843 (+30%)",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "Using LLM-as-a-Judge & `judges` Open-Source Evaluators",
      hfUrl: "https://huggingface.co/learn/cookbook/en/llm_judge",
      cardlets: [
        "Start with a Human Baseline: On `McGill-NLP/feedbackQA`, two human raters only reached `0.563` Pearson correlation. Filter to ~30 agreed examples (`score_1 == score_2`) as a clean calibration set.",
        "Three Prompt Fixes (+30% Correlation, `0.567 -> 0.843`): (1) Put an `Evaluation:` rationale field *before* `Total rating:` so the LLM thinks before committing a digit, (2) Use small discrete `1–4` or `1–5` scales instead of `0–10` floats, (3) Provide explicit rubric anchor definitions.",
        "Taking Judges Further: Supply ground-truth reference answers when available, split complex grading into atomic 1-point additive checklists, and enforce JSON output via constrained generation.",
        "`judges` Library (`Evaluating AI Search Engines with judges`): Provides pre-validated open-source judge prompts for search relevance and faithfulness."
      ],
      codeSnippet: `IMPROVED_JUDGE_PROMPT = """Score how well system_answer addresses user_question on 1 to 4:
1: Terrible/irrelevant | 2: Mostly unhelpful | 3: Helpful, needs polish | 4: Excellent
Feedback:::
Evaluation: (write rationale first)
Total rating: (integer 1-4)
Question: {question}
Answer: {answer}
Feedback::: Evaluation: """`,
      summaryOutput: "Human-Human r=0.563 | Naive 0-10 Judge r=0.567 | Calibrated 1-4 Judge r=0.843",
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.2 Automated RAG Evaluation Pipeline
  // =========================================================================
  {
    id: "cb-6-2-rag-eval",
    courseId: "ai-cookbook",
    chapterNumber: 6,
    unitCode: "6.2",
    unitTitle: "Automated Synthetic RAG Evaluation",
    hook: "Don't tune chunk sizes blind—let critique agents build your RAG benchmark.",
    intuition: "Generate QA pairs from docs, filter flawed questions with critique agents, and score variants.",
    builder: "Filter synthetic QA on Groundedness, Relevance, and Stand-alone >=4/5, then sweep chunk_size and rerank.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Generate QA", detail: "Mixtral writes factoid QA from doc chunks" },
        { label: "2. 3 Critique Filters", detail: "Keep Grounded, Relevant & Stand-alone >= 4" },
        { label: "3. Sweep RAG Knobs", detail: "Vary chunk_size, embeddings & ColBERT rerank" },
        { label: "4. Rubric Judge", detail: "Score Answer Correctness [1–5] vs reference" },
      ],
    },
    reference: {
      hfTitle: "RAG Evaluation Using Synthetic Data & LLM-as-a-Judge",
      hfUrl: "https://huggingface.co/learn/cookbook/en/rag_evaluation",
      cardlets: [
        "Step 1 — Synthetic QA Generation: Sample source chunks (`chunk_size=2000`) and prompt an LLM (e.g., `Mixtral-8x7B-Instruct`) to write search-style factoid QA couples.",
        "Step 2 — Three Critique Agents (Keep >= 4/5): (1) Groundedness (unambiguously answerable from context), (2) Relevance (useful to real ML developers), (3) Stand-alone (understandable without hidden context like 'in this guide'). Expect ~50% filter rate.",
        "Step 3 — End-to-End Answer Correctness: Run every RAG variant (`chunk_size`, embedding model, `rerank=True/False`) over the filtered `eval_dataset` (`m-ric/huggingface_doc_qa_eval`) and grade with Prometheus-style 1–5 rubrics (`[RESULT]`).",
        "Key Finding: Tuning `chunk_size` (token-aligned) and ColBERT reranking produces massive accuracy swings—making automated eval loops essential before shipping."
      ],
      codeSnippet: `eval_dataset = generated_questions.loc[
    (generated_questions["groundedness_score"] >= 4)
    & (generated_questions["relevance_score"] >= 4)
    & (generated_questions["standalone_score"] >= 4)
]
# Sweep RAG configs -> normalize 1-5 judge scores to [0, 1] via (score - 1) / 4`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.3 TGI Messages API, TEI Embeddings, Benchmarking & Phoenix
  // =========================================================================
  {
    id: "cb-6-3-tgi-phoenix",
    courseId: "ai-cookbook",
    chapterNumber: 6,
    unitCode: "6.3",
    unitTitle: "TGI, TEI Embeddings & Phoenix Observability",
    hook: "Swap OpenAI SDK calls to open models and trace every span live.",
    intuition: "TGI's Messages API mirrors OpenAI clients, TEI scales embeddings, and Phoenix traces latency.",
    builder: "Point OpenAI clients at TGI endpoints, benchmark throughput, and inspect traces in Phoenix Spaces.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a production LLM serving or observability recipe:",
      items: [
        { label: "TGI Messages API", output: "Drop-in OpenAI client compatibility for open LLMs" },
        { label: "TEI Auto Embeddings", output: "High-throughput Text Embeddings Inference Endpoints" },
        { label: "Benchmarking TGI", output: "Measures TTFT, inter-token latency & concurrent QPS" },
        { label: "Phoenix on HF Spaces", output: "OpenTelemetry traces for RAG retrieval & LLM spans" },
      ],
    },
    reference: {
      hfTitle: "TGI Messages API, TEI Embeddings, TGI Benchmarking & Phoenix Observability",
      hfUrl: "https://huggingface.co/learn/cookbook/en/enterprise_cookbook_overview",
      cardlets: [
        "Migrating from OpenAI (`tgi_messages_api`): Text Generation Inference (TGI) exposes an OpenAI-compatible `/v1/chat/completions` Messages API, letting existing `openai.OpenAI(base_url=..., api_key=hf_token)` apps switch to open weights with one URL change.",
        "Automatic Embeddings with TEI (`automatic_embeddings_tei_inference_endpoints`): Pairs Text Embeddings Inference (TEI) on dedicated HF Inference Endpoints to embed large corpora at high throughput.",
        "Benchmarking TGI: Profiles Time To First Token (TTFT), inter-token latency, and token throughput under varying concurrent request loads before sizing GPUs.",
        "Phoenix Observability Dashboard on HF Spaces: Captures OpenTelemetry spans across LangChain/LlamaIndex/smolagents retrievals and prompts inside a hosted Arize Phoenix Space."
      ],
      codeSnippet: `from openai import OpenAI

# Drop-in migration from OpenAI API to Hugging Face TGI Messages API
client = OpenAI(
    base_url="https://api-inference.huggingface.co/models/Qwen/Qwen2.5-72B-Instruct/v1",
    api_key=HF_TOKEN,
)
resp = client.chat.completions.create(
    model="tgi", messages=[{"role": "user", "content": "Explain KV caching briefly."}]
)`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.4 Signature-Aware Serving (MLflow + Ray Serve) & Enterprise Hub
  // =========================================================================
  {
    id: "cb-6-4-mlflow-enterprise",
    courseId: "ai-cookbook",
    chapterNumber: 6,
    unitCode: "6.4",
    unitTitle: "MLflow + Ray Serve & Enterprise Hub",
    hook: "Serve multiple MLflow model versions behind one FastAPI schema with LRU hot-swapping.",
    intuition: "Auto-generate Pydantic request/response models from MLflow signatures and multiplex versions in Ray Serve.",
    builder: "Pin default signature, reject incompatible versions (HTTP 409), and deploy via HF Spaces/Endpoints.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. MLflow Signature", detail: "mlflow.pyfunc.log_model records I/O schema" },
        { label: "2. Pydantic Codegen", detail: "schema_to_pydantic builds FastAPI types" },
        { label: "3. @serve.multiplexed", detail: "LRU cache (max=2) hot-swaps versions" },
        { label: "4. Signature Guard", detail: "Incompatible version returns HTTP 409" },
      ],
    },
    reference: {
      hfTitle: "Signature-Aware Serving (MLflow + Ray Serve) & Enterprise Hub Cookbook",
      hfUrl: "https://huggingface.co/learn/cookbook/en/mlflow_ray_serve",
      cardlets: [
        "MLflow + Ray Serve (`mlflow_ray_serve`): Dynamically converts `model_info.signature` into FastAPI `InputModel` / `OutputModel` Pydantic schemas via `schema_to_pydantic()`—zero per-model REST boilerplate.",
        "Multiplexing & Compatibility Guard: `@serve.multiplexed(max_num_models_per_replica=2)` loads model versions just-in-time from `serve_multiplexed_model_id` headers with LRU eviction, raising HTTP `409 Conflict` if a version breaks the pinned API signature.",
        "Enterprise Hub Cookbook: Covers (1) HF JupyterLab Spaces with dynamic GPUs (`H100`, `4xA10G`) + SSH/VS Code Dev Mode, (2) Serverless Inference API vs. Dedicated Inference Endpoints, (3) Argilla Spaces annotation, (4) Private Gradio MVPs with Resource Groups."
      ],
      codeSnippet: `@serve.deployment
@serve.ingress(app)
class DynamicallyDefinedDeployment:
    @serve.multiplexed(max_num_models_per_replica=2)
    async def get_model(self, version: str):
        model = mlflow.pyfunc.load_model(f"models:/{self.MODEL_NAME}/{version}")
        if model.metadata.get_model_info().signature != default_signature:
            raise ValueError("Incompatible signature")
        return model`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.5 Unit 6 Quiz
  // =========================================================================
  {
    id: "cb-6-5-quiz",
    courseId: "ai-cookbook",
    chapterNumber: 6,
    unitCode: "6.5",
    unitTitle: "Unit 6 Evaluation & MLOps Quiz",
    hook: "Test your LLM-as-a-Judge, RAG eval, TGI, and MLflow serving knowledge.",
    intuition: "Verify judge calibration tricks, synthetic QA filtering, OpenAI-to-TGI migration, and signature guards.",
    builder: "Complete all 5 questions on Cookbook Evaluation & MLOps.",
    stage: {
      kind: "quiz-preview",
      question: "Which prompt change boosted LLM-as-a-Judge correlation with human raters from 0.567 to 0.843?",
      options: [
        { text: "Using a 1–4 integer rubric and placing Evaluation rationale before Total rating", correct: true },
        { text: "Expanding the rating scale to 0–1000 floats with no rationale", correct: false },
        { text: "Removing the question from the judge prompt", correct: false },
      ],
      explanation: "LLMs grade poorly on wide continuous ranges; small integer rubrics + rationale-first ordering dramatically improve alignment.",
    },
    reference: {
      hfTitle: "Unit 6 Checkpoint Quiz: Evaluation, Observability & Serving",
      hfUrl: "https://huggingface.co/learn/cookbook/en/llm_judge",
      cardlets: [
        "Tests LLM-judge calibration, RAG critique agents, TGI/TEI, MLflow + Ray Serve multiplexing, and Enterprise Hub tools."
      ],
      quizzes: [
        {
          id: "cb-u6-q1",
          question: "1. Why compute inter-rater agreement between two human annotators before tuning an LLM-as-a-Judge?",
          options: [
            { text: "To measure noise in the ground truth and select agreed-upon calibration examples", correct: true },
            { text: "Because Mixtral requires two separate API keys", correct: false },
            { text: "To automatically train a LoRA adapter on the scores", correct: false },
          ],
          explanation: "If human raters disagree (r=0.563 on feedbackQA), selecting agreed samples isolates true judge alignment.",
        },
        {
          id: "cb-u6-q2",
          question: "2. Which three critique filters clean synthetically generated QA pairs in the RAG Evaluation recipe?",
          options: [
            { text: "Groundedness, Relevance, and Stand-alone context independence (all >= 4/5)", correct: true },
            { text: "Token length, uppercase ratio, and punctuation count", correct: false },
            { text: "Cosine norm, Euclidean norm, and dot product", correct: false },
          ],
          explanation: "Filtering out ungrounded, irrelevant, or context-dependent ('in this guide') questions yields a trustworthy benchmark.",
        },
        {
          id: "cb-u6-q3",
          question: "3. How does the Cookbook migrate existing OpenAI SDK code to open-weight LLMs with minimal edits?",
          options: [
            { text: "Point the OpenAI client's base_url to TGI's OpenAI-compatible Messages API endpoint", correct: true },
            { text: "Rewrite the model weights in JavaScript", correct: false },
            { text: "Use ColPali to convert chat prompts into PNGs", correct: false },
          ],
          explanation: "TGI's Messages API implements the same chat completions contract so client code swaps models cleanly.",
        },
        {
          id: "cb-u6-q4",
          question: "4. In the MLflow + Ray Serve recipe, what happens if a client requests a multiplexed model version with an incompatible signature?",
          options: [
            { text: "The deployment rejects it with HTTP 409 Conflict instead of silently serving mismatched fields", correct: true },
            { text: "Ray Serve deletes the MLflow registry", correct: false },
            { text: "The signature mutates silently at runtime for every user", correct: false },
          ],
          explanation: "Checking the version's signature against the default pinned signature protects downstream API consumers.",
        },
        {
          id: "cb-u6-q5",
          question: "5. What advantage do Hugging Face JupyterLab Spaces offer over free Colab notebooks in the Enterprise Hub Cookbook?",
          options: [
            { text: "Persistent storage (/data), on-the-fly CPU/GPU switching (up to H100s), Resource Group access control, and SSH/IDE Dev Mode", correct: true },
            { text: "They only run Python 2.7 without Docker", correct: false },
            { text: "They forbid installing packages via requirements.txt", correct: false },
          ],
          explanation: "JupyterLab Spaces give teams stable GPUs, persistent disks, team access controls, and direct VS Code SSH connections.",
        },
      ],
    },
  },
];
