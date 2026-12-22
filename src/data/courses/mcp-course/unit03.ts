import type { LearningCard } from "../../../types/curriculum";

export const MCP_UNIT_03_CARDS: LearningCard[] = [
  // =========================================================================
  // 3.1 Custom Workflow Servers Overview (CodeCraft Studios)
  // =========================================================================
  {
    id: "mcp-3-1-intro",
    courseId: "mcp-course",
    chapterNumber: 3,
    unitCode: "3.1",
    unitTitle: "Custom Workflow Servers Overview",
    hook: "Should MCP servers hardcode rules or feed raw context to Claude?",
    intuition: "Give the model clean raw data and templates—let LLM reasoning decide.",
    builder: "Unit 3 builds a 3-module PR, GitHub Actions, and Slack workflow server.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Rigid Rule-Based Script",
      leftSubtitle: "Hardcoded file-extension heuristics · brittle across codebases",
      rightTitle: "MCP Intelligence Pattern",
      rightSubtitle: "Tools gather raw git/CI data -> Claude analyzes -> Prompts format",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "3.0 Building Custom Workflow Servers for Claude Code",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit3/introduction",
      cardlets: [
        "Real-world case study (CodeCraft Studios): developers ship cryptic PRs ('stuff', 'fix'), miss Tuesday CI failures until Friday outages, and waste weekends debugging already-fixed APIs.",
        "Core MCP Philosophy: don't build rigid decision trees into your server. Provide clean, structured raw data via Tools and standardized formatting via Prompts, and let Claude Code do the intelligent reasoning.",
        "Three progressive modules: Module 1 (Build MCP Server with PR analysis tools), Module 2 (GitHub Actions webhook + Cloudflare Tunnel + MCP Prompts), Module 3 (Slack notification integration).",
        "Tested directly in Claude Code using `claude mcp add pr-agent -- uv --directory /abs/path/to/starter run server.py`."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.2 Module 1: Build PR Agent Server, Token Limits & MCP Roots
  // =========================================================================
  {
    id: "mcp-3-2-build-server",
    courseId: "mcp-course",
    chapterNumber: 3,
    unitCode: "3.2",
    unitTitle: "Module 1: PR Tools, Token Limits & Roots",
    hook: "Why did git diff crash MCP with 262,521 tokens?",
    intuition: "Bound diff output under 25k tokens and resolve cwd via MCP Roots.",
    builder: "Use max_diff_lines truncation, context.session.list_roots(), and JSON error returns.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Resolve MCP Roots", detail: "context.session.list_roots() -> cwd" },
        { label: "2. Bound Diff Output", detail: "max_diff_lines=500 (<25k token cap)" },
        { label: "3. List PR Templates", detail: "7 templates (bug, feature, docs, sec...)" },
        { label: "4. Suggest & Validate", detail: "uv run validate_starter.py & pytest" },
      ],
    },
    reference: {
      hfTitle: "3.1 Module 1: Build MCP Server (Output Limits & MCP Roots)",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit3/build-mcp-server",
      cardlets: [
        "Three core PR Tools: `analyze_file_changes` (git diff, `--name-status`, `--stat`, `git log`), `get_pr_templates` (reads 7 markdown templates: bug, feature, docs, refactor, test, performance, security), and `suggest_template`.",
        "Critical Constraint — 25,000-Token Limit: large git diffs (e.g., 262,521 tokens) exceed MCP's per-response limit. Fix by adding `include_diff: bool = True`, `max_diff_lines: int = 500`, summary `--stat` first, and clear truncation notices.",
        "Critical Gotcha — Working Directory & MCP Roots: MCP servers run in their own install folder by default, not Claude's repo! Call `roots_result = await mcp.get_context().session.list_roots()` and pass `cwd=roots_result.roots[0].uri.path` to `subprocess.run`.",
        "Always return valid JSON strings even on exceptions (`json.dumps({'error': str(e)})`) so Claude can recover gracefully."
      ],
      codeSnippet: `@mcp.tool()
async def analyze_file_changes(
    base_branch: str = "main",
    include_diff: bool = True,
    max_diff_lines: int = 500,
) -> str:
    """Analyze git diff safely within MCP's 25k token limit."""
    context = mcp.get_context()
    roots_result = await context.session.list_roots()
    working_dir = roots_result.roots[0].uri.path

    diff_res = subprocess.run(
        ["git", "diff", f"{base_branch}...HEAD"],
        capture_output=True, text=True, cwd=working_dir
    )
    lines = diff_res.stdout.split("\\n")
    if len(lines) > max_diff_lines:
        diff_out = "\\n".join(lines[:max_diff_lines]) + f"\\n... Truncated ({len(lines)} total lines)"
    else:
        diff_out = diff_res.stdout
    return json.dumps({"diff": diff_out if include_diff else "Skipped", "total_lines": len(lines)})`,
      rawOutput: `Error: MCP tool response (262521 tokens) exceeds maximum allowed tokens (25000)`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.3 Module 2: GitHub Actions Integration & MCP Prompts
  // =========================================================================
  {
    id: "mcp-3-3-github-actions",
    courseId: "mcp-course",
    chapterNumber: 3,
    unitCode: "3.3",
    unitTitle: "Module 2: GitHub Webhooks & MCP Prompts",
    hook: "How does a local stdio MCP server hear live GitHub CI events?",
    intuition: "A companion webhook server catches GitHub POSTs and writes JSON for MCP tools.",
    builder: "Expose port 8080 via Cloudflare Tunnel, store github_events.json, add 4 Prompts.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. GitHub Webhook", detail: "workflow_run -> Cloudflare Tunnel" },
        { label: "2. webhook_server.py", detail: "Port 8080 -> writes github_events.json" },
        { label: "3. CI Monitoring Tools", detail: "get_recent_actions_events & status" },
        { label: "4. 4 MCP Prompts", detail: "Standardized CI analysis & debug" },
      ],
    },
    reference: {
      hfTitle: "3.2 Module 2: GitHub Actions Integration & MCP Prompts",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit3/github-actions-integration",
      cardlets: [
        "Clean separation of concerns: run `webhook_server.py` (port 8080) to receive HTTP GitHub webhooks and append them to `github_events.json`, while `server.py` stays focused on MCP stdio tools and prompts.",
        "Local testing: expose your webhook receiver to GitHub with `cloudflared tunnel --url http://localhost:8080` and configure the repo webhook URL to `<tunnel>/webhook/github`.",
        "Two new CI Tools: `get_recent_actions_events(limit)` and `get_workflow_status()` (filters `workflow_run` events and groups latest status by workflow name).",
        "Four `@mcp.prompt()` workflow templates: `analyze_ci_results`, `create_deployment_summary`, `generate_pr_status_report`, and `troubleshoot_workflow_failure`—user-initiated prompts that make team reporting consistent."
      ],
      codeSnippet: `EVENTS_FILE = Path(__file__).parent / "github_events.json"

@mcp.tool()
async def get_recent_actions_events(limit: int = 10) -> str:
    """Read recent GitHub Actions events stored by webhook_server.py."""
    if not EVENTS_FILE.exists():
        return json.dumps([])
    events = json.loads(EVENTS_FILE.read_text())
    return json.dumps(events[-limit:], indent=2)

# Run services in parallel terminals:
# 1) python webhook_server.py
# 2) uv run server.py
# 3) cloudflared tunnel --url http://localhost:8080`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.4 Module 3: Slack Notifications & Solution Walkthrough
  // =========================================================================
  {
    id: "mcp-3-4-slack-walkthrough",
    courseId: "mcp-course",
    chapterNumber: 3,
    unitCode: "3.4",
    unitTitle: "Module 3: Slack Alerts & Full Walkthrough",
    hook: "How do Tools, Resources, and Prompts team up for CI alerts?",
    intuition: "Tools fetch CI data, Prompts format Slack markdown, Tools post the alert.",
    builder: "Use SLACK_WEBHOOK_URL env var, mrkdwn:true, Resources (team://, hub://), and Prompts.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Read CI Events", detail: "get_recent_actions_events tool" },
        { label: "2. Format with Prompt", detail: "format_ci_failure_alert / success" },
        { label: "3. Post to Slack", detail: "send_slack_notification (mrkdwn:true)" },
        { label: "4. Hub & Team Context", detail: "file://, git://, team://, hub:// resources" },
      ],
    },
    reference: {
      hfTitle: "3.3–3.4 Module 3: Slack Notification & Solution Walkthrough",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit3/slack-notification",
      cardlets: [
        "`send_slack_notification(message: str)` reads `SLACK_WEBHOOK_URL` from the environment (never hardcode or commit webhook secrets!), POSTs `{\"text\": message, \"mrkdwn\": True}` with a request timeout, and returns status.",
        "Slack markdown formatting quirk: use `*bold*` (single asterisks, NOT `**bold**`), `_italic_`, `` `code` ``, and `<url|Label>` links.",
        "Two notification prompts: `format_ci_failure_alert` (🚨 urgency + failed jobs + logs link) and `format_ci_success_summary` (✅ changes + PR link).",
        "Full Unit 3 Solution Walkthrough spans all 3 primitives: Tools (`analyze_file_changes`, `send_slack_message`), Resources (`file://templates/`, `file://project-context/`, `git://recent-changes/`, `team://guidelines/`, `hub://model-cards/`), and Prompts (`Analyze CI Results`, `Draft Model Card Update`)."
      ],
      codeSnippet: `@mcp.tool()
def send_slack_notification(message: str) -> str:
    """Send a formatted notification to the team Slack channel."""
    webhook_url = os.getenv("SLACK_WEBHOOK_URL")
    if not webhook_url:
        return "Error: SLACK_WEBHOOK_URL environment variable not set"
    try:
        resp = requests.post(
            webhook_url,
            json={"text": message, "mrkdwn": True},
            timeout=10,
        )
        resp.raise_for_status()
        return "Notification sent to Slack successfully"
    except Exception as e:
        return f"Error sending message: {str(e)}"`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.5 Unit 3.1: Deployed HF Hub PR Agent (Setup & MCP Server)
  // =========================================================================
  {
    id: "mcp-3-5-hub-pr-server",
    courseId: "mcp-course",
    chapterNumber: 3,
    unitCode: "3.5",
    unitTitle: "Hub PR Agent: FastMCP Tagging Server",
    hook: "How can an MCP bot open Hub pull requests automatically?",
    intuition: "Inspect existing tags first, then update ModelCardData via create_commit(create_pr=True).",
    builder: "mcp_server.py exposes get_current_tags & add_new_tag using FastMCP and HfApi.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Check Existing Tags", detail: "get_current_tags -> model_info()" },
        { label: "2. Deduplicate Guard", detail: "Return 'already_exists' to prevent loops" },
        { label: "3. Update ModelCard", detail: "ModelCard.load() or new ModelCardData" },
        { label: "4. Open Hub PR", detail: "create_commit(..., create_pr=True)" },
      ],
    },
    reference: {
      hfTitle: "3.5 Unit 3.1: Setting Up & Creating the Hub PR MCP Server",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit3_1/creating-the-mcp-server",
      cardlets: [
        "Unit 3.1 builds `hf-pr-agent` (`mcp-course/tag-this-repo`), an autonomous bot that listens to Hugging Face Hub discussion webhooks and opens Pull Requests to add missing model tags.",
        "Project stack (`uv` + `pyproject.toml`): `fastmcp>=2.0.0`, `huggingface-hub[mcp]>=0.32.0`, `fastapi`, `uvicorn`, `gradio`, `pydantic`, `python-dotenv`; secrets (`HF_TOKEN`, `WEBHOOK_SECRET`) live in `.env`.",
        "Two FastMCP tools in `mcp_server.py`: `get_current_tags(repo_id)` and `add_new_tag(repo_id, new_tag)`. Both return `json.dumps(...)` strings (MCP tools must return strings, not raw Python dicts).",
        "Critical safety checks: verify `new_tag not in current_tags` to avoid duplicate PRs or infinite PR loops; catch `HfHubHTTPError` when `README.md` doesn't exist and create a fresh `ModelCard('')` with `ModelCardData()`.",
        "Use `hf_api.create_commit(operations=[CommitOperationAdd('README.md', ...)], create_pr=True)` so changes open a reviewable PR instead of pushing straight to `main`."
      ],
      codeSnippet: `@mcp.tool()
def add_new_tag(repo_id: str, new_tag: str) -> str:
    """Add a new tag to a HuggingFace model repository via PR."""
    info = model_info(repo_id=repo_id, token=HF_TOKEN)
    current_tags = info.tags or []
    if new_tag in current_tags:
        return json.dumps({"status": "already_exists", "tag": new_tag})

    try:
        card = ModelCard.load(repo_id, token=HF_TOKEN)
    except HfHubHTTPError:
        card = ModelCard("")
        card.data = ModelCardData()

    card_dict = card.data.to_dict()
    card_dict["tags"] = current_tags + [new_tag]
    card.data = ModelCardData(**card_dict)

    commit_info = hf_api.create_commit(
        repo_id=repo_id,
        operations=[CommitOperationAdd("README.md", str(card).encode("utf-8"))],
        commit_message=f"Add '{new_tag}' tag",
        create_pr=True,
        token=HF_TOKEN,
    )
    return json.dumps({"status": "success", "pr_url": commit_info.pr_url})`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.6 Quiz 1 (Unit 3.1): MCP Server Implementation
  // =========================================================================
  {
    id: "mcp-3-6-quiz1",
    courseId: "mcp-course",
    chapterNumber: 3,
    unitCode: "3.6",
    unitTitle: "Quiz 1: Hub MCP Server Implementation",
    hook: "Why check current tags before calling create_commit(create_pr=True)?",
    intuition: "Validate state before acting, handle missing READMEs, and serialize JSON strings.",
    builder: "All 6 official Unit 3.1 Quiz 1 questions on Hub PR server design.",
    stage: {
      kind: "quiz-preview",
      question: "Why must FastMCP tool functions return strings instead of Python objects?",
      options: [
        { text: "To ensure reliable data exchange between the MCP server and client", correct: true },
        { text: "To comply with Hugging Face Hub API requirements", correct: false },
        { text: "To reduce server memory usage", correct: false },
      ],
      explanation: "The MCP protocol requires string/serialized content responses, so tools return `json.dumps(...)`.",
    },
    reference: {
      hfTitle: "3.6 Quiz 1: MCP Server Implementation (All 6 Official Questions)",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit3_1/quiz1",
      cardlets: [
        "All 6 official questions from Unit 3.1 Quiz 1 covering FastMCP server roles, string serialization, tag validation, missing README handling, `create_pr=True`, and structured logging."
      ],
      quizzes: [
        {
          id: "mcp-u3-q1-1",
          question: "1. What is the primary role of an MCP Server in the Pull Request Agent architecture?",
          options: [
            { text: "To host the user interface for the application", correct: false },
            { text: "To expose tools and resources that the AI agent can use to interact with GitHub", correct: false },
            { text: "To expose tools for reading and updating model repository tags on the Hugging Face Hub", correct: true },
            { text: "To train the AI model on pull request data", correct: false },
          ],
          explanation: "The Hub PR Agent MCP Server exposes `get_current_tags` and `add_new_tag` for Hugging Face Hub interactions.",
        },
        {
          id: "mcp-u3-q1-2",
          question: "2. In the FastMCP implementation, why must all MCP tool functions return strings instead of Python objects?",
          options: [
            { text: "To improve performance by reducing memory usage", correct: false },
            { text: "To ensure reliable data exchange between the MCP server and client", correct: true },
            { text: "To make the code easier to debug", correct: false },
            { text: "To comply with Hugging Face Hub API requirements", correct: false },
          ],
          explanation: "MCP expects serialized text responses, so tools use `json.dumps()` to exchange structured data reliably.",
        },
        {
          id: "mcp-u3-q1-3",
          question: "3. When implementing `add_new_tag`, what is the purpose of checking if a tag already exists before creating a PR?",
          options: [
            { text: "To reduce API calls and improve performance", correct: false },
            { text: "To prevent creating duplicate pull requests and provide better user feedback", correct: true },
            { text: "To comply with Hugging Face Hub rate limits", correct: false },
            { text: "To ensure the tag format is valid", correct: false },
          ],
          explanation: "Validating existing tags avoids duplicate/infinite PRs and returns a clear `already_exists` status.",
        },
        {
          id: "mcp-u3-q1-4",
          question: "4. What happens when a model repository doesn't have an existing README.md file?",
          options: [
            { text: "The add_new_tag tool will fail with an error", correct: false },
            { text: "The tool creates a new ModelCard with ModelCardData and proceeds with the tag addition", correct: true },
            { text: "The tool skips adding the tag and returns a warning", correct: false },
            { text: "The tool automatically creates a default README with placeholder content", correct: false },
          ],
          explanation: "Catching `HfHubHTTPError` lets the tool initialize `ModelCard('')` + `ModelCardData()` cleanly.",
        },
        {
          id: "mcp-u3-q1-5",
          question: "5. What is the significance of using `create_pr=True` in `hf_api.create_commit()`?",
          options: [
            { text: "It makes the commit directly to the main branch", correct: false },
            { text: "It automatically creates a pull request instead of committing directly to the main branch", correct: true },
            { text: "It creates a private branch that only the repository owner can see", correct: false },
            { text: "It validates the commit before creating it", correct: false },
          ],
          explanation: "`create_pr=True` opens a reviewable Pull Request following safe repository governance.",
        },
        {
          id: "mcp-u3-q1-6",
          question: "6. Why does the MCP server implementation use extensive logging with emojis throughout the code?",
          options: [
            { text: "To make the code more fun and engaging for developers", correct: false },
            { text: "To help with debugging and monitoring when the server runs autonomously in response to Hub events", correct: true },
            { text: "To comply with FastMCP logging requirements", correct: false },
            { text: "To reduce the amount of text in log files", correct: false },
          ],
          explanation: "Webhook-driven agents run autonomously in the background, so scannable logs are vital for debugging.",
        },
      ],
    },
  },

  // =========================================================================
  // 3.7 Unit 3.1: Agent MCP Client & FastAPI Webhook Listener
  // =========================================================================
  {
    id: "mcp-3-7-webhook-client",
    courseId: "mcp-course",
    chapterNumber: 3,
    unitCode: "3.7",
    unitTitle: "Agent MCP Client & FastAPI Webhook Listener",
    hook: "How does FastAPI stay under 10s while running an MCP agent?",
    intuition: "Verify X-Webhook-Secret, return accepted immediately, and run the Agent in BackgroundTasks.",
    builder: "Singleton huggingface_hub Agent spawns mcp_server.py via stdio after load_tools().",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Hub POST /webhook", detail: "Validate X-Webhook-Secret header" },
        { label: "2. Filter Event", detail: "action=='create' & discussion.comment" },
        { label: "3. BackgroundTasks", detail: "Return 'accepted' in <10s, run async" },
        { label: "4. Agent + stdio MCP", detail: "extract_tags -> get -> add_new_tag" },
      ],
    },
    reference: {
      hfTitle: "3.7 Unit 3.1: Agent MCP Client & FastAPI Webhook Listener",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit3_1/webhook-listener",
      cardlets: [
        "Singleton Agent (`huggingface_hub.inference._mcp.agent.Agent`): initialized once with `model`, `provider='hf-inference'`, `api_key=HF_TOKEN`, and `servers=[{'type': 'stdio', 'command': 'python', 'args': ['mcp_server.py']}]`, followed by `await agent.load_tools()`.",
        "Tag Extraction (`extract_tags_from_text`): combines explicit `tags: ...`, `#hashtags`, and natural mentions matched against `RECOGNIZED_TAGS` across both comment body and discussion title.",
        "FastAPI `/webhook` handler: (1) checks `X-Webhook-Secret` header against `WEBHOOK_SECRET`, (2) parses JSON, (3) filters for `event.action == 'create'` and `event.scope == 'discussion.comment'`, (4) schedules `process_webhook_comment` on `BackgroundTasks` so the endpoint responds well within the 10-second platform timeout.",
        "Observability & testing endpoints: `/` (status), `/health` (checks secret, token, and agent readiness), `/operations` (recent 50 records in `tag_operations_store`), and `/simulate_webhook` + Gradio interface for local testing before deploying to Spaces."
      ],
      codeSnippet: `@app.post("/webhook")
async def webhook_handler(request: Request, background_tasks: BackgroundTasks):
    if request.headers.get("X-Webhook-Secret") != WEBHOOK_SECRET:
        return {"error": "incorrect secret"}, 400

    webhook_data = await request.json()
    event = webhook_data.get("event", {})
    if event.get("action") == "create" and event.get("scope") == "discussion.comment":
        background_tasks.add_task(process_webhook_comment, webhook_data)
        return {"status": "accepted", "message": "Comment processing started"}

    return {"status": "ignored", "reason": "Not a discussion comment creation"}`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.8 Quiz 2 (Unit 3.1): Pull Request Agent Integration
  // =========================================================================
  {
    id: "mcp-3-8-quiz2",
    courseId: "mcp-course",
    chapterNumber: 3,
    unitCode: "3.8",
    unitTitle: "Quiz 2: Pull Request Agent Integration",
    hook: "Can you trace the full Hub webhook-to-PR pipeline?",
    intuition: "Verify webhook auth, BackgroundTasks, stdio subprocesses, and Agent tool loading.",
    builder: "All 7 official Unit 3.1 Quiz 2 questions covering end-to-end integration.",
    stage: {
      kind: "quiz-preview",
      question: "Why does the webhook handler use FastAPI's background_tasks.add_task()?",
      options: [
        { text: "To return responses within 10s while processing tags asynchronously", correct: true },
        { text: "To reduce server memory usage", correct: false },
        { text: "To comply with a Hub database requirement", correct: false },
      ],
      explanation: "Platforms time out webhooks if they don't reply quickly (<10s), so heavy LLM/MCP work runs in the background.",
    },
    reference: {
      hfTitle: "3.8 Quiz 2: Pull Request Agent Integration (All 7 Official Questions)",
      hfUrl: "https://huggingface.co/learn/mcp-course/unit3_1/quiz2",
      cardlets: [
        "Complete Quiz 2 from Unit 3.1 covering webhook listeners, stdio subprocesses, BackgroundTasks, X-Webhook-Secret, `load_tools()`, Agent reasoning, and event filtering."
      ],
      quizzes: [
        {
          id: "mcp-u3-q2-1",
          question: "1. What is the primary purpose of the webhook listener in the Pull Request Agent architecture?",
          options: [
            { text: "To provide a user interface for managing pull requests", correct: false },
            { text: "To receive and process Hugging Face Hub discussion comment events in real-time", correct: true },
            { text: "To store pull request data permanently in a database", correct: false },
            { text: "To authenticate users with the Hugging Face Hub", correct: false },
          ],
          explanation: "The FastAPI webhook listener receives live Hub discussion events to trigger the MCP agent.",
        },
        {
          id: "mcp-u3-q2-2",
          question: "2. In the Agent-based MCP client implementation, how does the client connect to the MCP server?",
          options: [
            { text: "Through direct function calls in the same process", correct: false },
            { text: "Using stdio connection type to communicate with the MCP server as a subprocess", correct: true },
            { text: "By writing files to a shared directory", correct: false },
            { text: "Through HTTP REST API calls", correct: false },
          ],
          explanation: "The Agent launches `python mcp_server.py` as a subprocess and communicates via stdio.",
        },
        {
          id: "mcp-u3-q2-3",
          question: "3. Why does the webhook handler use FastAPI's `background_tasks.add_task()` instead of processing requests synchronously?",
          options: [
            { text: "To reduce server memory usage", correct: false },
            { text: "To comply with Hugging Face Hub requirements", correct: false },
            { text: "To return responses quickly (within 10 seconds) while allowing complex tag processing in the background", correct: true },
            { text: "To enable multiple webhook requests to be processed in parallel", correct: false },
          ],
          explanation: "Returning immediately prevents webhook delivery timeouts while MCP tools run asynchronously.",
        },
        {
          id: "mcp-u3-q2-4",
          question: "4. What is the purpose of validating the `X-Webhook-Secret` header in the webhook handler?",
          options: [
            { text: "To identify which repository sent the webhook", correct: false },
            { text: "To prevent unauthorized requests and ensure the webhook is legitimate from Hugging Face", correct: true },
            { text: "To decode the webhook payload data", correct: false },
            { text: "To determine which MCP tools to use", correct: false },
          ],
          explanation: "The shared `WEBHOOK_SECRET` header authenticates incoming requests from the Hub.",
        },
        {
          id: "mcp-u3-q2-5",
          question: "5. In the Agent implementation, what happens when `await agent_instance.load_tools()` is called?",
          options: [
            { text: "It downloads tools from the Hugging Face Hub", correct: false },
            { text: "It discovers and makes available the MCP tools from the connected server (get_current_tags and add_new_tag)", correct: true },
            { text: "It starts the FastAPI webhook server", correct: false },
            { text: "It authenticates with the Hugging Face API", correct: false },
          ],
          explanation: "`load_tools()` queries the MCP server so the Agent's LLM can invoke `get_current_tags` and `add_new_tag`.",
        },
        {
          id: "mcp-u3-q2-6",
          question: "6. How does the Agent intelligently use MCP tools when processing a natural language instruction?",
          options: [
            { text: "It randomly calls available tools until one works", correct: false },
            { text: "It always calls get_current_tags first, then add_new_tag second", correct: false },
            { text: "It reasons about the instruction and determines which tools to call and in what sequence", correct: true },
            { text: "It requires explicit function calls to be specified in the instruction", correct: false },
          ],
          explanation: "The Agent plans tool calls dynamically from the natural-language prompt and tool schemas.",
        },
        {
          id: "mcp-u3-q2-7",
          question: "7. What filtering logic determines whether a webhook event should trigger tag processing?",
          options: [
            { text: "All webhook events are processed regardless of type", correct: false },
            { text: "Only events where action='create' and scope='discussion.comment'", correct: true },
            { text: "Only events from verified repository owners", correct: false },
            { text: "Only events that contain the word 'tag' in the comment", correct: false },
          ],
          explanation: "The handler filters by `action == 'create'` and `scope == 'discussion.comment'` before extracting tags.",
        },
      ],
    },
  },
];
