import type { LearningCard } from "../../../types/curriculum";

export const TRAINING_AGENTS_UNIT_01_CARDS: LearningCard[] = [
  // =========================================================================
  // 1.1 Welcome, When to Train & HF Jobs Setup
  // =========================================================================
  {
    id: "ta-1-1-welcome-setup",
    courseId: "training-agents-course",
    chapterNumber: 1,
    unitCode: "1.1",
    unitTitle: "Welcome, Setup & When to Train an Agent",
    hook: "When should you post-train a small agent instead of prompting?",
    intuition: "Train small agents when data stays local, token costs compound, or tasks are narrow.",
    builder: "Run course scripts via hf jobs uv run, log curves to Trackio, and scrub tokens.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Frontier Model + Harness",
      leftSubtitle: "Best starting point when API cost & data sharing are acceptable",
      rightTitle: "Post-Trained Small Agent",
      rightSubtitle: "Private/local weights · low token cost · beats larger generalists on narrow tasks",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "0.1–0.4 Welcome, Onboarding, HF Jobs Setup & Troubleshooting",
      hfUrl: "https://huggingface.co/learn/training-agents-course/unit0/introduction",
      cardlets: [
        "Three Reasons to Train Your Own Agent: (1) Privacy or local execution where data cannot leave your machines, (2) High volume where frontier API per-token fees explode, (3) Narrow domains where a small fine-tuned model (`Qwen3-1.7B` or `Qwen3.5-2B`) beats a bigger generalist.",
        "Course Roadmap (Units 0–7): Units 1–4 post-train `Qwen3-1.7B` on MBPP Python problems with `run_python` (Foundations, SFT, On-Policy Distillation, GRPO); Units 5–7 train `Qwen3.5-2B` on multi-turn data-analysis tasks with OpenEnv and real harnesses.",
        "HF Jobs & Trackio Workflow: Scripts run on managed cloud GPUs with `hf jobs uv run --timeout ...` (no local GPU needed; ~$6.50 through Unit 4 Fundamentals certificate, ~$21–$22.50 full course) and stream metrics to private Trackio Spaces.",
        "Security Hygiene: Because model-written code executes in your environment, never pass `HF_TOKEN` into the code-execution sandbox, and scrub `hf_`, `sk-`, `ghp_`, `AKIA`, or `-----BEGIN` with `safeagents scrub` before publishing traces."
      ],
      codeSnippet: `# /// script
# dependencies = ["trackio"]
# ///
import math
import trackio

trackio.init(project="training-agents-course", name="setup-check")
for step in range(50):
    trackio.log({"loss": 2.0 * math.exp(-step / 15) + 0.1})
trackio.finish()`,
      table: {
        headers: ["Unit", "Topic", "Signal / Focus"],
        rows: [
          ["Unit 1", "Foundations", "Trajectories, loss mask, MBPP baseline (~0.49)"],
          ["Unit 2", "SFT on Traces", "Rejection-sampled Qwen3-32B traces (+0.24 gain)"],
          ["Unit 3", "Distillation", "On-policy student rollouts + teacher token probs"],
          ["Unit 4", "RL with GRPO", "Self-generated answers scored by test reward"],
          ["Units 5–7", "OpenEnv & Scale", "Multi-turn data-analysis, async RL & black-box harnesses"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.2 From Single Responses to Trajectories
  // =========================================================================
  {
    id: "ta-1-2-responses-to-trajectories",
    courseId: "training-agents-course",
    chapterNumber: 1,
    unitCode: "1.2",
    unitTitle: "From Single Responses to Trajectories",
    hook: "What breaks when post-training shifts from single chat replies to agent loops?",
    intuition: "Agents interleave model turns with external tool outputs and learn reward only at completion.",
    builder: "Handle non-model tool tokens, mid-rollout error recovery, and end-of-episode credit assignment.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Task + Example", detail: "User sends MBPP problem + 1 visible assert" },
        { label: "2. Model Tool Call", detail: "Calls run_python(...) in live Python session" },
        { label: "3. Tool Observation", detail: "Env returns stdout or NameError/Traceback" },
        { label: "4. Recovery & Reward", detail: "Model fixes code -> hidden tests score 0..1" },
      ],
    },
    reference: {
      hfTitle: "1.1–1.2 Introduction & From Responses to Trajectories",
      hfUrl: "https://huggingface.co/learn/training-agents-course/unit1/from-responses-to-trajectories",
      cardlets: [
        "Running Example (`Qwen/Qwen3-1.7B` with thinking off): Solves `google-research-datasets/mbpp` Python tasks using a persistent `run_python` tool (up to 6 turns). Score = fraction of tests passed (`0`, `1/3`, `2/3`, `1`), including hidden tests.",
        "Post-Training Context: Pretraining teaches next-token prediction; optional mid-training sharpens math/code/trajectories; post-training (SFT, distillation, RL) turns the model into a reliable tool-using agent.",
        "Three New Challenges with Agent Trajectories: (1) Non-model tokens (tool outputs must be read as context but masked from loss), (2) Middle mistakes (clean teacher traces rarely teach error recovery), (3) Credit assignment (reward arrives only after the final turn)."
      ],
      rawOutput: `Task: Write a python function to identify non-prime numbers.
Example test: assert is_not_prime(2) == False
Model calls run_python: def is_not_prime(n): ... math.sqrt(n) ...
Tool: NameError: name 'math' is not defined
Model calls run_python: import math; print(is_not_prime(2), is_not_prime(10))
Tool: False True
Model: The function is defined and works on the examples.`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.3 Key Terms & Agent Vocabulary
  // =========================================================================
  {
    id: "ta-1-3-vocabulary",
    courseId: "training-agents-course",
    chapterNumber: 1,
    unitCode: "1.3",
    unitTitle: "Agent Vocabulary: Harness, Scaffolding & Rollouts",
    hook: "Everyone says 'harness' and 'trajectory'—what do they mean precisely?",
    intuition: "Separate the frozen model from scaffolding, harness loop, stateful environment, and logged traces.",
    builder: "Training updates model weights inside a fixed white-box (or black-box) harness.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a core term from the HF Agent Glossary to pin its meaning:",
      items: [
        { label: "Model & Scaffolding", output: "LLM weights + TASK_TEMPLATE & TOOLS prompt schema" },
        { label: "Harness (solve_one)", output: "Python loop calling model, routing tools & stopping" },
        { label: "Environment (CodingEnv)", output: "Stateful live Python session executing code & tests" },
        { label: "Rollout / Trajectory / Trace", output: "One run / full message record / stored dataset row" },
      ],
    },
    reference: {
      hfTitle: "1.3 Key Terms (Agent = Model + Harness + Environment)",
      hfUrl: "https://huggingface.co/learn/training-agents-course/unit1/vocabulary",
      cardlets: [
        "Execution Stack: `Model` (stateless LLM, text in/out) + `Scaffolding` (`TASK_TEMPLATE`, `TOOLS` schema, output rules) + `Harness` (`solve_one` loop up to 6 turns) + `Environment` (`CodingEnv` live Python session & test runner).",
        "White-Box vs Black-Box Harnesses: Units 2–5 train through a white-box loop we control; Unit 6 covers black-box product harnesses like OpenCode where the trainer intercepts requests via a proxy.",
        "Training Artifacts: A `Rollout` is one run from task to final answer; its `Trajectory` records task + model messages + tool outputs; a `Trace` is a trajectory saved in a dataset; `Reward` scores the rollout; the `Trainer` (TRL) updates weights."
      ],
      table: {
        headers: ["Method", "Who Writes Rollouts", "Training Signal"],
        rows: [
          ["SFT (Unit 2)", "Stronger teacher model (once offline)", "Copy teacher's passing assistant turns"],
          ["Distillation (Unit 3)", "Student model (on-policy)", "Teacher token probabilities on student text"],
          ["RL / GRPO (Units 4–6)", "Student model (on-policy)", "Test pass reward on student rollouts"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.4 Anatomy of an Agent Trace & Loss Masking
  // =========================================================================
  {
    id: "ta-1-4-anatomy-of-trace",
    courseId: "training-agents-course",
    chapterNumber: 1,
    unitCode: "1.4",
    unitTitle: "Anatomy of an Agent Trace & Loss Mask",
    hook: "Out of 321 trace tokens, how many did the model write?",
    intuition: "Only 79 assistant tokens belong in the loss; prompts and tool outputs stay masked context.",
    builder: "Qwen3 renders tools in system, JSON in <tool_call>, and tool outputs inside user turns.",
    stage: {
      kind: "pos-encoding",
      tokens: ["<|im_start|>system", "<tools>", "<tool_call>", "<tool_response>", "<think>", "<|im_end|>"],
    },
    reference: {
      hfTitle: "1.4 Anatomy of an Agent Trace (Messages -> Tokens -> Loss Mask)",
      hfUrl: "https://huggingface.co/learn/training-agents-course/unit1/anatomy-of-a-trace",
      cardlets: [
        "Trace as Messages: A list of `user` (task), `assistant` (`tool_calls` or final reply), and `tool` (environment stdout/stderr) dicts, paired with a separate `tools` JSON function schema.",
        "Trace as Tokens (`apply_chat_template(..., enable_thinking=False)`): Tools render into the `system` prompt; tool calls are plain JSON inside `<tool_call>...</tool_call>`; tool results come back inside a `user` turn wrapped in `<tool_response>...</tool_response>`.",
        "Loss Masking: In the 321-token sample trace (`tools` 157 + `user` 61 + `assistant` 73 + `tool` 14 + `assistant` 16), only 79 assistant tokens are trained on—excluding role headers and the empty `<think></think>` block."
      ],
      codeSnippet: `tools = [{
    "type": "function",
    "function": {
        "name": "run_python",
        "description": "Run Python code in the live session.",
        "parameters": {
            "type": "object",
            "properties": {"code": {"type": "string"}},
            "required": ["code"],
        },
    },
}]
messages = [
    {"role": "user", "content": "Task: Write a function to find shared elements..."},
    {"role": "assistant", "content": "", "tool_calls": [{"type": "function", "function": {"name": "run_python", "arguments": {"code": "def similar_elements(a, b): ..."}}}]},
    {"role": "tool", "content": "(4, 5)\\n"},
    {"role": "assistant", "content": "The function returns the shared elements."},
]
# Reproduce exact model input string:
text = tokenizer.apply_chat_template(messages, tools=tools, tokenize=False, enable_thinking=False)`,
      summaryOutput: "321 total tokens -> 79 assistant tokens trained (loss mask = 1), 242 context tokens masked (0)",
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.5 Evaluating Agents, Noise, Recovery & Retention
  // =========================================================================
  {
    id: "ta-1-5-evaluating-agents",
    courseId: "training-agents-course",
    chapterNumber: 1,
    unitCode: "1.5",
    unitTitle: "Evaluating Agents: Noise, Recovery & Retention",
    hook: "A 3-point MBPP jump could be noise—how do you prove real gain?",
    intuition: "Run paired models in the same job, check 95% bootstrap intervals, and test retention.",
    builder: "Measure MBPP pass fraction, error recovery rate, GSM8K forgetting, and pass@k vs pass^k.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Noisy Single-Job Eval",
      leftSubtitle: "Qwen3-1.7B shifts 0.465–0.511 across jobs · ~0.05 noise band",
      rightTitle: "Paired Same-Job [compare]",
      rightSubtitle: "5,000-draw bootstrap 95% CI · proves gain above 0 + GSM8K retention",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "1.5 & 1.8 Evaluating Agents, Paired Bootstrap, Retention & pass^k",
      hfUrl: "https://huggingface.co/learn/training-agents-course/unit1/evaluating-agents",
      cardlets: [
        "Evaluation Noise: Sampling at `temperature=1.0` across 257 MBPP test problems (`--num-samples 3`, 771 rollouts), `Qwen3-1.7B` scored `0.465` to `0.511` across runs—meaning differences under ~0.05 between separate jobs can be noise.",
        "Recovery Rate Metric: Tracks how often a rollout containing `Error` or `Traceback` in any tool output still passes every test (`25.7%`–`35.0%` for base `Qwen3-1.7B`). Always read recovery alongside total error count.",
        "Paired `[compare]` & Retention (`evaluate_retention.py`): Put `--models Qwen/Qwen3-1.7B <trained>` in the same job for a 5,000-bootstrap 95% CI, and check GSM8K (500 problems) for forgetting (SFT dropped `-0.042`, GRPO stayed `+0.004`).",
        "Advanced Metrics (`pass@k` vs `pass^k` & LLM-as-Judge): `pass@k` asks if >=1 of k attempts succeeds; `pass^k` (from τ-bench) asks if all k succeed (reliability). Guard against benchmark contamination and judge position/length bias."
      ],
      codeSnippet: `# Check general math retention alongside base model in one HF Job
hf jobs uv run \\
  --flavor a100-large \\
  --timeout 1h \\
  -v hf://<you>/qwen3-1.7b-grpo:/models/grpo:ro \\
  scripts/unit1/evaluate_retention.py \\
  --models Qwen/Qwen3-1.7B /models/grpo \\
  --tokenizer Qwen/Qwen3-1.7B`,
      table: {
        headers: ["Same Job Model", "GSM8K Score", "Diff vs Base (95% CI)", "Better/Worse/Tied"],
        rows: [
          ["Qwen3-1.7B (base)", "0.838", "—", "—"],
          ["SFT (Unit 2)", "0.796", "-0.042 [-0.061, -0.023]", "41 / 90 / 369"],
          ["GRPO first turn (Unit 4)", "0.842", "+0.004 [-0.010, +0.018]", "42 / 33 / 425"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.6 Hands-On Baseline & Official Unit 1 Quiz (All 8 Questions)
  // =========================================================================
  {
    id: "ta-1-6-hands-on-quiz",
    courseId: "training-agents-course",
    chapterNumber: 1,
    unitCode: "1.6",
    unitTitle: "Hands-On Baseline & Unit 1 Quiz (8 Qs)",
    hook: "What is Qwen3-1.7B's score and recovery rate before any training?",
    intuition: "Base Qwen3-1.7B passes ~49% of MBPP tests and recovers from ~30% of tool errors.",
    builder: "Run scripts/unit1/evaluate.py on l4x1 (~$0.20) and verify all 8 official Unit 1 quiz checks.",
    stage: {
      kind: "quiz-preview",
      question: "How does a Qwen3 model receive a tool result in its rendered token sequence?",
      options: [
        { text: "As text in a user turn, wrapped in <tool_response> tags", correct: true },
        { text: "As a separate tensor outside the token sequence", correct: false },
        { text: "Appended to the system prompt after the tool list", correct: false },
      ],
      explanation: "In Qwen3's chat template, `role: 'tool'` messages render inside a `user` turn wrapped in `<tool_response>...</tool_response>` tags.",
    },
    reference: {
      hfTitle: "1.6–1.9 Hands-On Baseline (evaluate.py) & Complete Unit 1 Quiz",
      hfUrl: "https://huggingface.co/learn/training-agents-course/unit1/hands-on",
      cardlets: [
        "Hands-On Command: `hf jobs uv run --flavor l4x1 --timeout 45m scripts/unit1/evaluate.py --models Qwen/Qwen3-1.7B --num-samples 3` runs 771 rollouts in ~10–15 min (~$0.20) with no `HF_TOKEN` passed.",
        "Baseline Output: 2,667 turns (~3.5 turns/rollout, 104 tokens/turn), `385/771` runs hit a tool error with `116` recovering (`30.1%`), and `RESULT = 0.4855` (average across 5 runs: `0.490`).",
        "Thinking Toggle Comparison: Enabling `--enable-thinking --max-tokens 8192` on `a100-large` (~$1.25) raises single-sample score to `0.586` but balloons turns from `104` to `1,190` tokens."
      ],
      codeSnippet: `hf jobs uv run \\
  --flavor l4x1 \\
  --timeout 45m \\
  scripts/unit1/evaluate.py \\
  --models Qwen/Qwen3-1.7B \\
  --num-samples 3`,
      rawOutput: `[eval] Qwen/Qwen3-1.7B: 2667 model turns, 104 tokens per turn on average, 3 cut at --max-tokens
[eval] Qwen/Qwen3-1.7B: 385/771 runs hit a tool error, 116 of them still passed every test (30.1%)
[eval] RESULT Qwen/Qwen3-1.7B: mean fraction of hidden tests passed = 0.4855`,
      quizzes: [
        {
          id: "ta-u1-q1",
          question: "1. What is a trajectory?",
          options: [
            { text: "The model's final answer to the task, written after its last tool call.", correct: false },
            { text: "Every model message of one rollout, with the tool results left out.", correct: false },
            { text: "The task, every model message and every tool result of one rollout.", correct: true },
            { text: "The system prompt and the tool list that the agent runs with.", correct: false },
          ],
          explanation: "A trajectory is the complete record of one rollout: task prompt, all assistant messages/tool calls, and all returned tool results.",
        },
        {
          id: "ta-u1-q2",
          question: "2. In the running example, what is the harness?",
          options: [
            { text: "The task prompt and the `run_python` tool description it receives.", correct: false },
            { text: "The `solve_one` loop that calls the model and passes on its tool calls.", correct: true },
            { text: "The coding environment server that gives each rollout a Python session.", correct: false },
            { text: "Qwen3-1.7B together with the prompt it reads on every turn.", correct: false },
          ],
          explanation: "The harness is the loop (`solve_one`) that calls the model, forwards tool calls to the environment, appends observations, and decides when to stop.",
        },
        {
          id: "ta-u1-q3",
          question: "3. Why does training on a trace leave the tool results out of the loss?",
          options: [
            { text: "They are removed from the sequence before training, so nothing is left to score.", correct: false },
            { text: "They often contain errors, and the model would learn to write buggy code.", correct: false },
            { text: "They come from running the code, and the model only has to read them.", correct: true },
            { text: "Scoring them would make every training step much slower.", correct: false },
          ],
          explanation: "Tool outputs come from the environment, not the model; they stay in context so the model reads them, while the loss mask skips them.",
        },
        {
          id: "ta-u1-q4",
          question: "4. Which number tells you whether training improved our coding agent?",
          options: [
            { text: "The mean fraction of tests passed on MBPP test problems, same harness.", correct: true },
            { text: "The training reward averaged over the last few steps of the run.", correct: false },
            { text: "The HumanEval score of the trained model compared with the base model.", correct: false },
            { text: "The recovery rate on held-out problems, measured with the same harness.", correct: false },
          ],
          explanation: "Held-out MBPP test problems run inside the exact same harness as training give an unbiased measure of agent performance.",
        },
        {
          id: "ta-u1-q5",
          question: "5. How does a Qwen3 model receive a tool result?",
          options: [
            { text: "As a separate input to the model, outside the token sequence.", correct: false },
            { text: "As text in a tool turn, wrapped in tags.", correct: false },
            { text: "As text appended to the system prompt, after the tool list.", correct: false },
            { text: "As text in a user turn, wrapped in tags.", correct: true },
          ],
          explanation: "Qwen3's chat template places `role: 'tool'` results inside a `<|im_start|>user` turn wrapped in `<tool_response>...</tool_response>` tags.",
        },
        {
          id: "ta-u1-q6",
          question: "6. In the running example, which part executes the code in a `run_python` call?",
          options: [
            { text: "The model, which runs the code it writes inside the tool call.", correct: false },
            { text: "vLLM, which parses the tool call and runs it next to the model.", correct: false },
            { text: "The environment, which keeps a live Python session per rollout.", correct: true },
            { text: "The harness, the `solve_one` function in `evaluate.py`.", correct: false },
          ],
          explanation: "The harness parses the tool call and sends the code to `CodingEnv` (the environment), which executes it in a stateful Python session.",
        },
        {
          id: "ta-u1-q7",
          question: "7. Two evaluations of the same model gave 0.47 and 0.50. Later, a trained model scores 0.53. Which two help you tell whether that's a real improvement?",
          options: [
            { text: "Evaluating both models in the same job on the same problems, AND running every problem several times (`--num-samples 3`).", correct: true },
            { text: "Evaluating on a smaller set of hard problems that separate the models.", correct: false },
            { text: "Comparing the training rewards logged at the end of each run instead.", correct: false },
          ],
          explanation: "Paired same-job comparison eliminates job-to-job variance and multiple samples per problem shrink sampling noise.",
        },
        {
          id: "ta-u1-q8",
          question: "8. Your baseline run prints `[eval] Qwen/Qwen3-1.7B: 385/771 runs hit a tool error, 116 of them still passed every test (30.1%)`. What does 30.1% measure?",
          options: [
            { text: "Of all 771 runs, the share that hit a tool error and then passed every test.", correct: false },
            { text: "Of the 385 runs with a tool error, the share that passed at least one test.", correct: false },
            { text: "Of the 385 runs with a tool error, the share that passed every test.", correct: true },
            { text: "Of the 385 runs with a tool error, the share fixed on the very next turn.", correct: false },
          ],
          explanation: "Recovery rate is `116 / 385 = 30.1%`: among rollouts that encountered at least one tool error, the fraction that still passed all tests.",
        },
      ],
    },
  },
];
