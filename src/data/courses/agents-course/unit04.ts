import type { LearningCard } from "../../../types/curriculum";

export const AGENTS_UNIT_04_CARDS: LearningCard[] = [
  // =========================================================================
  // 4.1 Final Project: GAIA Benchmark & Submission
  // =========================================================================
  {
    id: "agents-4-1-gaia-final-project",
    courseId: "agents-course",
    chapterNumber: 4,
    unitCode: "4.1",
    unitTitle: "Final Project: GAIA Benchmark & Certification",
    hook: "Humans score 92% on GAIA—GPT-4 with plugins scored just 15%.",
    intuition: "GAIA tests multi-step reasoning, web browsing, and multimodal tool use with exact-match answers.",
    builder: "Score >=30% across 20 Level-1 GAIA tasks via POST /submit without 'FINAL ANSWER'.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a GAIA benchmark pillar or course evaluation step:",
      items: [
        { label: "Level 1 (<5 steps)", output: "Minimal tool usage · 20 validation tasks for Unit 4" },
        { label: "Level 2 (5–10 steps)", output: "Multi-tool coordination & deeper reasoning" },
        { label: "Level 3 (Long-horizon)", output: "Complex planning across files, images & web" },
        { label: "Exact-Match API", output: "GET /questions, /files/{id} -> POST /submit (>=30%)" },
      ],
    },
    reference: {
      hfTitle: "4.1 What is GAIA? & Final Hands-On Challenge",
      hfUrl: "https://huggingface.co/learn/agents-course/unit4/what-is-gaia",
      cardlets: [
        "What is GAIA?: A 466-question benchmark ('GAIA: A Benchmark for General AI Assistants') testing real-world reasoning, multimodal understanding, web browsing, and tool use. Humans achieve ~92%, GPT-4 with plugins ~15%, and OpenAI Deep Research 67.36% on the validation set.",
        "Four GAIA Pillars: (1) Real-world difficulty (multi-hop + multimodal), (2) Human interpretability, (3) Non-gameability (requires true execution, no brute force), (4) Simplicity of evaluation (concise, unambiguous exact-match answers).",
        "Example Hard Question: 'Which of the fruits shown in the 2008 painting Embroidery from Uzbekistan were served as part of the October 1949 breakfast menu for the ocean liner used as a floating prop for The Last Voyage? List clockwise from 12 o'clock, plural.' Requires vision + multi-hop search + ordering.",
        "Course Certification Challenge: Evaluate your agent on 20 filtered Level 1 GAIA validation questions using the course API (`GET /questions`, `GET /random-question`, `GET /files/{task_id}`, `POST /submit`).",
        "Critical Submission Rule: Scoring uses EXACT MATCH—prompt your agent to return ONLY the concise final answer and NEVER include the prefix `'FINAL ANSWER'`. Reach >= 30% with a public Space code link (`.../tree/main`) to claim your Certificate of Completion and rank on the Student Leaderboard."
      ],
      codeSnippet: `# Unit 4 Evaluation API Submission Payload (POST /submit)
submission = {
    "username": "your-hf-username",
    "agent_code": "https://huggingface.co/spaces/your-user/your-agent/tree/main",
    "answers": [
        {"task_id": "8e867cd7-cff9-4e6c-867a-ff5ddc2550be", "submitted_answer": "42"}
    ],
}`,
      table: {
        headers: ["GAIA Level", "Step Complexity", "Capabilities Tested"],
        rows: [
          ["Level 1", "< 5 steps", "Basic reasoning & minimal tool usage (Unit 4 benchmark set)"],
          ["Level 2", "5–10 steps", "Multi-step reasoning & coordination across multiple tools"],
          ["Level 3", "Long-horizon", "Advanced planning, file/multimodal analysis & web synthesis"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.2 Next Protocols: MCP & Agent-to-Agent (A2A)
  // =========================================================================
  {
    id: "agents-4-2-mcp-and-a2a",
    courseId: "agents-course",
    chapterNumber: 4,
    unitCode: "4.2",
    unitTitle: "What Next? MCP & Agent-to-Agent (A2A)",
    hook: "Two open protocols are becoming the USB-C ports of agentic AI.",
    intuition: "MCP plugs an agent into tools and data; A2A plugs agents into each other.",
    builder: "Combine Anthropic's MCP for standardized tool servers with Google's A2A for multi-agent cooperation.",
    stage: {
      kind: "compare-pair",
      leftTitle: "MCP (Anthropic)",
      leftSubtitle: "Agent ↔ Tools & Data · universal USB-C adapter for integrations",
      rightTitle: "A2A (Google)",
      rightSubtitle: "Agent ↔ Agent · interoperable multi-agent collaboration",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "4.2 What Should You Learn Now? — MCP & A2A",
      hfUrl: "https://huggingface.co/learn/agents-course/unit4/additional-readings",
      cardlets: [
        "Model Context Protocol (MCP) by Anthropic: An open standard acting like a universal USB-C port so any AI model or framework (`smolagents`, `LlamaIndex`, OpenAI, Google) can securely connect to external tools, databases, and apps without custom glue code.",
        "Agent-to-Agent (A2A) Protocol by Google: Complementary counterpart to MCP—instead of connecting agents to tools, A2A standardizes how independent AI agents discover capabilities and collaborate across organizational or framework boundaries."
      ],
      table: {
        headers: ["Protocol", "Originator", "Connects", "Core Role"],
        rows: [
          ["MCP (Model Context Protocol)", "Anthropic", "Agent ↔ Tools / Data", "Universal tool & context integration interface"],
          ["A2A (Agent-to-Agent)", "Google", "Agent ↔ Agent", "Cooperative cross-agent task delegation & communication"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.3 Bonus Unit 1: Fine-Tuning an LLM for Function-Calling
  // =========================================================================
  {
    id: "agents-4-3-bonus1-function-calling",
    courseId: "agents-course",
    chapterNumber: 4,
    unitCode: "4.3",
    unitTitle: "Bonus 1: Fine-Tuning for Function Calling",
    hook: "Stop begging prompts to format JSON—train the model with LoRA.",
    intuition: "Function-calling fine-tuning teaches an instruct LLM special tool tokens using lightweight LoRA adapters.",
    builder: "Start from google/gemma-2-2b-it, add [TOOL_CALLS]/[TOOL_RESULTS] tokens, and train via SFTTrainer + LoRA.",
    stage: {
      kind: "pos-encoding",
      tokens: ["[AVAILABLE_TOOLS]", "get_weather", "[/AVAILABLE_TOOLS]", "[TOOL_CALLS]", "[TOOL_RESULTS]", "[/TOOL_RESULTS]"],
    },
    reference: {
      hfTitle: "Bonus Unit 1: Fine-Tuning an LLM for Function-Calling",
      hfUrl: "https://huggingface.co/learn/agents-course/bonus-unit1/what-is-function-calling",
      cardlets: [
        "Prompting vs. Fine-Tuned Function Calling: Prompt-based agents rely on zero-shot generalization from system prompt rules. Function-calling trains the model directly on `tool` and `function_call` roles so action emission and observation parsing are baked into the weights.",
        "Special Tokens for Function Calling: `[AVAILABLE_TOOLS]` / `[/AVAILABLE_TOOLS]` wrap tool definitions; `[TOOL_CALLS]` triggers an Action; `[TOOL_RESULTS]` / `[/TOOL_RESULTS]` wrap the Observation before the model resumes decoding.",
        "Why Start from `google/gemma-2-2b-it` (Not Base `gemma-2-2b`): Three training stages exist—Pretraining (`gemma-2-2b`), Instruction Tuning (`gemma-2-2b-it`), and Alignment. Starting from the instruction-tuned checkpoint avoids re-teaching chat behavior.",
        "LoRA (Low-Rank Adaptation): Freezes base model weights and inserts tiny trainable rank-decomposition matrices into Transformer linear layers—shrinking VRAM/compute and saving small adapter weights (a few hundred MBs) that merge into the base model with zero inference latency overhead."
      ],
      codeSnippet: `# Structured conversation format for function-calling training (e.g. Mistral / SFTTrainer)
conversation = [
    {"role": "user", "content": "What's the status of my transaction T1001?"},
    {
        "role": "assistant",
        "content": "",
        "function_call": {
            "name": "retrieve_payment_status",
            "arguments": '{"transaction_id": "T1001"}'
        },
    },
    {"role": "tool", "name": "retrieve_payment_status", "content": '{"status": "Paid"}'},
    {"role": "assistant", "content": "Your transaction T1001 has been successfully paid."},
]`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.4 Bonus Unit 2: Agent Observability & Evaluation
  // =========================================================================
  {
    id: "agents-4-4-bonus2-observability-eval",
    courseId: "agents-course",
    chapterNumber: 4,
    unitCode: "4.4",
    unitTitle: "Bonus 2: Observability & Evaluation",
    hook: "Without traces and evals, production agents are unpredictable black boxes.",
    intuition: "OpenTelemetry traces expose spans and costs; offline benchmarks and online judges verify quality.",
    builder: "Instrument SmolagentsInstrumentor to Langfuse, log Gradio feedback, run LLM-as-a-Judge, and benchmark GSM8K.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Offline Evaluation",
      leftSubtitle: "Curated datasets (GSM8K) · CI/CD regression checks · ground truth",
      rightTitle: "Online Evaluation",
      rightSubtitle: "Live production traces · user feedback · LLM-as-a-Judge · drift alerts",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "Bonus Unit 2: AI Agent Observability & Evaluation",
      hfUrl: "https://huggingface.co/learn/agents-course/bonus-unit2/what-is-agent-observability-and-evaluation",
      cardlets: [
        "Traces & Spans via OpenTelemetry: A Trace tracks an entire agent request start-to-finish; Spans record individual steps inside it (`DuckDuckGoSearchTool`, `InferenceClientModel`). Frameworks like `smolagents` emit OpenTelemetry spans via `SmolagentsInstrumentor` to platforms like Langfuse or Arize.",
        "Seven Production Metrics: (1) Latency (step & total bottlenecks), (2) Costs (token usage per call), (3) Request Errors (API/tool failures & fallbacks), (4) Explicit User Feedback (thumbs up/down, Gradio `.like()` -> `langfuse.create_score`), (5) Implicit Feedback (retries, immediate rephrasing), (6) Accuracy, (7) Automated Evals (`RAGAS`, `LLM Guard` for prompt injection/toxicity, `LLM-as-a-Judge`).",
        "Continuous Eval Loop: Offline evaluation on ground-truth datasets (e.g., `openai/gsm8k` with `dataset.items` & `item.run()`) → Deploy → Online monitoring captures live drift & edge cases → Add failures back into offline test set → Iterate."
      ],
      codeSnippet: `from langfuse import get_client
from openinference.instrumentation.smolagents import SmolagentsInstrumentor
from smolagents import CodeAgent, DuckDuckGoSearchTool, InferenceClientModel

langfuse = get_client()
SmolagentsInstrumentor().instrument()

agent = CodeAgent(tools=[DuckDuckGoSearchTool()], model=InferenceClientModel())

with langfuse.start_as_current_span(name="Smolagent-Trace") as span:
    response = agent.run("What is the capital of Germany?")
    span.update_trace(
        input="What is the capital of Germany?",
        output=response,
        user_id="smolagent-user-123",
        tags=["city-question"],
    )
langfuse.flush()`,
      quizzes: [
        {
          id: "u4-b2-q1",
          question: "1. What does observability in AI agents primarily refer to?",
          options: [
            { text: "It involves tracking internal operations through logs, metrics, and spans to understand agent behavior.", correct: true },
            { text: "It is solely focused on reducing the financial cost of running the agent.", correct: false },
            { text: "It refers only to the external appearance and UI of the agent.", correct: false },
            { text: "It is concerned with coding style and code aesthetics only.", correct: false },
          ],
          explanation: "Observability exposes an agent's internal steps (LLM calls, tool invocations, errors) via logs, metrics, and traces/spans.",
        },
        {
          id: "u4-b2-q2",
          question: "2. Which of the following is NOT a common metric monitored in agent observability?",
          options: [
            { text: "Latency", correct: false },
            { text: "Cost per Agent Run", correct: false },
            { text: "User Feedback and Ratings", correct: false },
            { text: "Lines of Code of the Agent", correct: true },
          ],
          explanation: "Runtime latency, token cost, errors, accuracy, and user feedback are monitored—not static source lines of code.",
        },
        {
          id: "u4-b2-q3",
          question: "3. What best describes offline evaluation of an AI agent?",
          options: [
            { text: "Evaluating the agent using real user interactions in a live environment.", correct: false },
            { text: "Assessing agent performance using curated datasets with known ground truth.", correct: true },
            { text: "Monitoring the agent's internal logs in real-time.", correct: false },
            { text: "Running the agent without any evaluation metrics.", correct: false },
          ],
          explanation: "Offline eval tests repeatability and accuracy against curated benchmark datasets like GSM8K before production release.",
        },
        {
          id: "u4-b2-q4",
          question: "4. Which advantage does online evaluation of agents offer?",
          options: [
            { text: "It provides controlled testing scenarios using pre-defined datasets.", correct: false },
            { text: "It captures live user interactions and real-world performance data.", correct: true },
            { text: "It eliminates the need for any offline testing and benchmarks.", correct: false },
            { text: "It solely focuses on reducing the computational cost of the agent.", correct: false },
          ],
          explanation: "Online eval surfaces real-world edge cases, unexpected user queries, and model drift in production traffic.",
        },
        {
          id: "u4-b2-q5",
          question: "5. What role does OpenTelemetry play in AI agent observability and evaluation?",
          options: [
            { text: "It provides a standardized framework to instrument code, enabling the collection of traces, metrics, and logs for observability.", correct: true },
            { text: "It acts as a replacement for manual debugging by automatically fixing code issues.", correct: false },
            { text: "It primarily serves as a database for storing historical logs without real-time capabilities.", correct: false },
            { text: "It optimizes compute by automatically tuning model parameters.", correct: false },
          ],
          explanation: "OpenTelemetry standardizes instrumentation so frameworks like `smolagents` can export traces to any compatible backend (Langfuse, Arize).",
        },
      ],
    },
  },

  // =========================================================================
  // 4.5 Bonus Unit 3: Agents in Games with Pokémon
  // =========================================================================
  {
    id: "agents-4-5-bonus3-pokemon-agents",
    courseId: "agents-course",
    chapterNumber: 4,
    unitCode: "4.5",
    unitTitle: "Bonus 3: Agents in Games (Pokémon)",
    hook: "Can an LLM agent outthink opponents in live Pokémon battles?",
    intuition: "Turn-based games give slow LLM agents time to read battle state and pick moves.",
    builder: "Subclass LLMAgentBase(Player) on Poke-env + Pokémon Showdown and implement _get_llm_decision().",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Poke-env Battle", detail: "Receives HP, types, boosts, weather & moves" },
        { label: "2. _format_battle_state", detail: "Serializes active Pokémon & opponent state" },
        { label: "3. _get_llm_decision", detail: "LLM calls choose_move or choose_switch" },
        { label: "4. Showdown Order", detail: "create_order() or safe random fallback" },
      ],
    },
    reference: {
      hfTitle: "Bonus Unit 3: AI Agents in Games with Pokémon Showdown",
      hfUrl: "https://huggingface.co/learn/agents-course/bonus-unit3/building_your_pokemon_agent",
      cardlets: [
        "LLMs vs. Agents in Games: Demos like NVIDIA ACE + Inworld Covert Protocol, Ubisoft NEO NPCs, Mecha BREAK, and Suck Up! give NPCs dynamic dialogue. Agentic AI goes further—giving NPCs autonomy, adaptability, and persistence to plan and act proactively.",
        "The 30 FPS Latency Constraint: Real-time action games (Doom, Super Mario Bros) need ~30 decisions/second—far too fast for multi-token LLM reasoning. Turn-based strategy games like Pokémon (inspired by Claude Plays Pokémon) give agents breathing room to deliberate.",
        "Four Building Blocks: (1) `Poke-env` (Python interface wrapping `Player`), (2) `Pokémon Showdown` (open-source live battle simulator), (3) `LLMAgentBase` (formats battle state via `_format_battle_state`, exposes `STANDARD_TOOL_SCHEMA` with `choose_move` & `choose_switch`, validates moves with random fallback on errors), (4) `TemplateAgent` (where you implement `async def _get_llm_decision(battle_state)` and deploy to the arena Space)."
      ],
      codeSnippet: `class MyPokemonAgent(LLMAgentBase):
    async def _get_llm_decision(self, battle_state: str) -> dict:
        system_prompt = (
            "You are a competitive Pokemon battle strategist. "
            "Use choose_move or choose_switch based on type advantages, HP, and boosts."
        )
        response = await self.client.chat.completions.create(
            model=self.model,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": battle_state},
            ],
            tools=list(self.standard_tools.values()),
        )
        tool_call = response.choices[0].message.tool_calls[0]
        return {"decision": {"name": tool_call.function.name, "arguments": json.loads(tool_call.function.arguments)}}`,
      quizzes: [],
    },
  },
];
