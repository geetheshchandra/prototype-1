import type { LearningCard } from "../../../types/curriculum";

export const MCP_UNIT_02_CARDS: LearningCard[] = [
  // =========================================================================
  // 2.1 End-to-End Application Overview
  // =========================================================================
  {
    id: "mcp-2-1-intro",
    courseId: "mcp-course",
    chapterNumber: 2,
    unitCode: "2.1",
    unitTitle: "End-to-End MCP Application Overview",
    hook: "How does one sentiment server serve browsers, IDEs, and Python agents?",
    intuition: "Build the MCP tool once with Gradio, then connect any client.",
    builder: "Gradio + TextBlob on HF Spaces consumed by Cursor, Continue, smolagents, and Tiny Agents.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Gradio Server", detail: "TextBlob sentiment -> UI + MCP SSE" },
        { label: "2. HF Spaces Deploy", detail: "Public *.hf.space/gradio_api/mcp/sse" },
        { label: "3. Multiple Clients", detail: "Cursor, Continue, smolagents, Tiny Agents" },
      ],
    },
    reference: {
      hfTitle: "2.1 Introduction to Building an End-to-End MCP Application",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit2/introduction",
      cardlets: [
        "Unit 2 builds a complete end-to-end sentiment analysis system with three pillars: Server, Clients, and Cloud/Local Deployment.",
        "Server Side: a Gradio `gr.Interface` powered by `TextBlob` exposing sentiment analysis over both a web UI and MCP HTTP+SSE.",
        "Client Side: connect the exact same server to Cursor IDE, Continue + local models (Ollama/llama.cpp/LM Studio), a Gradio + smolagents UI client, Tiny Agents (TS/Python), and local AMD NPU/iGPU Lemonade Server.",
        "Prerequisites: Python 3.10+, Node.js 18+, and a free Hugging Face account for Spaces deployment."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.2 Building & Deploying the Gradio MCP Server
  // =========================================================================
  {
    id: "mcp-2-2-gradio-server",
    courseId: "mcp-course",
    chapterNumber: 2,
    unitCode: "2.2",
    unitTitle: "Building the Gradio MCP Server",
    hook: "Why return a JSON string in Textbox instead of gr.JSON()?",
    intuition: "Returning JSON strings via gr.Textbox ensures broad MCP client compatibility.",
    builder: "app.py uses TextBlob, gr.Textbox outputs, and launch(mcp_server=True) on HF Spaces.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Write app.py", detail: "sentiment_analysis(text: str) -> str" },
        { label: "2. Inspect Schema", detail: "localhost:7860/gradio_api/mcp/schema" },
        { label: "3. Push to HF Space", detail: "app.py + requirements.txt (gradio[mcp])" },
      ],
    },
    reference: {
      hfTitle: "2.2 Building & Deploying the Gradio Sentiment MCP Server",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit2/gradio-server",
      cardlets: [
        "Hugging Face Spaces requires the entry file to be named `app.py` and dependencies listed in `requirements.txt` (`gradio[mcp]`, `textblob`).",
        "`sentiment_analysis(text: str) -> str` computes TextBlob `polarity` (-1 to +1), `subjectivity` (0 to 1), and `assessment` (`positive`/`negative`/`neutral`), returning `json.dumps(result)`.",
        "Notice the intentional choice: `outputs=gr.Textbox()` (instead of `gr.JSON()`) plus `str` parameters give the cleanest serialization across MCP clients.",
        "Local endpoints: web UI at `http://localhost:7860`, MCP SSE at `http://localhost:7860/gradio_api/mcp/sse`, and schema at `http://localhost:7860/gradio_api/mcp/schema`.",
        "Deployed Space endpoint: `https://YOUR_USERNAME-mcp-sentiment.hf.space/gradio_api/mcp/sse`."
      ],
      codeSnippet: `import json
import gradio as gr
from textblob import TextBlob

def sentiment_analysis(text: str) -> str:
    """Analyze the sentiment of the given text.

    Args:
        text (str): The text to analyze
    Returns:
        str: A JSON string containing polarity, subjectivity, and assessment
    """
    blob = TextBlob(text)
    sentiment = blob.sentiment
    result = {
        "polarity": round(sentiment.polarity, 2),
        "subjectivity": round(sentiment.subjectivity, 2),
        "assessment": "positive" if sentiment.polarity > 0 else "negative" if sentiment.polarity < 0 else "neutral",
    }
    return json.dumps(result)

demo = gr.Interface(
    fn=sentiment_analysis,
    inputs=gr.Textbox(placeholder="Enter text to analyze..."),
    outputs=gr.Textbox(),
    title="Text Sentiment Analysis",
    description="Analyze the sentiment of text using TextBlob",
)

if __name__ == "__main__":
    demo.launch(mcp_server=True)`,
      summaryOutput: '{"polarity": 0.85, "subjectivity": 0.9, "assessment": "positive"}',
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.3 Configuring MCP Clients & Cursor
  // =========================================================================
  {
    id: "mcp-2-3-clients",
    courseId: "mcp-course",
    chapterNumber: 2,
    unitCode: "2.3",
    unitTitle: "Configuring MCP Clients & Cursor IDE",
    hook: "When do clients talk HTTP+SSE directly versus needing mcp-remote?",
    intuition: "Modern hosts connect directly by URL; legacy stdio-only hosts bridge via mcp-remote.",
    builder: "Configure mcp.json, config.json, or Cursor mcpServers (native URL or npx mcp-remote).",
    stage: {
      kind: "compare-pair",
      leftTitle: "Native Remote Config",
      leftSubtitle: '{ "mcpServers": { "my-server": { "url": "https://.../sse" } } }',
      rightTitle: "mcp-remote Stdio Bridge",
      rightSubtitle: 'command: "npx", args: ["-y", "mcp-remote", url, "--transport", "sse-only"]',
      defaultSide: "left",
    },
    reference: {
      hfTitle: "2.3 Using MCP Clients & Cursor IDE Configuration",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit2/clients",
      cardlets: [
        "`mcp.json` connects to remote Gradio apps via `transport.type: 'sse'` and `url`, whereas local Python scripts prefer `stdio`.",
        "Cursor IDE supports built-in MCP via Settings (Ctrl/Cmd + Shift + J) -> Tools & Integrations -> Add Custom MCP.",
        "Direct remote config: `{ \"mcpServers\": { \"my-server\": { \"url\": \"https://your-mcp-server.hf.space/gradio_api/mcp/sse\" } } }`.",
        "For legacy stdio-only clients (or Windows `cmd /c`), `npx -y mcp-remote <url> --transport sse-only` runs locally and bridges stdio to the remote SSE server."
      ],
      codeSnippet: `// Cursor macOS legacy bridge vs native remote
{
  "mcpServers": {
    "sentiment-analysis": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://YOURNAME-mcp-sentiment.hf.space/gradio_api/mcp/sse",
        "--transport",
        "sse-only"
      ]
    }
  }
}`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.4 Local & Open-Source Models with Continue
  // =========================================================================
  {
    id: "mcp-2-4-continue",
    courseId: "mcp-course",
    chapterNumber: 2,
    unitCode: "2.4",
    unitTitle: "MCP with Local Models & Continue",
    hook: "Can local open-source models run MCP tools completely offline?",
    intuition: "Pair Continue IDE with llama.cpp, Ollama, or LM Studio and tool-calling models.",
    builder: "Serve GGUF via llama-server, configure .continue/models/, and attach .continue/mcpServers/.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Local Inference", detail: "llama-server -hf Devstral-Small-GGUF" },
        { label: "2. Continue Model Config", detail: ".continue/models/local-models.yaml" },
        { label: "3. MCP Tool Handshake", detail: "User prompt -> tool call -> approval -> result" },
        { label: "4. Attach MCP Server", detail: ".continue/mcpServers/playwright-mcp.yaml" },
      ],
    },
    reference: {
      hfTitle: "2.4 Using MCP with Local and Open Source Models (Continue + llama.cpp)",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit2/continue-client",
      cardlets: [
        "Continue is an open-source VS Code / JetBrains AI assistant that connects local LLMs (via Ollama, `llama.cpp`, or LM Studio) to MCP servers.",
        "Run an OpenAI-compatible local server with `llama-server -hf unsloth/Devstral-Small-2505-GGUF:Q4_K_M`—pick models with native tool calling (Codestral, Qwen, Llama 3.1+).",
        "The Agent Tool Handshake: (1) Tools + chat sent to model, (2) Model emits a JSON tool call, (3) User approves (unless Automatic policy), (4) Continue executes built-in or MCP tool, (5) Result returns to model for next step.",
        "Place model configs in `.continue/models/local-models.yaml` and MCP server configs in `.continue/mcpServers/` (e.g. `@playwright/mcp@latest` to scrape Hacker News into `hn.txt`)."
      ],
      codeSnippet: `# .continue/models/local-models.yaml
name: Llama.cpp model
version: 0.0.1
schema: v1
models:
  - provider: llama.cpp
    model: unsloth/Devstral-Small-2505-GGUF
    apiBase: http://localhost:8080
    defaultCompletionOptions:
      contextLength: 8192
    name: Llama.cpp Devstral-Small
    roles:
      - chat
      - edit

# .continue/mcpServers/playwright-mcp.yaml
name: Playwright mcpServer
version: 0.0.1
schema: v1
mcpServers:
  - name: Browser search
    command: npx
    args:
      - "@playwright/mcp@latest"`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.5 Building an MCP Client with Gradio & smolagents
  // =========================================================================
  {
    id: "mcp-2-5-gradio-client",
    courseId: "mcp-course",
    chapterNumber: 2,
    unitCode: "2.5",
    unitTitle: "Gradio as an MCP Client with smolagents",
    hook: "How do you wrap an MCP-powered Python agent in a chat UI?",
    intuition: "Connect smolagents MCPClient to a remote Space and serve via gr.ChatInterface.",
    builder: "Load tools via MCPClient, pass to CodeAgent + InferenceClientModel, disconnect in finally.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. MCPClient Connect", detail: "SSE URL -> discover remote tools" },
        { label: "2. CodeAgent + Model", detail: "InferenceClientModel(token=HF_TOKEN)" },
        { label: "3. gr.ChatInterface", detail: "fn=lambda m, h: str(agent.run(m))" },
        { label: "4. Clean Shutdown", detail: "finally: mcp_client.disconnect()" },
      ],
    },
    reference: {
      hfTitle: "2.5 Building an MCP Client with Gradio & smolagents",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit2/gradio-client",
      cardlets: [
        "Install `pip install \"smolagents[mcp]\" \"gradio[mcp]\" mcp fastmcp`.",
        "`MCPClient({\"url\": \"https://.../gradio_api/mcp/sse\", \"transport\": \"sse\"})` fetches tools from any running MCP server (e.g., `prime_factors`, `generate_cheetah_image`, `sepia`).",
        "Pass `[*tools]` and `InferenceClientModel(token=os.getenv(\"HF_TOKEN\"))` into `CodeAgent`, and include `additional_authorized_imports=[\"json\", \"ast\", \"urllib\", \"base64\"]` when parsing tool JSON.",
        "Always wrap the Gradio `launch()` in a `try ... finally: mcp_client.disconnect()` block so the long-lived SSE client closes cleanly on exit.",
        "Deploy the client itself to a separate Gradio Space with `requirements.txt` (`gradio[mcp]`, `smolagents[mcp]`)."
      ],
      codeSnippet: `import os
import gradio as gr
from smolagents import InferenceClientModel, CodeAgent, MCPClient

try:
    mcp_client = MCPClient({
        "url": "https://abidlabs-mcp-tool-http.hf.space/gradio_api/mcp/sse",
        "transport": "sse",
    })
    tools = mcp_client.get_tools()
    model = InferenceClientModel(token=os.getenv("HUGGINGFACE_API_TOKEN"))
    agent = CodeAgent(
        tools=[*tools],
        model=model,
        additional_authorized_imports=["json", "ast", "urllib", "base64"],
    )
    demo = gr.ChatInterface(
        fn=lambda message, history: str(agent.run(message)),
        type="messages",
        examples=["Analyze the sentiment of 'This is awesome'"],
        title="Agent with MCP Tools",
    )
    demo.launch()
finally:
    mcp_client.disconnect()`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.6 Tiny Agents with MCP & HF Hub
  // =========================================================================
  {
    id: "mcp-2-6-tiny-agents",
    courseId: "mcp-course",
    chapterNumber: 2,
    unitCode: "2.6",
    unitTitle: "Tiny Agents with MCP & HF Hub",
    hook: "Can 10 lines of JSON or JS/Python wire an MCP agent?",
    intuition: "Tiny Agents turns a tiny config or Agent() call into a full MCP host.",
    builder: "Supports HF Inference Providers or local endpointUrl with mcp-remote Gradio tools.",
    stage: {
      kind: "compare-pair",
      leftTitle: "TypeScript (@huggingface/tiny-agents)",
      leftSubtitle: "new Agent({ provider, model, apiKey, servers }) · npx run",
      rightTitle: "Python (huggingface_hub[mcp])",
      rightSubtitle: "Agent(model, provider, servers) · tiny-agents run agent.json",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "2.6 Building Tiny Agents with MCP and the Hugging Face Hub",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit2/tiny-agents",
      cardlets: [
        "Install `npm install -g npx && npm i mcp-remote`, plus `@huggingface/tiny-agents` (TS) or `pip install \"huggingface_hub[mcp]>=0.32.0\"` (Python).",
        "`agent.json` specifies `model` (e.g. `Qwen/Qwen2.5-72B-Instruct`), `provider` (e.g. `novita`), and `servers` (using `npx mcp-remote` to reach your local or HF Spaces Gradio MCP endpoint).",
        "Swap `provider` for `\"endpointUrl\": \"http://localhost:1234/v1\"` to target any local OpenAI-compatible inference server (e.g. running `Qwen/Qwen3-32B`).",
        "Programmatic SDKs let an agent combine multiple MCP servers—such as reading a file with the filesystem server, calling your Gradio sentiment tool, and writing the result back."
      ],
      codeSnippet: `// TypeScript Custom Tiny Agent connecting to Gradio MCP
const agent = new Agent({
  provider: process.env.PROVIDER ?? "novita",
  model: process.env.MODEL_ID ?? "Qwen/Qwen2.5-72B-Instruct",
  apiKey: process.env.HF_TOKEN,
  servers: [
    {
      command: "npx",
      args: [
        "mcp-remote",
        "https://YOUR_USERNAME-mcp-sentiment.hf.space/gradio_api/mcp/sse"
      ]
    }
  ],
});`,
      table: {
        headers: ["Field", "Purpose"],
        rows: [
          ["model", "Open-source model ID for reasoning and tool calling"],
          ["provider", "HF Inference Provider (e.g. novita) or omit when using endpointUrl"],
          ["endpointUrl", "Optional local OpenAI-compatible URL (e.g. http://localhost:1234/v1)"],
          ["servers", "List of stdio or mcp-remote bridged MCP servers"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.7 Local Tiny Agents with AMD NPU & iGPU (Lemonade Server)
  // =========================================================================
  {
    id: "mcp-2-7-lemonade",
    courseId: "mcp-course",
    chapterNumber: 2,
    unitCode: "2.7",
    unitTitle: "Local Tiny Agents with AMD NPU & iGPU",
    hook: "How do you run an MCP resume-screening agent 100% privately?",
    intuition: "Lemonade Server accelerates local models on AMD NPU/iGPU for private MCP workflows.",
    builder: "Point Tiny Agents endpointUrl at :8000/api/ with Jan-Nano and DesktopCommanderMCP.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Lemonade Server", detail: "Vulkan iGPU / OGA NPU at :8000/api/" },
        { label: "2. Local Tool Model", detail: "Qwen3-8B-GGUF or Jan-Nano-4B / xLAM-Hybrid" },
        { label: "3. Desktop Commander", detail: "18 local file & shell MCP tools" },
        { label: "4. Private Screening", detail: "Read job_description & resumes on-device" },
      ],
    },
    reference: {
      hfTitle: "2.7 Local Tiny Agents with AMD NPU and iGPU Acceleration",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit2/lemonade-server",
      cardlets: [
        "Lemonade Server (`lemonade-sdk==8.0.3` on Linux via `lemonade-server-dev serve`, or Windows installer) runs local LLMs with CPU, Vulkan iGPU (Ryzen AI / Radeon), and ONNX Runtime GenAI (OGA) NPU acceleration on Windows Ryzen AI 300 PCs.",
        "Configure `agent.json` with `\"endpointUrl\": \"http://localhost:8000/api/\"` to pair Tiny Agents with local models like `Qwen3-8B-GGUF`, `user.jan-nano` (`Menlo/Jan-nano-gguf:jan-nano-4b-Q4_0.gguf`), or NPU+iGPU hybrid `Llama-xLAM-2-8b-fc-r-Hybrid`.",
        "Private Resume Assistant: attach `@wonderwhy-er/desktop-commander` (18 tools including `read_file`, `write_file`, `list_directory`, `search_code`, `execute_command`) so Tiny Agents evaluates `job_description.md` and `candidates/john_resume.md` and writes `invitation.md` strictly on-device.",
        "Tip: add a custom `PROMPT.md` next to `agent.json` to make small local models more assertive and avoid redundant tool calls."
      ],
      codeSnippet: `{
  "model": "user.jan-nano",
  "endpointUrl": "http://localhost:8000/api/",
  "servers": [
    {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@wonderwhy-er/desktop-commander"]
    }
  ]
}`,
      rawOutput: `Agent loaded with 18 tools: read_file, write_file, list_directory, search_code, execute_command...
» Read job_description.md and check candidates/john_resume.md
<Tool>read_file {"path": "candidates/john_resume.md"}
John Doe is a strong fit for the Senior Food Technology Engineer role.`,
      quizzes: [],
    },
  },
];
