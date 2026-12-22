import type { LearningCard } from "../../../types/curriculum";

export const CONTEXT_UNIT_04_CARDS: LearningCard[] = [
  // =========================================================================
  // 4.1 Why Subagents & The 5 Use Cases
  // =========================================================================
  {
    id: "ctx-4-1-intro",
    courseId: "context-course",
    chapterNumber: 4,
    unitCode: "4.1",
    unitTitle: "Subagents: Isolation & The 5 Signals",
    hook: "When does a single code agent overflow its own focus?",
    intuition: "Subagents give each subtask a clean context window and run independent work in parallel.",
    builder: "Reach for subagents on 10+ files, 3+ parallel tasks, unbiased review, or staged pipelines.",
    stage: {
      kind: "task-picker",
      prompt: "Tap one of the 5 core subagent use cases:",
      items: [
        { label: "10+ Files Research", output: "Split backend, frontend & DB docs across isolated readers" },
        { label: "3+ Parallel Tasks", output: "Cut 4h sequential API/survey/GitHub work down to ~2h" },
        { label: "Fresh Verification", output: "Read-only reviewer has zero memory of author shortcuts" },
        { label: "Staged Pipeline", output: "Design -> Implement -> Test with clean handoff contexts" },
      ],
    },
    reference: {
      hfTitle: "4.1 Unit 4: Why Subagents & The 5 Use Cases",
      hfUrl: "https://huggingface.co/learn/context-course/unit4/introduction",
      cardlets: [
        "Single-agent limits: context window overflow on large codebases, slow sequential execution, diluted focus across unrelated tasks, cross-task interference, and zero failure isolation.",
        "A subagent is an isolated child agent process spawned by a parent with its own context window, execution limits, and tool permissions.",
        "5 clear signals: (1) Research-heavy tasks (10+ files), (2) 3+ independent tasks (launch report), (3) Fresh perspective verification (read-only reviewer with no memory of author choices), (4) Pre-commit security checks, (5) Multi-stage pipelines where testing sees only finished code rather than design chatter.",
        "When NOT to use subagents: sequential dependent steps (where B needs A's output directly), same-file parallel edits (git merge conflicts), tiny quick tasks (1–2s spawn overhead exceeds 0.1s work), or >5 overlapping specialist agents."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.2 Four Subagent Orchestration Patterns
  // =========================================================================
  {
    id: "ctx-4-2-patterns",
    courseId: "context-course",
    chapterNumber: 4,
    unitCode: "4.2",
    unitTitle: "Four Subagent Patterns & Anti-Patterns",
    hook: "How do Fan-Out, Pipeline, Supervisor, and Swarm coordinate agents?",
    intuition: "Fan-out parallelizes siblings, Pipeline chains stages, Supervisor routes specialists, Swarm cross-reviews.",
    builder: "Match pattern parallelism and coordination cost to task dependencies; avoid same-file edits.",
    stage: {
      kind: "task-picker",
      prompt: "Tap an orchestration pattern to see its shape and tradeoff:",
      items: [
        { label: "Fan-Out / Fan-In", output: "Parallel siblings (e.g. eval 5 models) -> wait_all -> aggregate" },
        { label: "Pipeline", output: "Sequential chain (extract -> clean -> analyze -> report)" },
        { label: "Supervisor", output: "Parent routes Sales (CRM), Eng (GitHub), Mktg specialists" },
        { label: "Swarm", output: "Architect + Security + Perf review same API -> converge" },
      ],
    },
    reference: {
      hfTitle: "4.2 Subagent Patterns (Fan-Out, Pipeline, Supervisor, Swarm)",
      hfUrl: "https://huggingface.co/learn/context-course/unit4/patterns",
      cardlets: [
        "Fan-Out / Fan-In: spawn independent workers simultaneously and call `wait_all()` to aggregate (total wall time = slowest worker).",
        "Pipeline: chain stages sequentially (`Extract -> Clean -> Analyze -> Report`) so failures stay local and each stage starts with a fresh window.",
        "Supervisor (Hierarchical): parent orchestrator assigns distinct tools/MCP servers to specialist agents (CRM for sales, GitHub for engineering, analytics for marketing).",
        "Swarm (Collaborative): multiple lenses (Architect, Security, Performance) critique the same artifact across rounds to catch blind spots.",
        "Four anti-patterns to avoid: sequential dependent spawns (just use one agent), parallel edits to `app.py` (split into `feature_a.py` / `feature_b.py` or git worktrees), spawning subagents for `json.dumps()`, and spawning 20 ungrouped specialists."
      ],
      table: {
        headers: ["Pattern", "Use Case", "Parallelism", "Coordination"],
        rows: [
          ["Fan-Out / Fan-In", "Independent tasks", "High", "Low"],
          ["Pipeline", "Sequential stages", "None", "Medium"],
          ["Supervisor", "Multiple specialists + tools", "Medium-High", "Medium-High"],
          ["Swarm", "Collaborative design review", "Low-Medium", "High"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.3 Quiz 1: Subagent Concepts
  // =========================================================================
  {
    id: "ctx-4-3-quiz1",
    courseId: "context-course",
    chapterNumber: 4,
    unitCode: "4.3",
    unitTitle: "Quiz 1: Subagent Concepts",
    hook: "Can you pick the right orchestration pattern on demand?",
    intuition: "Distinguish parallel Fan-Out, sequential Pipeline, and tool-specialized Supervisor flows.",
    builder: "All 5 official Context Course Unit 4 Quiz 1 questions.",
    stage: {
      kind: "quiz-preview",
      question: "What are the strong signals that you should reach for subagents?",
      options: [
        { text: "When you have 10+ files to read or 3+ independent pieces of work", correct: true },
        { text: "Always use subagents if a task takes more than 1 minute", correct: false },
        { text: "Use subagents for every task; they always make things faster", correct: false },
      ],
      explanation: "10+ files or 3+ independent subtasks justify spawn overhead; tiny tasks are faster in the parent agent.",
    },
    reference: {
      hfTitle: "4.3 Quiz 1: Subagent Concepts (All 5 Official Questions)",
      hfUrl: "https://huggingface.co/learn/context-course/unit4/quiz1",
      cardlets: [
        "All 5 official Unit 4 Quiz 1 questions covering subagent definition, Fan-Out/Fan-In, Pipeline, usage signals, and Supervisor pattern."
      ],
      quizzes: [
        {
          id: "ctx-u4-q1-1",
          question: "1. What is a subagent?",
          options: [
            { text: "A different agent platform (like switching from Claude Code to Codex)", correct: false },
            { text: "A skill that runs in the background while the main agent works on something else", correct: false },
            { text: "A child agent process spawned by a parent agent to handle a subtask in isolation, then report results back", correct: true },
            { text: "A way to run the same agent twice for redundancy", correct: false },
          ],
          explanation: "Subagents are isolated child instances spawned within the platform to solve subtasks and return results.",
        },
        {
          id: "ctx-u4-q1-2",
          question: "2. What is the fan-out / fan-in pattern?",
          options: [
            { text: "Spawns subagents sequentially where each stage waits for the previous", correct: false },
            { text: "Spawns multiple independent subagents in parallel, waits for all to finish, then combines results", correct: true },
            { text: "Requires a supervisor agent to coordinate the subagents", correct: false },
            { text: "Is the only pattern you should ever use", correct: false },
          ],
          explanation: "Fan-out/fan-in executes independent subtasks simultaneously and aggregates all outputs.",
        },
        {
          id: "ctx-u4-q1-3",
          question: "3. What is the pipeline pattern?",
          options: [
            { text: "Runs all subagents in parallel to maximize speed", correct: false },
            { text: "Chains subagents sequentially, where each stage's output becomes the next stage's input", correct: true },
            { text: "Requires 10+ subagents to be effective", correct: false },
            { text: "Is identical to fan-out/fan-in", correct: false },
          ],
          explanation: "Pipelines pass stage N's output into stage N+1 (e.g. design -> code -> test).",
        },
        {
          id: "ctx-u4-q1-4",
          question: "4. When should you reach for subagents?",
          options: [
            { text: "Use subagents when you have 10+ files to read or 3+ independent pieces of work", correct: true },
            { text: "Always use subagents if your task takes more than 1 minute", correct: false },
            { text: "Use subagents only for parallel work; never for sequential tasks", correct: false },
            { text: "Use subagents for every task; they always make things faster", correct: false },
          ],
          explanation: "Large multi-file research (10+ files) and 3+ independent tasks clearly outweigh spawn overhead.",
        },
        {
          id: "ctx-u4-q1-5",
          question: "5. What is the supervisor pattern?",
          options: [
            { text: "Spawns all subagents in parallel with identical tools", correct: false },
            { text: "Has a parent agent directing multiple specialist subagents, each with different tools and expertise", correct: true },
            { text: "Requires more than 10 subagents to be effective", correct: false },
            { text: "Means all subagents share one context window", correct: false },
          ],
          explanation: "Supervisor routes subtasks to specialists equipped with domain-specific tools (e.g. CRM vs GitHub).",
        },
      ],
    },
  },

  // =========================================================================
  // 4.4 Invoking & Configuring Subagents by Platform
  // =========================================================================
  {
    id: "ctx-4-4-using-subagents",
    courseId: "context-course",
    chapterNumber: 4,
    unitCode: "4.4",
    unitTitle: "Using Subagents in Claude Code, Codex & Pi",
    hook: "How do Claude Code, Codex, and Pi define specialist agents?",
    intuition: "Each platform spawns isolated child agents conversationally or from custom config files.",
    builder: "Claude uses .claude/agents/*.md & worktrees; Codex uses .codex/agents/*.toml & CSV batches.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a platform to inspect its subagent configuration & controls:",
      items: [
        { label: "Claude Code", output: ".claude/agents/*.md + CLAUDE.md policies · Ctrl+B / /tasks · git worktrees" },
        { label: "Codex Built-ins", output: "default, worker, explorer · [agents] max_threads=6, max_depth=1 · /agent" },
        { label: "Codex Custom/CSV", output: ".codex/agents/*.toml (sandbox_mode) + spawn_agents_on_csv batch jobs" },
        { label: "Pi Extension", output: ".pi/extensions/subagent + .pi/agents/*.md + .pi/prompts/ templates" },
      ],
    },
    reference: {
      hfTitle: "4.4 Using Subagents (Claude Code, Codex & Pi)",
      hfUrl: "https://huggingface.co/learn/context-course/unit4/using-subagents",
      cardlets: [
        "Claude Code: invoke conversationally ('Use subagents to compare 5 frameworks in parallel'), define `.claude/agents/*.md` with YAML (`name`, `description`, `tools`, `skills`, `model`), encode delegation rules in `.claude/CLAUDE.md`, press `Ctrl+B` to background (manage with `/tasks`), and isolate parallel edits with `git worktree add`.",
        "Codex: spawns only when requested naturally; ships 3 built-ins (`default`, `worker`, `explorer`); configures `[agents]` (`max_threads=6`, `max_depth=1`, `job_max_runtime_seconds=1800`) in `codex.toml`; switches threads via `/agent`; defines custom TOMLs in `.codex/agents/*.toml` (`sandbox_mode='read-only'`, `mcp_servers`, inheriting parent sandbox).",
        "Codex CSV Batch Processing (`spawn_agents_on_csv`): evaluate rows in parallel (`csv_path`, `instruction` with `{column}` placeholders, `id_column`, `output_schema`, `output_csv_path`, `max_concurrency`), where each worker calls `report_agent_job_result`.",
        "Pi: uses the official subagent example extension in `.pi/extensions/subagent`, agent markdown specs in `.pi/agents/*.md`, and reusable workflow commands in `.pi/prompts/` (e.g. `/scout-and-plan`)."
      ],
      codeSnippet: `# Codex .codex/agents/pr_explorer.toml
name = "pr_explorer"
description = "Maps codebase and gathers evidence for PR reviews"
sandbox_mode = "read-only"
developer_instructions = """
You are a read-only codebase explorer. Map code paths affected by a PR,
identify dependencies, and gather evidence about what changed and why.
"""

# Claude Code .claude/agents/hf-researcher.md
---
name: hf-researcher
description: Hugging Face specialist
skills:
  - hf-api-search
  - hf-dataset-fetch
model: sonnet
---`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.5 Hands-On: Research -> Implement -> Verify Pipeline
  // =========================================================================
  {
    id: "ctx-4-5-hands-on",
    courseId: "context-course",
    chapterNumber: 4,
    unitCode: "4.5",
    unitTitle: "Hands-On: Research -> Implement -> Verify",
    hook: "How do you wire researcher, implementer, and parallel reviewers?",
    intuition: "Separate exploration, implementation, and read-only security/performance sign-off.",
    builder: "Define 4 agents, codify rules in CLAUDE.md/AGENTS.md, and keep checks in hooks.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Researcher (Read-Only)", detail: "Maps 15+ files & architecture patterns" },
        { label: "2. Implementer (Write)", detail: "Owns smallest defensible code change + tests" },
        { label: "3. Parallel Reviewers", detail: "security-reviewer + performance-reviewer" },
        { label: "4. Separate Automation", detail: "Lint/guardrails live in hooks, not DSLs" },
      ],
    },
    reference: {
      hfTitle: "4.5 Hands-On: Multi-Agent Code Quality Pipeline",
      hfUrl: "https://huggingface.co/learn/context-course/unit4/hands-on",
      cardlets: [
        "Four specialist roles in `code-quality-pipeline`: `researcher` (`Read, Grep, Glob` / `read-only`), `implementer` (`Read, Write, Glob, Bash`), `security-reviewer` (read-only: vulnerabilities, injection, secret leaks), and `performance-reviewer` (read-only: bottlenecks, N+1 queries, caching).",
        "Codify the default workflow in `.claude/CLAUDE.md` (Claude Code) or `AGENTS.md` (Codex / Pi) so teams run the same `research -> implement -> verify` sequence consistently.",
        "Also supports fan-out exploration (3 researchers scanning `backend/`, `frontend/`, `infrastructure/` in parallel) and 5-stage pipelines (`Design -> Implement -> Security -> QA -> DevOps`).",
        "Architectural rule: keep deterministic automation (running linters/tests after edits, blocking `rm -rf`) in platform hooks/extensions (`.claude/settings.json` `PostToolUse` or Pi `tool_call`), NOT inside a custom subagent DSL."
      ],
      codeSnippet: `// Keep automation in .claude/settings.json hooks, separate from delegation
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "\\"$CLAUDE_PROJECT_DIR\\"/.claude/hooks/run-checks.sh"
          }
        ]
      }
    ]
  }
}`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.6 Quiz 2: Multi-Agent Workflows
  // =========================================================================
  {
    id: "ctx-4-6-quiz2",
    courseId: "context-course",
    chapterNumber: 4,
    unitCode: "4.6",
    unitTitle: "Quiz 2: Multi-Agent Workflows",
    hook: "How do isolated subagents share large context without shared memory?",
    intuition: "Pass small context in the prompt and write large payloads to files.",
    builder: "All 5 official Context Course Unit 4 Quiz 2 questions.",
    stage: {
      kind: "quiz-preview",
      question: "How do parent agents share context with isolated subagents?",
      options: [
        { text: "Pass small context in the task description; for large data, write to a file and reference the path", correct: true },
        { text: "Subagents directly access the parent agent's memory and variables", correct: false },
        { text: "Use global variables that all subagents read", correct: false },
      ],
      explanation: "Subagents have isolated context windows—pass concise context inline or reference file paths for large data.",
    },
    reference: {
      hfTitle: "4.6 Quiz 2: Multi-Agent Workflows (All 5 Official Questions)",
      hfUrl: "https://huggingface.co/learn/context-course/unit4/quiz2",
      cardlets: [
        "All 5 official Unit 4 Quiz 2 questions covering overhead tradeoffs, context sharing via prompts/files, failure recovery, Claude Code vs Codex subagent config, and Codex built-in agent types."
      ],
      quizzes: [
        {
          id: "ctx-u4-q2-1",
          question: "1. When is the overhead of subagents worth it?",
          options: [
            { text: "Always spawn as many subagents as possible for maximum parallelism", correct: false },
            { text: "Use subagents when tasks are independent and parallelizable, and the overhead is justified by task complexity", correct: true },
            { text: "Subagents are only for research tasks; never use for implementation", correct: false },
            { text: "Subagents should always share the same context window as the parent", correct: false },
          ],
          explanation: "Multi-agent runs spend more tokens and spawn latency, so reserve them for complex or parallelizable work.",
        },
        {
          id: "ctx-u4-q2-2",
          question: "2. How do parent agents share context with subagents?",
          options: [
            { text: "Subagents can directly access the parent agent's memory and variables", correct: false },
            { text: "Pass small context in the task description; for large data, write to a file and reference the path", correct: true },
            { text: "Use global variables that all subagents can read", correct: false },
            { text: "There's no way to share data between parent and subagent", correct: false },
          ],
          explanation: "Because contexts are isolated, parents pass prompts or file paths rather than shared memory.",
        },
        {
          id: "ctx-u4-q2-3",
          question: "3. How should you design for subagent failure?",
          options: [
            { text: "If a subagent fails, the entire workflow always fails", correct: false },
            { text: "Design for failure: use timeouts, handle partial results, and have fallback strategies", correct: true },
            { text: "Assume all subagents will succeed; don't add error handling", correct: false },
            { text: "If a subagent fails, immediately spawn 5 more to retry the same task", correct: false },
          ],
          explanation: "Timeouts, partial-result handling, and targeted fallbacks keep pipelines resilient.",
        },
        {
          id: "ctx-u4-q2-4",
          question: "4. How do Claude Code and Codex expose subagents?",
          options: [
            { text: "Claude Code: use /agent spawn. Codex: use codex-agent spawn. They're identical.", correct: false },
            { text: "Claude Code: conversational invocation + custom agents in .claude/agents/. Codex: natural language requests + custom agents as TOML files in .codex/agents/.", correct: true },
            { text: "Claude Code doesn't support subagents. Only Codex does.", correct: false },
            { text: "Both platforms use the exact same subagent API and configuration format", correct: false },
          ],
          explanation: "Claude Code defines custom agents in `.claude/agents/*.md` while Codex uses `.codex/agents/*.toml`.",
        },
        {
          id: "ctx-u4-q2-5",
          question: "5. What built-in agent types does Codex provide?",
          options: [
            { text: "Codex has three built-in agent types: default (general), worker (implementation), and explorer (read-heavy exploration)", correct: true },
            { text: "Codex has no built-in agent types; you must always define custom agents", correct: false },
            { text: "Codex only supports one agent at a time; there's no parallelism", correct: false },
            { text: "Codex subagents require a separate codex-agent binary to manage", correct: false },
          ],
          explanation: "Codex ships `default`, `worker`, and `explorer` out of the box.",
        },
      ],
    },
  },
];
