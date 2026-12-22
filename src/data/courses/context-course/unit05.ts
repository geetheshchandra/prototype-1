import type { LearningCard } from "../../../types/curriculum";

export const CONTEXT_UNIT_05_CARDS: LearningCard[] = [
  // =========================================================================
  // 5.1 What Are Hooks & Why Conventions Need Code
  // =========================================================================
  {
    id: "ctx-5-1-hooks-intro",
    courseId: "context-course",
    chapterNumber: 5,
    unitCode: "5.1",
    unitTitle: "Hooks: Deterministic Agent Lifecycle Guards",
    hook: "What happens when you ask an LLM to 'always run the linter'?",
    intuition: "Models eventually forget prompt rules; hooks enforce checks deterministically in runtime code.",
    builder: "Hooks power Observability, Guardrails, and Automation across Claude, Codex, OpenCode, and Pi.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a core hook pattern or platform surface:",
      items: [
        { label: "Observability", output: "Stream every prompt, tool call & stop to logs or dashboards" },
        { label: "Guardrails", output: "Inspect Bash before execution; block ~/.ssh or rm -rf" },
        { label: "Automation", output: "Auto-run formatters, linters & tests on PostToolUse" },
        { label: "4 Platforms", output: "Claude settings.json · Codex hooks.json · OpenCode TS · Pi pi.on()" },
      ],
    },
    reference: {
      hfTitle: "5.1 Unit 5: Hooks & Deterministic Lifecycle Control",
      hfUrl: "https://huggingface.co/learn/context-course/unit5/introduction",
      cardlets: [
        "Hooks are user-defined handlers invoked by the agent runtime at deterministic lifecycle points—without relying on the LLM to remember or cooperate.",
        "Lifecycle interception points: `UserPromptSubmit` (log/inject context) -> `PreToolUse` (allow/deny/rewrite args) -> `PostToolUse` (lint/log/post-process) -> `Stop` / `SessionEnd` (persist/notify).",
        "Three core patterns: Observability (audit what the agent *did*, not what it claimed), Guardrails (code-enforced safety), and Automation (automatic linters/formatters after edits).",
        "Platform shapes: Claude Code (`.claude/settings.json`, PascalCase, command/HTTP/prompt/subagent), Codex (`.codex/hooks.json` behind `codex_hooks = true`), OpenCode (`.opencode/plugins/*.ts`), Pi (`.pi/extensions/*.ts` with `pi.on()`)."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.2 Hook Events, Payloads & Influence Mechanisms
  // =========================================================================
  {
    id: "ctx-5-2-hook-events",
    courseId: "context-course",
    chapterNumber: 5,
    unitCode: "5.2",
    unitTitle: "Hook Events, Payloads & Blocking",
    hook: "How does a hook block a dangerous tool call before it runs?",
    intuition: "Exit 2, JSON deny, thrown errors, or block flags halt unsafe tool calls.",
    builder: "Match SessionStart/UserPromptSubmit/PreToolUse/PostToolUse/Stop (or OpenCode/Pi JS equivalents).",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "SessionStart / UserPromptSubmit", detail: "Inject additionalContext or block prompt" },
        { label: "PreToolUse / tool_call", detail: "Exit 2 / deny / throw / {block:true}" },
        { label: "PostToolUse / tool_result", detail: "Rewrite result, run linter, log response" },
        { label: "Stop / SessionEnd", detail: "Turn finish vs session teardown" },
      ],
    },
    reference: {
      hfTitle: "5.2 Hook Events, Input Payloads & Influence Mechanisms",
      hfUrl: "https://huggingface.co/learn/context-course/unit5/hook-events",
      cardlets: [
        "Claude Code (richest PascalCase set in `.claude/settings.json` or `hooks/hooks.json`): `SessionStart`, `InstructionsLoaded`, `UserPromptSubmit`, `PreToolUse`, `PermissionRequest`, `PermissionDenied`, `PostToolUse`, `PostToolUseFailure`, `Stop`, `SessionEnd`, `SubagentStart`/`Stop`, `PreCompact`/`PostCompact`; matchers filter tool names (`Edit|Write`) and `if` rules (`Bash(rm *)`).",
        "Codex (experimental `[features] codex_hooks = true` in `config.toml`): `SessionStart`, `UserPromptSubmit`, `PreToolUse`, `PermissionRequest`, `PostToolUse`, `Stop` covering `Bash`, `apply_patch`, and MCP tools via stdin JSON.",
        "OpenCode (`.opencode/plugins/` TS/JS): typed hook keys (`tool.execute.before`, `tool.execute.after`, `shell.env`, `experimental.session.compacting`) plus generic `event` callback (`session.created`, `session.idle`, `message.updated`); mutate `output.args` or `throw new Error(...)` to block.",
        "Pi (`.pi/extensions/` TS/JS `lower_snake_case`): `session_start`, `before_agent_start`, `tool_call` (return `{ block: true, reason }` or mutate `event.input`), `tool_result`, `agent_end`, `session_shutdown`; use `ctx.signal` for abort-safe async work."
      ],
      codeSnippet: `// Claude Code / Codex JSON stdout deny response
{
  "hookSpecificOutput": {
    "hookEventName": "PreToolUse",
    "permissionDecision": "deny",
    "permissionDecisionReason": "No network access in this project"
  }
}

// Pi extension equivalent (.pi/extensions/guard.ts)
pi.on("tool_call", async (event) => {
  if (event.toolName === "bash" && /rm -rf/.test(event.input.command as string)) {
    return { block: true, reason: "dangerous command blocked by policy" };
  }
});`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.3 Quiz 1: Hook Fundamentals
  // =========================================================================
  {
    id: "ctx-5-3-quiz1",
    courseId: "context-course",
    chapterNumber: 5,
    unitCode: "5.3",
    unitTitle: "Quiz 1: Hook Fundamentals",
    hook: "What exit code and stream block a Claude Code command hook?",
    intuition: "Exit code 2 with a stderr reason signals a deterministic block.",
    builder: "All 5 official Context Course Unit 5 Quiz 1 questions.",
    stage: {
      kind: "quiz-preview",
      question: "How does a Claude Code command hook block a PreToolUse tool call?",
      options: [
        { text: "Exit with code 2 and write a reason to stderr", correct: true },
        { text: "Return HTTP 500 from an HTTP hook", correct: false },
        { text: "Write to stdin to cancel the tool", correct: false },
      ],
      explanation: "Exit 2 + stderr is the documented blocking signal for command hooks (HTTP 500 is treated as non-blocking).",
    },
    reference: {
      hfTitle: "5.3 Quiz 1: Hook Fundamentals (All 5 Official Questions)",
      hfUrl: "https://huggingface.co/learn/context-course/unit5/quiz1",
      cardlets: [
        "All 5 official Unit 5 Quiz 1 questions covering hook definitions, platform configuration differences, lifecycle events (`PreToolUse`, `UserPromptSubmit`, `Stop`), blocking signals, and hooks vs skills."
      ],
      quizzes: [
        {
          id: "ctx-u5-q1-1",
          question: "1. What is a hook?",
          options: [
            { text: "A model prompt that reminds the agent to run a command", correct: false },
            { text: "A user-defined handler that runs at a deterministic point in the agent's lifecycle, independent of the model's cooperation", correct: true },
            { text: "A way to package skills, MCP servers, and agents into a distributable bundle", correct: false },
            { text: "A kind of subagent that runs in parallel with the main agent", correct: false },
          ],
          explanation: "Hooks are deterministic runtime callbacks triggered by lifecycle events regardless of model memory.",
        },
        {
          id: "ctx-u5-q1-2",
          question: "2. How do hook surfaces differ across platforms?",
          options: [
            { text: "Claude Code uses PascalCase JSON events; Codex uses a smaller PascalCase JSON set behind a feature flag; OpenCode uses TS/JS plugin modules; Pi uses TS/JS extensions with lower_snake_case events", correct: true },
            { text: "All four platforms use the exact same settings.json format for hook events", correct: false },
            { text: "OpenCode exposes hooks through JSON configuration, like Claude Code", correct: false },
            { text: "Only Claude Code supports HTTP hooks; Codex, OpenCode, and Pi cannot send events to HTTP", correct: false },
          ],
          explanation: "The lifecycle is shared, while config files and event naming differ by platform.",
        },
        {
          id: "ctx-u5-q1-3",
          question: "3. Which statement about lifecycle events is accurate?",
          options: [
            { text: "PreToolUse fires after the tool returns, so you can log the result", correct: false },
            { text: "UserPromptSubmit fires when the user submits a prompt, before the model sees it — ideal for injecting extra context", correct: true },
            { text: "Stop fires only at session end, not per turn", correct: false },
            { text: "PostToolUse in Codex fires for every possible tool path, just like in Claude Code", correct: false },
          ],
          explanation: "`UserPromptSubmit` runs before model reasoning; `PreToolUse` runs before tools; `Stop` ends each turn.",
        },
        {
          id: "ctx-u5-q1-4",
          question: "4. How do hooks block or modify actions?",
          options: [
            { text: "A Claude Code command hook exits with code 2 and writes a reason to stderr to block the action", correct: true },
            { text: "A Claude Code hook returns HTTP 500 to block the action", correct: false },
            { text: "An OpenCode hook writes to stdin to block a tool call", correct: false },
            { text: "Hooks cannot block or modify tool calls; they are observe-only", correct: false },
          ],
          explanation: "Command hooks use exit 2 + stderr (or JSON `permissionDecision: 'deny'`); OpenCode throws; Pi returns `{ block: true }`.",
        },
        {
          id: "ctx-u5-q1-5",
          question: "5. When should you use hooks instead of skills?",
          options: [
            { text: "Hooks replace skills: once you have hooks, you don't need skills anymore", correct: false },
            { text: "Hooks are the right surface when you need deterministic behavior — like 'always run the linter after an Edit' — without relying on the model remembering", correct: true },
            { text: "Hooks are mainly for user interface theming", correct: false },
            { text: "Hooks only make sense for single-agent workflows", correct: false },
          ],
          explanation: "Skills teach workflows; hooks guarantee runtime enforcement on every step.",
        },
      ],
    },
  },

  // =========================================================================
  // 5.4 Hands-On: Cross-Agent Activity Dashboard & Guardrail
  // =========================================================================
  {
    id: "ctx-5-4-hooks-dashboard",
    courseId: "context-course",
    chapterNumber: 5,
    unitCode: "5.4",
    unitTitle: "Hands-On: Agent Activity Dashboard & Guardrail",
    hook: "Can one Gradio app monitor Claude, Codex, OpenCode, and Pi live?",
    intuition: "Mount Gradio onto FastAPI POST /event and normalize all four hook payloads.",
    builder: "Uses deque(maxlen=500), gr.Timer(1.0), jq|curl safe piping, and rm -rf PreToolUse block.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Four Agents Emit", detail: "HTTP hook / jq+curl / fetch() -> :8000/event" },
        { label: "2. _normalize() Buffer", detail: "Maps into {timestamp, platform, event, tool, args}" },
        { label: "3. Gradio Live UI", detail: "gr.mount_gradio_app + gr.Timer(1.0) BarPlot" },
        { label: "4. PreToolUse Guard", detail: "grep rm -rf -> stderr & exit 2 blocks call" },
      ],
    },
    reference: {
      hfTitle: "5.4 Hands-On: Agent Activity Dashboard & Guardrail with Gradio",
      hfUrl: "https://huggingface.co/learn/context-course/unit5/hands-on",
      cardlets: [
        "Single-process architecture (`app.py`): define FastAPI `@api.post('/event')` (which appends normalized records to a `deque(maxlen=500)` and returns `{}` so hooks never block) *before* mounting Gradio via `gr.mount_gradio_app(api, ui, path='/')`.",
        "Live refresh: `gr.Timer(1.0).tick(refresh, outputs=[table, chart, header])` updates the `gr.BarPlot` and `gr.Dataframe` every second so tool loops stand out immediately.",
        "Cross-platform senders: Claude Code uses native `type: 'http'` hooks with `X-Platform` header; Codex pipes stdin safely through `jq -c ... | curl -s --max-time 2 --data-binary @- ... || true` (avoiding shell injection and stalls); OpenCode & Pi plugins use `fetch()` with `AbortSignal.timeout(2000)`.",
        "Guardrail & production notes: stack a `PreToolUse` `Bash` command matcher that exits `2` on `rm -rf`; redact secrets in `_normalize()` before storing, protect `/event` behind auth/private Spaces, and note `.claude/settings.local.json` is gitignored while `.claude/settings.json` is shared."
      ],
      codeSnippet: `api = FastAPI(title="Agent Activity Dashboard")
events: deque[dict[str, Any]] = deque(maxlen=500)

@api.post("/event")
async def event(req: Request):
    body = await req.json()
    events.appendleft(_normalize(body, {k.lower(): v for k, v in req.headers.items()}))
    return JSONResponse({})

with gr.Blocks(title="Agent Activity Dashboard") as ui:
    chart = gr.BarPlot(value=tool_counts_df(), x="tool", y="count")
    table = gr.Dataframe(value=events_df(), headers=COLUMNS)
    gr.Timer(1.0).tick(refresh, outputs=[table, chart, header])

app = gr.mount_gradio_app(api, ui, path="/")`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.5 Quiz 2: Hooks in Practice
  // =========================================================================
  {
    id: "ctx-5-5-quiz2",
    courseId: "context-course",
    chapterNumber: 5,
    unitCode: "5.5",
    unitTitle: "Quiz 2: Hooks in Practice",
    hook: "Why pipe hook JSON through jq instead of string interpolation?",
    intuition: "Piping via jq --data-binary @- prevents shell injection; --max-time prevents stalls.",
    builder: "All 5 official Context Course Unit 5 Quiz 2 questions.",
    stage: {
      kind: "quiz-preview",
      question: "How does one dashboard support Claude Code, Codex, OpenCode, and Pi together?",
      options: [
        { text: "The server normalizes four different payload shapes into one consistent {platform, event, tool, args} record", correct: true },
        { text: "You must run a separate dashboard per platform and merge logs", correct: false },
        { text: "Only Claude Code can POST JSON payloads", correct: false },
      ],
      explanation: "`_normalize()` maps each platform's event and tool fields onto a unified schema.",
    },
    reference: {
      hfTitle: "5.5 Quiz 2: Hooks in Practice (All 5 Official Questions)",
      hfUrl: "https://huggingface.co/learn/context-course/unit5/quiz2",
      cardlets: [
        "All 5 official Unit 5 Quiz 2 questions covering `gr.mount_gradio_app`, `gr.Timer` polling, exit-2 guardrails, safe shell piping (`jq -c` + `curl --max-time`), and cross-platform normalization."
      ],
      quizzes: [
        {
          id: "ctx-u5-q2-1",
          question: "1. How should the dashboard server be structured?",
          options: [
            { text: "The Gradio app and the FastAPI receiver must run as two separate processes on two separate ports", correct: false },
            { text: "Mounting Gradio on a FastAPI app with `gr.mount_gradio_app` lets one server serve both `/event` and the Gradio UI", correct: true },
            { text: "You can only receive hook events from Claude Code", correct: false },
            { text: "Hook events should be written to a file rather than served over HTTP", correct: false },
          ],
          explanation: "Defining `/event` on FastAPI before mounting Gradio at `/` serves both cleanly in one process.",
        },
        {
          id: "ctx-u5-q2-2",
          question: "2. How does the Gradio dashboard refresh?",
          options: [
            { text: "The dashboard polls with `gr.Timer(1.0)` because browsers can't receive server-pushed events", correct: false },
            { text: "Polling with `gr.Timer` re-runs the refresh function every N seconds, re-reading the shared `events` buffer", correct: true },
            { text: "The `gr.Timer` must be nested inside `gr.Row` or it won't fire", correct: false },
            { text: "The timer is mandatory — Gradio dashboards can't update any other way", correct: false },
          ],
          explanation: "`gr.Timer` periodically invokes `refresh()` to re-render the table and bar chart from `events`.",
        },
        {
          id: "ctx-u5-q2-3",
          question: "3. How do hook-based guardrails block dangerous actions?",
          options: [
            { text: "To block a dangerous Bash command in Claude Code, the hook returns HTTP 500", correct: false },
            { text: "A command hook that exits 2 and prints a reason on stderr is the documented way to block a tool call in Claude Code and Codex", correct: true },
            { text: "In OpenCode, you block a tool by editing the user's prompt", correct: false },
            { text: "Guardrails should live in the model's system prompt rather than in hooks", correct: false },
          ],
          explanation: "Exit 2 + stderr deterministically blocks the tool call and feeds the reason back to the agent.",
        },
        {
          id: "ctx-u5-q2-4",
          question: "4. What makes shell-command hooks safe?",
          options: [
            { text: "Piping `curl --max-time 2` inside a Codex command hook is pointless; the agent never waits", correct: false },
            { text: "Shell command hooks risk shell injection if interpolating JSON strings — piping via `jq -c` and `curl --data-binary @-` is safer", correct: true },
            { text: "There's no need to worry about secrets in payloads since the sandbox redacts them", correct: false },
            { text: "You must commit `.claude/settings.local.json` to share hooks with teammates", correct: false },
          ],
          explanation: "`jq` avoids unsafe shell interpolation and `--max-time 2` prevents slow receivers from stalling the agent.",
        },
        {
          id: "ctx-u5-q2-5",
          question: "5. Why can one dashboard support multiple agents?",
          options: [
            { text: "Because `_normalize` maps four different payload shapes into one consistent `{platform, event, tool, args}` record", correct: true },
            { text: "The dashboard only works for one platform at a time", correct: false },
            { text: "OpenCode events are incompatible because plugins can't make HTTP calls", correct: false },
            { text: "You have to run a separate dashboard per platform", correct: false },
          ],
          explanation: "Normalizing incoming JSON bodies and headers lets one UI track all four platforms simultaneously.",
        },
      ],
    },
  },

  // =========================================================================
  // 5.6 Bonus (Unit 6): Nano Harness & The Agentic Loop
  // =========================================================================
  {
    id: "ctx-5-6-nano-harness-loop",
    courseId: "context-course",
    chapterNumber: 5,
    unitCode: "5.6",
    unitTitle: "Bonus: Nano Harness & Agentic Loop",
    hook: "What sits inside a 220-line code-first coding agent?",
    intuition: "Call the LLM, exec its Python with restricted builtins, feed observations back, repeat.",
    builder: "Uses zai-org/GLM-5.1 via HF router Responses API, MAX_STEPS=50, TEMPERATURE=0.2, final_answer().",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Call LLM", detail: "client.responses.create(model='zai-org/GLM-5.1')" },
        { label: "2. Extract Python", detail: "Model outputs code instead of JSON/prose" },
        { label: "3. Sandboxed exec()", detail: "__builtins__: {}, only allowed tools" },
        { label: "4. Observe & Repeat", detail: "stdout/stderr/error -> messages (max 50)" },
      ],
    },
    reference: {
      hfTitle: "5.6 Bonus Unit 6: Nano Harness & The Agentic Loop Deep Dive",
      hfUrl: "https://huggingface.co/learn/context-course/unit6/agent-loop",
      cardlets: [
        "Nano Harness is a ~220-line educational Python agent (NOT for production) demonstrating the exact loop hidden inside Claude Code, Codex, and OpenCode.",
        "Code-first paradigm: instead of JSON tool calls, the model writes executable Python calling tools (`list_dir`, `read_file`, `write_file`, `exec_cmd`) and signals completion with `final_answer(value)`.",
        "Configuration defaults: `MODEL='zai-org/GLM-5.1'`, `BASE_URL='https://router.huggingface.co/v1'` (OpenAI Responses API), `TEMPERATURE=0.2`, `MAX_STEPS=50`, `TIMEOUT_S=30`, `MAX_CHARS=8000`, `ALLOW_WRITE=False`.",
        "Error recovery & memory: `exec()` strips Python builtins (`'__builtins__': {}`) and catches `FileNotFoundError`, `PermissionError`, `TimeoutExpired`, and general exceptions as user-role observation strings so the LLM adapts on the next step. Note that flat `messages` history is a teaching simplification compared to production compaction, scratchpads, and episodic memory."
      ],
      codeSnippet: `for step in range(MAX_STEPS):
    response = client.responses.create(model=MODEL, temperature=TEMPERATURE, input=messages)
    content = response.output_text
    messages.append({"role": "assistant", "content": content})

    code = extract_python(content)
    try:
        exec_globals = {
            "__builtins__": {},
            "list_dir": list_dir, "read_file": read_file,
            "write_file": write_file, "exec_cmd": exec_cmd,
            "final_answer": final_answer,
        }
        with redirect_stdout(stdout_buf), redirect_stderr(stderr_buf):
            exec(code, exec_globals)
        result = f"Final answer: {clip(FINAL_RESULT)}" if DONE else collect_output(stdout_buf, stderr_buf)
    except Exception as e:
        result = f"Error: {type(e).__name__}: {str(e)}"

    if DONE:
        break
    messages.append({"role": "user", "content": result})`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.7 Bonus (Unit 6): Sandboxing & Extending Nano Harness
  // =========================================================================
  {
    id: "ctx-5-7-nano-harness-sandbox",
    courseId: "context-course",
    chapterNumber: 5,
    unitCode: "5.7",
    unitTitle: "Bonus: Sandboxing & Extending Nano Harness",
    hook: "How do four tools stop an LLM from reading /etc/passwd?",
    intuition: "Boundary checks enforce workspace path confinement, command allowlists, timeouts, and output caps.",
    builder: "safe_path() blocks traversal; ALLOW_COMMANDS allows 8 read commands; extend with web_fetch & hf_search.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a Nano Harness tool or safety boundary:",
      items: [
        { label: "safe_path()", output: "Resolves path and asserts requested.is_relative_to(WORKSPACE)" },
        { label: "read_file & write_file", output: "Caps at min(max_chars, 8000); write_file off by default" },
        { label: "exec_cmd(args)", output: "Allowlist only: ls, cat, pwd, echo, head, tail, wc, rg" },
        { label: "web_fetch & hf_search", output: "Extend with max_bytes=10000 timeout & HF_TOKEN API search" },
      ],
    },
    reference: {
      hfTitle: "5.7 Bonus Unit 6: Tools, Sandboxing & Extending Nano Harness",
      hfUrl: "https://huggingface.co/learn/context-course/unit6/tools-and-sandboxing",
      cardlets: [
        "Four built-in safety boundaries: (1) `safe_path()` resolves `(WORKSPACE / user_input).resolve()` and raises `ValueError` if not `is_relative_to(WORKSPACE)`, blocking `../../../etc/passwd`; (2) `read_file` clips at `min(max_chars, MAX_CHARS)` (`8000`); (3) `write_file` raises `PermissionError` unless `ALLOW_WRITE=True`; (4) `exec_cmd` allows ONLY `['ls', 'cat', 'pwd', 'echo', 'head', 'tail', 'wc', 'rg']` with `timeout=30`.",
        "Tool design anti-patterns: unvalidated `open(path)`, unbounded DB queries, timeouts omitted on `requests.get`, or `os.system(command)`.",
        "Hands-On Extensions (`nano_harness_extended.py`): add `web_fetch(url, max_bytes=10000)` (byte cap + `TIMEOUT_S` + error string) and `hf_search(query, resource_type='models', limit=5)` (authenticated via `HF_TOKEN`), plus exercise ideas `git_log`, `json_parse`, and `compute_stats`."
      ],
      codeSnippet: `def safe_path(user_input: str) -> Path:
    requested = (WORKSPACE / user_input).resolve()
    if not requested.is_relative_to(WORKSPACE):
        raise ValueError(f"Path {user_input} escapes workspace")
    return requested

def web_fetch(url: str, max_bytes: int = 10000) -> str:
    try:
        with urllib.request.urlopen(url, timeout=TIMEOUT_S) as r:
            content = r.read(max_bytes + 1)
            if len(content) > max_bytes:
                content = content[:max_bytes] + b"\\n...[truncated]"
            return content.decode("utf-8", errors="replace")
    except Exception as e:
        return f"Error: {type(e).__name__}: {str(e)}"`,
      table: {
        headers: ["Tool", "Purpose", "Sandbox Enforcement"],
        rows: [
          ["list_dir(path)", "List workspace directory", "safe_path() workspace confinement"],
          ["read_file(path, max_chars)", "Read text file safely", "safe_path() + min(max_chars, 8000)"],
          ["write_file(path, content)", "Create or overwrite file", "safe_path() + ALLOW_WRITE=False default"],
          ["exec_cmd(args)", "Run safe read-only CLI", "8-command allowlist + 30s timeout + clip"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.8 Bonus (Unit 6) Quiz: Nano Harness & Agent Internals
  // =========================================================================
  {
    id: "ctx-5-8-quiz3",
    courseId: "context-course",
    chapterNumber: 5,
    unitCode: "5.8",
    unitTitle: "Quiz: Nano Harness & Agent Internals",
    hook: "Ready to trace the agent loop and tool sandbox internals?",
    intuition: "Verify code-first execution, message-history memory, safe_path(), and allowlists.",
    builder: "All 5 official Bonus Unit 6 Quiz questions.",
    stage: {
      kind: "quiz-preview",
      question: "What does the core Nano Harness agent loop do each iteration?",
      options: [
        { text: "Call model -> parse Python code -> execute with tools -> observe -> repeat until final_answer()", correct: true },
        { text: "Call model -> return result immediately", correct: false },
        { text: "Keep calling the model until it returns the word 'done'", correct: false },
      ],
      explanation: "Nano Harness executes model-generated Python in a sandboxed loop and feeds observations back until `final_answer()` or `MAX_STEPS`.",
    },
    reference: {
      hfTitle: "5.8 Quiz: Nano Harness and Agent Internals (All 5 Official Questions)",
      hfUrl: "https://huggingface.co/learn/context-course/unit6/quiz1",
      cardlets: [
        "All 5 official Bonus Unit 6 Quiz questions covering the agentic loop, code-first execution, message history memory, `safe_path()` confinement, and `exec_cmd()` allowlists."
      ],
      quizzes: [
        {
          id: "ctx-u6-q1-1",
          question: "1. What is the core loop inside Nano Harness?",
          options: [
            { text: "Call model -> return result immediately", correct: false },
            { text: "Call model -> parse Python code -> execute with tools -> observe -> repeat until final_answer()", correct: true },
            { text: "Model returns JSON -> parse -> store in database -> done", correct: false },
            { text: "Keep calling the model until it returns the word 'done'", correct: false },
          ],
          explanation: "Each iteration runs LLM -> Python exec -> observation -> history update until `final_answer()` or max steps.",
        },
        {
          id: "ctx-u6-q1-2",
          question: "2. How does Nano Harness's code-first approach work?",
          options: [
            { text: "The model outputs English text like 'The answer is 42'", correct: false },
            { text: "The model outputs Python code that calls tools; agent executes that code in a sandbox", correct: true },
            { text: "The model outputs JSON which the agent parses", correct: false },
            { text: "The model outputs commands like 'list_dir' and the agent translates them", correct: false },
          ],
          explanation: "Nano Harness asks the LLM for executable Python code and runs it with stripped builtins and tool globals.",
        },
        {
          id: "ctx-u6-q1-3",
          question: "3. How does message history act as memory in Nano Harness?",
          options: [
            { text: "The message history grows with every loop iteration (model output + observation)", correct: true },
            { text: "The message history is cleared every step to save tokens", correct: false },
            { text: "The message history is stored in a database for later analysis", correct: false },
            { text: "The message history doesn't matter; only the latest model output matters", correct: false },
          ],
          explanation: "Appending each assistant step and tool observation lets the model learn from prior findings and errors.",
        },
        {
          id: "ctx-u6-q1-4",
          question: "4. What security guarantee does `safe_path()` enforce?",
          options: [
            { text: "safe_path() allows reading any file on the system", correct: false },
            { text: "safe_path() prevents directory traversal by checking that paths stay within WORKSPACE", correct: true },
            { text: "safe_path() is optional; security isn't really needed", correct: false },
            { text: "safe_path() encrypts paths for transmission", correct: false },
          ],
          explanation: "Resolving against `WORKSPACE` and checking `is_relative_to` blocks `../` and absolute-path escapes.",
        },
        {
          id: "ctx-u6-q1-5",
          question: "5. How does `exec_cmd()` restrict shell commands?",
          options: [
            { text: "exec_cmd() allows any shell command to run", correct: false },
            { text: "exec_cmd() maintains a whitelist of safe commands; anything else is blocked", correct: true },
            { text: "exec_cmd() has a timeout to prevent hanging commands (primary control)", correct: false },
            { text: "exec_cmd() runs commands with admin privileges", correct: false },
          ],
          explanation: "Only `ls`, `cat`, `pwd`, `echo`, `head`, `tail`, `wc`, and `rg` are permitted; destructive/network commands raise `PermissionError`.",
        },
      ],
    },
  },
];
