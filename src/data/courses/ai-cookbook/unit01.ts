import type { LearningCard } from "../../../types/curriculum";

export const COOKBOOK_UNIT_01_CARDS: LearningCard[] = [
  // =========================================================================
  // 1.1 Simple RAG with Zephyr, LangChain & FAISS
  // =========================================================================
  {
    id: "cb-1-1-simple-rag",
    courseId: "ai-cookbook",
    chapterNumber: 1,
    unitCode: "1.1",
    unitTitle: "Simple RAG with Zephyr & LangChain",
    hook: "Why ground an open LLM with retrieval instead of retraining weights?",
    intuition: "RAG retrieves live docs into the prompt, avoiding model drift and stale training data.",
    builder: "Chunk GitHub issues, embed with Sentence Transformers into FAISS, and prompt zephyr-7b-beta.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Chunk Docs", detail: "RecursiveCharacterTextSplitter splits issues" },
        { label: "2. Embed & Index", detail: "FAISS stores normalized dense vectors" },
        { label: "3. Retrieve Top-k", detail: "Cosine similarity pulls relevant context" },
        { label: "4. Generate", detail: "zephyr-7b-beta answers strictly from context" },
      ],
    },
    reference: {
      hfTitle: "Simple RAG for GitHub Issues using Hugging Face Zephyr & LangChain",
      hfUrl: "https://huggingface.co/learn/cookbook/en/rag_zephyr_langchain",
      cardlets: [
        "Why RAG Beats Repeated Fine-Tuning: Updating a small embedding index for proprietary or fast-changing data (like GitHub issues) is fast, cheap, and avoids 'model shift' from repeated LLM fine-tuning.",
        "Model Swappability: Decoupling the retriever index from the reader LLM lets you upgrade `HuggingFaceH4/zephyr-7b-beta` to newer or smaller distilled checkpoints without re-indexing.",
        "Core Stack: `RecursiveCharacterTextSplitter` -> `HuggingFaceEmbeddings` -> `FAISS` vector store -> LangChain prompt template grounded on retrieved context.",
        "Also in Cookbook: LlamaIndex RAG 'Librarian' over ebooks, plus Gemma RAG recipes backed by Elasticsearch and MongoDB Atlas."
      ],
      codeSnippet: `from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import FAISS
from langchain_community.embeddings import HuggingFaceEmbeddings

docs = RecursiveCharacterTextSplitter(chunk_size=512, chunk_overlap=50).split_documents(raw_docs)
embeddings = HuggingFaceEmbeddings(model_name="BAAI/bge-base-en-v1.5")
vectordb = FAISS.from_documents(docs, embeddings)
retriever = vectordb.as_retriever(search_type="similarity", search_kwargs={"k": 4})`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.2 Advanced RAG: Token Chunking, Cosine FAISS & ColBERT Reranking
  // =========================================================================
  {
    id: "cb-1-2-advanced-rag",
    courseId: "ai-cookbook",
    chapterNumber: 1,
    unitCode: "1.2",
    unitTitle: "Advanced RAG: Token Chunking & Reranking",
    hook: "Character chunking silently truncates context—and bi-encoders miss fine token matches.",
    intuition: "Chunk by embedder token limits, normalize for cosine search, and rerank top-30 with ColBERTv2.",
    builder: "Use from_huggingface_tokenizer(gte-small, 512), DistanceStrategy.COSINE, and RAGatouille reranker.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Naive RAG Retrieval",
      leftSubtitle: "Char splitting (truncates >512 tokens) · single bi-encoder top-k",
      rightTitle: "Advanced RAG Pipeline",
      rightSubtitle: "Token-aware chunks · normalized cosine FAISS · ColBERTv2 rerank",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "Advanced RAG on Hugging Face Documentation using LangChain",
      hfUrl: "https://huggingface.co/learn/cookbook/en/advanced_rag",
      cardlets: [
        "Token-Aligned Splitting: `thenlper/gte-small` truncates past `max_seq_length = 512` tokens. Measuring chunks with `RecursiveCharacterTextSplitter.from_huggingface_tokenizer` + Markdown header separators prevents silent truncation.",
        "Cosine Distance & Normalization: Set `encode_kwargs={'normalize_embeddings': True}` and `DistanceStrategy.COSINE` in FAISS so long documents don't bias dot-product magnitude; inspect clusters with PaCMAP 2D projection.",
        "Avoiding Lost-in-the-Middle: Retrieve a wide candidate pool (`num_retrieved_docs=30`), then rerank down to `top_k=7` instead of stuffing 16k tokens into the reader LLM.",
        "Cross-Encoder / Late-Interaction Reranking: `RAGPretrainedModel.from_pretrained('colbert-ir/colbertv2.0')` scores fine-grained query-document token interactions to boost precision."
      ],
      codeSnippet: `from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import FAISS
from langchain_community.vectorstores.utils import DistanceStrategy
from ragatouille import RAGPretrainedModel
from transformers import AutoTokenizer

splitter = RecursiveCharacterTextSplitter.from_huggingface_tokenizer(
    AutoTokenizer.from_pretrained("thenlper/gte-small"), chunk_size=512, chunk_overlap=51
)
reranker = RAGPretrainedModel.from_pretrained("colbert-ir/colbertv2.0")
docs = vectordb.similarity_search(query, k=30)
top_docs = reranker.rerank(query, [d.page_content for d in docs], k=7)`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.3 Unstructured Data, Semantic Caching & Knowledge-Graph RAG
  // =========================================================================
  {
    id: "cb-1-3-rag-patterns",
    courseId: "ai-cookbook",
    chapterNumber: 1,
    unitCode: "1.3",
    unitTitle: "Unstructured Docs, Caching & Graph RAG",
    hook: "Don't re-run your 70B reader LLM on semantically identical user questions.",
    intuition: "Add semantic caching for speed, unstructured parsers for messy PDFs, and graphs for multi-hop reasoning.",
    builder: "Combine Unstructured loaders, semantic cache lookup, SQL + Jina Reranker, and Knowledge Graphs.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a production RAG Cookbook pattern to inspect what it solves:",
      items: [
        { label: "Unstructured Ingestion", output: "Extracts tables, titles & metadata from raw PDFs/HTML" },
        { label: "Semantic Cache", output: "Embeds incoming query; returns cached answer if similarity > θ" },
        { label: "SQL + Jina Reranker", output: "Combines structured DB rows with Jina cross-encoder rank" },
        { label: "Knowledge Graph RAG", output: "Links entities across docs for multi-hop reasoning" },
      ],
    },
    reference: {
      hfTitle: "Unstructured RAG, Semantic Cache, SQL+Jina & Knowledge Graphs",
      hfUrl: "https://huggingface.co/learn/cookbook/en/rag_with_unstructured_data",
      cardlets: [
        "Custom Unstructured Data (`rag_with_unstructured_data`): Parses real-world PDFs/HTML into typed elements with metadata, enabling hybrid keyword + vector retrieval and `return_source_documents=True`.",
        "Semantic Caching: Caches `(query_embedding, response)` pairs in a vector index; repeated paraphrases hit cache in milliseconds without calling the LLM.",
        "RAG Backed by SQL & Jina Reranker: Queries relational databases alongside unstructured text and applies Jina's neural reranker before synthesis.",
        "Knowledge-Graph & Medical Reasoning (`HuatuoGPT-o1`): Connects entity triples so multi-hop queries traverse relationships rather than relying purely on isolated chunk similarity."
      ],
      codeSnippet: `# Semantic Cache pattern before invoking the RAG Reader LLM
def query_with_semantic_cache(query: str, cache_index, threshold: float = 0.92):
    hits = cache_index.similarity_search_with_relevance_scores(query, k=1)
    if hits and hits[0][1] >= threshold:
        return hits[0][0].metadata["cached_answer"]
    answer = run_full_rag_pipeline(query)
    cache_index.add_texts([query], metadatas=[{"cached_answer": answer}])
    return answer`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.4 Vector Databases: Milvus, Qdrant Code Search & Hub DuckDB
  // =========================================================================
  {
    id: "cb-1-4-vector-search",
    courseId: "ai-cookbook",
    chapterNumber: 1,
    unitCode: "1.4",
    unitTitle: "Vector Search: Milvus, Qdrant & DuckDB",
    hook: "Search millions of code snippets or Hub Parquet rows without heavy infra.",
    intuition: "Fuse text and code embeddings in Qdrant or query Hub Parquet embeddings directly with DuckDB.",
    builder: "Use Qdrant Prefetch + RRF fusion for code search, or DuckDB array_cosine_distance on hf://datasets/.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Qdrant Dual-Vector Code Search",
      leftSubtitle: "all-MiniLM-L6-v2 (text) + jina-v2-base-code fused via RRF",
      rightTitle: "DuckDB + Hub Parquet Backend",
      rightSubtitle: "Zero-server SQL vector search over hf://datasets/*.parquet",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "Milvus RAG, Qdrant Dual-Embedding Code Search & DuckDB Hub Search",
      hfUrl: "https://huggingface.co/learn/cookbook/en/code_search",
      cardlets: [
        "Code Search with Qdrant (`code_search`): Splits codebases via LSP/AST into structs and functions, converts identifiers with `inflection` for `all-MiniLM-L6-v2` (`text` vector, 384-dim), and embeds raw code with `jinaai/jina-embeddings-v2-base-code` (`code` vector, 768-dim).",
        "Reciprocal Rank Fusion (RRF): Qdrant `Prefetch` queries both `text` and `code` spaces and merges results with `models.Fusion.RRF`, plus `query_points_groups(group_by='context.module')`.",
        "Hub as Vector Backend (`vector_search_with_hub_as_backend`): DuckDB runs `array_cosine_distance` directly on `hf://datasets/<repo>/**/*.parquet` (<100k rows) or builds a local `vss` HNSW index for sub-second search.",
        "Milvus & Elasticsearch: Dedicated Cookbook recipes demonstrate scaling open-source RAG with Milvus vector collections and Elasticsearch semantic reranking."
      ],
      codeSnippet: `from qdrant_client import QdrantClient, models

# Fuse natural-language and code embeddings in Qdrant using RRF
hits = client.query_points(
    collection_name="qdrant-sources",
    prefetch=[
        models.Prefetch(query=next(nlp_model.query_embed(query)).tolist(), using="text", limit=5),
        models.Prefetch(query=next(code_model.query_embed(query)).tolist(), using="code", limit=5),
    ],
    query=models.FusionQuery(fusion=models.Fusion.RRF),
).points`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.5 Unit 1 Quiz
  // =========================================================================
  {
    id: "cb-1-5-quiz",
    courseId: "ai-cookbook",
    chapterNumber: 1,
    unitCode: "1.5",
    unitTitle: "Unit 1 RAG & Search Quiz",
    hook: "Test your RAG chunking, cosine search, reranking, and vector DB skills.",
    intuition: "Verify why token-aware splitting, ColBERT reranking, and RRF fusion improve retrieval accuracy.",
    builder: "Complete all 5 questions on Cookbook RAG & Search recipes.",
    stage: {
      kind: "quiz-preview",
      question: "Why does Advanced RAG switch RecursiveCharacterTextSplitter to count tokens via the embedding model's tokenizer?",
      options: [
        { text: "To ensure chunks never exceed the embedder's max_seq_length and get silently truncated", correct: true },
        { text: "To double the character count of every document", correct: false },
        { text: "Because FAISS only indexes integer tokens, not float vectors", correct: false },
      ],
      explanation: "Models like thenlper/gte-small truncate inputs past 512 tokens; counting tokens prevents losing the tail of long character chunks.",
    },
    reference: {
      hfTitle: "Unit 1 Checkpoint Quiz: RAG & Semantic Search Recipes",
      hfUrl: "https://huggingface.co/learn/cookbook/en/advanced_rag",
      cardlets: [
        "Tests token-aware chunking, cosine normalization, ColBERT reranking, Qdrant RRF, and DuckDB Hub vector search."
      ],
      quizzes: [
        {
          id: "cb-u1-q1",
          question: "1. Why pair normalize_embeddings=True with DistanceStrategy.COSINE in FAISS?",
          options: [
            { text: "So similarity depends only on vector direction rather than document length or magnitude", correct: true },
            { text: "To compress float32 embeddings into 1-bit integers", correct: false },
            { text: "Because Zephyr-7B requires unit-norm text strings", correct: false },
          ],
          explanation: "Normalizing embeddings rescales vectors to unit norm so cosine similarity avoids bias toward longer chunks.",
        },
        {
          id: "cb-u1-q2",
          question: "2. Why retrieve 30 documents first and rerank down to 7 with ColBERTv2 instead of passing all 30 to the LLM?",
          options: [
            { text: "Cross/late-interaction reranking boosts precision while avoiding 'lost-in-the-middle' context drowning", correct: true },
            { text: "ColBERTv2 translates documents into SQL queries", correct: false },
            { text: "FAISS cannot return fewer than 30 documents", correct: false },
          ],
          explanation: "Feeding 16k+ tokens dilutes attention in the reader LLM; reranking concentrates only the sharpest snippets.",
        },
        {
          id: "cb-u1-q3",
          question: "3. In Qdrant Code Search, why use Reciprocal Rank Fusion (RRF) over both all-MiniLM-L6-v2 and jina-embeddings-v2-base-code?",
          options: [
            { text: "Scores from different embedding models are not directly comparable, so rank-based fusion combines both signals cleanly", correct: true },
            { text: "RRF compiles Rust source code into WebAssembly", correct: false },
            { text: "To avoid storing payload metadata in Qdrant", correct: false },
          ],
          explanation: "Text embeddings match docstrings/signatures while code embeddings match syntax; RRF merges their rankings without score calibration.",
        },
        {
          id: "cb-u1-q4",
          question: "4. How can DuckDB run vector search directly against a Hugging Face Hub dataset without a separate vector database server?",
          options: [
            { text: "By querying hf://datasets/<repo>/**/*.parquet with array_cosine_distance() (and optional local vss index)", correct: true },
            { text: "By converting Parquet files into PNG images for ColPali", correct: false },
            { text: "By fine-tuning T5 on every query", correct: false },
          ],
          explanation: "DuckDB reads Hub Parquet files natively over hf:// URLs and accelerates local >100k-row search using the vss extension.",
        },
        {
          id: "cb-u1-q5",
          question: "5. What problem does semantic caching solve in a production RAG system?",
          options: [
            { text: "Serves cached responses for semantically equivalent queries without paying repeated LLM generation latency", correct: true },
            { text: "Splits Markdown headers automatically", correct: false },
            { text: "Replaces the embedding model with a regex parser", correct: false },
          ],
          explanation: "Checking vector similarity against prior queries skips expensive reader LLM calls when a user asks an equivalent question.",
        },
      ],
    },
  },
];
