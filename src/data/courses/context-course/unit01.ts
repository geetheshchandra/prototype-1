import type { LearningCard } from "../../../types/curriculum";

export const CONTEXT_UNIT_01_CARDS: LearningCard[] = [
  // =========================================================================
  // 1.1 Context Engineering & Agent Setup
  // =========================================================================
  {
    id: "ctx-1-1-intro",
    courseId: "context-course",
    chapterNumber: 1,
    unitCode: "1.1",
    unitTitle: "Context Engineering & Agent Skills Intro",
    hook: "Why does a capable code agent fail on ordinary tasks?",
    intuition: "Agents fail without context—structured knowledge beats swapping to a bigger model.",
    builder: "Unit 1 introduces the open Agent Skills Specification across Claude, Codex, OpenCode, Pi.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Blind Agent (No Context)",
      leftSubtitle: "Guesses auth, schema, and fields · wastes tokens & causes rework",
      rightTitle: "Context-Engineered Agent",
      rightSubtitle: "Receives SKILL.md auth, schema & pitfalls · finishes accurately",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "0 & 1.1 Welcome to The Context Course & Agent Skills",
      hfUrl: "https://huggingface.co/learn/context-course/unit1/introduction",
      cardlets: [
        "Core premise: Claude Code, Codex, OpenCode, and Pi share the same constraint—an agent is only as good as the context it has. Good context yields fewer wrong turns, cleaner diffs, and less rework.",
        "Course stack across 6 units: Unit 1 (Agent Skills), Unit 2 (MCP), Unit 3 (Plugins), Unit 4 (Subagents), Unit 5 (Hooks), Unit 6 Bonus (Nano Harness from scratch).",
        "Four reference code agents: Claude Code (`curl -fsSL https://claude.ai/install.sh | bash`), Codex (`npm i -g @openai/codex`), OpenCode (`npm i -g opencode-ai`), and Pi (`npm i -g @mariozechner/pi-coding-agent`).",
        "The Agent Skills Specification (`agentskills.io`), originally created by Anthropic and adopted by 30+ code agents, defines a portable directory format centered on `SKILL.md`."
      ],
      table: {
        headers: ["Unit", "Topic", "What It Solves"],
        rows: [
          ["Unit 1", "Agent Skills", "Portable, on-demand domain knowledge in SKILL.md"],
          ["Unit 2", "MCP", "Dynamic tool, resource, and API access"],
          ["Unit 3", "Plugins", "Distributable bundles of skills, MCP, and extensions"],
          ["Unit 4", "Subagents", "Isolated parallel/sequential multi-agent workflows"],
          ["Unit 5 & 6", "Hooks & Nano Harness", "Deterministic lifecycle guards & minimal agent loop"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.2 What Are Agent Skills & Progressive Disclosure
  // =========================================================================
  {
    id: "ctx-1-2-what-are-skills",
    courseId: "context-course",
    chapterNumber: 1,
    unitCode: "1.2",
    unitTitle: "What Are Agent Skills?",
    hook: "How do skills replace 300-line copy-pasted prompts?",
    intuition: "Skills package reusable instructions and scripts that agents load only when needed.",
    builder: "Progressive disclosure reads ~100-token metadata first, loading SKILL.md on demand.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Scan Metadata", detail: "~100 tokens: name + description" },
        { label: "2. Match Task", detail: "Agent recognizes trigger keywords" },
        { label: "3. Load SKILL.md", detail: "Reads full guide only when relevant" },
        { label: "4. Run Helpers", detail: "Executes scripts/ & cites references/" },
      ],
    },
    reference: {
      hfTitle: "1.2 What Are Agent Skills & Progressive Disclosure",
      hfUrl: "https://huggingface.co/learn/context-course/unit1/what-are-skills",
      cardlets: [
        "Three classic failures when an agent lacks domain knowledge ('train a model and publish it'): (1) Auth errors (`HF_TOKEN`), (2) Format errors (`.npy` instead of parquet/csv/arrow), (3) Missing best practices (no model card, license, or usage snippet).",
        "Why raw prompt-based context breaks down: it isn't reusable, shareable, maintainable in one place, discoverable, composable, or version-controlled.",
        "Progressive Disclosure: agents keep startup fast by reading only skill YAML metadata (~100 tokens) at boot, loading the full `SKILL.md` only when a user task matches.",
        "Real-world Hugging Face skills (`github.com/huggingface/skills`): `huggingface-papers` (paper review), `huggingface-llm-trainer` (TRL training), and `huggingface-gradio` (Gradio UI builder)."
      ],
      codeSnippet: `---
name: "huggingface-model-publishing"
description: "Publish models to Hugging Face Hub. Use when uploading models, creating model cards, or managing model versions."
---
# Hugging Face Model Publishing Skill
1. Authenticate with HF_TOKEN
2. Validate dataset schema and split structure
3. Generate model card with metrics & license`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.3 The SKILL.md Format & Specification
  // =========================================================================
  {
    id: "ctx-1-3-skill-format",
    courseId: "context-course",
    chapterNumber: 1,
    unitCode: "1.3",
    unitTitle: "The SKILL.md Format & Spec",
    hook: "Which two YAML fields are mandatory in every SKILL.md?",
    intuition: "Only name and description are required; scripts, references, and assets stay modular.",
    builder: "Match lowercase-hyphen folder name to name; validate with skills-ref validate.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a skill directory component to inspect its spec rules:",
      items: [
        { label: "SKILL.md (Required)", output: "YAML frontmatter + 400–800 line markdown guide" },
        { label: "scripts/ (Optional)", output: "Runnable helpers (<500 lines each) e.g. validate.py" },
        { label: "references/ (Optional)", output: "Detailed API docs & examples kept out of root" },
        { label: "assets/ (Optional)", output: "Templates, YAML configs & card boilerplates" },
      ],
    },
    reference: {
      hfTitle: "1.3 The SKILL.md Format & Agent Skills Specification",
      hfUrl: "https://huggingface.co/learn/context-course/unit1/skill-format",
      cardlets: [
        "Naming rules: directory name must use lowercase letters, digits, and hyphens only (`1–64` chars, NO consecutive hyphens like `my--skill`) and must match frontmatter `name` exactly.",
        "Required YAML frontmatter: `name` (identifier) and `description` (<=1024 chars—start with an action verb and explain *what* it does and *when* to use it).",
        "Optional frontmatter: `license` (`Apache-2.0`, `MIT`), `compatibility` (<=500 chars environment notes), `metadata` (`author`, `version`), and experimental `allowed-tools` (`Bash(hf:*) Python(huggingface_hub:*)`).",
        "Size guidelines: keep `SKILL.md` around 400–800 lines, individual scripts <500 lines, total skill <2 MB; validate locally with `skills-ref validate skill-name/`."
      ],
      codeSnippet: `---
name: "dataset-publishing"
description: "Publish datasets to Hugging Face Hub. Use when uploading datasets, creating dataset cards, or managing dataset versions."
license: "Apache-2.0"
compatibility: "Tested with Python 3.8+ and huggingface_hub 0.16+"
metadata:
  author: "ml-team"
  version: "1.0.0"
allowed-tools: "Bash(hf:*) Python(huggingface_hub:*)"
---`,
      rawOutput: `$ skills-ref validate skill-name/
✓ SKILL.md found
✓ name field valid: model-card-generator
✓ description valid (max 1024 chars)
✓ required fields present`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.4 Quiz 1: Understanding Skills and the Specification
  // =========================================================================
  {
    id: "ctx-1-4-quiz1",
    courseId: "context-course",
    chapterNumber: 1,
    unitCode: "1.4",
    unitTitle: "Quiz 1: Skills & Specification",
    hook: "How does progressive disclosure keep agent startup fast?",
    intuition: "Agents scan compact metadata first and load full instructions only when matched.",
    builder: "All 5 official Unit 1 Quiz 1 questions on the Agent Skills Spec.",
    stage: {
      kind: "quiz-preview",
      question: "What are the required frontmatter fields in a SKILL.md file?",
      options: [
        { text: "name and description", correct: true },
        { text: "name, description, version, and author", correct: false },
        { text: "There is no required frontmatter", correct: false },
      ],
      explanation: "Only `name` and `description` are required by `agentskills.io`; `license`, `compatibility`, and `metadata` are optional.",
    },
    reference: {
      hfTitle: "1.4 Quiz 1: Understanding Skills and the Specification",
      hfUrl: "https://huggingface.co/learn/context-course/unit1/quiz1",
      cardlets: [
        "All 5 official Unit 1 Quiz 1 questions covering skill definitions, the Agent Skills Specification, required frontmatter, progressive disclosure, and cross-platform adoption."
      ],
      quizzes: [
        {
          id: "ctx-u1-q1-1",
          question: "1. What is a skill?",
          options: [
            { text: "A skill is a long prompt you paste into every conversation", correct: false },
            { text: "A skill is a reusable package of knowledge (instructions, scripts, and references) that makes agents expert at a specific task", correct: true },
            { text: "A skill is a feature only available in Claude Code", correct: false },
            { text: "A skill is a Python package you install with pip", correct: false },
          ],
          explanation: "Skills are portable, structured packages combining instructions, helper scripts, references, and metadata.",
        },
        {
          id: "ctx-u1-q1-2",
          question: "2. What does the Agent Skills Specification define?",
          options: [
            { text: "The best practices for writing Python code in helper scripts", correct: false },
            { text: "Requirements for one hosting or distribution platform only", correct: false },
            { text: "Guidelines for writing instruction text in skills", correct: false },
            { text: "A standard format for packaging agent knowledge, including directory structure, metadata fields, and how agents discover and load skills", correct: true },
          ],
          explanation: "Maintained at agentskills.io, the spec defines the portable directory and metadata standard across 30+ agents.",
        },
        {
          id: "ctx-u1-q1-3",
          question: "3. What are the required frontmatter fields in a SKILL.md file?",
          options: [
            { text: "name, description, version, and author", correct: false },
            { text: "Any metadata the creator wants to include", correct: false },
            { text: "name and description", correct: true },
            { text: "There is no required frontmatter—skills can be just Markdown files", correct: false },
          ],
          explanation: "`name` and `description` are the only two mandatory fields.",
        },
        {
          id: "ctx-u1-q1-4",
          question: "4. How do agents discover and load skills?",
          options: [
            { text: "Agents automatically load all available skills into context at startup", correct: false },
            { text: "Agents read skill metadata to decide if the skill applies, then load the full SKILL.md only when needed—this is called 'progressive disclosure'", correct: true },
            { text: "Users must manually activate skills by typing '/skill dataset-publishing'", correct: false },
            { text: "Skills are only available if installed via npm or pip", correct: false },
          ],
          explanation: "Progressive disclosure reads ~100 tokens of metadata first and loads full instructions on demand.",
        },
        {
          id: "ctx-u1-q1-5",
          question: "5. How many agents support the Agent Skills Specification?",
          options: [
            { text: "Only Claude Code and Codex", correct: false },
            { text: "Only agents developed by Anthropic", correct: false },
            { text: "Only agents from a single vendor or registry", correct: false },
            { text: "Many agents, including Claude Code, Codex, OpenCode, and others", correct: true },
          ],
          explanation: "It is an open standard adopted by Claude Code, Codex, OpenCode, Pi, and 30+ tools.",
        },
      ],
    },
  },

  // =========================================================================
  // 1.5 Using Skills with Code Agents
  // =========================================================================
  {
    id: "ctx-1-5-using-skills",
    courseId: "context-course",
    chapterNumber: 1,
    unitCode: "1.5",
    unitTitle: "Using Skills Across Code Agents",
    hook: "Where do Claude Code, Codex, OpenCode, and Pi scan for skills?",
    intuition: "SKILL.md stays identical everywhere—only discovery directories and install commands differ.",
    builder: "Use hf skills add or platform installers; invoke implicitly or explicitly (/plugin:skill, $skill).",
    stage: {
      kind: "task-picker",
      prompt: "Tap an agent to view its skill paths & explicit invocation:",
      items: [
        { label: "Claude Code", output: "~/.claude/skills/ or .claude/skills/ · /hf-cli:download-model" },
        { label: "Codex", output: ".agents/skills/, ~/.agents/skills/, /etc/codex/ · $hf-cli" },
        { label: "OpenCode", output: ".opencode/skills/, .claude/skills/, .agents/skills/ · skill tool" },
        { label: "Pi", output: ".pi/skills/ & shared .agents/skills/ · /skill:hf-cli" },
      ],
    },
    reference: {
      hfTitle: "1.5 Using Skills with Code Agents (Discovery, Install & Debugging)",
      hfUrl: "https://huggingface.co/learn/context-course/unit1/using-skills",
      cardlets: [
        "Universal installer: `hf skills add` creates `.agents/skills/hf-cli/SKILL.md` (with flags `--claude`, `--codex`, `--opencode`, `--global` for agent symlinks).",
        "Platform installs: Claude Code uses `/plugin marketplace add huggingface/skills` + `/plugin install hf-cli@huggingface-skills` (hot-reloads changes!); Codex uses `$skill-installer hf-cli` or `/plugins`; OpenCode uses `.agents/skills/` + `opencode.json` permissions; Pi scans `.pi/skills/` and `.agents/skills/` (or `pi --skill /path/to/SKILL.md`).",
        "Precedence in Codex: Repository (`.agents/skills/`) overrides User (`~/.agents/skills/`) which overrides Admin (`/etc/codex/skills/`).",
        "Debugging non-firing skills: test with an obvious prompt then a vague prompt; if the vague prompt misses, tighten `description` keywords (or use `$skill-creator` in Codex)."
      ],
      codeSnippet: `# Cross-agent skill install via Hugging Face CLI
hf skills add
hf skills add --claude --codex --opencode --global

# Claude Code plugin marketplace install & namespaced call
/plugin marketplace add huggingface/skills
/plugin install hf-cli@huggingface-skills
/hf-cli:download-model`,
      table: {
        headers: ["Agent", "Project Path", "User / Global Path", "Explicit Syntax"],
        rows: [
          ["Claude Code", ".claude/skills/<name>/", "~/.claude/skills/<name>/", "/plugin:skill"],
          ["Codex", ".agents/skills/<name>/", "~/.agents/skills/<name>/", "$skill-name"],
          ["OpenCode", ".opencode/skills/<name>/", "~/.config/opencode/skills/", "Native skill tool"],
          ["Pi", ".pi/skills/ or .agents/skills/", "~/.pi/agent/skills/", "/skill:<name>"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.6 Building & Testing Your First Skill
  // =========================================================================
  {
    id: "ctx-1-6-building-skills",
    courseId: "context-course",
    chapterNumber: 1,
    unitCode: "1.6",
    unitTitle: "Building Your First Skill (Dataset Validator)",
    hook: "How do instructions and helper scripts split the work?",
    intuition: "SKILL.md teaches what to do and why; scripts/ execute deterministic checks.",
    builder: "Build hf-dataset-validation, test scripts directly, symlink into agent dir, tune description.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Scaffold Skill", detail: "SKILL.md + scripts/ + references/" },
        { label: "2. Write Scripts", detail: "validate_dataset.py & generate_report.py" },
        { label: "3. Test Standalone", detail: "python scripts/validate_dataset.py sample.csv" },
        { label: "4. Symlink & Trigger", detail: "ln -s into .claude/skills & test prompts" },
      ],
    },
    reference: {
      hfTitle: "1.6 Building Your First Skill: hf-dataset-validation Walkthrough",
      hfUrl: "https://huggingface.co/learn/context-course/unit1/building-skills",
      cardlets: [
        "Walkthrough project `hf-dataset-validation/`: `SKILL.md` teaches schema checks, encoding fallback (`utf-8`, `latin-1`, `iso-8859-1`), chunked loading (`chunksize=10000`), and column normalization.",
        "`scripts/validate_dataset.py` checks file existence, columns, nulls (`isna().sum()`), duplicates (`duplicated().sum()`), and empty strings—printing structured JSON and exiting 1 on errors.",
        "`scripts/generate_report.py` outputs human-readable stats (rows, columns, memory MB, recommendations); `references/examples.md` holds sample outputs.",
        "Local testing workflow: run scripts on `test_data/sample.csv`, symlink (`ln -s /abs/path/to/hf-dataset-validation .claude/skills/hf-dataset-validation`) for live hot-reload, then test both obvious and vague prompts ('Can you check whether this CSV is ready to share?')."
      ],
      codeSnippet: `#!/usr/bin/env python3
import json, sys
import pandas as pd
from pathlib import Path

def validate_csv(filepath: str) -> dict:
    errors, warnings, metadata = [], [], {}
    if not Path(filepath).exists():
        return {"filepath": filepath, "errors": [f"File not found: {filepath}"], "warnings": []}
    df = pd.read_csv(filepath)
    metadata["rows"] = len(df)
    metadata["columns"] = list(df.columns)
    dup_count = int(df.duplicated().sum())
    if dup_count > 0:
        warnings.append(f"Found {dup_count} duplicate rows")
    return {"filepath": filepath, "errors": errors, "warnings": warnings, "metadata": metadata}`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.7 Quiz 2: Building and Using Skills
  // =========================================================================
  {
    id: "ctx-1-7-quiz2",
    courseId: "context-course",
    chapterNumber: 1,
    unitCode: "1.7",
    unitTitle: "Quiz 2: Building & Using Skills",
    hook: "Your skill works on exact prompts but misses vague ones—now what?",
    intuition: "Tighten the SKILL.md triggering description before adding more scripts or folders.",
    builder: "All 5 official Unit 1 Quiz 2 questions on building, validating, and debugging skills.",
    stage: {
      kind: "quiz-preview",
      question: "When a skill doesn't activate reliably, what should you do first?",
      options: [
        { text: "Tighten the description and retest with both obvious and vague prompts", correct: true },
        { text: "Add more helper scripts immediately", correct: false },
        { text: "Rename the skill folder without changing the description", correct: false },
      ],
      explanation: "Agents match tasks against the frontmatter `description` first, so sharpen triggering keywords there.",
    },
    reference: {
      hfTitle: "1.7 Quiz 2: Building and Using Skills (All 5 Official Questions)",
      hfUrl: "https://huggingface.co/learn/context-course/unit1/quiz2",
      cardlets: [
        "All 5 official Unit 1 Quiz 2 questions covering directory structure, required frontmatter, local validation via symlinks, separating instructions from scripts, and activation debugging."
      ],
      quizzes: [
        {
          id: "ctx-u1-q2-1",
          question: "1. What should your skill directory structure look like according to the Agent Skills Specification?",
          options: [
            { text: "Just a single SKILL.md file in your project root", correct: false },
            { text: "SKILL.md in root, scripts/ for helper code, references/ for documentation, assets/ for templates", correct: true },
            { text: "Everything in a scripts/ folder with SKILL.md inside it", correct: false },
            { text: "Organize folders by agent type (claude/, codex/, opencode/)", correct: false },
          ],
          explanation: "`SKILL.md` lives at the skill root alongside optional `scripts/`, `references/`, and `assets/`.",
        },
        {
          id: "ctx-u1-q2-2",
          question: "2. What are the only required frontmatter fields in a SKILL.md file?",
          options: [
            { text: "name, description, version, and license", correct: false },
            { text: "name and description", correct: true },
            { text: "All metadata fields (name, version, author, etc.)", correct: false },
            { text: "At least 5 fields including metadata and compatibility", correct: false },
          ],
          explanation: "Only `name` and `description` are required; all other fields are optional.",
        },
        {
          id: "ctx-u1-q2-3",
          question: "3. After building your skill locally, what's the best next step to validate it?",
          options: [
            { text: "Symlink it into your agent's skill directory, start the agent, and test with realistic prompts", correct: true },
            { text: "Wait until the skill is shared more broadly before you test it with an agent", correct: false },
            { text: "Run only the helper scripts and skip agent testing", correct: false },
            { text: "Read the SKILL.md manually and assume the agent will behave the same way", correct: false },
          ],
          explanation: "Symlinking into the agent's skill folder lets you test live discovery, triggering, and script execution immediately.",
        },
        {
          id: "ctx-u1-q2-4",
          question: "4. How should you divide content between SKILL.md instructions and helper scripts?",
          options: [
            { text: "Instructions contain all executable code; scripts are just for reference examples", correct: false },
            { text: "Instructions explain what to do and why; scripts contain runnable code agents can actually execute", correct: true },
            { text: "Everything goes in scripts; instructions are summaries of script functions", correct: false },
            { text: "It depends on the skill; the specification doesn't define this", correct: false },
          ],
          explanation: "Instructions teach strategy and workflow; `scripts/` holds executable code the agent runs.",
        },
        {
          id: "ctx-u1-q2-5",
          question: "5. When a skill doesn't activate reliably, what should you do first?",
          options: [
            { text: "Add more helper scripts immediately, even if the trigger description is vague", correct: false },
            { text: "Tighten the description and retest with both obvious and vague prompts", correct: true },
            { text: "Rename the skill folder without changing the description", correct: false },
            { text: "Turn the skill back into a long one-off prompt for every conversation", correct: false },
          ],
          explanation: "Tightening `description` fixes discovery/triggering mismatches across realistic user prompts.",
        },
      ],
    },
  },
];
