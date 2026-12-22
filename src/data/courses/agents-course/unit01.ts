import type { LearningCard } from "../../../types/curriculum";

export const AGENTS_UNIT_01_CARDS: LearningCard[] = [
  // =========================================================================
  // 1.1 What is an Agent?
  // =========================================================================
  {
    id: "agents-1-1-what-is-agent",
    courseId: "agents-course",
    chapterNumber: 1,
    unitCode: "1.1",
    unitTitle: "What is an Agent?",
    hook: "What turns a passive chatbot into an agent that actually acts?",
    intuition: "An agent pairs an AI reasoning brain with tools to interact with its environment.",
    builder: "Agents span five agency levels—from simple processors to tool callers and multi-agent loops.",
    stage: {
      kind: "compare-pair",
      leftTitle: "The Brain (AI Model)",
      leftSubtitle: "LLM or VLM · understands goals, reasons, and plans steps",
      rightTitle: "The Body (Tools & Actions)",
      rightSubtitle: "APIs, search, code · executes real actions in the world",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "1.1 Welcome & What is an Agent?",
      hfUrl: "https://huggingface.co/learn/agents-course/unit1/what-are-agents",
      cardlets: [
        "Course Overview (Unit 0 → Unit 4 + 3 Bonus Units): Free, self-paced (~3–4 hrs/week) under Apache-2.0. Two certification paths: Fundamentals Certificate (pass Unit 1 Final Quiz) and Certificate of Completion (Unit 1 + Unit 3 use case + >=30% on Unit 4 GAIA challenge).",
        "Alfred the Butler Analogy: Asked 'Alfred, I would like a coffee please', Alfred understands natural language, plans steps (go to kitchen → use coffee machine → brew → serve), and executes actions using available tools.",
        "Formal Definition: An Agent is a system that leverages an AI model (typically an LLM or VLM) to reason, plan, and interact with its environment via external tools to achieve a user-defined objective.",
        "Brain vs. Body: The Brain (AI Model) handles reasoning and planning; the Body (Capabilities & Tools) defines what actions are possible—just as humans without wings cannot fly, an agent can only perform actions its tools support.",
        "Actions ≠ Tools: A Tool is a resource/function (e.g., `send_message_to`), while an Action is a concrete step the agent takes (which may involve invoking one or more tools).",
        "Real-World Applications: (1) Personal Virtual Assistants (Siri, Alexa, Google Assistant), (2) Customer Service Chatbots (troubleshooting, opening DB issues, transactions), (3) Dynamic Video Game NPCs (adaptive dialogue and behavior instead of rigid behavior trees)."
      ],
      codeSnippet: `# Example Python tool exposed to an assistant agent
def send_message_to(recipient: str, message: str):
    """Useful to send an e-mail message to a recipient"""
    ...

# When asked: "Send an email to my Manager asking to delay today's meeting"
# The LLM generates the tool call:
send_message_to("Manager", "Can we postpone today's meeting?")`,
      table: {
        headers: ["Agency Level", "Description", "Label", "Example Pattern"],
        rows: [
          ["☆☆☆", "Agent output has no impact on program flow", "Simple processor", "process_llm_output(llm_response)"],
          ["★☆☆", "Agent output determines basic control flow", "Router", "if llm_decision(): path_a() else: path_b()"],
          ["★★☆", "Agent output determines function execution", "Tool caller", "run_function(llm_chosen_tool, llm_chosen_args)"],
          ["★★★", "Agent output controls iteration and continuation", "Multi-step Agent", "while llm_should_continue(): execute_next_step()"],
          ["★★★", "One agentic workflow can start another", "Multi-Agent", "if llm_trigger(): execute_agent()"],
        ],
      },
      quizzes: [
        {
          id: "u1-q1-1",
          question: "1. Which of the following best describes an AI Agent?",
          options: [
            { text: "An AI model that can reason, plan, and use tools to interact with its environment to achieve a specific goal.", correct: true },
            { text: "A system that solely processes static text without interacting dynamically with its surroundings.", correct: false },
            { text: "A conversational system restricted to answering queries with no ability to perform actions.", correct: false },
            { text: "An online repository of static content without task-execution capabilities.", correct: false },
          ],
          explanation: "An AI Agent combines reasoning, planning, and tool execution to interact with an environment toward a goal.",
        },
        {
          id: "u1-q1-2",
          question: "2. Why does an Agent need to plan before taking an action?",
          options: [
            { text: "To primarily recall past interactions rather than map future steps.", correct: false },
            { text: "To decide on the sequence of actions and select appropriate tools needed to fulfill the user's request.", correct: true },
            { text: "To execute arbitrary, uncoordinated actions without a defined objective.", correct: false },
            { text: "To merely translate text while bypassing strategic reasoning.", correct: false },
          ],
          explanation: "Planning breaks down a user's request into ordered steps and determines which tools to invoke.",
        },
        {
          id: "u1-q1-3",
          question: "3. Why are tools essential for an Agent?",
          options: [
            { text: "Tools serve no real purpose beyond basic text generation.", correct: false },
            { text: "Tools are solely designed for memory storage.", correct: false },
            { text: "Tools restrict the Agent exclusively to generating text.", correct: false },
            { text: "Tools provide the Agent with the ability to execute actions a text-generation model cannot perform natively, such as making coffee or generating images.", correct: true },
          ],
          explanation: "LLMs only accept and emit text; tools give them agency to act on external systems and data.",
        },
        {
          id: "u1-q1-4",
          question: "4. What is the key difference between Actions and Tools?",
          options: [
            { text: "Actions are the steps the Agent takes, while Tools are external resources the Agent can use to perform those actions.", correct: true },
            { text: "Actions and Tools are identical components used interchangeably.", correct: false },
            { text: "Actions are restricted solely to physical interactions.", correct: false },
            { text: "Tools operate autonomously without ever being chosen by an LLM.", correct: false },
          ],
          explanation: "Tools are the capabilities/functions available; Actions are the concrete steps taken (which may combine tools).",
        },
        {
          id: "u1-q1-5",
          question: "5. How do LLMs contribute to an Agent's functionality?",
          options: [
            { text: "LLMs function merely as passive storage repositories.", correct: false },
            { text: "LLMs serve as the reasoning 'brain' of the Agent, processing text inputs to understand instructions and plan actions.", correct: true },
            { text: "LLMs are used solely for image processing.", correct: false },
            { text: "LLMs are irrelevant to AI Agents.", correct: false },
          ],
          explanation: "The LLM acts as the cognitive engine that interprets instructions, maintains context, plans, and selects tools.",
        },
        {
          id: "u1-q1-6",
          question: "6. Which real-world example best illustrates an AI Agent at work?",
          options: [
            { text: "A static FAQ page with fixed information.", correct: false },
            { text: "A simple calculator performing fixed arithmetic rules.", correct: false },
            { text: "A virtual assistant like Siri or Alexa that understands spoken commands, reasons through them, and performs tasks like setting reminders or sending messages.", correct: true },
            { text: "A video game NPC operating on a fixed script without reasoning or tools.", correct: false },
          ],
          explanation: "Virtual assistants interpret natural language, reason about intent, and invoke external tools/services.",
        },
      ],
    },
  },

  // =========================================================================
  // 1.2 What are LLMs?
  // =========================================================================
  {
    id: "agents-1-2-llms-decoding",
    courseId: "agents-course",
    chapterNumber: 1,
    unitCode: "1.2",
    unitTitle: "LLMs, Tokens & Decoding",
    hook: "How does a next-token predictor become an agent's reasoning brain?",
    intuition: "Decoder LLMs generate one sub-word token at a time until emitting an EOS token.",
    builder: "Autoregressive decoding loops logits via greedy or beam search within finite context length.",
    stage: {
      kind: "sampling-dial",
      prompt: "The capital of France is ___",
      candidates: [
        { word: "Paris", logit: 3.8 },
        { word: "known", logit: 1.9 },
        { word: "home", logit: 0.8 },
        { word: "banana", logit: -0.9 },
      ],
    },
    reference: {
      hfTitle: "1.2 What are LLMs? — Architectures, Tokenization & Decoding",
      hfUrl: "https://huggingface.co/learn/agents-course/unit1/what-are-llms",
      cardlets: [
        "Three Transformer Families: (1) Encoders (e.g., BERT — dense embeddings for classification, semantic search, NER; millions of params), (2) Decoders (e.g., Llama — autoregressive next-token generation for chat/code/agents; billions of params), (3) Seq2Seq Encoder-Decoder (e.g., T5, BART — translation, summarization, paraphrasing).",
        "Sub-word Tokenization: Instead of 600,000+ whole English words, LLMs use ~32k+ sub-word tokens (e.g., Llama 2) so pieces like `interest` + `ing` or `ed` recombine efficiently.",
        "Autoregressive Decoding Loop: Tokenize prompt → Transformer computes contextual + positional representation → outputs vocabulary probability scores → selects next token → appends it as input for the next pass until generating the model's End-of-Sequence (EOS) token.",
        "Decoding Strategies: Greedy decoding always picks the max-score token. Beam search (`num_beams`, `max_new_tokens`, `length_penalty > 0` for longer / `< 0` for shorter, `num_return_sequences <= num_beams`) explores multiple candidate paths for maximum total sequence probability.",
        "Attention & Context Length: Self-attention weights which input tokens carry the most signal (e.g., 'France' and 'capital'). Context length caps the maximum token span the LLM can attend to—making prompt design critical.",
        "Training & Deployment: Self-supervised pre-training on raw text is followed by supervised fine-tuning (chat, tool use, code). Run models locally or via Cloud APIs like Hugging Face Serverless Inference (`HF_TOKEN`)."
      ],
      table: {
        headers: ["Model", "Provider", "EOS Token", "Special Token Role"],
        rows: [
          ["GPT-4", "OpenAI", "<|endoftext|>", "End of message text"],
          ["Llama 3", "Meta (FAIR)", "<|eot_id|>", "End of sequence / turn"],
          ["DeepSeek-R1", "DeepSeek", "<｜end▁of▁sentence｜>", "End of message text"],
          ["SmolLM2", "Hugging Face", "<|im_end|>", "End of instruction or message"],
          ["Gemma", "Google", "<end_of_turn>", "End of conversation turn"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.3 Messages, Special Tokens & Chat Templates
  // =========================================================================
  {
    id: "agents-1-3-messages-templates",
    courseId: "agents-course",
    chapterNumber: 1,
    unitCode: "1.3",
    unitTitle: "Messages & Chat Templates",
    hook: "Why does an LLM need the whole chat re-sent on every turn?",
    intuition: "Chat UIs are an illusion; templates flatten message lists into one tagged prompt.",
    builder: "Use tokenizer.apply_chat_template(messages, tokenize=False, add_generation_prompt=True) for ChatML.",
    stage: {
      kind: "pos-encoding",
      tokens: ["<|im_start|>system", "You are Alfred", "<|im_end|>", "<|im_start|>user", "Help!", "<|im_end|>"],
    },
    reference: {
      hfTitle: "1.3 Messages, Special Tokens & Chat Templates",
      hfUrl: "https://huggingface.co/learn/agents-course/unit1/messages-and-special-tokens",
      cardlets: [
        "Stateless LLM Reality: LLMs do not 'remember' conversations. Every turn, the UI concatenates all `system`, `user`, and `assistant` messages into one single prompt string using the model's special delimiter tokens.",
        "System Messages (System Prompts): Persistent instructions guiding persona and behavior (e.g., polite Alfred vs. rebel Alfred). In Agents, the System Message also injects available tool schemas, action formatting rules, and Thought-Action-Observation instructions.",
        "Base vs. Instruct Models: A Base Model (e.g., `SmolLM2-135M`) only predicts raw next tokens; an Instruct Model (`SmolLM2-135M-Instruct`) is fine-tuned on a specific chat template (like ChatML) to follow instructions and multi-turn roles.",
        "Template Diversity: The exact same conversation renders with `<|im_start|>role ... <|im_end|>` in SmolLM2 (ChatML), versus `<|begin_of_text|><|start_header_id|>role<|end_header_id|> ... <|eot_id|>` in Llama 3.2.",
        "Jinja2 Chat Templates: Stored in the tokenizer (`tokenizer_config.json`), Jinja2 templates automatically convert ChatML JSON message lists into the exact string format expected by that checkpoint."
      ],
      codeSnippet: `from transformers import AutoTokenizer

messages = [
    {"role": "system", "content": "You are an AI assistant with access to various tools."},
    {"role": "user", "content": "Hi !"},
    {"role": "assistant", "content": "Hi human, what can help you with ?"},
]

tokenizer = AutoTokenizer.from_pretrained("HuggingFaceTB/SmolLM2-1.7B-Instruct")
rendered_prompt = tokenizer.apply_chat_template(
    messages, tokenize=False, add_generation_prompt=True
)
print(rendered_prompt)`,
      summaryOutput: "Renders ChatML prompt delimited with <|im_start|> and <|im_end|> plus trailing assistant header",
      rawOutput: `<|im_start|>system
You are an AI assistant with access to various tools.<|im_end|>
<|im_start|>user
Hi !<|im_end|>
<|im_start|>assistant
Hi human, what can help you with ?<|im_end|>
<|im_start|>assistant`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.4 What are Tools?
  // =========================================================================
  {
    id: "agents-1-4-tools",
    courseId: "agents-course",
    chapterNumber: 1,
    unitCode: "1.4",
    unitTitle: "What are Tools? (@tool & MCP)",
    hook: "An LLM cannot click a button—so how does it call an API?",
    intuition: "The LLM writes a tool call as text; the agent runtime executes it.",
    builder: "Python @tool uses inspect.signature, type hints, and docstrings to auto-generate system prompt schemas.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a core AI Tool category to see what capability it unlocks:",
      items: [
        { label: "Web Search", output: "Fetch live post-training facts & today's weather" },
        { label: "Image Generation", output: "Create images from text descriptions" },
        { label: "Retrieval (RAG)", output: "Query private documents & external knowledge" },
        { label: "API Interface", output: "Call GitHub, YouTube, Spotify, or email APIs" },
      ],
    },
    reference: {
      hfTitle: "1.4 What are Tools? — Schemas, @tool Introspection & MCP",
      hfUrl: "https://huggingface.co/learn/agents-course/unit1/tools",
      cardlets: [
        "Why Tools Matter: LLMs are frozen at their training cutoff and struggle with exact arithmetic. Without a search tool, asking for today's weather causes hallucinations; with a calculator tool, arithmetic becomes reliable.",
        "Anatomy of a Tool: Must contain (1) textual description of what it does, (2) a Callable function, (3) Arguments with type hints, and (4) optional Outputs with type hints.",
        "How Tool Calling Works Behind the Scenes: The LLM only emits text representing an invocation (e.g., `call weather_tool('Paris')`). The Agent framework intercepts that text, executes the Python function/API, appends the result as a message, and re-prompts the LLM.",
        "Auto-Formatting with `@tool` + `inspect`: Hand-writing tool strings in the system prompt is error-prone. Using Python's `inspect.signature`, a `@tool` decorator reads the function name, docstring, parameter types, and return annotation to generate `to_string()` automatically.",
        "Model Context Protocol (MCP): An open protocol standardizing how applications expose pre-built tools and data integrations to LLMs across providers and frameworks without rewriting wrappers."
      ],
      codeSnippet: `import inspect
from typing import Callable

class Tool:
    def __init__(self, name: str, description: str, func: Callable, arguments: list, outputs: str):
        self.name, self.description, self.func = name, description, func
        self.arguments, self.outputs = arguments, outputs

    def to_string(self) -> str:
        args_str = ", ".join([f"{n}: {t}" for n, t in self.arguments])
        return f"Tool Name: {self.name}, Description: {self.description}, Arguments: {args_str}, Outputs: {self.outputs}"

    def __call__(self, *args, **kwargs):
        return self.func(*args, **kwargs)

def tool(func):
    sig = inspect.signature(func)
    arguments = [(p.name, p.annotation.__name__ if hasattr(p.annotation, "__name__") else str(p.annotation))
                 for p in sig.parameters.values()]
    ret = sig.return_annotation
    outputs = "No return annotation" if ret is inspect._empty else (ret.__name__ if hasattr(ret, "__name__") else str(ret))
    return Tool(func.__name__, func.__doc__ or "No description provided.", func, arguments, outputs)

@tool
def calculator(a: int, b: int) -> int:
    """Multiply two integers."""
    return a * b

print(calculator.to_string())`,
      summaryOutput: "Tool Name: calculator, Description: Multiply two integers., Arguments: a: int, b: int, Outputs: int",
      table: {
        headers: ["Tool Category", "Description"],
        rows: [
          ["Web Search", "Allows the agent to fetch up-to-date information from the internet."],
          ["Image Generation", "Creates images based on text descriptions."],
          ["Retrieval", "Retrieves information from an external source."],
          ["API Interface", "Interacts with an external API (GitHub, YouTube, Spotify, etc.)."],
        ],
      },
      quizzes: [
        {
          id: "u1-q2-1",
          question: "1. Which of the following best describes an AI tool?",
          options: [
            { text: "A process that only generates text responses", correct: false },
            { text: "An executable process or external API that allows agents to perform specific tasks and interact with external environments", correct: true },
            { text: "A feature that stores agent conversations", correct: false },
          ],
          explanation: "Tools are executable functions or external APIs giving agents concrete capabilities beyond text generation.",
        },
        {
          id: "u1-q2-2",
          question: "2. How do AI agents use tools as a form of 'acting' in an environment?",
          options: [
            { text: "By passively waiting for user instructions", correct: false },
            { text: "By only using pre-programmed responses", correct: false },
            { text: "By asking the LLM to generate tool invocation code when appropriate and running tools on behalf of the model", correct: true },
          ],
          explanation: "The LLM generates the structured tool call text, and the agent runtime executes the tool and feeds back the result.",
        },
        {
          id: "u1-q2-3",
          question: "3. What is a Large Language Model (LLM)?",
          options: [
            { text: "A simple chatbot designed to respond with pre-defined answers", correct: false },
            { text: "A deep learning model trained on large amounts of text to understand and generate human-like language", correct: true },
            { text: "A rule-based AI that follows strict predefined commands", correct: false },
          ],
          explanation: "LLMs are deep Transformer networks pretrained on vast text corpora to model and generate language.",
        },
        {
          id: "u1-q2-4",
          question: "4. Which of the following best describes the role of special tokens in LLMs?",
          options: [
            { text: "They are additional words stored in the model's vocabulary to enhance text generation quality", correct: false },
            { text: "They serve specific functions like marking the end of a sequence (EOS) or separating different message roles in chat models", correct: true },
            { text: "They are randomly inserted tokens used to improve response variability", correct: false },
          ],
          explanation: "Special tokens delimit sequence boundaries (EOS) and chat roles (system, user, assistant).",
        },
        {
          id: "u1-q2-5",
          question: "5. How do AI chat models process user messages internally?",
          options: [
            { text: "They directly interpret messages as structured commands with no transformations", correct: false },
            { text: "They convert user messages into a formatted prompt by concatenating system, user, and assistant messages", correct: true },
            { text: "They generate responses randomly based on previous conversations", correct: false },
          ],
          explanation: "Chat templates concatenate the entire message list into one formatted prompt string before tokenization.",
        },
      ],
    },
  },

  // =========================================================================
  // 1.5 Thought-Action-Observation Cycle & ReAct
  // =========================================================================
  {
    id: "agents-1-5-react-cycle",
    courseId: "agents-course",
    chapterNumber: 1,
    unitCode: "1.5",
    unitTitle: "Thought-Action-Observation & ReAct",
    hook: "One while-loop lets an LLM think, act, read results, and self-correct.",
    intuition: "ReAct interleaves internal step-by-step thoughts with external tool actions and real observations.",
    builder: "System prompts enforce Thought → Action → Observation repetition until Final Answer.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Thought", detail: "Plan next step in inner monologue" },
        { label: "2. Action", detail: "Emit get_weather('New York') call" },
        { label: "3. Observation", detail: "Append '15°C, 60% humidity' log" },
        { label: "4. Reflect / Answer", detail: "Repeat loop or emit Final Answer" },
      ],
    },
    reference: {
      hfTitle: "1.5 Thought-Action-Observation Cycle, Thoughts & ReAct",
      hfUrl: "https://huggingface.co/learn/agents-course/unit1/thoughts",
      cardlets: [
        "Continuous While-Loop: Agents cycle through Thought (LLM decides next step) → Action (calls tool with args) → Observation (appends tool output as context) until the task objective is fulfilled.",
        "Alfred Weather Walkthrough: User asks 'What's the current weather in New York?' → Thought: need weather API → Action: `{\"action\": \"get_weather\", \"action_input\": {\"location\": \"New York\"}}` → Observation: 'partly cloudy, 15°C, 60% humidity' → Updated Thought → Final Answer.",
        "8 Thought Types: Planning, Analysis, Decision Making, Problem Solving, Memory Integration, Self-Reflection, Goal Setting, and Prioritization.",
        "Chain-of-Thought (CoT) vs. ReAct: CoT prompts 'Let's think step by step' for purely internal reasoning (math/logic, no tools). ReAct (Reasoning + Acting) interleaves step-by-step thoughts with external tool Actions and Observations.",
        "Training-Level Reasoning Tokens: Unlike CoT/ReAct prompting strategies, models like DeepSeek-R1 and OpenAI o1 were fine-tuned/RL-trained to emit `<think>...</think>` blocks separating reasoning from the final answer. Note: Models fine-tuned for direct function-calling may treat explicit Thought text as optional."
      ],
      table: {
        headers: ["Feature", "Chain-of-Thought (CoT)", "ReAct (Reasoning + Acting)"],
        rows: [
          ["Step-by-step logic", "✅ Yes", "✅ Yes"],
          ["External tools", "❌ No", "✅ Yes (Actions + Observations)"],
          ["Best suited for", "Logic, math, internal tasks", "Info-seeking, dynamic multi-step tasks"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.6 Actions, Stop-and-Parse & Observations
  // =========================================================================
  {
    id: "agents-1-6-actions-observations",
    courseId: "agents-course",
    chapterNumber: 1,
    unitCode: "1.6",
    unitTitle: "Actions, Stop-and-Parse & Observations",
    hook: "Keep generating past a tool call, and the LLM hallucinates.",
    intuition: "Stop-and-parse halts generation at the action boundary so real code runs and logs back.",
    builder: "Choose JSON Actions, Code Actions, or fine-tuned Function-Calling; append outputs as Observations.",
    stage: {
      kind: "compare-pair",
      leftTitle: "JSON / Function-Calling Agent",
      leftSubtitle: "{\"action\": \"get_weather\", ...} · structured & constrained",
      rightTitle: "Code Agent (Python)",
      rightSubtitle: "Loops, variables, APIs · expressive & composable",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "1.6 Actions (Stop & Parse, Code Agents) & Observations",
      hfUrl: "https://huggingface.co/learn/agents-course/unit1/actions",
      cardlets: [
        "Three Action Formats: (1) JSON Agent (action specified as JSON), (2) Code Agent (writes executable code block interpreted externally), (3) Function-calling Agent (JSON subcategory fine-tuned to emit a dedicated action message).",
        "The Stop and Parse Approach: (1) LLM generates action in predetermined JSON/code format, (2) LLM HALTS token generation immediately after the action (e.g., stop token before `Observation:`), (3) External parser extracts tool name & arguments and executes them.",
        "Why Code Agents Shine: Expressiveness (loops, conditionals, nested calls), Modularity/Reusability, Debuggability (clear syntax errors), and Direct Integration with libraries/APIs. Caution: Executing LLM-generated code carries security risks (prompt injection), so use sandboxed frameworks like `smolagents`.",
        "How Observations Close the Loop: After parsing and executing the action, the framework appends the raw feedback (tool logs, API responses, error messages, DB/file changes, sensor data, or time events) to the prompt memory so the next Thought adapts dynamically."
      ],
      codeSnippet: `# Code Agent Example: Retrieve Weather Information
def get_weather(city):
    import requests
    api_url = f"https://api.weather.com/v1/location/{city}?apiKey=YOUR_API_KEY"
    response = requests.get(api_url)
    if response.status_code == 200:
        data = response.json()
        return data.get("weather", "No weather information available")
    return "Error: Unable to fetch weather data."

result = get_weather("New York")
print(f"The current weather in New York is: {result}")`,
      table: {
        headers: ["Observation Type", "Concrete Examples"],
        rows: [
          ["System Feedback", "Error messages, success notifications, HTTP status codes"],
          ["Data Changes", "Database updates, file system modifications, state changes"],
          ["Environmental Data", "Sensor readings, system metrics, resource usage"],
          ["Response Analysis", "API responses, query results, computation outputs"],
          ["Time-based Events", "Deadlines reached, scheduled tasks completed"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.7 Dummy Agent Library (From Scratch)
  // =========================================================================
  {
    id: "agents-1-7-dummy-agent",
    courseId: "agents-course",
    chapterNumber: 1,
    unitCode: "1.7",
    unitTitle: "Dummy Agent Library (From Scratch)",
    hook: "See how a bare-bones Python agent prevents hallucinated tool outputs.",
    intuition: "Without a stop sequence before Observation:, the LLM invents fake weather data.",
    builder: "Pass stop=[\"Observation:\"] to InferenceClient.chat.completions.create, run tool, append result, resume.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. SYSTEM_PROMPT", detail: "Embeds get_weather schema + JSON format" },
        { label: "2. stop=['Observation:']", detail: "Halts LLM before it fabricates output" },
        { label: "3. Execute Python Tool", detail: "get_weather('London') returns real string" },
        { label: "4. Resume Generation", detail: "Append Observation to assistant turn → Final Answer" },
      ],
    },
    reference: {
      hfTitle: "1.7 Dummy Agent Library with Serverless InferenceClient",
      hfUrl: "https://huggingface.co/learn/agents-course/unit1/dummy-agent-library",
      cardlets: [
        "Serverless Inference Setup: Use `InferenceClient(model=\"moonshotai/Kimi-K2.5\", token=HF_TOKEN)` and call `client.chat.completions.create(...)` (the recommended chat method that applies the model's chat template automatically).",
        "The Hallucination Bug: Calling `chat.completions.create` without `stop=[\"Observation:\"]` causes the LLM to keep predicting tokens past its `Action:` block—inventing a fake `Observation: The current weather in London is partly cloudy with 12°C` and returning a hallucinated `Final Answer`!",
        "The Fix: Set `stop=[\"Observation:\"]`. Now the LLM stops right after emitting the JSON action blob. Your Python loop runs `get_weather('London')`, appends `\"Observation:\\n\" + get_weather('London')` to the assistant message, and calls `create()` again to produce the true `Final Answer`."
      ],
      codeSnippet: `from huggingface_hub import InferenceClient

client = InferenceClient(model="moonshotai/Kimi-K2.5", token=HF_TOKEN)

SYSTEM_PROMPT = """Answer the following questions as best you can. You have access to the following tools:
get_weather: Get the current weather in a given location
The way you use the tools is by specifying a json blob with \`action\` and \`action_input\`.
ALWAYS use: Question / Thought / Action: $JSON_BLOB / Observation: ... / Final Answer: ..."""

messages = [
    {"role": "system", "content": SYSTEM_PROMPT},
    {"role": "user", "content": "What's the weather in London?"},
]

# Step 1: Stop before the model hallucinates an Observation
output = client.chat.completions.create(
    messages=messages, max_tokens=150, stop=["Observation:"],
    extra_body={"thinking": {"type": "disabled"}},
)

def get_weather(location):
    return f"the weather in {location} is sunny with low temperatures. \\n"

# Step 2: Append real tool output as Observation and resume
messages.append({
    "role": "assistant",
    "content": output.choices[0].message.content + "Observation:\\n" + get_weather("London"),
})
final = client.chat.completions.create(messages=messages, max_tokens=200)
print(final.choices[0].message.content)`,
      summaryOutput: "Final Answer: The weather in London is sunny with low temperatures.",
      rawOutput: `Step 1 (stopped): Thought: To answer the question, I need to get the current weather in London.
Action: {"action": "get_weather", "action_input": {"location": "London"}}
Step 2 (after real Observation): Final Answer: The weather in London is sunny with low temperatures.`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.8 First Agent with smolagents & Unit 1 Final Check
  // =========================================================================
  {
    id: "agents-1-8-first-agent-smolagents",
    courseId: "agents-course",
    chapterNumber: 1,
    unitCode: "1.8",
    unitTitle: "First Agent with smolagents & Unit 1 Quiz",
    hook: "Replace boilerplate stop-and-parse loops with five lines of smolagents.",
    intuition: "CodeAgent wraps InferenceClientModel, @tool functions, and prompts.yaml into a Gradio UI.",
    builder: "Pass tools=[final_answer, ...], Qwen2.5-Coder-32B-Instruct, and typed docstrings into CodeAgent.",
    stage: {
      kind: "quiz-preview",
      question: "In the Dummy Agent, why must we pass stop=['Observation:'] to the LLM API?",
      options: [
        { text: "To prevent the LLM from hallucinating a fake tool output before real execution", correct: true },
        { text: "To force the LLM to skip Thought reasoning steps", correct: false },
        { text: "To compress the chat template tokens automatically", correct: false },
      ],
      explanation: "Without stop=['Observation:'], the autoregressive LLM continues generating tokens and invents a fictional Observation instead of pausing for real tool execution.",
    },
    reference: {
      hfTitle: "1.8 First Agent with smolagents & Unit 1 Certification Quiz",
      hfUrl: "https://huggingface.co/learn/agents-course/unit1/tutorial",
      cardlets: [
        "Deploying Your First Agent: Duplicate `agents-course/First_agent_template` Space, add your `HF_TOKEN` secret with inference permissions in Space Settings, and edit `app.py` (while `prompts.yaml` stores system prompt templates).",
        "Core `smolagents` Components: `CodeAgent` performs actions via Python code blocks and observes execution results; `InferenceClientModel(model_id='Qwen/Qwen2.5-Coder-32B-Instruct')` connects to HF Serverless Inference; `GradioUI(agent).launch()` builds the web chat.",
        "Tool Contract in `smolagents`: Every `@tool` function MUST include input type hints, an explicit return type hint (e.g., `-> str`), and a docstring with an `Args:` section describing every parameter.",
        "Pre-built & Hub Tools: Combine custom tools (like `get_current_time_in_timezone` using `pytz`) with `FinalAnswerTool()`, `DuckDuckGoSearchTool()`, and `load_tool(\"agents-course/text-to-image\", trust_remote_code=True)`."
      ],
      codeSnippet: `from smolagents import CodeAgent, DuckDuckGoSearchTool, InferenceClientModel, load_tool, tool
import datetime, pytz, yaml
from tools.final_answer import FinalAnswerTool
from Gradio_UI import GradioUI

@tool
def get_current_time_in_timezone(timezone: str) -> str:
    """A tool that fetches the current local time in a specified timezone.
    Args:
        timezone: A string representing a valid timezone (e.g., 'America/New_York').
    """
    try:
        tz = pytz.timezone(timezone)
        return f"The current local time in {timezone} is: {datetime.datetime.now(tz).strftime('%Y-%m-%d %H:%M:%S')}"
    except Exception as e:
        return f"Error fetching time for timezone '{timezone}': {str(e)}"

final_answer = FinalAnswerTool()
model = InferenceClientModel(max_tokens=2096, temperature=0.5, model_id="Qwen/Qwen2.5-Coder-32B-Instruct")
image_generation_tool = load_tool("agents-course/text-to-image", trust_remote_code=True)

with open("prompts.yaml", "r") as stream:
    prompt_templates = yaml.safe_load(stream)

agent = CodeAgent(
    model=model,
    tools=[final_answer, DuckDuckGoSearchTool(), get_current_time_in_timezone, image_generation_tool],
    max_steps=6, verbosity_level=1, prompt_templates=prompt_templates,
)
GradioUI(agent).launch()`,
      quizzes: [
        {
          id: "u1-final-1",
          question: "1. What happens when an LLM chat UI shows a multi-turn conversation?",
          options: [
            { text: "The LLM stores hidden state in GPU memory between turns so you only send the newest user line.", correct: false },
            { text: "All messages (system, user, assistant) are concatenated via a chat template into one single prompt every turn.", correct: true },
            { text: "The system prompt is sent only on turn 1 and discarded afterward.", correct: false },
          ],
          explanation: "LLMs are stateless: `apply_chat_template` formats the full conversation history into one prompt sequence on every request.",
        },
        {
          id: "u1-final-2",
          question: "2. Which requirement is mandatory when writing a custom @tool in smolagents?",
          options: [
            { text: "Input/output type hints plus a docstring containing an Args: description for every argument.", correct: true },
            { text: "Wrapping the function inside a Docker container manually.", correct: false },
            { text: "Returning a raw JSON string from a Pydantic BaseModel.", correct: false },
          ],
          explanation: "`smolagents` parses Python type annotations and docstring `Args:` sections to build the LLM's tool schema.",
        },
        {
          id: "u1-final-3",
          question: "3. How does ReAct differ from standard Chain-of-Thought (CoT) prompting?",
          options: [
            { text: "CoT requires external APIs while ReAct only does internal arithmetic.", correct: false },
            { text: "ReAct interleaves step-by-step Thoughts with external tool Actions and real Observations.", correct: true },
            { text: "ReAct eliminates the need for any system prompt.", correct: false },
          ],
          explanation: "CoT reasons purely internally; ReAct pairs internal Thought steps with external Actions and environmental Observations.",
        },
        {
          id: "u1-final-4",
          question: "4. What is the key advantage of a Code Agent over a JSON Agent?",
          options: [
            { text: "Code Agents never require sandboxing or import restrictions.", correct: false },
            { text: "Executable code natively expresses loops, conditionals, variables, and multi-tool composition.", correct: true },
            { text: "Code Agents avoid needing a Thought step altogether.", correct: false },
          ],
          explanation: "Writing Python lets the agent compose functions, loop over results, and manipulate objects directly in fewer steps.",
        },
        {
          id: "u1-final-5",
          question: "5. Which token signals an autoregressive LLM to stop generating a response?",
          options: [
            { text: "The BOS (Beginning of Sequence) token", correct: false },
            { text: "The model's specific EOS (End of Sequence) token, such as <|im_end|> or <|eot_id|>", correct: true },
            { text: "The [MASK] token", correct: false },
          ],
          explanation: "Decoding continues token-by-token until the model predicts its EOS token (or hits max_tokens / a stop string).",
        },
      ],
    },
  },
];
