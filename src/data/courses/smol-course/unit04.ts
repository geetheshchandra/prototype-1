import type { LearningCard } from "../../../types/curriculum";

export const SMOL_UNIT_04_CARDS: LearningCard[] = [
  // =========================================================================
  // 4.1 Model Evaluation, LightEval & Leaderboard Submission
  // =========================================================================
  {
    id: "smol-4-1-model-evaluation",
    courseId: "smol-course",
    chapterNumber: 4,
    unitCode: "4.1",
    unitTitle: "Model Evaluation & LightEval Workflows",
    hook: "How do you prove your fine-tuned smol model actually improved?",
    intuition: "Run standardized LightEval + vLLM benchmarks and custom domain evals before shipping.",
    builder: "Evaluate checkpoints on HF Jobs with lighteval vllm and submit results datasets via PR.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Automatic Benchmarks", detail: "lighteval|gsm8k|0|0, MMLU, MMMU" },
        { label: "2. Custom Domain Evals", detail: "Task-specific accuracy & format checks" },
        { label: "3. Push Results Dataset", detail: "--push-to-hub --results-org <user>" },
        { label: "4. Leaderboard PR", detail: "Add entry to submissions.json + job cmd" },
      ],
    },
    reference: {
      hfTitle: "4.1 Model Evaluation (Automatic Benchmarks, Custom Evals & Leaderboard)",
      hfUrl: "https://huggingface.co/learn/smol-course/en/unit4/1",
      cardlets: [
        "Unit 4 Roadmap (Currently marked Coming Soon on HF Learn, paired with Unit 1.6 eval workflow): Covers (1) Automatic benchmarks, (2) Custom domain evaluation, and (3) Submitting evaluation results to the smol-course leaderboard.",
        "Running LightEval on HF Jobs: Use `hf jobs uv run --flavor a10g-large --with 'lighteval[vllm]' -s HF_TOKEN lighteval vllm 'model_name=<user>/<model>' 'lighteval|gsm8k|0|0' --push-to-hub --results-org <user>`.",
        "Why Both Automatic & Custom Evals Matter: Public benchmarks (`gsm8k`, `MMMU`, `OCRBench` via OpenVLM) catch general regression/forgetting, while custom held-out evals measure your exact product format and accuracy.",
        "Reproducible Leaderboard Submissions: Every PR to the `smol-course/leaderboard` Space updates `submissions.json` with `username`, `model_name`, `chapter`, `submission_date`, and `results-dataset`, plus the exact `hf jobs uv run` command."
      ],
      codeSnippet: `# Run reproducible LightEval + vLLM evaluation on HF Jobs
hf jobs uv run \\
  --flavor a10g-large \\
  --with "lighteval[vllm]" \\
  -s HF_TOKEN \\
  lighteval vllm \\
  "model_name=<your-username>/<your-model-name>" \\
  "lighteval|gsm8k|0|0" \\
  --push-to-hub \\
  --results-org <your-username>`,
      rawOutput: `{
  "submissions": [
    {
      "username": "<your-username>",
      "model_name": "<your-username>/<your-model-name>",
      "chapter": "1",
      "submission_date": "2025-09-03",
      "results-dataset": "<your-username>/details_..."
    }
  ]
}`,
      quizzes: [
        {
          id: "smol-u4-q1",
          question: "1. Which command combination does `a smol course` use to benchmark fine-tuned models on HF Jobs?",
          options: [
            { text: "`hf jobs uv run --with 'lighteval[vllm]'` running `lighteval vllm` and pushing results to a Hub dataset.", correct: true },
            { text: "`SFTTrainer.predict()` running on CPU without a benchmark suite.", correct: false },
            { text: "Manual inspection of training loss without running held-out prompts.", correct: false },
          ],
          explanation: "The course runs `lighteval` with the `vllm` backend inside `hf jobs uv run` and pushes reproducible results datasets to the Hub.",
        },
        {
          id: "smol-u4-q2",
          question: "2. Why should you combine automatic benchmarks (like GSM8K) with custom domain evaluations?",
          options: [
            { text: "Automatic benchmarks check for general capability regression while custom evals verify domain-specific accuracy and formatting.", correct: true },
            { text: "Automatic benchmarks train the model further while custom evals merge LoRA weights.", correct: false },
            { text: "Custom evals are only needed when training loss equals zero.", correct: false },
          ],
          explanation: "General benchmarks guard against catastrophic forgetting, whereas domain evals measure whether the fine-tune solved your actual target task.",
        },
      ],
    },
  },
];
