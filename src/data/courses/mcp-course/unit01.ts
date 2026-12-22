import type { LearningCard } from "../../../types/curriculum";

export const MCP_UNIT_01_CARDS: LearningCard[] = [
  // =========================================================================
  // 1.1 Introduction & Syllabus
  // =========================================================================
  {
    id: "mcp-1-1-intro",
    courseId: "mcp-course",
    chapterNumber: 1,
    unitCode: "1.1",
    unitTitle: "Introduction to Model Context Protocol",
    hook: "How do LLMs escape frozen training data to act live?",
    intuition: "MCP connects models to live data and tools through one open standard.",
    builder: "Open protocol by Anthropic; Unit 1 covers fundamentals, Units 2–3 build servers.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Isolated LLM",
      leftSubtitle: "Frozen training cutoff · no live APIs, files, or tool calls",
      rightTitle: "MCP-Connected LLM",
      rightSubtitle: "Real-time data, external tools & standardized context exchange",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "0 & 1.1 Welcome & Introduction to Model Context Protocol",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit1/introduction",
      cardlets: [
        "Large Language Models are constrained by static training cutoffs and lack built-in access to live data, private repositories, or external APIs.",
        "Model Context Protocol (MCP), built with Anthropic, standardizes how AI systems exchange information and invoke capabilities across the digital world.",
        "Course roadmap: Unit 0 sets up prerequisites; Unit 1 covers MCP fundamentals, architecture, protocol, and SDKs; Unit 2 builds an end-to-end Gradio + Tiny Agents app; Unit 3 builds custom Claude Code workflow servers and a deployed Hub PR agent.",
        "Certification tracks: complete Unit 1 for the Fundamentals Certificate, or complete Units 2 and 3 for the full Certificate of Completion (Apache-2.0)."
      ],
      table: {
        headers: ["Unit", "Topic", "Focus"],
        rows: [
          ["Unit 0", "Onboarding", "Prerequisites (Python/TS, LLMs, HF account) & syllabus"],
          ["Unit 1", "MCP Fundamentals", "M×N problem, Host/Client/Server, JSON-RPC, SDKs, Gradio"],
          ["Unit 2", "End-to-End App", "Gradio MCP server, HF Spaces, smolagents, Tiny Agents, AMD local"],
          ["Unit 3", "Workflow Servers", "PR Agent for Claude Code, GitHub webhooks, Slack, Hub tagging"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.2 Key Concepts & M×N -> M+N
  // =========================================================================
  {
    id: "mcp-1-2-key-concepts",
    courseId: "mcp-course",
    chapterNumber: 1,
    unitCode: "1.2",
    unitTitle: "Key Concepts & M×N Problem",
    hook: "Why did M apps and N tools need M×N adapters?",
    intuition: "MCP acts like USB-C, turning M×N custom glue into M+N adapters.",
    builder: "Implement client once per Host and server once per data source.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Without MCP (M×N)",
      leftSubtitle: "Every AI app builds custom glue for every single tool or DB",
      rightTitle: "With MCP (M+N)",
      rightSubtitle: "M hosts implement MCP client once · N tools implement server once",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "1.2 Key Concepts, M×N Integration Problem & Terminology",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit1/key-concepts",
      cardlets: [
        "USB-C analogy: just as USB-C gives peripherals one physical and logical port, MCP gives AI models one consistent interface to external tools and data.",
        "The M×N Integration Problem: connecting M AI applications to N tools without a standard requires M×N brittle custom integrations.",
        "The M+N Solution: each Host implements the MCP client side once, and each tool/data provider implements an MCP server once.",
        "Core components: Host (user-facing AI app), Client (1:1 protocol intermediary inside the Host), Server (external program exposing capabilities).",
        "Four MCP capability types: Tools (executable functions), Resources (read-only data), Prompts (workflow templates), and Sampling (server-initiated LLM requests)."
      ],
      table: {
        headers: ["Entity", "Code Agent Example", "Role in Application"],
        rows: [
          ["Tool", "Code Interpreter", "Executes code written by the LLM"],
          ["Resource", "Documentation", "Provides read-only reference docs as context"],
          ["Prompt", "Code Style", "Guides LLM code generation with standard rules"],
          ["Sampling", "Code Review", "Lets server ask Host LLM to review generated code"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.3 Architectural Components
  // =========================================================================
  {
    id: "mcp-1-3-architecture",
    courseId: "mcp-course",
    chapterNumber: 1,
    unitCode: "1.3",
    unitTitle: "Host, Client & Server Architecture",
    hook: "Who talks to the user, and who talks to servers?",
    intuition: "The Host runs your app; each Client holds one dedicated Server link.",
    builder: "One Host manages multiple 1:1 Clients across local and remote Servers.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Host (App & LLM)", detail: "Claude Desktop / Cursor / smolagents" },
        { label: "2. Client (1:1 Bridge)", detail: "Discovers & routes JSON-RPC messages" },
        { label: "3. Server (Capabilities)", detail: "Runs local or remote tools & data" },
      ],
    },
    reference: {
      hfTitle: "1.3 Architectural Components & Communication Flow",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit1/architectural-components",
      cardlets: [
        "Host: the user-facing AI application (Claude Desktop, Cursor, Continue, or custom LangChain/smolagents apps) that manages permissions, LLM calls, and rendering.",
        "Client: a component inside the Host maintaining a strict 1:1 connection with one MCP Server and handling protocol-level details.",
        "Server: a lightweight wrapper around local or remote functionality that exposes Tools, Resources, and Prompts in a discoverable format.",
        "Seven-step communication flow: (1) User intent -> (2) Host LLM processing -> (3) Client connection -> (4) Capability discovery -> (5) Capability invocation -> (6) Server execution -> (7) Result integration into LLM context.",
        "Design principles: Standardization, Simplicity, Safety (explicit user approval for sensitive actions), Discoverability, Extensibility (versioning), and Interoperability."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.4 Quiz 1 - MCP Fundamentals
  // =========================================================================
  {
    id: "mcp-1-4-quiz1",
    courseId: "mcp-course",
    chapterNumber: 1,
    unitCode: "1.4",
    unitTitle: "Quiz 1: MCP Fundamentals",
    hook: "Can you distinguish Host, Client, Server, and M×N?",
    intuition: "Check your grasp of MCP roles and why standardization matters.",
    builder: "All 5 official Unit 1 Quiz 1 questions embedded with explanations.",
    stage: {
      kind: "quiz-preview",
      question: "In MCP terminology, what is a 'Host'?",
      options: [
        { text: "The user-facing AI application", correct: true },
        { text: "The external program exposing capabilities", correct: false },
        { text: "A read-only data source", correct: false },
      ],
      explanation: "The Host is the user-facing AI app (like Claude Desktop or Cursor) that runs Clients to talk to Servers.",
    },
    reference: {
      hfTitle: "1.4 Quiz 1: MCP Fundamentals (All 5 Official Questions)",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit1/quiz1",
      cardlets: [
        "Complete Quiz 1 from Unit 1 covering MCP's purpose, the M×N Integration Problem, interoperability benefits, and the Host role."
      ],
      quizzes: [
        {
          id: "mcp-u1-q1-1",
          question: "1. What is the primary purpose of Model Context Protocol (MCP)?",
          options: [
            { text: "To limit the training data of AI models", correct: false },
            { text: "To enable AI models to connect with external data sources, tools, and environments", correct: true },
            { text: "To replace prompting when using Large Language Models", correct: false },
            { text: "To create a new programming language for AI", correct: false },
          ],
          explanation: "MCP standardizes how AI models connect with external tools, data sources, and environments.",
        },
        {
          id: "mcp-u1-q1-2",
          question: "2. What problem does MCP primarily aim to solve?",
          options: [
            { text: "The lack of AI models", correct: false },
            { text: "The high cost of training LLMs", correct: false },
            { text: "The M×N Integration Problem", correct: true },
            { text: "The difficulty in creating new AI algorithms", correct: false },
          ],
          explanation: "MCP turns M×N custom app-to-tool integrations into M+N standard implementations.",
        },
        {
          id: "mcp-u1-q1-3",
          question: "3. Which of the following is a key benefit of MCP?",
          options: [
            { text: "Reduced AI model accuracy", correct: false },
            { text: "Increased complexity in AI development", correct: false },
            { text: "Standardization and interoperability in the AI ecosystem", correct: true },
            { text: "Isolation of AI models from external systems", correct: false },
          ],
          explanation: "One server works across any compliant client, boosting ecosystem interoperability.",
        },
        {
          id: "mcp-u1-q1-4",
          question: "4. In MCP terminology, what is a 'Host'?",
          options: [
            { text: "The external program exposing capabilities", correct: false },
            { text: "The user-facing AI application", correct: true },
            { text: "A read-only data source", correct: false },
            { text: "A pre-defined template for interactions", correct: false },
          ],
          explanation: "The Host is the end-user AI application (e.g., Claude Desktop, Cursor, smolagents app).",
        },
        {
          id: "mcp-u1-q1-5",
          question: "5. What does 'M×N Integration Problem' refer to in the context of AI applications?",
          options: [
            { text: "The difficulty of training M models with N datasets", correct: false },
            { text: "The challenge of connecting M AI applications to N external tools without a standard", correct: true },
            { text: "The problem of managing M users across N applications", correct: false },
            { text: "The complexity of developing M features for N different user segments", correct: false },
          ],
          explanation: "Without a shared protocol, M apps connecting to N tools require M×N bespoke integrations.",
        },
      ],
    },
  },

  // =========================================================================
  // 1.5 Communication Protocol & Transports
  // =========================================================================
  {
    id: "mcp-1-5-protocol",
    courseId: "mcp-course",
    chapterNumber: 1,
    unitCode: "1.5",
    unitTitle: "JSON-RPC 2.0, Transports & Lifecycle",
    hook: "What wire format carries every MCP call locally or remotely?",
    intuition: "Every MCP message uses JSON-RPC 2.0 over stdio locally or HTTP remotely.",
    builder: "Lifecycle runs Initialize -> Discover -> Execute -> Terminate with Requests/Responses/Notifications.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Initialization", detail: "initialize -> capabilities -> initialized" },
        { label: "2. Discovery", detail: "tools/list · resources/list · prompts/list" },
        { label: "3. Execution", detail: "tools/call + optional progress notify" },
        { label: "4. Termination", detail: "shutdown -> response -> exit" },
      ],
    },
    reference: {
      hfTitle: "1.5 The Communication Protocol (JSON-RPC 2.0 & Transports)",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit1/communication-protocol",
      cardlets: [
        "JSON-RPC 2.0 is MCP's language-agnostic, human-readable message format supporting three message types: Requests (with `id`, `method`, `params`), Responses (`id` plus `result` or `error`), and one-way Notifications (no `id`, e.g. `progress`).",
        "stdio Transport: Host launches the Server as a local subprocess and exchanges JSON-RPC via stdin/stdout—zero network config, fast, OS-sandboxed (ideal for local files/scripts).",
        "HTTP+SSE / Streamable HTTP Transport: used for remote servers over networks and serverless environments; Streamable HTTP upgrades dynamically to Server-Sent Events (SSE) when streaming is needed.",
        "Four lifecycle phases: (1) Initialization (`initialize` handshake + version/capability negotiation + `initialized`), (2) Discovery (`tools/list`), (3) Execution (`tools/call` + progress notifications), (4) Termination (`shutdown` -> `exit`)."
      ],
      codeSnippet: `// Request (Client -> Server)
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "weather",
    "arguments": { "location": "San Francisco" }
  }
}

// Success Response (Server -> Client)
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": { "temperature": 62, "conditions": "Partly cloudy" }
}

// One-way Notification (no id)
{
  "jsonrpc": "2.0",
  "method": "progress",
  "params": { "message": "Processing data...", "percent": 50 }
}`,
      rawOutput: `// Error Response Example
{
  "jsonrpc": "2.0",
  "id": 1,
  "error": { "code": -32602, "message": "Invalid location parameter" }
}`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.6 Understanding MCP Capabilities
  // =========================================================================
  {
    id: "mcp-1-6-capabilities",
    courseId: "mcp-course",
    chapterNumber: 1,
    unitCode: "1.6",
    unitTitle: "MCP Primitives: Tools, Resources, Prompts, Sampling",
    hook: "Who decides when a Tool, Resource, Prompt, or Sampling runs?",
    intuition: "Models call Tools, apps load Resources, users pick Prompts, servers request Sampling.",
    builder: "Clear control boundaries separate side-effect actions from read-only context and templates.",
    stage: {
      kind: "task-picker",
      prompt: "Tap an MCP capability primitive to inspect its controller:",
      items: [
        { label: "Tools", output: "Model-controlled · side effects · needs approval" },
        { label: "Resources", output: "Application-controlled · read-only GET context" },
        { label: "Prompts", output: "User-controlled · reusable workflow templates" },
        { label: "Sampling", output: "Server-initiated · Host LLM runs recursive step" },
      ],
    },
    reference: {
      hfTitle: "1.6 Understanding MCP Capabilities (Tools, Resources, Prompts, Sampling)",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit1/capabilities",
      cardlets: [
        "Tools (Model-controlled): executable actions with potential side effects (sending messages, API queries, calculations); require explicit user approval.",
        "Resources (Application-controlled): read-only context sources (files, DB records, configs) similar to REST GET endpoints with minimal computation.",
        "Prompts (User-controlled): predefined templates/workflows selected by the user to structure how the model uses Tools and Resources.",
        "Sampling (Server-initiated): Server sends `sampling/createMessage` to the Client/Host to run an LLM completion with human-in-the-loop review—enabling recursive agentic workflows.",
        "Dynamic Discovery: Clients inspect any Server at runtime via `tools/list`, `resources/list`, and `prompts/list` without hardcoding."
      ],
      table: {
        headers: ["Capability", "Controlled By", "Direction", "Side Effects", "Approval"],
        rows: [
          ["Tools", "Model (LLM)", "Client -> Server", "Yes (potentially)", "Yes"],
          ["Resources", "Application", "Client -> Server", "No (read-only)", "Typically no"],
          ["Prompts", "User", "Server -> Client", "No", "No (user-picked)"],
          ["Sampling", "Server", "Server -> Client -> Server", "Indirectly", "Yes"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.7 MCP SDKs & Inspector
  // =========================================================================
  {
    id: "mcp-1-7-sdk",
    courseId: "mcp-course",
    chapterNumber: 1,
    unitCode: "1.7",
    unitTitle: "Official MCP SDKs & Inspector",
    hook: "Do you write raw JSON-RPC by hand to ship an MCP server?",
    intuition: "Official SDKs wrap JSON-RPC, schemas, and transports behind simple decorators.",
    builder: "Use FastMCP in Python (mcp dev) or McpServer + zod in TypeScript.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Python (FastMCP)",
      leftSubtitle: "@mcp.tool(), @mcp.resource(), @mcp.prompt() · mcp dev server.py",
      rightTitle: "TypeScript (McpServer)",
      rightSubtitle: "server.tool() + zod · StdioServerTransport · MCP Inspector",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "1.7 Official MCP SDKs (Python, TypeScript & Multi-Language)",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit1/sdk",
      cardlets: [
        "MCP SDKs handle protocol communication, capability registration/discovery, JSON-RPC serialization/deserialization, connection management, and error handling.",
        "Python (`FastMCP`): decorate functions with `@mcp.tool()`, `@mcp.resource('weather://{location}')`, and `@mcp.prompt()`, then run `mcp dev server.py` to launch the MCP Inspector at `http://127.0.0.1:6274`.",
        "TypeScript (`@modelcontextprotocol/sdk`): instantiate `McpServer`, define input schemas with `zod`, connect `StdioServerTransport`, and inspect with `npx @modelcontextprotocol/inspector node ./index.mjs`.",
        "Official SDK ecosystem spans 8 languages: TypeScript & Python (Anthropic), Java (Spring AI / VMware), Kotlin (JetBrains), C# (Microsoft), Swift (loopwork-ai), Rust (Anthropic/Community), and Dart (Flutter Community)."
      ],
      codeSnippet: `from mcp.server.fastmcp import FastMCP

mcp = FastMCP("Weather Service")

@mcp.tool()
def get_weather(location: str) -> str:
    """Get the current weather for a specified location."""
    return f"Weather in {location}: Sunny, 72°F"

@mcp.resource("weather://{location}")
def weather_resource(location: str) -> str:
    """Provide weather data as a resource."""
    return f"Weather data for {location}: Sunny, 72°F"

@mcp.prompt()
def weather_report(location: str) -> str:
    """Create a weather report prompt."""
    return f"You are a weather reporter. Weather report for {location}?"

if __name__ == "__main__":
    mcp.run()`,
      summaryOutput: "MCP Inspector starts on http://127.0.0.1:6274 (proxy on 6277) over stdio",
      rawOutput: `Starting MCP inspector...
⚙️ Proxy server listening on port 6277
Spawned stdio transport
Connected MCP client to backing server transport
🔍 MCP Inspector is up and running at http://127.0.0.1:6274 🚀`,
      table: {
        headers: ["Language", "Maintainer(s)", "Status"],
        rows: [
          ["TypeScript / Python", "Anthropic", "Active"],
          ["Java", "Spring AI (VMware)", "Active"],
          ["Kotlin", "JetBrains", "Active"],
          ["C#", "Microsoft", "Active (Preview)"],
          ["Swift / Rust / Dart", "loopwork-ai / Anthropic / Flutter", "Active"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.8 Quiz 2 - MCP SDK
  // =========================================================================
  {
    id: "mcp-1-8-quiz2",
    courseId: "mcp-course",
    chapterNumber: 1,
    unitCode: "1.8",
    unitTitle: "Quiz 2: MCP SDK & Protocol",
    hook: "Ready to test MCP SDKs, CLI commands, and JSON-RPC 2.0?",
    intuition: "Verify how SDKs abstract JSON-RPC and how to launch local inspection.",
    builder: "All 5 official Unit 1 Quiz 2 questions plus bonus exam check.",
    stage: {
      kind: "quiz-preview",
      question: "What command starts a dev MCP server with a Python file named server.py?",
      options: [
        { text: "mcp dev server.py", correct: true },
        { text: "mcp start server.py", correct: false },
        { text: "python server.py run", correct: false },
      ],
      explanation: "`mcp dev server.py` boots the MCP Inspector proxy and web UI connected to your server.",
    },
    reference: {
      hfTitle: "1.8 Quiz 2: MCP SDK (All 5 Official Questions)",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit1/quiz2",
      cardlets: [
        "Complete Quiz 2 from Unit 1 covering SDK purpose, serialization responsibilities, official maintainers, `mcp dev`, and JSON-RPC 2.0."
      ],
      quizzes: [
        {
          id: "mcp-u1-q2-1",
          question: "1. What is the main purpose of the MCP SDKs?",
          options: [
            { text: "To define the MCP protocol specification", correct: false },
            { text: "To make it easier to implement MCP clients and servers", correct: true },
            { text: "To provide a visual interface for MCP interactions", correct: false },
            { text: "To replace the need for programming languages", correct: false },
          ],
          explanation: "SDKs abstract low-level protocol, transport, and serialization details.",
        },
        {
          id: "mcp-u1-q2-2",
          question: "2. Which of the following functionalities do the MCP SDKs typically handle?",
          options: [
            { text: "Optimizing MCP Servers", correct: false },
            { text: "Defining new AI algorithms", correct: false },
            { text: "Message serialization/deserialization", correct: true },
            { text: "Hosting Large Language Models", correct: false },
          ],
          explanation: "SDKs handle JSON-RPC serialization/deserialization, capability registration, and connection lifecycle.",
        },
        {
          id: "mcp-u1-q2-3",
          question: "3. According to the course, which company maintains the official Python SDK for MCP?",
          options: [
            { text: "Google", correct: false },
            { text: "Anthropic", correct: true },
            { text: "Microsoft", correct: false },
            { text: "JetBrains", correct: false },
          ],
          explanation: "Anthropic maintains the official Python and TypeScript MCP SDKs.",
        },
        {
          id: "mcp-u1-q2-4",
          question: "4. What command is used to start a development MCP server using a Python file named `server.py`?",
          options: [
            { text: "python server.py run", correct: false },
            { text: "mcp start server.py", correct: false },
            { text: "mcp dev server.py", correct: true },
            { text: "serve mcp server.py", correct: false },
          ],
          explanation: "`mcp dev server.py` launches the local server alongside the MCP Inspector UI.",
        },
        {
          id: "mcp-u1-q2-5",
          question: "5. What is the role of JSON-RPC 2.0 in MCP?",
          options: [
            { text: "As a primary transport mechanism for remote communication", correct: false },
            { text: "As the message format for all communication between Clients and Servers", correct: true },
            { text: "As a tool for debugging AI models", correct: false },
            { text: "As a method for defining AI capabilities like Tools and Resources", correct: false },
          ],
          explanation: "JSON-RPC 2.0 is the standard message format carried over stdio or HTTP/SSE transports.",
        },
      ],
    },
  },

  // =========================================================================
  // 1.9 MCP Clients & Tiny Agents
  // =========================================================================
  {
    id: "mcp-1-9-clients",
    courseId: "mcp-course",
    chapterNumber: 1,
    unitCode: "1.9",
    unitTitle: "MCP Clients & Tiny Agents",
    hook: "How do editors and Tiny Agents connect to MCP servers?",
    intuition: "Hosts read mcp.json or agent.json to launch stdio or remote servers.",
    builder: "Pass secrets via env, enable HF Inference permissions, and run tiny-agents.",
    stage: {
      kind: "compare-pair",
      leftTitle: "IDE / Chat Clients",
      leftSubtitle: "Claude Desktop, Cursor, Continue, Zed · configured via mcp.json",
      rightTitle: "Tiny Agents (Code/CLI)",
      rightSubtitle: "huggingface_hub[mcp] / @huggingface/tiny-agents · agent.json",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "1.9 MCP Clients, mcp.json Configuration & Tiny Agents",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit1/mcp-clients",
      cardlets: [
        "UI Hosts with built-in MCP Clients include chat apps (Claude Desktop) and interactive dev clients (VS Code + Continue, Cursor IDE, Zed).",
        "`mcp.json` defines `servers` with `transport.type` (`stdio` with `command`/`args`/`env`, or `sse` with `url`). Always pass secrets like `GITHUB_TOKEN` via `env` and read via `os.environ` / `process.env`.",
        "Tiny Agents lets you run MCP clients straight from CLI/code using `agent.json` (`model`, `provider`, `servers`).",
        "Setup: install `npx`, install `huggingface_hub[mcp]>=0.32.0` (or `@huggingface/tiny-agents` in JS), run `hf auth login` (replacing deprecated `huggingface-cli`), and enable 'Make calls to Inference Providers' on your HF token."
      ],
      codeSnippet: `// agent.json for Tiny Agents (Playwright MCP browser demo)
{
  "name": "playwright-agent",
  "model": "Qwen/Qwen2.5-72B-Instruct",
  "provider": "novita",
  "servers": [
    {
      "type": "stdio",
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  ]
}
// Run in Python: tiny-agents run agent.json
// Run in JS:     npx @huggingface/tiny-agents run ./my-agent`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.10 Hugging Face MCP Server
  // =========================================================================
  {
    id: "mcp-1-10-hf-server",
    courseId: "mcp-course",
    chapterNumber: 1,
    unitCode: "1.10",
    unitTitle: "Hugging Face MCP Server",
    hook: "What if your IDE could search every Hub model and Space?",
    intuition: "HF's hosted MCP Server gives assistants built-in Hub search and Space tools.",
    builder: "Generate client-tailored config at huggingface.co/settings/mcp and add Gradio Spaces.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a built-in Hugging Face MCP Server tool category:",
      items: [
        { label: "Models Search", output: "Filter by task, library, downloads & likes" },
        { label: "Datasets Search", output: "Filter Hub datasets by tags, size & modality" },
        { label: "Spaces Semantic", output: "Discover Spaces by capability (TTS, ASR, OCR)" },
        { label: "Papers & Community", output: "Search research papers & add Gradio MCP Spaces" },
      ],
    },
    reference: {
      hfTitle: "1.10 Hugging Face Hosted MCP Server & Community Spaces",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit1/hf-mcp-server",
      cardlets: [
        "The hosted Hugging Face MCP Server connects VS Code, Cursor, Zed, and Claude Desktop directly to the Hugging Face Hub.",
        "Built-in curated tools: Models search/exploration, Datasets search, Spaces semantic search (by capability like TTS/ASR/OCR), and Papers semantic search.",
        "Three-step setup: (1) Open `https://huggingface.co/settings/mcp` while logged in, (2) Pick your client to get a tailored snippet (prefer this over hand-writing config), (3) Paste into your client config and restart.",
        "Extending with Community Tools: browse MCP-compatible Gradio Spaces (`spaces?search=mcp`), add them in `settings/mcp`, and restart your client so it discovers the Space's functions as callable tools."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.11 Gradio MCP Integration & Unit 1 Recap
  // =========================================================================
  {
    id: "mcp-1-11-gradio-recap",
    courseId: "mcp-course",
    chapterNumber: 1,
    unitCode: "1.11",
    unitTitle: "Gradio MCP Integration & Unit 1 Recap",
    hook: "One flag turns a Gradio web UI into an MCP server.",
    intuition: "Set mcp_server=True in Gradio to serve humans and AI agents together.",
    builder: "Exposes /gradio_api/mcp/sse and /schema; bridge stdio-only hosts with mcp-remote.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Type-Hinted Function", detail: "Docstring + Args: -> JSON Schema" },
        { label: "2. launch(mcp_server=True)", detail: "Or export GRADIO_MCP_SERVER=True" },
        { label: "3. Dual Endpoints", detail: "Web UI + /gradio_api/mcp/sse" },
        { label: "4. Host on HF Spaces", detail: "Bridge legacy hosts via mcp-remote" },
      ],
    },
    reference: {
      hfTitle: "1.11 Gradio MCP Integration & Complete Unit 1 Recap",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit1/gradio-mcp",
      cardlets: [
        "Install with `uv pip install \"gradio[mcp]\"`. Launching `demo.launch(mcp_server=True)` (or setting `GRADIO_MCP_SERVER=True`) automatically converts functions to MCP Tools, maps inputs/outputs to schemas, and serves JSON-RPC over HTTP+SSE.",
        "Inspect tool schemas at `http://your-server:port/gradio_api/mcp/schema` or via the 'View API' -> 'MCP' footer link.",
        "Gradio handles base64/image file conversions automatically, though passing full `http://`/`https://` URLs for files is strongly recommended.",
        "Troubleshooting: always include type hints + `Args:` docstrings, accept `str` when unsure about client types, and use `npx mcp-remote <sse-url>` for stdio-only clients like older Claude Desktop.",
        "Unit 1 Recap: Host/Client/Server -> Tools/Resources/Prompts/Sampling -> JSON-RPC 2.0 over stdio or Streamable HTTP/SSE -> Official SDKs & Gradio Spaces."
      ],
      codeSnippet: `import gradio as gr

def letter_counter(word: str, letter: str) -> int:
    """Count occurrences of a letter in a word or text.

    Args:
        word (str): The input text to search through
        letter (str): The letter to search for
    """
    return word.lower().count(letter.lower())

demo = gr.Interface(
    fn=letter_counter,
    inputs=["textbox", "textbox"],
    outputs="number",
    title="Letter Counter",
)

if __name__ == "__main__":
    demo.launch(mcp_server=True)`,
      summaryOutput: "Web UI on :7860 | MCP SSE at /gradio_api/mcp/sse | Schema at /gradio_api/mcp/schema",
      quizzes: [],
    },
  },
];
