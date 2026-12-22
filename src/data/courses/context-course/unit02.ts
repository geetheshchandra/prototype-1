import type { LearningCard } from "../../../types/curriculum";

export const CONTEXT_UNIT_02_CARDS: LearningCard[] = [
  // =========================================================================
  // 2.1 Introduction to MCP & Skills + MCP
  // =========================================================================
  {
    id: "ctx-2-1-intro",
    courseId: "context-course",
    chapterNumber: 2,
    unitCode: "2.1",
    unitTitle: "MCP for Code Agents & Skills + MCP",
    hook: "When do static Skills fall short, and what fills the gap?",
    intuition: "Skills teach how to work; MCP gives live access to tools, files, and APIs.",
    builder: "MCP solves the M×N adapter problem; combine Skills (knowledge) with MCP (execution).",
    stage: {
      kind: "compare-pair",
      leftTitle: "Skills (Static Knowledge)",
      leftSubtitle: "Teach how to do a task · guidelines, schemas, local scripts",
      rightTitle: "MCP (Dynamic Capabilities)",
      rightSubtitle: "Give ability to act · live APIs, DB queries, authenticated tools",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "2.1 Introduction to Model Context Protocol for Code Agents",
      hfUrl: "https://huggingface.co/learn/context-course/unit2/introduction",
      cardlets: [
        "Unit 1 Skills are static pre-written context living alongside your project; they cannot fetch live external state or call authenticated remote services on their own.",
        "MCP fills that gap as an open universal adapter between AI agents and external data, files, databases, and APIs—eliminating M×N custom integrations.",
        "Although Skills have absorbed some prompt-level workflows, MCP remains essential for live tool execution, APIs, and authenticated enterprise integrations.",
        "Complementary rule of thumb: Skills teach an AI *how* to do something; MCP gives it the *ability* to do it."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.2 MCP Key Concepts, Architecture & Transports
  // =========================================================================
  {
    id: "ctx-2-2-architecture",
    courseId: "context-course",
    chapterNumber: 2,
    unitCode: "2.2",
    unitTitle: "MCP Architecture, Capabilities & Transports",
    hook: "Which transport replaced legacy HTTP+SSE for remote MCP servers?",
    intuition: "Streamable HTTP handles remote servers; stdio runs local subprocesses via JSON-RPC.",
    builder: "Host/Client/Server exchange Tools (~90% of usage), Resources, and Prompts across 5 lifecycle steps.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Stdio Transport (Local)",
      leftSubtitle: "Subprocess stdin/stdout · zero network · fastest & local-only",
      rightTitle: "Streamable HTTP (Remote)",
      rightSubtitle: "Single HTTP POST + optional SSE stream · 2025-03-26 standard",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "2.2 MCP Key Concepts, Capabilities, JSON-RPC & Transports",
      hfUrl: "https://huggingface.co/learn/context-course/unit2/key-concepts",
      cardlets: [
        "Three roles: Host (runs the code agent: Claude Code, Codex, OpenCode, Pi), Client (protocol handler inside the Host), and Server (exposes capabilities via MCP).",
        "Three capability types: Tools (model-controlled callable functions, ~90% of real-world MCP usage), Resources (application-controlled read-only URIs like `file:///code.py`), and Prompts (user-controlled templates).",
        "JSON-RPC 2.0 wire methods: `tools/list`, `tools/call`, `resources/list`, `resources/read`, and `prompts/get`.",
        "Transports: Stdio for fast local subprocesses; Streamable HTTP (introduced 2025-03-26, superseding deprecated 2024-11-05 HTTP+SSE) for cloud/remote deployments with auth headers and sessions.",
        "5-step lifecycle: Configuration -> Connection -> Discovery -> Operation -> Shutdown."
      ],
      table: {
        headers: ["Aspect", "Tools", "Resources", "Prompts"],
        rows: [
          ["Control", "Model-controlled", "Application-controlled", "User-controlled"],
          ["Mutability", "Can modify state", "Read-only", "Static template"],
          ["Invocation", "Agent decides when", "Agent requests by URI", "Host/user provides"],
          ["Example", "search_github()", "file:///path/to/code.py", "code_review template"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.3 Building MCP Servers with Python (FastMCP)
  // =========================================================================
  {
    id: "ctx-2-3-building-servers",
    courseId: "context-course",
    chapterNumber: 2,
    unitCode: "2.3",
    unitTitle: "Building MCP Servers with FastMCP",
    hook: "How does FastMCP turn plain Python functions into tool schemas?",
    intuition: "Decorators inspect type hints and docstrings to auto-generate JSON Schemas.",
    builder: "Install mcp[cli], define @mcp.tool/@resource/@prompt, return error strings, test with mcp dev.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Install mcp[cli]", detail: 'pip install "mcp[cli]"' },
        { label: "2. Decorate Functions", detail: "@mcp.tool(), @mcp.resource(), @mcp.prompt()" },
        { label: "3. Return Error Strings", detail: "Never raise uncaught exceptions to agent" },
        { label: "4. Inspect Locally", detail: "mcp dev server.py or npx inspector" },
      ],
    },
    reference: {
      hfTitle: "2.3 Building MCP Servers with Python (FastMCP SDK)",
      hfUrl: "https://huggingface.co/learn/context-course/unit2/building-servers",
      cardlets: [
        "`pip install \"mcp[cli]\"` installs the FastMCP SDK plus the `mcp` dev CLI.",
        "`FastMCP('name')` automatically infers parameter types from Python type hints, extracts descriptions from docstrings, generates JSON Schemas, and defaults to stdio transport.",
        "Expose read-only docs via `@mcp.resource('doc://api/overview')` (no parameters) and instruction templates via `@mcp.prompt()`.",
        "Error handling best practice: catch errors (like division by zero or `json.JSONDecodeError`) and return descriptive error strings rather than crashing with uncaught exceptions.",
        "Test locally with `mcp dev server.py` or `npx @modelcontextprotocol/inspector python server.py`."
      ],
      codeSnippet: `from mcp.server.fastmcp import FastMCP

mcp = FastMCP("safe-operations")

@mcp.tool()
def divide(numerator: float, denominator: float) -> str:
    """Divide two numbers safely.

    Args:
        numerator: The dividend
        denominator: The divisor
    """
    if denominator == 0:
        return "Error: Cannot divide by zero"
    return f"Result: {numerator / denominator}"

@mcp.resource("doc://api/overview")
def api_overview() -> str:
    """API overview and rate limits."""
    return "Rate limit: 100 req/min"

if __name__ == "__main__":
    mcp.run()`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.4 Quiz 1: MCP Fundamentals
  // =========================================================================
  {
    id: "ctx-2-4-quiz1",
    courseId: "context-course",
    chapterNumber: 2,
    unitCode: "2.4",
    unitTitle: "Quiz 1: MCP Fundamentals",
    hook: "Can you pair MCP roles, capabilities, and transports accurately?",
    intuition: "Check Hosts/Clients/Servers, Tools/Resources/Prompts, and Stdio vs Streamable HTTP.",
    builder: "All 5 official Context Course Unit 2 Quiz 1 questions.",
    stage: {
      kind: "quiz-preview",
      question: "Which statement accurately pairs MCP's two standard transport mechanisms?",
      options: [
        { text: "Stdio for local servers, Streamable HTTP for remote servers", correct: true },
        { text: "HTTP+SSE is the only remote transport option", correct: false },
        { text: "Always use Streamable HTTP—even locally", correct: false },
      ],
      explanation: "Stdio is fastest and safest for local subprocesses; Streamable HTTP is the modern standard for remote servers.",
    },
    reference: {
      hfTitle: "2.4 Quiz 1: MCP Fundamentals (All 5 Official Questions)",
      hfUrl: "https://huggingface.co/learn/context-course/unit2/quiz1",
      cardlets: [
        "All 5 official Unit 2 Quiz 1 questions covering the M×N problem, Host/Client/Server roles, Tools/Resources/Prompts, transport selection, and Skills vs MCP."
      ],
      quizzes: [
        {
          id: "ctx-u2-q1-1",
          question: "1. What is the M×N Integration Problem?",
          options: [
            { text: "Without MCP, you need M agents × N tools separate integrations", correct: true },
            { text: "Agents can only integrate with one tool at a time", correct: false },
            { text: "MCP requires a different implementation for every agent", correct: false },
            { text: "Modern APIs eliminate the need for MCP", correct: false },
          ],
          explanation: "Without a standard protocol, each of M agents needs custom integration code for each of N tools.",
        },
        {
          id: "ctx-u2-q1-2",
          question: "2. What are the three roles in MCP: Hosts, Clients, and Servers?",
          options: [
            { text: "Host runs the agent, Client requests capabilities, Server provides them", correct: true },
            { text: "Server runs the agent, Client provides data, Host makes requests", correct: false },
            { text: "Client runs the agent, Server requests capabilities, Host provides them", correct: false },
            { text: "All three are interchangeable roles", correct: false },
          ],
          explanation: "The Host is the agent environment, the Client handles the MCP protocol, and the Server exposes capabilities.",
        },
        {
          id: "ctx-u2-q1-3",
          question: "3. How do Tools, Resources, and Prompts differ in MCP?",
          options: [
            { text: "Tools: callable functions | Resources: read-only data | Prompts: instruction templates", correct: true },
            { text: "Tools: static data | Resources: callable functions | Prompts: configurations", correct: false },
            { text: "All three are the same capability type", correct: false },
            { text: "Resources and Prompts don't exist in modern MCP", correct: false },
          ],
          explanation: "Tools perform actions, Resources serve read-only context by URI, and Prompts provide instruction templates.",
        },
        {
          id: "ctx-u2-q1-4",
          question: "4. Which MCP transport mechanisms are standard?",
          options: [
            { text: "Stdio for local servers, Streamable HTTP for remote servers", correct: true },
            { text: "HTTP+SSE is the only remote transport option", correct: false },
            { text: "Always use Streamable HTTP—it's more powerful", correct: false },
            { text: "Transport is irrelevant; MCP hides it from agents", correct: false },
          ],
          explanation: "Stdio runs local servers with zero network overhead; Streamable HTTP serves remote servers.",
        },
        {
          id: "ctx-u2-q1-5",
          question: "5. How do Skills and MCP complement each other?",
          options: [
            { text: "Skills: static context. MCP: dynamic, real-time access to tools and data", correct: true },
            { text: "MCP is just a newer name for Skills", correct: false },
            { text: "MCP is only for APIs; Skills are for everything else", correct: false },
            { text: "You have to choose between Skills and MCP", correct: false },
          ],
          explanation: "Skills teach an agent *how* to perform a task; MCP gives it live tools and data.",
        },
      ],
    },
  },

  // =========================================================================
  // 2.5 Configuring Agents as MCP Clients
  // =========================================================================
  {
    id: "ctx-2-5-mcp-clients",
    courseId: "context-course",
    chapterNumber: 2,
    unitCode: "2.5",
    unitTitle: "Configuring Agents as MCP Clients",
    hook: "How do Claude Code, Codex, OpenCode, and Pi wire MCP servers?",
    intuition: "Name a server, choose stdio or Streamable HTTP, and keep secrets in env vars.",
    builder: "Use claude mcp add, codex config.toml, opencode.json, or pi-mcp-adapter + .mcp.json.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a code agent to inspect its MCP client setup:",
      items: [
        { label: "Claude Code", output: "claude mcp add --transport stdio|http --scope local|project|user" },
        { label: "Codex", output: "codex mcp add or ~/.codex/config.toml & .codex/config.toml" },
        { label: "OpenCode", output: 'opencode.json "mcp" block · opencode mcp debug <name>' },
        { label: "Pi", output: "pi install npm:pi-mcp-adapter + .mcp.json · /mcp tools" },
      ],
    },
    reference: {
      hfTitle: "2.5 Configuring Code Agents as MCP Clients",
      hfUrl: "https://huggingface.co/learn/context-course/unit2/mcp-clients",
      cardlets: [
        "Claude Code: `claude mcp add --transport stdio <name> -- <cmd>` or `--transport http <name> <url>`. Supports `local` (default, `~/.claude.json`), `project` (`.mcp.json` committed to git), and `user` scopes; inspect with `claude mcp list` or `/mcp`.",
        "Codex: `codex mcp add <name> --env VAR=VAL -- <cmd>` or TOML `[mcp_servers.<name>]` in `~/.codex/config.toml` (global) or `.codex/config.toml` (project); toggle `enabled = false` to pause.",
        "OpenCode: JSON `" + "mcp" + "` object in `opencode.json` (`type: 'local'|'remote'`), plus `opencode mcp list|debug|auth|logout`.",
        "Pi: install `pi install npm:pi-mcp-adapter`, configure `.mcp.json` (`mcpServers`), and manage in-session with `/mcp`, `/mcp tools`, `/mcp reconnect`.",
        "Connect HF's official Hub server across all agents via `https://huggingface.co/mcp?login`. Best practices: env vars for secrets, absolute paths for local scripts, one server per capability area."
      ],
      codeSnippet: `# Claude Code: local stdio + remote HF MCP
claude mcp add --transport stdio calculator -- python /abs/path/server.py
claude mcp add --transport http --scope user hf-mcp "https://huggingface.co/mcp?login"

# Codex (~/.codex/config.toml)
[mcp_servers.hf-mcp]
url = "https://huggingface.co/mcp?login"`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.6 Gradio MCP Integration & Security
  // =========================================================================
  {
    id: "ctx-2-6-gradio-mcp",
    courseId: "context-course",
    chapterNumber: 2,
    unitCode: "2.6",
    unitTitle: "Gradio MCP Integration & Auth Caveats",
    hook: "Does Gradio's launch(auth=...) protect its MCP endpoint too?",
    intuition: "No—Gradio auth gates the web UI only, leaving /gradio_api/mcp/ open unless proxied.",
    builder: "Use mcp_server=True, @gr.api() for MCP-only tools, @gr.mcp.resource(), and private Spaces/reverse proxy.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Web UI + MCP Tools",
      leftSubtitle: "gr.Blocks + launch(mcp_server=True) -> UI at :7860 + /gradio_api/mcp/",
      rightTitle: "MCP-Only & Resources",
      rightSubtitle: "@gr.api() hides tools from UI · @gr.mcp.resource('uri://') exposes data",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "2.6 Gradio MCP Integration: Web UIs, @gr.api(), Auth & Spaces",
      hfUrl: "https://huggingface.co/learn/context-course/unit2/gradio-mcp",
      cardlets: [
        "Install `pip install \"gradio[mcp]\"`. `demo.launch(mcp_server=True)` serves both a human web UI and a Streamable HTTP MCP endpoint at `/gradio_api/mcp/` (e.g. `https://user-space.hf.space/gradio_api/mcp/`).",
        "Advanced decorators: `@gr.mcp.resource('config://api')` exposes read-only URI resources; `@gr.api()` registers tools accessible *only* via MCP (hidden from the browser UI, e.g. `query_database`, `send_email`).",
        "Critical Security Note: Gradio's `auth=authenticate` parameter gates ONLY the web UI with HTTP Basic Auth—it does NOT protect `/gradio_api/mcp/`. In production, put a reverse proxy in front of `/gradio_api/mcp/`, deploy a private HF Space, or use an MCP Authorization gateway.",
        "Schema & performance rules: every function needs full type hints, a docstring with `Args:` and `Returns:`, simple return types (or JSON strings), ~60s timeout awareness, and input size caps."
      ],
      codeSnippet: `import gradio as gr

@gr.mcp.resource("config://api")
def api_documentation() -> str:
    """API documentation and endpoints."""
    return "GET /users | POST /users | Bearer Auth"

@gr.api()
def query_database(sql: str) -> str:
    """Execute a database query (MCP only, hidden from web UI).

    Args:
        sql: SQL query string
    Returns:
        Query results
    """
    return "Query results..."`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.7 Hands-On: Build & Deploy Text Processor MCP Server
  // =========================================================================
  {
    id: "ctx-2-7-hands-on",
    courseId: "context-course",
    chapterNumber: 2,
    unitCode: "2.7",
    unitTitle: "Hands-On: Text Processor MCP Server",
    hook: "How do you ship one text toolkit for local CLI and Spaces?",
    intuition: "Build FastMCP tools first, wrap them in Gradio Blocks, and deploy to Spaces.",
    builder: "Exposes analyze_text, extract_keywords, check_reading_level (Flesch-Kincaid), and reverse_text.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. FastMCP server.py", detail: "4 tools + mcp dev inspection" },
        { label: "2. Gradio app.py", detail: "Tabs + Slider + mcp_server=True" },
        { label: "3. Deploy to Spaces", detail: "app.py + requirements.txt (gradio>=4)" },
        { label: "4. Connect 4 Agents", detail: "https://USER-text-processor.hf.space/gradio_api/mcp/" },
      ],
    },
    reference: {
      hfTitle: "2.7 Hands-On: Build and Deploy the Text Processor MCP Server",
      hfUrl: "https://huggingface.co/learn/context-course/unit2/hands-on",
      cardlets: [
        "Part 1 (`server.py` with FastMCP): implements `analyze_text` (word/char/sentence counts, avg lengths, unique words), `extract_keywords` (stopword filtering + `Counter.most_common`), `check_reading_level` (Flesch-Kincaid Grade formula), and `reverse_text`.",
        "Test Part 1 locally via `mcp dev server.py` in the MCP Inspector.",
        "Part 2 (`app.py` with Gradio): wraps `analyze_text`, `extract_keywords` (with `gr.Slider(1, 20)`), and `check_reading_level` in `gr.Blocks(title='Text Processor')` with `demo.launch(mcp_server=True)`.",
        "Part 3 (Spaces): create a Gradio Space (`text-processor-mcp`), push `app.py` + `requirements.txt`, and wire `https://YOUR-USERNAME-text-processor-mcp.hf.space/gradio_api/mcp/` into Claude Code, Codex, OpenCode, or Pi."
      ],
      codeSnippet: `@mcp.tool()
def check_reading_level(text: str) -> str:
    """Estimate reading difficulty level via Flesch-Kincaid Grade."""
    sentences = max(text.count(".") + text.count("!") + text.count("?"), 1)
    words = len(text.split())
    syllables = sum(text.lower().count(v) for v in "aeiou")
    if words == 0:
        return json.dumps({"error": "No text to analyze"})
    grade = max(0, round((0.39 * (words / sentences)) + (11.8 * (syllables / words)) - 15.59, 1))
    level = (
        "Elementary School" if grade < 6
        else "Middle School" if grade < 9
        else "High School" if grade < 13
        else "College/Academic"
    )
    return json.dumps({"grade_level": grade, "reading_level": level})`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.8 Quiz 2: MCP in Practice
  // =========================================================================
  {
    id: "ctx-2-8-quiz2",
    courseId: "context-course",
    chapterNumber: 2,
    unitCode: "2.8",
    unitTitle: "Quiz 2: MCP in Practice",
    hook: "Ready to verify FastMCP, Gradio MCP, Spaces, and MCP security?",
    intuition: "Test schema generation, transport choices, client config, and secret hygiene.",
    builder: "All 8 official Context Course Unit 2 Quiz 2 questions.",
    stage: {
      kind: "quiz-preview",
      question: "How should API secrets be managed in MCP server configurations?",
      options: [
        { text: "Use environment variables for secrets; never hardcode them in config", correct: true },
        { text: "Hardcode tokens in config if the repo is private", correct: false },
        { text: "Use relative paths in server configuration", correct: false },
      ],
      explanation: "Keep secrets in environment variables (and use absolute paths for local scripts) to prevent leaks.",
    },
    reference: {
      hfTitle: "2.8 Quiz 2: MCP in Practice (All 8 Official Questions)",
      hfUrl: "https://huggingface.co/learn/context-course/unit2/quiz2",
      cardlets: [
        "All 8 official Unit 2 Quiz 2 questions covering FastMCP decorators, type hints/docstrings, Tools/Resources/Prompts, Gradio `mcp_server=True`, agent config, HF Spaces deployment, transports, and security."
      ],
      quizzes: [
        {
          id: "ctx-u2-q2-1",
          question: "1. What is the simplest way to build an MCP server in Python?",
          options: [
            { text: "Use FastMCP decorators (@mcp.tool()) to define functions as MCP tools", correct: true },
            { text: "Write raw JSON-RPC messages for each tool", correct: false },
            { text: "Gradio is the only way to build MCP servers", correct: false },
            { text: "MCP servers must be written in JavaScript", correct: false },
          ],
          explanation: "FastMCP infers types from signatures and handles JSON-RPC automatically.",
        },
        {
          id: "ctx-u2-q2-2",
          question: "2. Why do Type Hints and Docstrings matter in MCP servers?",
          options: [
            { text: "Type hints and docstrings are essential for MCP tool schemas", correct: true },
            { text: "Type hints are optional; MCP infers types from usage", correct: false },
            { text: "Only Gradio MCP requires type hints", correct: false },
            { text: "Docstrings are just for human readers", correct: false },
          ],
          explanation: "Type hints generate parameter schemas and docstrings provide descriptions for agents.",
        },
        {
          id: "ctx-u2-q2-3",
          question: "3. How do Tools, Resources, and Prompts compare?",
          options: [
            { text: "Tools: actions | Resources: read-only data | Prompts: instructions", correct: true },
            { text: "Tools and Resources are interchangeable", correct: false },
            { text: "Resources are for UI only, not for agents", correct: false },
            { text: "Prompts are the same as Tools", correct: false },
          ],
          explanation: "Tools execute actions, Resources provide read-only data, and Prompts template agent instructions.",
        },
        {
          id: "ctx-u2-q2-4",
          question: "4. How do you enable MCP support in a Gradio app?",
          options: [
            { text: "Use demo.launch(mcp_server=True) to enable MCP automatically", correct: true },
            { text: "Gradio and MCP are separate; you need both libraries", correct: false },
            { text: "You need to manually implement the MCP protocol in Gradio", correct: false },
            { text: "Gradio MCP only works with simple functions", correct: false },
          ],
          explanation: "`mcp_server=True` exposes both the web UI and the `/gradio_api/mcp/` endpoint.",
        },
        {
          id: "ctx-u2-q2-5",
          question: "5. How do you configure code agents to use MCP servers?",
          options: [
            { text: "Configure servers via CLI commands (like claude mcp add) or config files, depending on the agent", correct: true },
            { text: "Agents automatically discover all available MCP servers", correct: false },
            { text: "You need a special GUI tool to configure MCP servers", correct: false },
            { text: "Each agent needs its own custom MCP SDK integration", correct: false },
          ],
          explanation: "Agents ship built-in MCP clients configured via CLI or config files (`config.toml`, `opencode.json`, `.mcp.json`).",
        },
        {
          id: "ctx-u2-q2-6",
          question: "6. How do you deploy a Gradio MCP server to Hugging Face Spaces?",
          options: [
            { text: "Create a Space, upload app.py with mcp_server=True, add requirements.txt", correct: true },
            { text: "Spaces doesn't support MCP yet", correct: false },
            { text: "You need to configure network ports and manage server processes", correct: false },
            { text: "MCP servers on Spaces only work with private access", correct: false },
          ],
          explanation: "HF Spaces builds `app.py` + `requirements.txt` and exposes `/gradio_api/mcp/` automatically.",
        },
        {
          id: "ctx-u2-q2-7",
          question: "7. Which transport should you pick for local vs remote MCP servers?",
          options: [
            { text: "Use stdio for local servers, Streamable HTTP for remote deployment", correct: true },
            { text: "Streamable HTTP is always better because it's 'network-native'", correct: false },
            { text: "Once deployed, you must switch from stdio to Streamable HTTP", correct: false },
            { text: "Transport is internal to MCP; agents don't see the difference", correct: false },
          ],
          explanation: "Use stdio locally for speed and zero network exposure, and Streamable HTTP for remote cloud deployments.",
        },
        {
          id: "ctx-u2-q2-8",
          question: "8. What is the key security rule for MCP configuration?",
          options: [
            { text: "Use environment variables for secrets; never hardcode them in config", correct: true },
            { text: "Hardcode API tokens in config if it's 'private'", correct: false },
            { text: "Use relative paths in server configuration", correct: false },
            { text: "There's no security consideration for MCP configuration", correct: false },
          ],
          explanation: "Keep secrets in environment variables so configs can be committed safely to version control.",
        },
      ],
    },
  },
];
