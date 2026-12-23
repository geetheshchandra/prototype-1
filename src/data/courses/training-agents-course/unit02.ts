import type { LearningCard } from "../../../types/curriculum";

export const TRAINING_AGENTS_UNIT_02_CARDS: LearningCard[] = [
  // =========================================================================
  // 2.1 Learning from Teacher Traces & Rejection Sampling
  // =========================================================================
  {
    id: "ta-2-1-learning-from-traces",
    courseId: "training-agents-course",
    chapterNumber: 2,
    unitCode: "2.1",
    unitTitle: "Teacher Traces & Rejection Sampling",
    hook: "How do you collect 1,380 agent traces without hand-writing them?",
    intuition: "Run a stronger teacher in the exact same harness and keep only passing rollouts.",
    builder: "Sample Qwen3-32B 4x per problem across 464 MBPP train/val tasks -> keep 1,380 passing traces.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Pick Teacher", detail: "Qwen3-32B (0.873 score, Apache-2.0)" },
        { label: "2. Same Harness", detail: "4 attempts x 464 train/val tasks = 1,856 runs" },
        { label: "3. Rejection Filter", detail: "Keep only 1,380 runs passing 100% of tests" },
        { label: "4. Spot Blind Spot", detail: "Only 4.7% (65/1,380) contain a tool error" },
      ],
    },
    reference: {
      hfTitle: "2.1–2.2 Introduction & Learning from Traces (Rejection Sampling)",
      hfUrl: "https://huggingface.co/learn/training-agents-course/unit2/learning-from-traces",
      cardlets: [
        "Three-Step Rejection Sampling Recipe: (1) Pick a stronger licensed teacher (`Qwen/Qwen3-32B`, scoring `0.873` vs base `0.49`), (2) Run it in the exact `solve_one` harness with thinking off and 6-turn limit, (3) Keep only attempts that pass every test.",
        "Split Hygiene: Training traces come from MBPP `full` train+val splits (464 problems), strictly separate from the `sanitized` test split (257 problems) used in evaluation.",
        "Dataset Yield (`training-agents-course/mbpp-teacher-traces`): Out of 1,856 attempts (4 per problem), `1,380` passed all tests across `385` problems; 80% (`1,108`) solved the problem in a single tool call.",
        "Critical Limitation: Because `Qwen3-32B` rarely fails, only `65/1,380` traces (`4.7%`) contain any tool error—giving the student almost no practice reading errors and recovering."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.2 Trace Datasets & Serialization Details
  // =========================================================================
  {
    id: "ta-2-2-trace-datasets",
    courseId: "training-agents-course",
    chapterNumber: 2,
    unitCode: "2.2",
    unitTitle: "Trace Datasets: Schema, Arguments & Secrets",
    hook: "Two subtle bugs silently break agent trace datasets across chat templates.",
    intuition: "Parse tool-call arguments into dicts for templates and scrub secrets before pushing traces.",
    builder: "Store messages + tools JSON schemas, convert OpenAI JSON strings via json.loads, redact tokens.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a trace dataset component or serialization rule:",
      items: [
        { label: "messages column", output: "user, assistant (with tool_calls) & tool message dicts" },
        { label: "tools column", output: "Exact JSON schema of run_python passed during rollout" },
        { label: "json.loads(args)", output: "vLLM returns JSON string -> templates expect Python dict" },
        { label: "Secret Redaction", output: "Empty sandbox env + <REDACTED> + block hf_ pushes" },
      ],
    },
    reference: {
      hfTitle: "2.3 Trace Datasets (Messages, Tools & Two Critical Details)",
      hfUrl: "https://huggingface.co/learn/training-agents-course/unit2/trace-datasets",
      cardlets: [
        "Required Columns for `SFTTrainer`: `messages` (list of `user`, `assistant` with `tool_calls`, and `tool` dicts) and `tools` (the exact JSON schema exposed at inference, plus optional `task_id`).",
        "Prompt & Schema Consistency: `SFTTrainer` renders `messages` and `tools` through the chat template; mismatched tool descriptions force the student to generalize at test time to a format it never saw.",
        "Detail 1 — Dict Arguments: OpenAI/vLLM servers return `tool_calls[].function.arguments` as a JSON string, whereas Transformers chat templates expect a Python `dict`. Convert with `json.loads()` before saving.",
        "Detail 2 — Never Store Secrets: Any environment variable reachable by agent code can leak into tool outputs and Hub datasets. Run the sandbox with no tokens and scrub `hf_...` patterns with `<REDACTED>`."
      ],
      codeSnippet: `trace_row = {
    "messages": [
        {"role": "user", "content": "Rules:\\n1. Use run_python...\\nTask: Write a function to reverse words..."},
        {"role": "assistant", "content": "", "tool_calls": [{
            "type": "function",
            "function": {"name": "run_python", "arguments": {"code": "def reverse_words(s):\\n    return ' '.join(s.split()[::-1])"}}
        }]},
        {"role": "tool", "content": "<function create_function.<locals>.new_func at 0x7fe3f80e0180>"},
        {"role": "assistant", "content": "The function reverse_words has been defined correctly."},
    ],
    "tools": [{"type": "function", "function": {"name": "run_python", "description": "...", "parameters": {...}}}],
}`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.3 Completion-Only Loss & Assistant Masking
  // =========================================================================
  {
    id: "ta-2-3-completion-only-loss",
    courseId: "training-agents-course",
    chapterNumber: 2,
    unitCode: "2.3",
    unitTitle: "Completion-Only Loss & {% generation %}",
    hook: "Why must SFT mask out prompts and tool results from the loss?",
    intuition: "Only assistant turns are generated at inference; masking stops the model memorizing tool outputs.",
    builder: "Set assistant_only_loss=True in SFTConfig so TRL uses {% generation %} Jinja markers.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Unmasked Full-Sequence Loss",
      leftSubtitle: "Wastes 66–96% of gradient updates predicting prompts & tool stdout",
      rightTitle: "assistant_only_loss=True",
      rightSubtitle: "Trains only on {% generation %} assistant tokens + <|im_end|>",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "2.4 Training Only on the Assistant Turns (Completion-Only Loss)",
      hfUrl: "https://huggingface.co/learn/training-agents-course/unit2/completion-only-loss",
      cardlets: [
        "Why Mask Context Tokens: In the MBPP trace dataset only `34%` of tokens are written by the teacher (`22%`, `96/438`, in short traces; `4%–8%` in long OpenCode agent traces). Training on all tokens wastes capacity on text provided by the user or environment.",
        "How TRL Builds the Mask: `SFTConfig(assistant_only_loss=True)` looks for `{% generation %}` and `{% endgeneration %}` Jinja template blocks—even when tool outputs render inside Qwen3 `user` turns—and raises an error if none are found.",
        "What Stays Masked vs Counted: The `<|im_start|>assistant` role header and empty `<think></think>` block stay masked (`0`), while tool-call JSON, reply text, and the closing `<|im_end|>` token count (`1`) so the model learns when to stop.",
        "Cross-Entropy Loss: `loss = -(1/N) * sum_{t in counted} log p(x_t | x_<t)`. Our Unit 2 run converges around `0.18` (average next-token probability `e^-0.18 ≈ 0.84`)."
      ],
      codeSnippet: `from trl import SFTConfig

config = SFTConfig(
    assistant_only_loss=True,  # masks system, user, <tool_response>, and empty <think>
    num_train_epochs=2,
    learning_rate=1e-5,
)

# Jinja chat template snippet used by TRL to mark trainable tokens:
# {{- '<|im_start|>assistant\\n<think>\\n\\n</think>\\n\\n' }}
# {%- generation %}{{- content }}<|im_end|>{%- endgeneration %}`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.4 Hands-On SFT on Agent Traces with TRL
  // =========================================================================
  {
    id: "ta-2-4-hands-on-sft",
    courseId: "training-agents-course",
    chapterNumber: 2,
    unitCode: "2.4",
    unitTitle: "Hands-On: SFT on Agent Traces",
    hook: "Five minutes of full SFT on 1,380 traces transforms Qwen3-1.7B.",
    intuition: "Train Qwen3-1.7B for two epochs with cosine lr 1e-5 and enable_thinking=False.",
    builder: "Run generate_traces.py on H200 and train_sft.py on a100-large with max_length=4096.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Generate Traces", detail: "H200 (~$1.70, 20m) or use hub dataset" },
        { label: "2. Render Thinking Off", detail: "chat_template_kwargs: {enable_thinking: False}" },
        { label: "3. Full Fine-Tune", detail: "A100 (~$0.50, 12m), 2 epochs, 174 steps" },
        { label: "4. Track Loss Curve", detail: "1.2 -> 0.25 (ep 1) -> 0.18 (ep 2) in Trackio" },
      ],
    },
    reference: {
      hfTitle: "2.5 Hands-On: SFT on Agent Traces (generate_traces.py & train_sft.py)",
      hfUrl: "https://huggingface.co/learn/training-agents-course/unit2/hands-on",
      cardlets: [
        "Step 1 (`generate_traces.py` on `h200`, ~$1.70): Serves `Qwen/Qwen3-32B`, runs 4 rollouts per problem, pushes 1,380 passing traces (1.2 tool calls/trace). Or skip cost by passing `--dataset training-agents-course/mbpp-teacher-traces`.",
        "Step 2 (`train_sft.py` on `a100-large`, ~$0.50): Full fine-tuning of `Qwen/Qwen3-1.7B` for `2` epochs (~174 steps, batch size 16 via `gradient_accumulation_steps=2`), `learning_rate=1e-5`, cosine scheduler with 5% warmup, `max_length=4096` (longest trace ~3,800 tokens, median 483).",
        "Critical `enable_thinking=False` Kwarg: Passing `chat_template_kwargs: {'enable_thinking': False}` per row aligns training templates with how the agent runs during evaluation."
      ],
      codeSnippet: `from datasets import load_dataset
from trl import SFTConfig, SFTTrainer

dataset = load_dataset("<you>/mbpp-teacher-traces", split="train").select_columns(["messages", "tools"])
dataset = dataset.map(lambda _: {"chat_template_kwargs": {"enable_thinking": False}})

trainer = SFTTrainer(
    model="Qwen/Qwen3-1.7B",
    train_dataset=dataset,
    args=SFTConfig(
        assistant_only_loss=True,
        num_train_epochs=2,
        learning_rate=1e-5,
        lr_scheduler_type="cosine",
        warmup_steps=0.05,
        gradient_accumulation_steps=2,
        max_length=4096,
    ),
)
trainer.train()`,
      rawOutput: `[traces] done: 1380/1856 attempts fully solved, 385/464 problems with at least one, 1.2 tool calls per kept trace
[train] step 5: loss 1.24 -> epoch 1 end: ~0.25 -> step 174 (epoch 2 end): ~0.18`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.5 Evaluation Results, Recovery Drop & LoRA Trade-offs
  // =========================================================================
  {
    id: "ta-2-5-evaluate-lora-tradeoffs",
    courseId: "training-agents-course",
    chapterNumber: 2,
    unitCode: "2.5",
    unitTitle: "SFT Results: +0.239 Gain vs Recovery Drop",
    hook: "SFT boosted coding from 0.480 to 0.719—why did error recovery get worse?",
    intuition: "SFT makes fewer mistakes, but rarely saw teacher errors so it recovers less often.",
    builder: "Full SFT beats LoRA (+0.239 vs +0.154), drops -0.042 on GSM8K, motivating distillation.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Base Qwen3-1.7B",
      leftSubtitle: "Score 0.480 · 395/771 tool errors · 28.1%–32.6% recovery",
      rightTitle: "After Full SFT",
      rightSubtitle: "Score 0.719 (+0.239) · 270/771 errors · 13.2%–22.2% recovery",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "2.6 & 2.8 Evaluate Against Baseline, Error Recovery & Advanced LoRA",
      hfUrl: "https://huggingface.co/learn/training-agents-course/unit2/evaluate",
      cardlets: [
        "Paired Evaluation Result: `/models/sft` jumped from `0.4803` to `0.7189` (`+0.2385 [+0.1939, +0.2832]`, 139 problems better / 23 worse / 95 tied), closing ~60% of the gap to teacher `Qwen3-32B` (`0.873`).",
        "Recovery Rate Drop: Across 5 paired jobs, SFT hit fewer errors (`~270/771` vs `~390/771`) but recovered only `13.2%–22.2%` vs base `25.7%–32.6%`, matching the fact that only `4.7%` of teacher traces had an error.",
        "LoRA (`--lora`, `r=16`, `lora_alpha=32`, `target_modules='all-linear'`, `lr=1e-4`): Achieved `+0.154` over base in one run (~2/3 of full SFT's `+0.239` / `+0.247`), trading some peak score for lower memory.",
        "Why Unit 3 & Unit 4 Come Next: SFT also dropped `-0.042` on GSM8K retention and leaves little room for GRPO once MBPP train problems are saturated—motivating on-policy distillation (Unit 3) where the student learns on its own rollouts."
      ],
      codeSnippet: `# Evaluate base and private SFT checkpoint together (no token inside job)
hf jobs uv run \\
  --flavor l4x1 \\
  --timeout 1h \\
  -v hf://<you>/qwen3-1.7b-sft:/models/sft:ro \\
  scripts/unit1/evaluate.py \\
  --models Qwen/Qwen3-1.7B /models/sft \\
  --tokenizer Qwen/Qwen3-1.7B \\
  --num-samples 3`,
      rawOutput: `[eval] FINAL COMPARISON Qwen/Qwen3-1.7B: 0.4803 /models/sft: 0.7189
[compare] /models/sft - Qwen/Qwen3-1.7B: +0.2385 [+0.1939, +0.2832], share of draws above 0 1.000, problems better/worse/tied 139/23/95
[eval] /models/sft: 270/771 runs hit a tool error, 60 of them still passed every test (22.2%)`,
      table: {
        headers: ["Training Setup", "Score / Gain vs Base", "Recovery / Notes"],
        rows: [
          ["Qwen3-1.7B (no training)", "0.480", "25.7%–32.6% recovery | GSM8K 0.838"],
          ["Full SFT (1,380 traces)", "0.719 (+0.239)", "13.2%–22.2% recovery | GSM8K 0.796 (-0.042)"],
          ["LoRA SFT (r=16, lr=1e-4)", "+0.154 gain", "~2/3 of full SFT gain; merges into base"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.6 Unit 2 Official Quiz (All 5 Questions) & Next Units Preview
  // =========================================================================
  {
    id: "ta-2-6-quiz-conclusion",
    courseId: "training-agents-course",
    chapterNumber: 2,
    unitCode: "2.6",
    unitTitle: "Unit 2 Quiz (5 Qs) & Distillation Preview",
    hook: "Test your grasp of rejection sampling, assistant masking, and SFT limits.",
    intuition: "SFT imitates teacher text; Unit 3 moves on-policy so students learn from their own errors.",
    builder: "Complete all 5 official Unit 2 quiz questions and preview Units 3–7 roadmap.",
    stage: {
      kind: "quiz-preview",
      question: "After SFT, why did the agent recover from tool errors less often than before training?",
      options: [
        { text: "Only 4.7% of kept traces had a tool error, so recovery was rarely shown", correct: true },
        { text: "Masking tool results prevented the model from reading error messages", correct: false },
        { text: "The SFT model hit far more tool errors than the base model", correct: false },
      ],
      explanation: "Because `Qwen3-32B` rarely errored, only 65 of 1,380 traces showed an error + fix; masked tokens still stay in context for reading.",
    },
    reference: {
      hfTitle: "2.7 & 2.9 Complete Unit 2 Quiz (All 5 Questions) & Conclusion",
      hfUrl: "https://huggingface.co/learn/training-agents-course/unit2/quiz",
      cardlets: [
        "All 5 official self-check questions from Unit 2 (`training-agents-course/unit2/quiz`) are embedded above with exact answer explanations.",
        "Roadmap Ahead (Units 3–7, upcoming on HF Learn): Unit 3 introduces on-policy distillation (`0.610–0.639` on MBPP) where the student writes rollouts and a teacher scores every token; Unit 4 applies GRPO (`0.639–0.664`, zero GSM8K forgetting); Units 5–7 scale to multi-turn data-analysis with OpenEnv and async 2-GPU harness RL."
      ],
      codeSnippet: `<|im_start|>assistant
<think>

</think>

<tool_call>
{"name": "run_python", "arguments": {"code": "print(is_even(4))"}}
</tool_call><|im_end|>
<|im_start|>user
<tool_response>
NameError: name 'is_even' is not defined
</tool_response><|im_end|>`,
      quizzes: [
        {
          id: "ta-u2-q1",
          question: "1. How were the traces for Unit 2's SFT dataset produced?",
          options: [
            { text: "Qwen3-1.7B ran the training problems, and its failed runs were fixed by hand.", correct: false },
            { text: "Qwen3-32B ran the training problems in our harness, and runs passing any test were kept.", correct: false },
            { text: "Qwen3-32B ran the training problems in our harness, and fully passing runs were kept.", correct: true },
            { text: "People wrote a multi-turn solution for each problem, with real tool outputs.", correct: false },
          ],
          explanation: "Rejection sampling ran `Qwen3-32B` 4 times per problem in the exact agent harness and kept only the 1,380 traces that passed 100% of tests.",
        },
        {
          id: "ta-u2-q2",
          question: "2. Why must the traces be generated with the same prompt and tool schema the agent uses?",
          options: [
            { text: "SFTTrainer raises an error when the tool schema differs from the model's.", correct: false },
            { text: "A different prompt lowers the teacher's score, so too few traces are kept.", correct: false },
            { text: "Without them the teacher can't call `run_python`, and the traces have no tool calls.", correct: false },
            { text: "The model learns the exact text, so another format at inference is new to it.", correct: true },
          ],
          explanation: "SFT trains on exact rendered prompt and tool-call strings; mismatched schemas force brittle out-of-distribution generalization at inference.",
        },
        {
          id: "ta-u2-q3",
          question: "3. After SFT, the agent recovered from tool errors less often than before training. What's the most likely reason?",
          options: [
            { text: "Only 4.7% of the kept traces had a tool error, so fixing one was rarely shown.", correct: true },
            { text: "The tool results were masked in the loss, so the model can't read error messages.", correct: false },
            { text: "The SFT model hits tool errors far more often, so it has more of them to fix.", correct: false },
            { text: "Two epochs overfit the student, and it lost the general skills it had before.", correct: false },
          ],
          explanation: "Masked tool outputs stay visible in context; the drop in recovery matches the scarcity (65/1,380) of error-recovery traces in the teacher dataset.",
        },
        {
          id: "ta-u2-q4",
          question: "4. Which models can you use as a teacher for SFT on traces?",
          options: [
            { text: "A bigger open model (same or different tokenizer) OR an API model whose license allows training on its outputs, run in the same prompt/tool schema.", correct: true },
            { text: "Only an open model that shares the exact same tokenizer as the student.", correct: false },
            { text: "Any commercial API model regardless of whether its terms forbid training on outputs.", correct: false },
            { text: "A model run with a completely different prompt and tool schema than the student uses.", correct: false },
          ],
          explanation: "SFT only needs the teacher's text traces (re-tokenized by the student's tokenizer), so any model—open or permitted API—works as long as its harness/schema matches.",
        },
        {
          id: "ta-u2-q5",
          question: "5. In the Qwen3 trace rendered with thinking off, which parts count in the loss when `assistant_only_loss=True`?",
          options: [
            { text: "Both the `<tool_call>` JSON block AND the `<|im_end|>` token closing each assistant turn.", correct: true },
            { text: "The `<tool_response>` block containing the Python `NameError` output.", correct: false },
            { text: "The empty `<think></think>` block and `<|im_start|>assistant` header.", correct: false },
            { text: "Every token in the conversation including the `user` prompt.", correct: false },
          ],
          explanation: "TRL's `{% generation %}` markers wrap the assistant content (`<tool_call>` / reply) and closing `<|im_end|>` while leaving headers, empty `<think>`, and `<tool_response>` masked.",
        },
      ],
    },
  },
];
