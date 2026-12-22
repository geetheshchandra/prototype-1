import type { LearningCard } from "../../../types/curriculum";

export const AGENTS_UNIT_02_CARDS: LearningCard[] = [
  // =========================================================================
  // 2.0 Introduction to Agentic Frameworks
  // =========================================================================
  {
    id: "agents-2-0-frameworks-intro",
    courseId: "agents-course",
    chapterNumber: 2,
    unitCode: "2.0",
    unitTitle: "When to Use an Agentic Framework",
    hook: "Do you even need an agent framework for your LLM app?",
    intuition: "Use plain code for fixed prompt chains; use frameworks when dynamic tools and state grow.",
    builder: "Frameworks supply the LLM wrapper, tool registry, synced parser, memory, and retry loops.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Plain Code / Fixed Workflows",
      leftSubtitle: "Full control · zero abstractions · ideal for simple prompt chains",
      rightTitle: "Agentic Frameworks",
      rightSubtitle: "Tool parsing · memory · retries · multi-agent orchestration",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "2.0 Introduction to Agentic Frameworks",
      hfUrl: "https://huggingface.co/learn/agents-course/unit2/introduction",
      cardlets: [
        "When NOT to Use a Framework: Predefined workflows and simple prompt chains are often best written in plain Python—giving full control and zero hidden abstractions.",
        "When Frameworks Pay Off: Once an LLM dynamically calls functions, maintains multi-step memory, or coordinates multiple agents, frameworks solve 6 recurring problems: (1) LLM engine abstraction, (2) Tool registry, (3) Output parser for tool calls, (4) System prompt synced with the parser, (5) Memory system, and (6) Error logging & retry mechanisms.",
        "Unit 2's Three Frameworks Side-by-Side: `smolagents` (code-first simplicity by Hugging Face), `LlamaIndex` (data-indexed RAG + event-driven async workflows), and `LangGraph` (stateful directed graph orchestration by LangChain)."
      ],
      table: {
        headers: ["Framework", "Core Paradigm", "Best Strength"],
        rows: [
          ["smolagents", "Code-first (~1,000 LoC)", "CodeAgent Python actions, Hub/Space/MCP tool sharing, rapid prototyping"],
          ["LlamaIndex", "Data-centric + Event Workflows", "VectorStoreIndex/QueryEngine, LlamaHub, async @step event workflows"],
          ["LangGraph", "Stateful Directed Graph", "Fine-grained control flow, conditional edges, reducers & human-in-the-loop"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.1a smolagents: CodeAgent vs ToolCallingAgent
  // =========================================================================
  {
    id: "agents-2-1a-smolagents-agents",
    courseId: "agents-course",
    chapterNumber: 2,
    unitCode: "2.1a",
    unitTitle: "smolagents: CodeAgent vs ToolCallingAgent",
    hook: "Why write JSON tool blobs when an LLM already speaks Python?",
    intuition: "CodeAgent executes LLM-written Python directly, cutting steps and handling complex objects.",
    builder: "MultiStepAgent loops SystemPromptStep, TaskStep, and ActionStep with sandboxed authorized imports.",
    stage: {
      kind: "compare-pair",
      leftTitle: "CodeAgent (Primary)",
      leftSubtitle: "Writes executable Python · loops, variables & images natively",
      rightTitle: "ToolCallingAgent (JSON)",
      rightSubtitle: "Emits JSON tool calls · simpler for constrained schemas",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "2.1 smolagents — Why Use It, CodeAgent & ToolCallingAgent",
      hfUrl: "https://huggingface.co/learn/agents-course/unit2/smolagents/code_agents",
      cardlets: [
        "Why `smolagents`: Minimal (~1,000 lines of code), lightweight abstractions, code-first design, and native HF Hub integration (`agent.push_to_hub()` / `agent.from_hub(..., trust_remote_code=True)`).",
        "Model Integrations: `TransformersModel` (local), `InferenceClientModel` (HF Serverless & providers like Together; default `Qwen/Qwen2.5-Coder-32B-Instruct`), `LiteLLMModel`, `OpenAIServerModel`, `AzureOpenAIServerModel`.",
        "Why Code Actions Win (from 'Executable Code Actions Elicit Better LLM Agents'): (1) Composability, (2) Object Management (e.g., images/dataframes), (3) Generality (loops/conditionals), (4) Natural for LLMs trained on abundant Python.",
        "Inside `MultiStepAgent.run()`: Stores `SystemPromptStep` & `TaskStep`, then loops: `write_memory_to_messages()` → Model completion → parse code/JSON → execute → log `ActionStep` → run `step_callback`.",
        "Sandboxed Security: Unsafe Python imports are blocked by default; explicitly whitelist modules via `additional_authorized_imports=['datetime']`.",
        "Observability Hook: Instrument with OpenTelemetry + `SmolagentsInstrumentor().instrument()` to stream every trace/span to Langfuse."
      ],
      codeSnippet: `from smolagents import CodeAgent, ToolCallingAgent, DuckDuckGoSearchTool, InferenceClientModel

# 1. Primary CodeAgent (executes Python snippets in sandbox)
code_agent = CodeAgent(
    tools=[DuckDuckGoSearchTool()],
    model=InferenceClientModel(),
    additional_authorized_imports=["datetime"],
)
code_agent.run("Search for the best music recommendations for a Batman party.")

# 2. ToolCallingAgent (uses provider JSON tool-calling format)
json_agent = ToolCallingAgent(
    tools=[DuckDuckGoSearchTool()],
    model=InferenceClientModel(),
)`,
      summaryOutput: "CodeAgent prints 'Executing parsed code: results = web_search(...)'; ToolCallingAgent logs 'Calling tool: web_search with arguments: {...}'",
      quizzes: [
        {
          id: "u2-smol-q1-1",
          question: "1. What is one of the primary advantages of choosing smolagents over other frameworks?",
          options: [
            { text: "It uses highly specialized configuration files and a steep learning curve", correct: false },
            { text: "It supports a code-first approach with minimal abstractions, letting agents interact directly via Python function calls", correct: true },
            { text: "It focuses solely on JSON-based actions, removing code", correct: false },
            { text: "It integrates with only a single LLM provider", correct: false },
          ],
          explanation: "`smolagents` emphasizes simplicity (~1,000 LoC) and first-class `CodeAgent` execution.",
        },
        {
          id: "u2-smol-q1-2",
          question: "2. In which scenario would you likely benefit most from using smolagents?",
          options: [
            { text: "Prototyping or experimenting quickly with agent logic, particularly when your application is relatively straightforward", correct: true },
            { text: "Building a massive enterprise system requiring dozens of rigid microservices", correct: false },
            { text: "Needing a framework that forbids local inference", correct: false },
            { text: "Requiring heavy enterprise orchestration out of the box", correct: false },
          ],
          explanation: "`smolagents` shines for lightweight solutions and rapid experimentation without complex boilerplate.",
        },
        {
          id: "u2-smol-q1-3",
          question: "3. Which statement best reflects smolagents' model integration approach?",
          options: [
            { text: "It only provides a single built-in model", correct: false },
            { text: "It requires custom connectors for every LLM", correct: false },
            { text: "It only integrates with open-source LLMs", correct: false },
            { text: "It can be used with a wide range of LLMs, offering predefined classes like TransformersModel, InferenceClientModel, and LiteLLMModel", correct: true },
          ],
          explanation: "It also includes `OpenAIServerModel` and `AzureOpenAIServerModel` for broad local and API support.",
        },
        {
          id: "u2-smol-q1-4",
          question: "4. How does smolagents handle the debate between code-based actions and JSON-based actions?",
          options: [
            { text: "It only allows JSON-based actions", correct: false },
            { text: "It focuses on code-based actions via a CodeAgent but also supports JSON-based tool calls with a ToolCallingAgent", correct: true },
            { text: "It disallows all external function calls", correct: false },
            { text: "It forces users to convert every Python snippet into JSON", correct: false },
          ],
          explanation: "`CodeAgent` is the primary recommendation, while `ToolCallingAgent` remains available for JSON tool calling.",
        },
        {
          id: "u2-smol-q1-5",
          question: "5. How does smolagents integrate with the Hugging Face Hub for added benefits?",
          options: [
            { text: "It upgrades all public models to commercial license tiers", correct: false },
            { text: "It disables local inference entirely", correct: false },
            { text: "It allows you to push and share agents or tools, making them easily discoverable and reusable by other developers", correct: true },
            { text: "It freezes agents so they can never be updated", correct: false },
          ],
          explanation: "`push_to_hub`, `from_hub`, `load_tool`, and `Tool.from_space` make agents and tools instantly shareable.",
        },
      ],
    },
  },

  // =========================================================================
  // 2.1b smolagents: Tools, Hub, Spaces & MCP
  // =========================================================================
  {
    id: "agents-2-1b-smolagents-tools",
    courseId: "agents-course",
    chapterNumber: 2,
    unitCode: "2.1b",
    unitTitle: "smolagents: Tools, Spaces & MCP",
    hook: "Turn any function, Gradio Space, or MCP server into a tool.",
    intuition: "Define tools via @tool or Tool subclasses, or import Spaces, LangChain, and MCP servers.",
    builder: "Use Tool.from_space(), Tool.from_langchain(), ToolCollection.from_mcp(), and the default toolbox.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a smolagents tool pattern to inspect how it is built or loaded:",
      items: [
        { label: "@tool Decorator", output: "Fast function wrapper with type hints & Args: docstring" },
        { label: "Tool Subclass", output: "name, description, inputs dict, output_type & forward()" },
        { label: "HF Space / Hub", output: "load_tool() or Tool.from_space('FLUX.1-schnell')" },
        { label: "LangChain & MCP", output: "Tool.from_langchain() & ToolCollection.from_mcp()" },
      ],
    },
    reference: {
      hfTitle: "2.1 Tools in smolagents — @tool, Tool Class, Spaces, LangChain & MCP",
      hfUrl: "https://huggingface.co/learn/agents-course/unit2/smolagents/tools",
      cardlets: [
        "Two Ways to Build Custom Tools: (1) `@tool` decorator on a typed Python function with an `Args:` docstring (best for simple tools), (2) Subclassing `Tool` with `name`, `description`, `inputs`, `output_type`, and `forward()` (best for stateful/complex tools).",
        "Default Toolbox: `PythonInterpreterTool`, `FinalAnswerTool`, `UserInputTool`, `DuckDuckGoSearchTool`, `GoogleSearchTool` (SerpAPI/Serper), and `VisitWebpageTool`.",
        "Sharing & Importing: Push tools via `tool.push_to_hub(...)`, load Hub tools via `load_tool('m-ric/text-to-image', trust_remote_code=True)`, wrap any Gradio Space via `Tool.from_space(...)`, reuse LangChain tools via `Tool.from_langchain(...)`, or mount any MCP server via `with ToolCollection.from_mcp(server_parameters, trust_remote_code=True) as tc:`."
      ],
      codeSnippet: `from smolagents import Tool, CodeAgent, InferenceClientModel, ToolCollection
from mcp import StdioServerParameters

class SuperheroPartyThemeTool(Tool):
    name = "superhero_party_theme_generator"
    description = "Suggests creative superhero-themed party ideas based on a category."
    inputs = {"category": {"type": "string", "description": "e.g., 'classic heroes', 'villain masquerade'"}}
    output_type = "string"

    def forward(self, category: str):
        themes = {"villain masquerade": "Gotham Rogues' Ball: A mysterious masquerade..."}
        return themes.get(category.lower(), "Try 'classic heroes' or 'villain masquerade'.")

# Import an HF Space as a tool
image_gen = Tool.from_space("black-forest-labs/FLUX.1-schnell", name="image_generator", description="Generate an image")

# Or connect an MCP server (pip install "smolagents[mcp]")
with ToolCollection.from_mcp(StdioServerParameters(command="uvx", args=["--quiet", "pubmedmcp@0.1.3"]), trust_remote_code=True) as mcps:
    agent = CodeAgent(tools=[SuperheroPartyThemeTool(), image_gen, *mcps.tools], model=InferenceClientModel())`,
      quizzes: [
        {
          id: "u2-smol-q2-1",
          question: "1. What is the key difference between creating a tool with @tool versus subclassing Tool in smolagents?",
          options: [
            { text: "@tool is mandatory for retrieval tools while Tool subclasses are only for text generation", correct: false },
            { text: "@tool is recommended for simple function-based tools, while subclasses of Tool offer more flexibility for complex functionality or custom metadata", correct: true },
            { text: "@tool only works in multi-agent systems", correct: false },
            { text: "Decorating with @tool removes the need for a docstring", correct: false },
          ],
          explanation: "`@tool` keeps simple functions concise; subclassing `Tool` supports initialization state (`__init__`) and explicit schema dictionaries.",
        },
        {
          id: "u2-smol-q2-2",
          question: "2. How does a CodeAgent handle multi-step tasks using the ReAct approach?",
          options: [
            { text: "It passes every step to a separate agent in a multi-agent team", correct: false },
            { text: "It queues all JSON actions and runs them once at the end", correct: false },
            { text: "It cycles through writing internal thoughts, generating Python code, executing the code, and logging the results until it arrives at a final answer", correct: true },
            { text: "It relies on a vision module to validate code output", correct: false },
          ],
          explanation: "`CodeAgent` executes a ReAct loop of Thought → Python code Action → Execution Observation logged in `ActionStep`.",
        },
        {
          id: "u2-smol-q2-3",
          question: "3. Which of the following is a primary advantage of sharing a tool on the Hugging Face Hub?",
          options: [
            { text: "It automatically builds a vector database for RAG", correct: false },
            { text: "It allows others to discover, reuse, and integrate your tool in their smolagents without extra setup", correct: true },
            { text: "It restricts execution to CodeAgents only", correct: false },
            { text: "It converts the tool into a vision model", correct: false },
          ],
          explanation: "Published tools can be pulled directly with `load_tool()` by anyone in the community.",
        },
        {
          id: "u2-smol-q2-4",
          question: "4. How does ToolCallingAgent differ from CodeAgent in how it executes actions?",
          options: [
            { text: "ToolCallingAgent only works inside multi-agent hierarchies", correct: false },
            { text: "ToolCallingAgent delegates all reasoning to a retrieval agent", correct: false },
            { text: "ToolCallingAgent outputs JSON instructions specifying tool calls and arguments, which get parsed and executed", correct: true },
            { text: "ToolCallingAgent stops after a single tool call", correct: false },
          ],
          explanation: "`ToolCallingAgent` emits structured JSON tool calls rather than executable Python snippets.",
        },
        {
          id: "u2-smol-q2-5",
          question: "5. What is included in the smolagents default toolbox, and why might you use it?",
          options: [
            { text: "A set of commonly-used tools such as DuckDuckGo search, PythonInterpreterTool, and a final answer tool for quick prototyping", correct: true },
            { text: "Only vision-based OCR tools", correct: false },
            { text: "Tools restricted solely to multi-agent orchestrators", correct: false },
            { text: "A managed enterprise vector database", correct: false },
          ],
          explanation: "Built-in defaults (`DuckDuckGoSearchTool`, `PythonInterpreterTool`, `FinalAnswerTool`, `VisitWebpageTool`, etc.) let you prototype immediately.",
        },
      ],
    },
  },

  // =========================================================================
  // 2.1c smolagents: Retrieval, Multi-Agent & Vision/Browser Agents
  // =========================================================================
  {
    id: "agents-2-1c-smolagents-advanced",
    courseId: "agents-course",
    chapterNumber: 2,
    unitCode: "2.1c",
    unitTitle: "smolagents: Retrieval, Multi-Agent & Vision",
    hook: "Split memories across specialist agents and give them eyes via VLMs.",
    intuition: "Manager agents delegate sub-tasks to keep context clean, while VLMs inspect static or live screenshots.",
    builder: "Use BM25Retriever tools, managed_agents=[...], planning_interval, and step_callbacks for browser screenshots.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Retrieval (BM25)", detail: "Reformulate queries & fetch top-k docs" },
        { label: "2. Manager Agent", detail: "DeepSeek-R1 plans & delegates sub-tasks" },
        { label: "3. Managed Web Agent", detail: "Isolated memory searches & scrapes URLs" },
        { label: "4. VLM Step Callback", detail: "Helium screenshots → observations_images" },
      ],
    },
    reference: {
      hfTitle: "2.1 Retrieval Agents, Multi-Agent Systems & Vision/Browser Agents",
      hfUrl: "https://huggingface.co/learn/agents-course/unit2/smolagents/multi_agent_systems",
      cardlets: [
        "Agentic RAG Strategies: Unlike single-shot RAG, retrieval agents apply Query Reformulation, Query Decomposition, Query Expansion, Cross-Encoder Reranking, Multi-Step Retrieval, Source Integration, and Result Validation.",
        "Custom Knowledge Base Tool: Wrap LangChain's `RecursiveCharacterTextSplitter` + `BM25Retriever.from_documents(docs, k=5)` inside a `smolagents.Tool` subclass (`PartyPlanningRetrieverTool`) for lexical search.",
        "Multi-Agent Hierarchy: Passing `managed_agents=[web_agent]` to a `manager_agent` (e.g., `DeepSeek-R1` with `planning_interval=5` and `final_answer_checks=[check_reasoning_and_plot]`) separates context windows—boosting accuracy while cutting input tokens and latency. Inspect hierarchies with `manager_agent.visualize()`.",
        "Vision & Browser Agents: Pass static images via `agent.run(prompt, images=images)` or capture live web screenshots dynamically via `step_callbacks=[save_screenshot]` writing `step_log.observations_images = [image.copy()]` while driving Selenium/Helium (`search_item_ctrl_f`, `go_back`, `close_popups`)."
      ],
      codeSnippet: `from smolagents import CodeAgent, GoogleSearchTool, VisitWebpageTool, InferenceClientModel

web_agent = CodeAgent(
    model=InferenceClientModel("Qwen/Qwen2.5-Coder-32B-Instruct", provider="together"),
    tools=[GoogleSearchTool(provider="serper"), VisitWebpageTool()],
    name="web_agent",
    description="Browses the web to find information",
    max_steps=10,
)

manager_agent = CodeAgent(
    model=InferenceClientModel("deepseek-ai/DeepSeek-R1", provider="together"),
    tools=[],
    managed_agents=[web_agent],
    additional_authorized_imports=["geopandas", "plotly", "pandas"],
    planning_interval=5,
    max_steps=15,
)
manager_agent.visualize()`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.2a LlamaIndex: LlamaHub, Components & RAG
  // =========================================================================
  {
    id: "agents-2-2a-llamaindex-components",
    courseId: "agents-course",
    chapterNumber: 2,
    unitCode: "2.2a",
    unitTitle: "LlamaIndex: LlamaHub & RAG Components",
    hook: "Turn private files into an agent-ready query engine in five stages.",
    intuition: "LlamaIndex chunks documents, embeds them into vector stores, and exposes QueryEngines with evaluators.",
    builder: "Chain IngestionPipeline, ChromaVectorStore, VectorStoreIndex, ResponseSynthesizer, and FaithfulnessEvaluator.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Load", detail: "SimpleDirectoryReader / LlamaParse / Hub" },
        { label: "2. Chunk & Embed", detail: "SentenceSplitter + BAAI/bge-small-en-v1.5" },
        { label: "3. Index & Store", detail: "ChromaVectorStore + VectorStoreIndex" },
        { label: "4. Query & Eval", detail: "as_query_engine() + FaithfulnessEvaluator" },
      ],
    },
    reference: {
      hfTitle: "2.2 LlamaIndex — LlamaHub, Components & RAG Pipeline",
      hfUrl: "https://huggingface.co/learn/agents-course/unit2/llama-index/components",
      cardlets: [
        "LlamaIndex Pillars: Components (prompts, models, vector DBs), Tools, Agents, and Event-Driven Async Workflows—plus LlamaParse (managed PDF parser) and LlamaHub (registry of hundreds of integrations).",
        "LlamaHub Install & Import Convention: `pip install llama-index-{component-type}-{framework-name}` (e.g., `llama-index-llms-huggingface-api`, `llama-index-embeddings-huggingface`, `llama-index-vector-stores-chroma`).",
        "Five RAG Stages: (1) Loading (`SimpleDirectoryReader` -> `Document`), (2) Indexing (`IngestionPipeline` with `SentenceSplitter` -> `Node` objects + `HuggingFaceEmbedding('BAAI/bge-small-en-v1.5')`), (3) Storing (`ChromaVectorStore`), (4) Querying (`VectorStoreIndex.from_vector_store`), (5) Evaluation & Observability.",
        "Three Index Interfaces: `as_retriever()` (returns `NodeWithScore` list), `as_query_engine(llm=llm, response_mode=...)` (single Q&A), and `as_chat_engine()` (conversational memory).",
        "ResponseSynthesizer Modes: `refine` (sequential LLM call per chunk), `compact` (default; concatenates chunks for fewer calls), `tree_summarize` (hierarchical tree summary).",
        "Built-in Evaluators & Tracing: `FaithfulnessEvaluator` (context-supported?), `AnswerRelevancyEvaluator`, `CorrectnessEvaluator`; plus Arize Phoenix LlamaTrace via `llama_index.core.set_global_handler('arize_phoenix', ...)`."
      ],
      codeSnippet: `import chromadb
from llama_index.core import VectorStoreIndex
from llama_index.core.ingestion import IngestionPipeline
from llama_index.core.node_parser import SentenceSplitter
from llama_index.embeddings.huggingface import HuggingFaceEmbedding
from llama_index.llms.huggingface_api import HuggingFaceInferenceAPI
from llama_index.vector_stores.chroma import ChromaVectorStore

db = chromadb.PersistentClient(path="./alfred_chroma_db")
vector_store = ChromaVectorStore(chroma_collection=db.get_or_create_collection("alfred"))
embed_model = HuggingFaceEmbedding(model_name="BAAI/bge-small-en-v1.5")

pipeline = IngestionPipeline(
    transformations=[SentenceSplitter(chunk_size=25, chunk_overlap=0), embed_model],
    vector_store=vector_store,
)
index = VectorStoreIndex.from_vector_store(vector_store, embed_model=embed_model)
llm = HuggingFaceInferenceAPI(model_name="Qwen/Qwen2.5-Coder-32B-Instruct")
query_engine = index.as_query_engine(llm=llm, response_mode="tree_summarize")`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.2b LlamaIndex: Tools, Agents & Event Workflows
  // =========================================================================
  {
    id: "agents-2-2b-llamaindex-agents-workflows",
    courseId: "agents-course",
    chapterNumber: 2,
    unitCode: "2.2b",
    unitTitle: "LlamaIndex: Tools, Agents & Workflows",
    hook: "Type-hinted Python Events turn async agent steps into clean state machines.",
    intuition: "Wrap QueryEngines as tools, coordinate agents in AgentWorkflow, or wire @step events.",
    builder: "Use FunctionTool, QueryEngineTool, Context(agent), and Workflow @step unions (StartEvent | LoopEvent).",
    stage: {
      kind: "task-picker",
      prompt: "Tap a LlamaIndex building block to inspect its exact role:",
      items: [
        { label: "4 Tool Types", output: "FunctionTool, QueryEngineTool, ToolSpecs (MCP), Utility Tools" },
        { label: "Agent Types", output: "FunctionAgent (tool API), ReActAgent (any LLM), Custom" },
        { label: "Multi-Agent Handoff", output: "AgentWorkflow(agents=[...], root_agent=...) + Context" },
        { label: "Custom Workflows", output: "Async @step + Event type hints + ctx.store.set/get" },
      ],
    },
    reference: {
      hfTitle: "2.2 Tools, Agents & Agentic Workflows in LlamaIndex",
      hfUrl: "https://huggingface.co/learn/agents-course/unit2/llama-index/workflows",
      cardlets: [
        "Four LlamaIndex Tool Types: (1) `FunctionTool.from_defaults(fn)` (wraps sync/async Python functions), (2) `QueryEngineTool.from_defaults(query_engine, name, description)` (exposes RAG to agents), (3) `ToolSpecs` (bundles like `GmailToolSpec` or `McpToolSpec(client=BasicMCPClient(...))`), (4) Utility Tools (`OnDemandToolLoader` & `LoadAndSearchToolSpec` to index huge API responses on-demand).",
        "Agents & Memory: `FunctionAgent` (uses native function-calling APIs) and `ReActAgent` (works on any chat/text LLM). LlamaIndex agents are async (`await agent.run(...)`) and stateless by default—pass `ctx = Context(agent)` across runs to preserve history and shared `initial_state`.",
        "Multi-Agent `AgentWorkflow`: Pass `agents=[calculator_agent, query_agent]` and `root_agent=\"calculator\"` so specialized agents stay focused and hand off tasks seamlessly.",
        "Event-Driven Workflows: Inherit from `Workflow`, decorate async methods with `@step`, connect `StartEvent` → custom `Event` → `StopEvent`, express loops/branches with Python union hints (`ev: StartEvent | LoopEvent -> ProcessingEvent | LoopEvent`), share state via `ctx: Context` (`ctx.store.set/get`), and visualize via `draw_all_possible_flows(w, 'flow.html')`."
      ],
      codeSnippet: `from llama_index.core.workflow import StartEvent, StopEvent, Workflow, Event, Context, step
from llama_index.core.agent.workflow import AgentWorkflow, ReActAgent
import random

# 1. Event-driven Workflow with loop via union type hints
class ProcessingEvent(Event):
    intermediate_result: str
class LoopEvent(Event):
    loop_output: str

class MultiStepWorkflow(Workflow):
    @step
    async def step_one(self, ctx: Context, ev: StartEvent | LoopEvent) -> ProcessingEvent | LoopEvent:
        if random.randint(0, 1) == 0:
            return LoopEvent(loop_output="Retry step one.")
        await ctx.store.set("status", "ok")
        return ProcessingEvent(intermediate_result="Step 1 complete.")

    @step
    async def step_two(self, ev: ProcessingEvent) -> StopEvent:
        return StopEvent(result=f"Finished: {ev.intermediate_result}")

# 2. Multi-agent handoff with shared Context
# agent = AgentWorkflow(agents=[multiply_agent, add_agent], root_agent="multiply_agent")
# ctx = Context(agent); response = await agent.run(user_msg="Add 5 and 3", ctx=ctx)`,
      quizzes: [
        {
          id: "u2-li-q2-1",
          question: "1. What is the purpose of AgentWorkflow in LlamaIndex?",
          options: [
            { text: "To run one or more agents with tools", correct: true },
            { text: "To create a single agent that can query your data without memory", correct: false },
            { text: "To automatically build tools for agents", correct: false },
            { text: "To manage agent memory and state", correct: false },
          ],
          explanation: "`AgentWorkflow` is the primary orchestration wrapper to run single or multi-agent systems equipped with tools.",
        },
        {
          id: "u2-li-q2-2",
          question: "2. What object is used for keeping track of the state of the workflow?",
          options: [
            { text: "State", correct: false },
            { text: "Context", correct: true },
            { text: "WorkflowState", correct: false },
            { text: "Management", correct: false },
          ],
          explanation: "The `Context` object (`ctx = Context(agent)` / `ctx.store`) maintains workflow state and conversation history.",
        },
        {
          id: "u2-li-q2-3",
          question: "3. Which method should be used if you want an agent to remember previous interactions?",
          options: [
            { text: "run(query_str)", correct: false },
            { text: "chat(query_str, ctx=ctx)", correct: false },
            { text: "interact(query_str)", correct: false },
            { text: "run(query_str, ctx=ctx)", correct: true },
          ],
          explanation: "Passing the persistent `ctx` object into `await agent.run(query_str, ctx=ctx)` preserves memory across calls.",
        },
        {
          id: "u2-li-q2-4",
          question: "4. What is a key feature of Agentic RAG?",
          options: [
            { text: "It can only use document-based tools to answer questions", correct: false },
            { text: "It automatically answers questions without tools, like a chatbot", correct: false },
            { text: "It can decide to use any tool to answer questions, including RAG tools", correct: true },
            { text: "It only works with Function Calling Agents", correct: false },
          ],
          explanation: "Agentic RAG empowers the agent to dynamically choose among RAG query engines, search, or other tools.",
        },
      ],
    },
  },

  // =========================================================================
  // 2.3a LangGraph: Control Flow & Building Blocks
  // =========================================================================
  {
    id: "agents-2-3a-langgraph-blocks",
    courseId: "agents-course",
    chapterNumber: 2,
    unitCode: "2.3a",
    unitTitle: "LangGraph: State, Nodes & Edges",
    hook: "When creative freedom breaks production, draw an explicit control graph.",
    intuition: "LangGraph trades unconstrained agent freedom for deterministic State, Nodes, and Conditional Edges.",
    builder: "Define a TypedDict State, pure Python node functions, add_conditional_edges, and compile().",
    stage: {
      kind: "compare-pair",
      leftTitle: "High Freedom (smolagents)",
      leftSubtitle: "LLM writes arbitrary Python · fast prototyping · less predictable",
      rightTitle: "High Control (LangGraph)",
      rightSubtitle: "Directed StateGraph · typed transitions · production guardrails",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "2.3 LangGraph — Control vs. Freedom, Building Blocks & Email Graph",
      hfUrl: "https://huggingface.co/learn/agents-course/unit2/langgraph/building_blocks",
      cardlets: [
        "Control vs. Freedom Trade-off: CodeAgents have maximum freedom (multi-tool loops, creating functions) but lower predictability. LangGraph maximizes Control via explicit directed graphs—ideal for multi-step persistence, deterministic + AI branching, validation against hallucinations, and human-in-the-loop.",
        "LangGraph vs. LangChain: Separate packages that pair naturally—LangChain provides model/message/tool interfaces; LangGraph manages application control flow, state, visualization, traces, and persistence.",
        "Four Building Blocks: (1) `State` (`TypedDict` carrying shared data), (2) `Nodes` (Python functions taking `state` and returning partial state updates, plus built-in `START`/`END`), (3) `Edges` (direct `add_edge` or `add_conditional_edges(node, router_fn, mapping)`), (4) `StateGraph` (`builder.compile()`, `.invoke(...)`, `.get_graph().draw_mermaid_png()`).",
        "Alfred's Email Sorting Graph: `EmailState` → `read_email` → `classify_email` → `route_email` conditional branch → either `handle_spam` → `END` or `draft_response` → `notify_mr_hugg` → `END`, traced via Langfuse `CallbackHandler` (`config={'callbacks': [langfuse_handler]}`)."
      ],
      codeSnippet: `from typing import TypedDict, Optional
from langgraph.graph import StateGraph, START, END

class EmailState(TypedDict):
    email: dict
    is_spam: Optional[bool]
    email_category: Optional[str]
    email_draft: Optional[str]

def route_email(state: EmailState) -> str:
    return "spam" if state["is_spam"] else "legitimate"

builder = StateGraph(EmailState)
builder.add_node("read_email", read_email)
builder.add_node("classify_email", classify_email)
builder.add_node("handle_spam", handle_spam)
builder.add_node("draft_response", draft_response)

builder.add_edge(START, "read_email")
builder.add_edge("read_email", "classify_email")
builder.add_conditional_edges("classify_email", route_email, {
    "spam": "handle_spam",
    "legitimate": "draft_response",
})
builder.add_edge("handle_spam", END)
builder.add_edge("draft_response", END)
compiled_graph = builder.compile()`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.3b LangGraph: Document Analysis ReAct Agent & Quiz
  // =========================================================================
  {
    id: "agents-2-3b-langgraph-react",
    courseId: "agents-course",
    chapterNumber: 2,
    unitCode: "2.3b",
    unitTitle: "LangGraph: ReAct Document Agent & Quiz",
    hook: "One cyclic edge turns a DAG into a full ReAct agent.",
    intuition: "Use add_messages to append chat history and route ToolNode back to assistant.",
    builder: "Wire llm.bind_tools(tools), ToolNode(tools), tools_condition, and add_edge('tools', 'assistant').",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. START → assistant", detail: "llm_with_tools.invoke([sys_msg] + messages)" },
        { label: "2. tools_condition", detail: "Tool call present? → tools; else → END" },
        { label: "3. ToolNode(tools)", detail: "Runs extract_text(png) or divide(a, b)" },
        { label: "4. tools → assistant", detail: "add_messages appends response & loops" },
      ],
    },
    reference: {
      hfTitle: "2.3 Document Analysis ReAct Graph & LangGraph Quiz",
      hfUrl: "https://huggingface.co/learn/agents-course/unit2/langgraph/document_analysis_agent",
      cardlets: [
        "State Reducers (`add_messages`): `messages: Annotated[list[AnyMessage], add_messages]` tells LangGraph to append new messages rather than overwriting previous conversation turns.",
        "Multimodal Document Tools: `extract_text(img_path)` base64-encodes Master Wayne's training/meal PNG and calls `ChatOpenAI(model='gpt-4o')`; `divide(a, b)` handles arithmetic; both are bound via `llm.bind_tools(tools, parallel_tool_calls=False)`.",
        "Prebuilt ReAct Loop: Add `assistant` node and `ToolNode(tools)` node, route `assistant` with `tools_condition` (goes to `'tools'` if the AI emitted tool calls, else `END`), and close the cycle with `builder.add_edge('tools', 'assistant')`."
      ],
      codeSnippet: `from typing import TypedDict, Annotated, Optional
from langchain_core.messages import AnyMessage, SystemMessage, HumanMessage
from langgraph.graph import START, StateGraph
from langgraph.graph.message import add_messages
from langgraph.prebuilt import ToolNode, tools_condition

class AgentState(TypedDict):
    input_file: Optional[str]
    messages: Annotated[list[AnyMessage], add_messages]

def assistant(state: AgentState):
    sys_msg = SystemMessage(content=f"You are Alfred. Loaded image: {state['input_file']}")
    return {"messages": [llm_with_tools.invoke([sys_msg] + state["messages"])]}

builder = StateGraph(AgentState)
builder.add_node("assistant", assistant)
builder.add_node("tools", ToolNode([divide, extract_text]))
builder.add_edge(START, "assistant")
builder.add_conditional_edges("assistant", tools_condition)
builder.add_edge("tools", "assistant")
react_graph = builder.compile()`,
      summaryOutput: "Divide 6790 by 5 -> AI Tool Call: divide(6790, 5) -> Tool Response: 1358.0 -> Alfred: 1358.0",
      quizzes: [
        {
          id: "u2-lg-q1-1",
          question: "1. What is the primary purpose of LangGraph?",
          options: [
            { text: "A framework to build control flows for applications containing LLMs", correct: true },
            { text: "A library that only provides raw model weights", correct: false },
            { text: "A single-purpose tool-calling wrapper", correct: false },
          ],
          explanation: "LangGraph orchestrates explicit, stateful control flows across LLM calls, tools, and deterministic logic.",
        },
        {
          id: "u2-lg-q1-2",
          question: "2. In the context of the 'Control vs Freedom' trade-off, where does LangGraph stand?",
          options: [
            { text: "LangGraph maximizes freedom, allowing LLMs to make all decisions independently", correct: false },
            { text: "LangGraph provides strong control over execution flow while still leveraging LLM capabilities for decision making", correct: true },
          ],
          explanation: "Unlike free-form CodeAgents, LangGraph emphasizes predictable graph structure and state guardrails.",
        },
        {
          id: "u2-lg-q1-3",
          question: "3. What role does State play in LangGraph?",
          options: [
            { text: "State is only the latest generation from the LLM", correct: false },
            { text: "State is only used to track errors", correct: false },
            { text: "State represents the information that flows through your agent application", correct: true },
            { text: "State is only relevant for external APIs", correct: false },
          ],
          explanation: "A user-defined `TypedDict` State carries all context, messages, and intermediate results between nodes.",
        },
        {
          id: "u2-lg-q1-4",
          question: "4. What is a Conditional Edge in LangGraph?",
          options: [
            { text: "An edge that determines which node to execute next based on evaluating a condition", correct: true },
            { text: "An edge that is only followed when a crash occurs", correct: false },
            { text: "An edge that always requires manual user confirmation", correct: false },
          ],
          explanation: "Conditional edges call a routing function on the current State to pick the next node dynamically.",
        },
        {
          id: "u2-lg-q1-5",
          question: "5. How does LangGraph help address the hallucination problem in LLMs?",
          options: [
            { text: "LangGraph eliminates hallucinations entirely by limiting responses", correct: false },
            { text: "LangGraph provides structured workflows that can validate and verify LLM outputs", correct: true },
            { text: "LangGraph has no effect on hallucinations", correct: false },
          ],
          explanation: "Explicit nodes and conditional routing allow validation, retries, and grounded tool verification steps.",
        },
      ],
    },
  },
];
