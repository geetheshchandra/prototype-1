import type { LearningCard } from "../../../types/curriculum";

export const CONTEXT_UNIT_03_CARDS: LearningCard[] = [
  // =========================================================================
  // 3.1 What Are Plugins & Evolution of Context
  // =========================================================================
  {
    id: "ctx-3-1-intro",
    courseId: "context-course",
    chapterNumber: 3,
    unitCode: "3.1",
    unitTitle: "Plugins & The Evolution of Context",
    hook: "How do teams distribute skills and MCP servers as one unit?",
    intuition: "Plugins bundle skills, MCP configs, or hooks into shareable, versioned extensions.",
    builder: "Claude Code & Codex use manifest bundles; OpenCode uses TS modules; Pi uses packages.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Prompts", detail: "Raw instructions · fragile & copy-pasted" },
        { label: "2. Skills", detail: "SKILL.md + scripts · no dep bundling" },
        { label: "3. MCP Servers", detail: "Standard tools · steeper setup alone" },
        { label: "4. Plugins", detail: "Curated, installable team context packs" },
      ],
    },
    reference: {
      hfTitle: "3.1 Unit 3: Plugins & The Evolution of Context",
      hfUrl: "https://huggingface.co/learn/context-course/unit3/introduction",
      cardlets: [
        "Context engineering evolution: Prompts (fragile) -> Skills (portable instructions) -> MCP Servers (standardized tools) -> Plugins (reusable, distributable extensions).",
        "Platform shapes: Claude Code and Codex use installable manifest-first bundles (skills + MCP servers + integrations); OpenCode uses code-first JS/TS modules; Pi uses `package.json` packages.",
        "Why Plugins matter: solo developers skip boilerplate, teams share an identical consistent setup, and communities publish packs to marketplaces.",
        "Key terms: Manifest (`plugin.json` metadata), Integration (OAuth/external service like GitHub/Slack/Drive), and Marketplace (discovery catalog)."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.2 Plugin Anatomy Across Four Platforms
  // =========================================================================
  {
    id: "ctx-3-2-anatomy",
    courseId: "context-course",
    chapterNumber: 3,
    unitCode: "3.2",
    unitTitle: "Plugin Anatomy Across Four Platforms",
    hook: "Does every code agent use a plugin.json manifest?",
    intuition: "Claude Code and Codex are manifest-first; OpenCode is code-first; Pi uses package.json.",
    builder: "Keep only plugin.json inside .claude-plugin/ or .codex-plugin/; skills/ and .mcp.json stay at root.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a platform to inspect its plugin layout:",
      items: [
        { label: "Claude Code", output: ".claude-plugin/plugin.json + root skills/, agents/, .mcp.json, hooks/" },
        { label: "Codex", output: ".codex-plugin/plugin.json + skills/, .mcp.json, .app.json, assets/" },
        { label: "OpenCode", output: ".opencode/plugins/*.ts or npm in opencode.json (no manifest dir)" },
        { label: "Pi", output: 'package.json ("pi" key) + skills/, extensions/, prompts/, themes/' },
      ],
    },
    reference: {
      hfTitle: "3.2 Plugin Anatomy Across Claude Code, Codex, OpenCode & Pi",
      hfUrl: "https://huggingface.co/learn/context-course/unit3/anatomy",
      cardlets: [
        "Claude Code: only `plugin.json` (`name`, `version`, `description`, `author`) belongs inside `.claude-plugin/`. Root holds `skills/`, `agents/`, `.mcp.json`, `hooks/hooks.json`, `.lsp.json`, `settings.json`. Skills invoke as `/plugin-name:skill-name`.",
        "Codex: `.codex-plugin/plugin.json` declares `skills: './skills/'`, `mcpServers: './.mcp.json'`, `apps: './.app.json'` (OAuth integrations), and `interface.displayName`. Marketplaces live at `.agents/plugins/marketplace.json` (repo) or `~/.agents/plugins/marketplace.json` (personal), cached under `~/.codex/plugins/cache/`. Includes `$skill-creator`.",
        "OpenCode: code-first JS/TS modules in `.opencode/plugins/` or npm packages in `opencode.json`. Factory receives `{ project, client, $, directory, worktree }` and returns hooks/tools; skills and MCP stay separate.",
        "Pi: standard `package.json` with `keywords: ['pi-package']` and `'pi': { skills, extensions, prompts, themes }`; pair with `pi-mcp-adapter` + `.mcp.json` for MCP tools."
      ],
      codeSnippet: `// Codex .codex-plugin/plugin.json
{
  "name": "text-processor-plugin",
  "version": "1.0.0",
  "description": "Text analysis skills powered by the text-processor MCP server",
  "skills": "./skills/",
  "mcpServers": "./.mcp.json",
  "apps": "./.app.json",
  "interface": { "displayName": "Text Processor" }
}`,
      table: {
        headers: ["Platform", "Paradigm", "Manifest / Entry", "MCP Handling"],
        rows: [
          ["Claude Code", "Manifest-first", ".claude-plugin/plugin.json", "Bundled .mcp.json at root"],
          ["Codex", "Manifest-first", ".codex-plugin/plugin.json", "Referenced via mcpServers path"],
          ["OpenCode", "Code-first", ".opencode/plugins/*.ts", "Separate 'mcp' key in opencode.json"],
          ["Pi", "Package-based", "package.json ('pi' key)", "Separate pi-mcp-adapter + .mcp.json"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.3 Building Your Own Text-Processor Plugin
  // =========================================================================
  {
    id: "ctx-3-3-building-plugins",
    courseId: "context-course",
    chapterNumber: 3,
    unitCode: "3.3",
    unitTitle: "Building Your Own Text-Processor Plugin",
    hook: "Should a plugin copy the MCP server code inside itself?",
    intuition: "No—keep the MCP server separate and let the plugin reference it.",
    builder: "Wrap Unit 2 tools with 3 skills (analyze-text, extract-keywords, check-reading-level) and test locally.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Author 3 Skills", detail: "analyze-text, extract-keywords, check-reading-level" },
        { label: "2. Add Manifest / Code", detail: "plugin.json + .mcp.json (or TS / package.json)" },
        { label: "3. Write README.md", detail: "Document skills, server & env setup" },
        { label: "4. Test Locally", detail: "Local marketplace.json / .opencode / pi install -l" },
      ],
    },
    reference: {
      hfTitle: "3.3 Building Your Own Plugin (Text-Processor Walkthrough)",
      hfUrl: "https://huggingface.co/learn/context-course/unit3/building-plugins",
      cardlets: [
        "Key design separation: skills describe *when* and *how* to use a tool, MCP servers provide the tools, and plugins package reusable behavior—without duplicating `server.py` inside the plugin.",
        "Three bundled `skills/*/SKILL.md` files wrap the Unit 2 MCP server: `analyze-text` (calls `analyze_text`), `extract-keywords` (calls `extract_keywords` with `count`), and `check-reading-level` (interprets Flesch-Kincaid grade).",
        "Point `.mcp.json` either at `../text-processor-mcp/server.py` (local stdio) or `https://YOUR-USERNAME-text-processor-mcp.hf.space/gradio_api/mcp/` (Spaces remote).",
        "Local testing: Claude Code uses a local `marketplace.json` + `/plugin marketplace add` (or `--plugin-dir`); Codex copies to `~/.codex/plugins/` + `~/.agents/plugins/marketplace.json`; OpenCode loads `.opencode/plugins/*.ts` at boot; Pi installs with `pi install /abs/path -l`."
      ],
      codeSnippet: `// OpenCode code-first plugin (.opencode/plugins/text-processor-plugin.ts)
import type { Plugin } from "@opencode-ai/plugin"

export const TextProcessorPlugin: Plugin = async ({ client }) => {
  await client.app.log({
    body: { service: "text-processor-plugin", level: "info", message: "Initialized" },
  })
  return {
    "tool.execute.before": async (input) => {
      if (input.tool === "read") {
        await client.app.log({
          body: { service: "text-processor-plugin", level: "info", message: "Consider text-analysis after long reads." },
        })
      }
    },
  }
}`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.4 Quiz 1: Plugin Fundamentals
  // =========================================================================
  {
    id: "ctx-3-4-quiz1",
    courseId: "context-course",
    chapterNumber: 3,
    unitCode: "3.4",
    unitTitle: "Quiz 1: Plugin Fundamentals",
    hook: "Can you tell plugins, skills, and MCP servers apart?",
    intuition: "Plugins package skills and MCP servers; OpenCode plugins are code modules instead.",
    builder: "All 5 official Context Course Unit 3 Quiz 1 questions.",
    stage: {
      kind: "quiz-preview",
      question: "How do manifest-first plugins differ between Claude Code and Codex?",
      options: [
        { text: "Claude Code uses .claude-plugin/plugin.json; Codex uses .codex-plugin/plugin.json; both put skills/ at root", correct: true },
        { text: "All platforms use identical manifest.json at the plugin root", correct: false },
        { text: "Claude Code and Codex plugins are directly interchangeable", correct: false },
      ],
      explanation: "Both follow the manifest-first pattern with `skills/` at the root, but use platform-specific manifest folders and schemas.",
    },
    reference: {
      hfTitle: "3.4 Quiz 1: Plugin Fundamentals (All 5 Official Questions)",
      hfUrl: "https://huggingface.co/learn/context-course/unit3/quiz1",
      cardlets: [
        "All 5 official Unit 3 Quiz 1 questions covering plugin definitions, `plugin.json`, platform differences, combining skills + MCP, and Codex manifest references."
      ],
      quizzes: [
        {
          id: "ctx-u3-q1-1",
          question: "1. What is a plugin?",
          options: [
            { text: "A plugin is a single reusable workflow, like calculating ROI", correct: false },
            { text: "A plugin is a collection of tools that provides standardized access to external APIs", correct: false },
            { text: "A plugin is a reusable extension surface; Claude Code and Codex use plugin bundles, while OpenCode plugins are code modules loaded from files or npm", correct: true },
            { text: "A plugin is a text file that describes how to use an agent tool", correct: false },
          ],
          explanation: "Plugins are a packaging/extension surface whose exact shape depends on whether the host is manifest-first or code-first.",
        },
        {
          id: "ctx-u3-q1-2",
          question: "2. What does `plugin.json` do?",
          options: [
            { text: "For Claude Code and Codex, plugin.json tells the agent the plugin's identity and where to find bundled components", correct: true },
            { text: "plugin.json is just documentation describing what's in the plugin", correct: false },
            { text: "plugin.json is a list of all the API endpoints the plugin can access", correct: false },
            { text: "plugin.json is automatically generated and doesn't need to be written manually", correct: false },
          ],
          explanation: "`plugin.json` declares plugin metadata and points manifest-first agents to skills, MCP configs, or app integrations.",
        },
        {
          id: "ctx-u3-q1-3",
          question: "3. How do manifest-first plugins differ by platform?",
          options: [
            { text: "Claude Code uses .claude-plugin/plugin.json; Codex uses .codex-plugin/plugin.json; both place skills/ at the plugin root", correct: true },
            { text: "All platforms use the exact same manifest.json format at the plugin root", correct: false },
            { text: "Only Codex supports plugin marketplaces", correct: false },
            { text: "Claude Code and Codex plugins are fully interchangeable", correct: false },
          ],
          explanation: "Claude Code and Codex share the root-level layout pattern but use distinct manifest folders and schemas.",
        },
        {
          id: "ctx-u3-q1-4",
          question: "4. How do skills and MCP servers fit inside a plugin?",
          options: [
            { text: "In Claude Code and Codex, a plugin can only contain skills OR MCP servers, not both", correct: false },
            { text: "In Claude Code and Codex, skills are human-readable workflows; MCP servers provide programmatic tool access", correct: true },
            { text: "Skills and MCP servers do the same thing; you only need one", correct: false },
            { text: "Only Claude Code plugins use skills; Codex plugins only use MCP servers", correct: false },
          ],
          explanation: "Manifest-first plugins bundle complementary skills (how-to workflows) and MCP servers (executable tools).",
        },
        {
          id: "ctx-u3-q1-5",
          question: "5. What can a Codex plugin reference?",
          options: [
            { text: "The plugin manifest directory is always named .claude-plugin/ regardless of platform", correct: false },
            { text: "Codex plugins can reference MCP servers and app integrations via paths in plugin.json", correct: true },
            { text: "OpenCode uses a formal plugin manifest like Claude Code and Codex", correct: false },
            { text: "All plugins must have an MCP server to be useful", correct: false },
          ],
          explanation: "Codex `plugin.json` supports `'mcpServers': './.mcp.json'` and `'apps': './.app.json'`.",
        },
      ],
    },
  },

  // =========================================================================
  // 3.5 Using, Managing & Troubleshooting Plugins
  // =========================================================================
  {
    id: "ctx-3-5-using-plugins",
    courseId: "context-course",
    chapterNumber: 3,
    unitCode: "3.5",
    unitTitle: "Using, Managing & Troubleshooting Plugins",
    hook: "How do you install, reload, and debug plugins across agents?",
    intuition: "Follow discover -> install -> configure env vars -> reload across each platform.",
    builder: "Claude Code uses /plugin, Codex uses /plugins, OpenCode restarts, Pi uses /reload.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Discover", detail: "Marketplace, npm, git, or local folder" },
        { label: "2. Install", detail: "/plugin install · /plugins · opencode.json · pi install" },
        { label: "3. Configure Env", detail: "export HF_TOKEN=... (never hardcode)" },
        { label: "4. Reload / Debug", detail: "/plugin toggle · restart · opencode mcp debug · /reload" },
      ],
    },
    reference: {
      hfTitle: "3.5 Using, Configuring & Troubleshooting Plugins",
      hfUrl: "https://huggingface.co/learn/context-course/unit3/using-plugins",
      cardlets: [
        "Claude Code: `/plugin marketplace add <owner>/<repo>` then `/plugin install <name>@<marketplace>`. Use `/plugin` to enable/disable (and toggle off/on to reload local edits).",
        "Codex: open `/plugins` browser or add repo/personal `.agents/plugins/marketplace.json` (with `../../.codex/plugins/...` relative path); invoke via `@plugin-name` or naturally; restart Codex after config edits.",
        "OpenCode: drop `.ts`/`.js` into `.opencode/plugins/` or `~/.config/opencode/plugins/` (or add npm package to `opencode.json` `plugin` array, installed by Bun at startup); debug separate MCP servers with `opencode mcp debug <name>`.",
        "Pi: `pi install /path -l` (writes `.pi/settings.json`) or `npm:`/`git:`; manage with `pi list|config|remove` and `/reload` in-session; debug MCP with `/mcp reconnect` and `/mcp tools`."
      ],
      codeSnippet: `# Claude Code
/plugin marketplace add /abs/path/to/marketplace.json
/plugin install text-processor-plugin@local-example-plugins
/text-processor-plugin:check-reading-level

# Pi
pi install /abs/path/to/text-processor-plugin -l
pi install npm:pi-mcp-adapter
/reload`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.6 Quiz 2: Building and Distributing Plugins
  // =========================================================================
  {
    id: "ctx-3-6-quiz2",
    courseId: "context-course",
    chapterNumber: 3,
    unitCode: "3.6",
    unitTitle: "Quiz 2: Building & Distributing Plugins",
    hook: "How do you test plugins locally before publishing to a marketplace?",
    intuition: "Request minimal permissions, keep secrets in env vars, and test locally first.",
    builder: "All 5 official Context Course Unit 3 Quiz 2 questions.",
    stage: {
      kind: "quiz-preview",
      question: "How do you test manifest-first plugins locally before publishing?",
      options: [
        { text: "Test with claude --plugin-dir for Claude Code; local marketplace.json for Codex", correct: true },
        { text: "Publish to the marketplace first, then test", correct: false },
        { text: "Run /plugin validate on either platform", correct: false },
      ],
      explanation: "Claude Code supports `--plugin-dir` (or local `marketplace.json`) and Codex supports local `marketplace.json` entries.",
    },
    reference: {
      hfTitle: "3.6 Quiz 2: Building and Distributing Plugins (All 5 Official Questions)",
      hfUrl: "https://huggingface.co/learn/context-course/unit3/quiz2",
      cardlets: [
        "All 5 official Unit 3 Quiz 2 questions covering manifest placement, manifest-first structure, least-privilege permissions, local testing (`--plugin-dir` / local marketplace), and environment-variable secret handling."
      ],
      quizzes: [
        {
          id: "ctx-u3-q2-1",
          question: "1. Where does `plugin.json` belong and what does it do?",
          options: [
            { text: "Claude Code and Codex use the same plugin.json schema", correct: false },
            { text: "OpenCode also uses plugin.json to load local plugins", correct: false },
            { text: "In Claude Code and Codex, plugin.json defines the plugin's identity and tells the agent where to find bundled components", correct: true },
            { text: "The plugin.json should be placed at the root of the plugin directory", correct: false },
          ],
          explanation: "Each manifest-first platform puts `plugin.json` inside `.claude-plugin/` or `.codex-plugin/` to declare identity and component paths.",
        },
        {
          id: "ctx-u3-q2-2",
          question: "2. What does the manifest-first plugin structure look like?",
          options: [
            { text: "A directory with .claude-plugin/ or .codex-plugin/ manifest directory, skills/ folder, optional .mcp.json, and README", correct: true },
            { text: "Just a skills/ folder with SKILL.md files — no manifest needed", correct: false },
            { text: "A single file named manifest.json containing everything", correct: false },
            { text: "A root manifest.json with an openapi.json spec defining all endpoints", correct: false },
          ],
          explanation: "Claude Code and Codex plugins keep the manifest in its hidden folder and `skills/`, `.mcp.json`, and `README.md` at the root.",
        },
        {
          id: "ctx-u3-q2-3",
          question: "3. How should plugin permissions be designed?",
          options: [
            { text: "Request only the permissions you actually need; document why each is needed; follow the principle of least privilege", correct: true },
            { text: "Request all possible permissions upfront to maximize future flexibility", correct: false },
            { text: "Hide permission details in the README so users don't worry about them", correct: false },
            { text: "Permissions don't matter much; focus only on functionality", correct: false },
          ],
          explanation: "Least-privilege permissions and clear documentation build user trust.",
        },
        {
          id: "ctx-u3-q2-4",
          question: "4. How do you test plugins locally?",
          options: [
            { text: "Test with claude --plugin-dir for Claude Code; create a local marketplace.json entry for Codex", correct: true },
            { text: "You must publish to the marketplace before you can test your plugin", correct: false },
            { text: "Run /plugin validate to check your plugin structure", correct: false },
            { text: "Testing isn't necessary; just publish and fix issues later", correct: false },
          ],
          explanation: "Both platforms let you load unpublished local plugins during development.",
        },
        {
          id: "ctx-u3-q2-5",
          question: "5. How should secrets be handled?",
          options: [
            { text: "Always hardcode API keys in the manifest for convenience", correct: false },
            { text: "Use environment variables for secrets, reference them from plugin or MCP config when supported, and document how to set them", correct: true },
            { text: "Prompt users for API keys at runtime", correct: false },
            { text: "Store API keys in a config file that users commit to git", correct: false },
          ],
          explanation: "Keeping secrets in shell environment variables prevents accidental commits to version control.",
        },
      ],
    },
  },
];
