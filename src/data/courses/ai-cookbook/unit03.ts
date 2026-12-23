import type { LearningCard } from "../../../types/curriculum";

export const COOKBOOK_UNIT_03_CARDS: LearningCard[] = [
  // =========================================================================
  // 3.1 Tool-Calling Agents with smolagents
  // =========================================================================
  {
    id: "cb-3-1-smolagents-tools",
    courseId: "ai-cookbook",
    chapterNumber: 3,
    unitCode: "3.1",
    unitTitle: "Tool-Calling Superpowers with smolagents",
    hook: "Give an LLM web search, image generation, and Python in five lines.",
    intuition: "smolagents lets CodeAgent write Python actions directly or ToolCallingAgent emit JSON tool calls.",
    builder: "Initialize CodeAgent(tools=[...], model=InferenceClientModel(...)), load Hub tools, and debug code.",
    stage: {
      kind: "compare-pair",
      leftTitle: "CodeAgent (Python Actions)",
      leftSubtitle: "Writes executable Python · ideal for parallel calls & debugging",
      rightTitle: "ToolCallingAgent (JSON Actions)",
      rightSubtitle: "Emits structured JSON · ideal for sequential single-tool steps",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "Build an Agent with Tool-Calling Superpowers using smolagents",
      hfUrl: "https://huggingface.co/learn/cookbook/en/agents",
      cardlets: [
        "Three Showcase Use Cases: (1) Multimodal web-browsing assistant (`DuckDuckGoSearchTool` + `load_tool('m-ric/text-to-image')` calling `FLUX.1-schnell`), (2) Iterative RAG retriever agent, (3) Autonomous Python bug fixer using `CodeAgent`'s built-in Python interpreter.",
        "CodeAgent vs. ToolCallingAgent: `CodeAgent` expresses actions as real Python snippets (great for loops, math, parallel calls, and self-debugging); `ToolCallingAgent` uses classic JSON tool-call payloads.",
        "Sharing Tools on the Hub: Subclass `smolagents.Tool` (define `name`, `description`, `inputs`, `output_type`, `forward()`), push via `tool.push_to_hub('user/tool')`, and reuse with `load_tool(..., trust_remote_code=True)`.",
        "Model Backend: `InferenceClientModel('Qwen/Qwen2.5-72B-Instruct')` connects straight to Hugging Face Inference Providers."
      ],
      codeSnippet: `from smolagents import load_tool, CodeAgent, InferenceClientModel, DuckDuckGoSearchTool

image_gen_tool = load_tool("m-ric/text-to-image", trust_remote_code=True)
search_tool = DuckDuckGoSearchTool()
model = InferenceClientModel("Qwen/Qwen2.5-72B-Instruct")

agent = CodeAgent(tools=[image_gen_tool, search_tool], model=model)
result = agent.run("Generate a photo of the car James Bond drove in the latest movie.")`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.2 Agentic RAG: Dynamic Query Reformulation & Source Filtering
  // =========================================================================
  {
    id: "cb-3-2-agentic-rag",
    courseId: "ai-cookbook",
    chapterNumber: 3,
    unitCode: "3.2",
    unitTitle: "Agentic RAG & Query Reformulation",
    hook: "Standard RAG tries one query and gives up—an agent retries smarter.",
    intuition: "Expose FAISS retrieval as a Tool so the agent filters sources and reformulates failed queries.",
    builder: "Subclass smolagents.Tool around VectorStore with query, source filter, and number_of_documents.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Pick Source", detail: "Agent filters e.g. ['transformers', 'peft']" },
        { label: "2. Query FAISS", detail: "Runs RetrieverTool(query, source, k=7)" },
        { label: "3. Critique Hits", detail: "Empty or off-topic? Drop filter & rephrase" },
        { label: "4. Synthesize", detail: "Returns grounded answer with verified docs" },
      ],
    },
    reference: {
      hfTitle: "Agentic RAG — Dynamic Query Reformulation & Source Selection",
      hfUrl: "https://huggingface.co/learn/cookbook/en/agents",
      cardlets: [
        "Why Standard RAG Fails: Single-shot retrieval uses the user's raw question verbatim (poor semantic match for affirmative docs) and cannot recover if an initial metadata filter returns zero documents.",
        "Custom `RetrieverTool(Tool)`: Wraps a LangChain FAISS `VectorStore` with typed `inputs` (`query`, `source` metadata filter across HF package docs, `number_of_documents` capped <10).",
        "Self-Query & Iteration: When `['transformers', 'blog']` yields insufficient snippets for 'LoRA finetuning script', the agent automatically drops the source filter, rewrites the query in affirmative form, and searches again.",
        "Generalizing RAG: Giving an agent control over retriever parameters subsumes query expansion, self-querying, and multi-step retrieval in one clean loop."
      ],
      codeSnippet: `from smolagents import Tool, ToolCallingAgent, InferenceClientModel

class RetrieverTool(Tool):
    name = "retriever"
    description = "Retrieves docs closest to an affirmative query."
    inputs = {
        "query": {"type": "string", "description": "Affirmative search phrase"},
        "source": {"type": "string", "description": "Optional doc source filter"},
    }
    output_type = "string"
    def __init__(self, vectordb, **kwargs):
        super().__init__(**kwargs)
        self.vectordb = vectordb
    def forward(self, query: str, source: str = None) -> str:
        docs = self.vectordb.similarity_search(query, filter={"source": [source]} if source else None, k=7)
        return "\\n===Doc===\\n".join(d.page_content for d in docs) or "No hits; broaden query."`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.3 Text-to-SQL & Data Analyst Agents
  // =========================================================================
  {
    id: "cb-3-3-sql-analyst",
    courseId: "ai-cookbook",
    chapterNumber: 3,
    unitCode: "3.3",
    unitTitle: "Text-to-SQL & Data Analyst Agents",
    hook: "Let your agent inspect schemas, fix broken SQL, and plot DataFrames.",
    intuition: "Observe-act loops turn database errors into instant self-corrections and automated chart analysis.",
    builder: "Wrap SQL execution and pandas/seaborn inside CodeAgent tools so exceptions trigger automatic retries.",
    stage: {
      kind: "task-picker",
      prompt: "Tap an analytical agent capability from the Cookbook:",
      items: [
        { label: "Schema Discovery", output: "Inspects table columns before writing SELECT queries" },
        { label: "SQL Self-Correction", output: "Reads DB traceback -> fixes syntax/join -> re-runs" },
        { label: "Data Analyst Agent", output: "Runs pandas groupby, stats & matplotlib charts in code" },
        { label: "Order-Delivery Micro-Agents", output: "MongoDB + smolagents coordinate inventory & routing" },
      ],
    },
    reference: {
      hfTitle: "Text-to-SQL with Error Correction, Data Analyst & MongoDB Micro-Agents",
      hfUrl: "https://huggingface.co/learn/cookbook/en/agents",
      cardlets: [
        "Agent for Text-to-SQL with Automatic Error Correction: Instead of failing on a hallucinated column name, the agent executes SQL against SQLite/SQLAlchemy, reads the error message in its observation, inspects `PRAGMA table_info`, and fixes the query.",
        "Data Analyst Agent: Equips `CodeAgent` with `additional_authorized_imports=['pandas', 'numpy', 'matplotlib', 'seaborn']` to clean CSVs, compute correlations, and save insight plots.",
        "MongoDB + SmolAgents Multi-Micro Agents: Decomposes an order-delivery workflow into focused micro-agents querying live MongoDB collections.",
        "Safety Practice: Always run SQL agents against read-only credentials or sandboxed tables and restrict `additional_authorized_imports` explicitly."
      ],
      codeSnippet: `from smolagents import CodeAgent, InferenceClientModel, tool
import sqlite3

@tool
def sql_engine(query: str) -> str:
    """Execute a read-only SQL query and return rows or error traceback."""
    try:
        return str(conn.execute(query).fetchall())
    except Exception as e:
        return f"SQL Error: {e}"  # Agent reads error and self-corrects!

agent = CodeAgent(tools=[sql_engine], model=InferenceClientModel("Qwen/Qwen2.5-72B-Instruct"))`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.4 Multi-Agent Hierarchies & Multi-Agent RAG
  // =========================================================================
  {
    id: "cb-3-4-multiagent-rag",
    courseId: "ai-cookbook",
    chapterNumber: 3,
    unitCode: "3.4",
    unitTitle: "Multi-Agent Hierarchies & Multi-Agent RAG",
    hook: "One generalist agent forgets—specialist ManagedAgents divide and conquer.",
    intuition: "A central CodeAgent manager delegates web search, dual-KB retrieval, and image generation to specialists.",
    builder: "Wrap specialist ToolCallingAgents as ManagedAgents and pass them via managed_agents=[...] to the orchestrator.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "Manager (CodeAgent)", detail: "Plans & synthesizes across specialists" },
        { label: "Web Search Agent", detail: "DuckDuckGoSearchTool + VisitWebpageTool" },
        { label: "Retriever Agent", detail: "HF Docs FAISS + PEFT GitHub Issues" },
        { label: "Image Gen Agent", detail: "Prompt enhancer + text-to-image tool" },
      ],
    },
    reference: {
      hfTitle: "Multi-Agent Hierarchy & Multi-Agent RAG System",
      hfUrl: "https://huggingface.co/learn/cookbook/multiagent_rag_system",
      cardlets: [
        "Why Multi-Agent Hierarchies: Isolating each specialist's system prompt, memory, and tools prevents context bloat and lets you pair `ToolCallingAgent` for web browsing with `CodeAgent` for orchestration.",
        "Multi-Agent RAG Architecture: (1) `web_agent` (`DuckDuckGoSearchTool` + `VisitWebpageTool`), (2) `retriever_agent` (HF docs FAISS + PEFT GitHub issues retriever), (3) `image_gen_agent`, all coordinated by a central Manager `CodeAgent`.",
        "`ManagedAgent` Pattern: Wrap each sub-agent with a clear `name` and `description` explaining what arguments to pass, so the manager calls them just like Python functions.",
        "Model Mixing: Different sub-agents can even use different `InferenceClientModel` checkpoints suited to cost vs. reasoning."
      ],
      codeSnippet: `from smolagents import CodeAgent, ToolCallingAgent, ManagedAgent, DuckDuckGoSearchTool, VisitWebpageTool

web_agent = ToolCallingAgent(
    tools=[DuckDuckGoSearchTool(), VisitWebpageTool()],
    model=model,
)
managed_web = ManagedAgent(
    agent=web_agent,
    name="search_agent",
    description="Runs web searches for you. Give it your query as an argument.",
)
manager = CodeAgent(tools=[], model=model, managed_agents=[managed_web, managed_retriever])`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.5 Post-Training Multi-Turn Agents with GRPO on OpenEnv
  // =========================================================================
  {
    id: "cb-3-5-openenv-agent-rl",
    courseId: "ai-cookbook",
    chapterNumber: 3,
    unitCode: "3.5",
    unitTitle: "Multi-Turn Agent RL on OpenEnv",
    hook: "Can you RL-train a multi-turn agent to play Wordle without human labels?",
    intuition: "Run multi-turn rollouts inside OpenEnv sandboxes and score full trajectories with GRPO.",
    builder: "Combine TRL GRPOTrainer with OpenEnv interactive episodes on Hugging Face Jobs.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. OpenEnv Reset", detail: "Spawn Wordle episode & secret target" },
        { label: "2. Multi-Turn Rollout", detail: "Model guesses -> reads letter feedback" },
        { label: "3. Trajectory Reward", detail: "Score win, turns used & valid format" },
        { label: "4. GRPO Update", detail: "Update weights via HF Jobs GPU run" },
      ],
    },
    reference: {
      hfTitle: "Train a Multi-Turn Wordle Agent with GRPO on OpenEnv using HF Jobs",
      hfUrl: "https://huggingface.co/learn/cookbook/index",
      cardlets: [
        "From Prompted Agents to Learned Agents: Instead of relying purely on prompt engineering, online RL post-training lets open models learn multi-turn exploration and error recovery from environment feedback.",
        "OpenEnv + TRL GRPO: The agent plays full multi-turn Wordle games inside an OpenEnv environment, observing letter feedback (`green`/`yellow`/`gray`) across turns before receiving trajectory rewards.",
        "Verifiable Outcome Rewards: Rewards combine valid word/format compliance, partial information gain, and solving in fewer turns—requiring zero human preference labels.",
        "Managed Compute via HF Jobs: Launch reproducible `SMOKE=1` or full training runs remotely on Hugging Face Jobs GPUs directly from the notebook/CLI."
      ],
      codeSnippet: `# Multi-turn agent RL loop concept with OpenEnv + TRL GRPO
def wordle_rollout_reward(completions, env_feedback_history, **kwargs):
    # Reward valid 5-letter guesses, letter information gain, and fewer turns to win
    return [score_trajectory(traj, hist) for traj, hist in zip(completions, env_feedback_history)]`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.6 Unit 3 Quiz
  // =========================================================================
  {
    id: "cb-3-6-quiz",
    courseId: "ai-cookbook",
    chapterNumber: 3,
    unitCode: "3.6",
    unitTitle: "Unit 3 Agents Recipes Quiz",
    hook: "Test your smolagents, Agentic RAG, Text-to-SQL, and multi-agent skills.",
    intuition: "Verify when to choose CodeAgent vs ToolCallingAgent and how ManagedAgents compose.",
    builder: "Complete all 5 questions on Cookbook agent recipes.",
    stage: {
      kind: "quiz-preview",
      question: "When does the Multi-Agent RAG recipe recommend ToolCallingAgent over CodeAgent?",
      options: [
        { text: "For simple sequential single-action tool chains like web search + visiting pages", correct: true },
        { text: "Whenever writing complex parallel loops and debugging Python tracebacks", correct: false },
        { text: "Only when no tools are attached to the agent", correct: false },
      ],
      explanation: "ToolCallingAgent emits simple JSON actions cleanly for sequential web steps, while CodeAgent shines on multi-tool/parallel logic.",
    },
    reference: {
      hfTitle: "Unit 3 Checkpoint Quiz: AI Agents & Multi-Agent Recipes",
      hfUrl: "https://huggingface.co/learn/cookbook/multiagent_rag_system",
      cardlets: [
        "Tests CodeAgent vs ToolCallingAgent, Agentic RAG RetrieverTool, SQL self-correction, ManagedAgent, and OpenEnv GRPO."
      ],
      quizzes: [
        {
          id: "cb-u3-q1",
          question: "1. How does Agentic RAG recover when a source-filtered FAISS query returns zero relevant chunks?",
          options: [
            { text: "The agent inspects the empty result, drops or widens the source filter, and reformulates the query", correct: true },
            { text: "It immediately crashes with an empty list exception", correct: false },
            { text: "It retrains the FAISS embeddings from scratch", correct: false },
          ],
          explanation: "Giving the agent control over the RetrieverTool parameters enables iterative query refinement and filter relaxation.",
        },
        {
          id: "cb-u3-q2",
          question: "2. Why does the Text-to-SQL agent recipe return SQL exception messages to the agent instead of raising?",
          options: [
            { text: "So the agent observes the exact schema/syntax error and repairs its next SQL query automatically", correct: true },
            { text: "To hide bugs from the database server", correct: false },
            { text: "Because Python cannot catch sqlite3 errors", correct: false },
          ],
          explanation: "Returning traceback feedback as a tool observation lets the LLM self-correct column names and syntax in the next step.",
        },
        {
          id: "cb-u3-q3",
          question: "3. What is the role of ManagedAgent in smolagents multi-agent hierarchies?",
          options: [
            { text: "Wraps a specialist sub-agent with a name and description so a manager agent can delegate tasks to it", correct: true },
            { text: "Compiles Python functions into CUDA kernels", correct: false },
            { text: "Replaces the need for any LLM model", correct: false },
          ],
          explanation: "ManagedAgent exposes each specialist (e.g., search_agent, retriever_agent) as a callable sub-agent to the central manager.",
        },
        {
          id: "cb-u3-q4",
          question: "4. How can you publish and reuse a custom smolagents Tool across projects?",
          options: [
            { text: "Call tool.push_to_hub(repo_id) and load it elsewhere with load_tool(repo_id, trust_remote_code=True)", correct: true },
            { text: "Paste the weights into a JPEG image", correct: false },
            { text: "Tools can only exist inside a single Jupyter notebook cell", correct: false },
          ],
          explanation: "smolagents natively pushes and loads self-contained Tool definitions via the Hugging Face Hub.",
        },
        {
          id: "cb-u3-q5",
          question: "5. What does the OpenEnv Wordle recipe demonstrate?",
          options: [
            { text: "Post-training a multi-turn agent with GRPO reinforcement learning using environment feedback on HF Jobs", correct: true },
            { text: "Fine-tuning Stable Diffusion for 3D meshes", correct: false },
            { text: "Running DuckDB SQL queries over Parquet embeddings", correct: false },
          ],
          explanation: "OpenEnv provides interactive multi-turn episodes whose trajectory rewards optimize open models via GRPO.",
        },
      ],
    },
  },
];
