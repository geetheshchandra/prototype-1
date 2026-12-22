import type { LearningCard } from "../../../types/curriculum";

export const AGENTS_UNIT_03_CARDS: LearningCard[] = [
  // =========================================================================
  // 3.1 Agentic RAG Use Case & Gala Invitees Dataset
  // =========================================================================
  {
    id: "agents-3-1-agentic-rag-intro",
    courseId: "agents-course",
    chapterNumber: 3,
    unitCode: "3.1",
    unitTitle: "Agentic RAG & The Gala Scenario",
    hook: "Why does static RAG fail when an agent needs live tools?",
    intuition: "Agentic RAG lets the agent decide which retriever, search, or API tool fits each question.",
    builder: "Split app.py, tools.py, and retriever.py; load private guest profiles from agents-course/unit3-invitees.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Traditional RAG",
      leftSubtitle: "Fixed single retrieval step over static documents",
      rightTitle: "Agentic RAG",
      rightSubtitle: "Agent chooses RAG, web search, weather, or API tools dynamically",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "3.1 Introduction & Agentic RAG for Alfred's Gala",
      hfUrl: "https://huggingface.co/learn/agents-course/unit3/agentic-rag/agentic-rag",
      cardlets: [
        "Why Standard LLMs & Plain RAG Fall Short: Your gala's guest list (`agents-course/unit3-invitees`) is private, dynamic, and missing from pretraining weights. Plain RAG forces every prompt through one document lookup, whereas Agentic RAG lets Alfred pick among guest retrieval, live web search, weather forecasts (for fireworks!), and Hugging Face Hub stats.",
        "Gala Host Etiquette: Alfred should converse knowledgeably on sports, culture, and science, avoid polarizing topics (politics/religion), recall guest bios/emails/interests, and check clear skies before launching fireworks.",
        "Production HF Space Layout: Organize code cleanly across three files—`retriever.py` (guest RAG tool), `tools.py` (auxiliary web/weather/Hub tools), and `app.py` (agent assembly & execution)."
      ],
      table: {
        headers: ["Guest Name", "Relation", "Key Bio Detail", "Email"],
        rows: [
          ["Ada Lovelace", "best friend", "Mathematician & first computer programmer (Analytical Engine)", "ada.lovelace@example.com"],
          ["Dr. Nikola Tesla", "old friend from university days", "Wireless energy patent; passionate about pigeons", "nikola.tesla@gmail.com"],
          ["Marie Curie", "no relation", "Groundbreaking physicist & chemist (radioactivity)", "marie.curie@example.com"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.2 Building the Guestbook RAG Tool (BM25 Retriever)
  // =========================================================================
  {
    id: "agents-3-2-guestbook-retriever",
    courseId: "agents-course",
    chapterNumber: 3,
    unitCode: "3.2",
    unitTitle: "Guestbook RAG Tool (BM25 Retriever)",
    hook: "Zero vector database needed: lexical BM25 retrieves exact guest names fast.",
    intuition: "Convert Hugging Face Dataset rows into Documents, index with BM25Retriever, and wrap as a Tool.",
    builder: "Load agents-course/unit3-invitees, build GuestInfoRetrieverTool(docs), and return top-3 page_content matches.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Load Dataset", detail: "datasets.load_dataset('agents-course/unit3-invitees')" },
        { label: "2. Format Documents", detail: "LangChain Document(page_content, metadata)" },
        { label: "3. BM25Retriever", detail: "BM25Retriever.from_documents(docs)" },
        { label: "4. Agent Tool", detail: "CodeAgent([guest_info_tool]) answers queries" },
      ],
    },
    reference: {
      hfTitle: "3.2 Creating a RAG Tool for Guest Stories",
      hfUrl: "https://huggingface.co/learn/agents-course/unit3/agentic-rag/invitees",
      cardlets: [
        "Step 1 — Load & Format: Fetch `agents-course/unit3-invitees` (`split='train'`) via `datasets` and transform each guest into a `langchain_core.documents.Document` containing Name, Relation, Description, and Email.",
        "Step 2 — `BM25Retriever`: Ideal when exact names, titles, or keywords matter without running an embedding model (though you can upgrade to `sentence-transformers` embeddings for semantic similarity).",
        "Step 3 — Integrate & Query: Wrapping `GuestInfoRetrieverTool(docs)` inside `CodeAgent` lets Alfred answer 'Tell me about Lady Ada Lovelace' or identify Dr. Nikola Tesla and suggest pigeon small talk."
      ],
      codeSnippet: `import datasets
from langchain_core.documents import Document
from langchain_community.retrievers import BM25Retriever
from smolagents import Tool, CodeAgent, InferenceClientModel

guest_dataset = datasets.load_dataset("agents-course/unit3-invitees", split="train")
docs = [
    Document(
        page_content="\\n".join([
            f"Name: {g['name']}", f"Relation: {g['relation']}",
            f"Description: {g['description']}", f"Email: {g['email']}"
        ]),
        metadata={"name": g["name"]},
    )
    for g in guest_dataset
]

class GuestInfoRetrieverTool(Tool):
    name = "guest_info_retriever"
    description = "Retrieves detailed information about gala guests based on their name or relation."
    inputs = {"query": {"type": "string", "description": "The name or relation of the guest."}}
    output_type = "string"

    def __init__(self, docs):
        self.is_initialized = False
        self.retriever = BM25Retriever.from_documents(docs)

    def forward(self, query: str):
        results = self.retriever.invoke(query)
        return "\\n\\n".join([d.page_content for d in results[:3]]) if results else "No matching guest information found."

alfred = CodeAgent(tools=[GuestInfoRetrieverTool(docs)], model=InferenceClientModel())
print(alfred.run("Tell me about our guest named 'Lady Ada Lovelace'."))`,
      summaryOutput: "Lady Ada Lovelace is an esteemed mathematician and friend, celebrated as the first computer programmer (ada.lovelace@example.com).",
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.3 Web Search, Weather & Hub Stats Across 3 Frameworks
  // =========================================================================
  {
    id: "agents-3-3-gala-tools-three-ways",
    courseId: "agents-course",
    chapterNumber: 3,
    unitCode: "3.3",
    unitTitle: "Gala Tools Across All 3 Frameworks",
    hook: "One set of gala tools—implemented side-by-side in smolagents, LlamaIndex, and LangGraph.",
    intuition: "Every framework wraps the same Python logic for web search, weather, and Hub stats.",
    builder: "Use DuckDuckGo search, WeatherInfoTool, and huggingface_hub.list_models inside CodeAgent, AgentWorkflow, or StateGraph.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a framework or tool to inspect its Unit 3 implementation:",
      items: [
        { label: "smolagents", output: "Tool subclass + DuckDuckGoSearchTool + CodeAgent" },
        { label: "LlamaIndex", output: "DuckDuckGoSearchToolSpec + FunctionTool + AgentWorkflow" },
        { label: "LangGraph", output: "DuckDuckGoSearchRun + Tool + chat.bind_tools + ToolNode" },
        { label: "HubStatsTool", output: "list_models(author, sort='downloads', limit=1)" },
      ],
    },
    reference: {
      hfTitle: "3.3 Building & Integrating Web, Weather & Hub Stats Tools",
      hfUrl: "https://huggingface.co/learn/agents-course/unit3/agentic-rag/tools",
      cardlets: [
        "Three Auxiliary Gala Tools in `tools.py`: (1) Web Search (DuckDuckGo for latest news/world events), (2) Weather Info (simulated Rainy/Clear/Windy conditions to schedule fireworks), (3) Hub Stats (`huggingface_hub.list_models(author=author, sort='downloads', direction=-1, limit=1)` to impress AI builder guests).",
        "Framework Differences in Unit 3: `smolagents` uses `Tool` subclasses + `CodeAgent`; `LlamaIndex` wraps functions with `FunctionTool.from_defaults` and `DuckDuckGoSearchToolSpec` inside async `AgentWorkflow.from_tools_or_functions`; `LangGraph` wraps `langchain_core.tools.Tool` + `DuckDuckGoSearchRun`, binds tools to `ChatHuggingFace`, and runs a `StateGraph` with `ToolNode` + `tools_condition`."
      ],
      codeSnippet: `# --- 1. smolagents (tools.py) ---
from smolagents import Tool, DuckDuckGoSearchTool, CodeAgent, InferenceClientModel
from huggingface_hub import list_models
import random

class WeatherInfoTool(Tool):
    name = "weather_info"
    description = "Fetches dummy weather information for a given location."
    inputs = {"location": {"type": "string", "description": "The location to check."}}
    output_type = "string"
    def forward(self, location: str):
        d = random.choice([{"condition": "Clear", "temp_c": 25}, {"condition": "Rainy", "temp_c": 15}])
        return f"Weather in {location}: {d['condition']}, {d['temp_c']}°C"

class HubStatsTool(Tool):
    name = "hub_stats"
    description = "Fetches the most downloaded model from a specific author on the Hugging Face Hub."
    inputs = {"author": {"type": "string", "description": "Author/organization username."}}
    output_type = "string"
    def forward(self, author: str):
        models = list(list_models(author=author, sort="downloads", direction=-1, limit=1))
        return f"The most downloaded model by {author} is {models[0].id} with {models[0].downloads:,} downloads." if models else f"No models found for {author}."

# --- 2. LlamaIndex equivalent ---
# tool_spec = DuckDuckGoSearchToolSpec()
# search_tool = FunctionTool.from_defaults(tool_spec.duckduckgo_full_search)
# alfred = AgentWorkflow.from_tools_or_functions([search_tool, weather_info_tool, hub_stats_tool], llm=llm)

# --- 3. LangGraph equivalent ---
# chat_with_tools = ChatHuggingFace(llm=HuggingFaceEndpoint(repo_id="Qwen/Qwen2.5-Coder-32B-Instruct")).bind_tools(tools)
# builder.add_node("assistant", assistant); builder.add_node("tools", ToolNode(tools))
# builder.add_conditional_edges("assistant", tools_condition); builder.add_edge("tools", "assistant")`,
      summaryOutput: "HubStatsTool('facebook') -> facebook/esmfold_v1 with 12,544,550+ downloads",
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.4 Assembling Alfred & Multi-Turn Memory
  // =========================================================================
  {
    id: "agents-3-4-complete-gala-agent",
    courseId: "agents-course",
    chapterNumber: 3,
    unitCode: "3.4",
    unitTitle: "Assembling Alfred & Conversation Memory",
    hook: "Why do all three frameworks leave agent memory turned off by default?",
    intuition: "Decoupling memory keeps runs stateless until you opt in via reset=False, Context, or MemorySaver.",
    builder: "Combine all 4 tools in app.py with planning_interval=3 and reset=False for multi-turn memory.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Stateless Single Run",
      leftSubtitle: "Fresh memory per task · prevents cross-query prompt bloat",
      rightTitle: "Multi-Turn Memory",
      rightSubtitle: "smolagents reset=False · LlamaIndex Context · LangGraph MemorySaver",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "3.4 Creating Your Complete Gala Agent & Memory Patterns",
      hfUrl: "https://huggingface.co/learn/agents-course/unit3/agentic-rag/agent",
      cardlets: [
        "End-to-End Assembly (`app.py`): Combine `guest_info_tool`, `weather_info_tool`, `hub_stats_tool`, and `search_tool` with `add_base_tools=True` and `planning_interval=3`.",
        "Four Multi-Tool Scenarios: (1) Guest lookup ('Ada Lovelace'), (2) Fireworks forecast ('Paris tonight'), (3) AI guest icebreaker (Qwen top model `Qwen/Qwen2.5-VL-7B-Instruct` with 3.3M+ downloads), (4) Multi-tool synthesis (fetching Dr. Nikola Tesla's bio + pigeons interest from RAG AND recent wireless energy news from DuckDuckGo to craft 3 tailored conversation starters).",
        "Why Memory Is Opt-In Across Frameworks: Keeping agents decoupled from conversation state ensures reproducibility and prevents token overflow—you explicitly enable persistence when needed."
      ],
      codeSnippet: `from smolagents import CodeAgent, InferenceClientModel
from tools import DuckDuckGoSearchTool, WeatherInfoTool, HubStatsTool
from retriever import load_guest_dataset

alfred_with_memory = CodeAgent(
    tools=[load_guest_dataset(), WeatherInfoTool(), HubStatsTool(), DuckDuckGoSearchTool()],
    model=InferenceClientModel(),
    add_base_tools=True,
    planning_interval=3,
)

# Turn 1
r1 = alfred_with_memory.run("Tell me about Lady Ada Lovelace.")
# Turn 2: pass reset=False to retain conversation memory across runs
r2 = alfred_with_memory.run("What projects is she currently working on?", reset=False)`,
      table: {
        headers: ["Framework", "Default Behavior", "How to Enable Multi-Turn Memory"],
        rows: [
          ["smolagents", "Memory reset per `.run()` call", "Pass `reset=False` to `.run(query, reset=False)`"],
          ["LlamaIndex", "Stateless `AgentWorkflow`", "Instantiate `ctx = Context(agent)` and pass `ctx=ctx`"],
          ["LangGraph", "Stateless per `.invoke()`", "Pass message history or attach `MemorySaver` checkpointer"],
        ],
      },
      quizzes: [
        {
          id: "u3-q-1",
          question: "1. Why is BM25Retriever used in GuestInfoRetrieverTool instead of always requiring a vector DB?",
          options: [
            { text: "BM25 is a fast lexical search algorithm that matches exact guest names and keywords without needing embeddings", correct: true },
            { text: "BM25 generates images of the guests automatically", correct: false },
            { text: "Vector databases cannot be used with smolagents", correct: false },
          ],
          explanation: "BM25 excels at exact lexical matching (like names and email/relation lookups) with zero embedding-model overhead.",
        },
        {
          id: "u3-q-2",
          question: "2. How do you preserve conversation memory across consecutive agent.run() calls in smolagents?",
          options: [
            { text: "Set add_base_tools=False", correct: false },
            { text: "Pass reset=False to agent.run(..., reset=False)", correct: true },
            { text: "Call agent.visualize()", correct: false },
          ],
          explanation: "`smolagents` clears run memory by default unless `reset=False` is explicitly passed.",
        },
        {
          id: "u3-q-3",
          question: "3. What does planning_interval=3 configure on Alfred's CodeAgent?",
          options: [
            { text: "Wait 3 seconds between API calls", correct: false },
            { text: "Trigger a dedicated planning step every 3 execution steps", correct: true },
            { text: "Limit the agent to at most 3 tools", correct: false },
          ],
          explanation: "Every 3 steps, the agent pauses to reassess facts and update its multi-step plan.",
        },
        {
          id: "u3-q-4",
          question: "4. When preparing to speak with Dr. Nikola Tesla about recent wireless energy advances, what does Agentic RAG do?",
          options: [
            { text: "Queries only the static invitee dataset and ignores recent news", correct: false },
            { text: "Combines guest_info_retriever (bio + pigeon interest) with DuckDuckGo web search for recent advances", correct: true },
            { text: "Calls HubStatsTool exclusively", correct: false },
          ],
          explanation: "Agentic RAG dynamically chains private dataset retrieval with live web search to synthesize tailored answers.",
        },
      ],
    },
  },
];
