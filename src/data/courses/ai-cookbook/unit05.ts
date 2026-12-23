import type { LearningCard } from "../../../types/curriculum";

export const COOKBOOK_UNIT_05_CARDS: LearningCard[] = [
  // =========================================================================
  // 5.1 QLoRA, Prompt Tuning & Function-Calling Fine-Tuning (xLAM)
  // =========================================================================
  {
    id: "cb-5-1-peft-xlam",
    courseId: "ai-cookbook",
    chapterNumber: 5,
    unitCode: "5.1",
    unitTitle: "QLoRA, Prompt Tuning & Function Calling",
    hook: "Fine-tune a 7B code or tool-calling LLM on one 16–24 GB GPU.",
    intuition: "4-bit NF4 double quantization plus LoRA updates under 1% of model parameters.",
    builder: "Call prepare_model_for_kbit_training() + LoraConfig, or format 60k xLAM samples for tool calling.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a PEFT fine-tuning recipe from the Cookbook:",
      items: [
        { label: "Code LLM QLoRA", output: "NF4 + double_quant saves 0.4 bits/param on 1 GPU" },
        { label: "PEFT Prompt Tuning", output: "Prepends learned soft prompt tokens; freezes all weights" },
        { label: "xLAM Function Calling", output: "60k samples with <user>, <tools>, <calls> tags" },
        { label: "RapidFire Multi-SFT", output: "Compares multiple SFT hyperparameter configs concurrently" },
      ],
    },
    reference: {
      hfTitle: "Code LLM QLoRA, PEFT Prompt Tuning & xLAM Function Calling",
      hfUrl: "https://huggingface.co/learn/cookbook/function_calling_fine_tuning_llms_on_xlam",
      cardlets: [
        "QLoRA on a Single GPU (`fine_tuning_code_llm_on_single_gpu`): Uses `bnb_4bit_quant_type='nf4'` + `bnb_4bit_use_double_quant=True` (saving an extra 0.4 bits/param), `prepare_model_for_kbit_training()`, and `get_peft_model()`—training <1% of weights.",
        "Prompt Tuning with PEFT (`peft_prompt_tuning`): Learns continuous virtual prompt embeddings while keeping the entire base model frozen.",
        "Function Calling with xLAM (`function_calling_fine_tuning_llms_on_xlam`): Formats `Salesforce/xlam-function-calling-60k` using `process_xlam_sample()` (`<user>`, `<tools>`, `<calls>` + EOS) to teach Llama 3, Qwen2, or Mistral reliable JSON tool calls on 16–24 GB GPUs.",
        "Concurrent Multi-Config SFT (`RapidFire AI`): Evaluates parallel SFT configurations to identify optimal LoRA rank and learning rate schedules faster."
      ],
      codeSnippet: `from transformers import AutoModelForCausalLM, BitsAndBytesConfig
from peft import LoraConfig, get_peft_model, prepare_model_for_kbit_training

bnb_config = BitsAndBytesConfig(load_in_4bit=True, bnb_4bit_quant_type="nf4", bnb_4bit_use_double_quant=True)
model = AutoModelForCausalLM.from_pretrained("Qwen/Qwen2.5-7B-Instruct", quantization_config=bnb_config)
model = prepare_model_for_kbit_training(model)
model = get_peft_model(model, LoraConfig(r=16, lora_alpha=32, task_type="CAUSAL_LM"))`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.2 Synthetic Data & Dataset Curation (distilabel, Cleanlab, SetFit)
  // =========================================================================
  {
    id: "cb-5-2-synthetic-data",
    courseId: "ai-cookbook",
    chapterNumber: 5,
    unitCode: "5.2",
    unitTitle: "Synthetic Data & Curation (distilabel & Cleanlab)",
    hook: "No labeled preference data? Generate, judge, and clean it with open pipelines.",
    intuition: "Use distilabel for synthetic DPO pairs, Cleanlab for label errors, and SetFit for active learning.",
    builder: "Combine SelfInstructTask, UltraFeedback, and Argilla HITL, or Cleanlab active learning and Synthetic Data Kit.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Source Chunks", detail: "Extract PDFs (e.g. EU AI Act via Haystack)" },
        { label: "2. SelfInstruct", detail: "distilabel generates diverse domain prompts" },
        { label: "3. UltraFeedback", detail: "Generates & scores chosen vs rejected replies" },
        { label: "4. Curate & Clean", detail: "Argilla HITL + Cleanlab / LLM-judge filtering" },
      ],
    },
    reference: {
      hfTitle: "Synthetic Preference Datasets (distilabel), Cleanlab & Active Learning",
      hfUrl: "https://huggingface.co/learn/cookbook/en/generate_preference_dataset_distilabel",
      cardlets: [
        "Preference Data with `distilabel`: Connects HF Inference API / Endpoints to `SelfInstructTask` and `UltraFeedback` quality scoring to synthesize `(prompt, chosen, rejected)` datasets for DPO/ORPO/RLHF, then exports `.to_argilla()` for human review.",
        "Clean an Existing Preference Dataset: Applies LLM-as-a-Judge checks to prune noisy or contradictory preference pairs before alignment training.",
        "Cleanlab Issue Detection & Active Learning (`annotate_text_data_transformers_via_active_learning`): Finds mislabeled text examples automatically and prioritizes uncertain samples for human annotation.",
        "Zero-Shot Annotation with SetFit & Meta Synthetic Data Kit: Rapidly bootstraps text classifiers and documentation QA chatbots from raw corpora."
      ],
      codeSnippet: `# Conceptual distilabel -> Argilla preference pipeline
# 1. Haystack chunks EU AI Act PDF -> SelfInstructTask generates questions
# 2. Two LLMs generate candidate answers -> UltraFeedback scores quality
# 3. Push to Argilla UI for domain-expert verification:
dataset.to_argilla(name="eu-ai-act-preferences", api_url=ARGILLA_URL, api_key=ARGILLA_KEY)`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.3 Reasoning Post-Training with GRPO & vLLM in TRL
  // =========================================================================
  {
    id: "cb-5-3-grpo-reasoning",
    courseId: "ai-cookbook",
    chapterNumber: 5,
    unitCode: "5.3",
    unitTitle: "Reasoning Post-Training: GRPO & vLLM",
    hook: "Drop the critic network—let group-relative rewards teach DeepSeek-R1 style thinking.",
    intuition: "GRPO samples multiple completions per prompt and reinforces those outperforming the group average.",
    builder: "Pair GRPOTrainer with format_reward (<think>/<answer>) + math_verify accuracy_reward and vLLM (+75% speed).",
    stage: {
      kind: "compare-pair",
      leftTitle: "PPO (Actor + Critic)",
      leftSubtitle: "Needs a separate Value Model in VRAM · heavy memory overhead",
      rightTitle: "GRPO (Group Relative)",
      rightSubtitle: "Scores G completions per prompt · drops Value Model · uses vLLM",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "Post-Training LLMs for Reasoning with GRPO & vLLM in TRL",
      hfUrl: "https://huggingface.co/learn/cookbook/en/fine_tuning_llm_grpo_trl",
      cardlets: [
        "How GRPO Works: Introduced in DeepSeekMath and used in DeepSeek-R1; eliminates PPO's separate Value Model by sampling `num_generations` completions per prompt and computing group-normalized advantages.",
        "Verifiable Reward Functions (`AI-MO/NuminaMath-TIR`): (1) `format_reward` checks `<think>...</think> <answer>...</answer>` structure; (2) `accuracy_reward` verifies symbolic math equivalence via `math_verify` (`parse` + `verify`).",
        "Online Generation Bottleneck & vLLM (`grpo_vllm_online_training`): Enabling vLLM PagedAttention in `GRPOConfig` jumps throughput by ~75% (`0.04 -> 0.07 it/s` even on a single GPU).",
        "Two vLLM Modes: `colocate` shares a single GPU between TRL and vLLM (great for Colab); `server` dedicates separate GPUs to vLLM over HTTP for multi-GPU scaling; also see `TRL GRPO Reasoning with Advanced Reward` & `Scaling Test-Time Compute`."
      ],
      codeSnippet: `from trl import GRPOConfig, GRPOTrainer

training_args = GRPOConfig(
    output_dir="Qwen2-0.5B-GRPO",
    learning_rate=1e-5,
    num_generations=4,
    max_completion_length=256,
    use_vllm=True,          # ~75% faster online generation via PagedAttention
    vllm_mode="colocate",   # or "server" on multi-GPU
)
trainer = GRPOTrainer(model=model, reward_funcs=[format_reward, accuracy_reward], args=training_args, train_dataset=train_dataset)`,
      summaryOutput: "LoRA trainable: 540,672 params (0.11%) | vLLM colocate: +75% throughput",
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.4 Prompt Optimization with DSPy GEPA & Optuna HPO
  // =========================================================================
  {
    id: "cb-5-4-dspy-optuna",
    courseId: "ai-cookbook",
    chapterNumber: 5,
    unitCode: "5.4",
    unitTitle: "DSPy GEPA & Optuna Hyperparameter Search",
    hook: "Optimize prompts automatically using rich error feedback—no gradient updates required.",
    intuition: "DSPy GEPA pairs a fast Student LM with a Reflection LM rewriting prompts from failures.",
    builder: "Define metric_with_feedback returning textual rationales for GEPA, or run Optuna HPO over Transformers.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Student LM", detail: "Cheap fast model (95% calls) runs CoT" },
        { label: "2. Error Feedback", detail: "metric_with_feedback logs step-by-step diffs" },
        { label: "3. Reflection LM", detail: "Smart thinking model analyzes failure patterns" },
        { label: "4. Evolve Prompt", detail: "Tests updated instructions on val_set" },
      ],
    },
    reference: {
      hfTitle: "Optimizing Language Models with DSPy GEPA & Optuna HPO",
      hfUrl: "https://huggingface.co/learn/cookbook/en/dspy_gepa",
      cardlets: [
        "DSPy GEPA (Generalized Error-driven Prompt Augmentation): Outperforms blind scalar optimizers by returning rich textual failure explanations (`metric_with_feedback` returning `dspy.Prediction(score, feedback)`) to a Reflection LM.",
        "Asymmetric Two-Model Design: Uses a cheap, fast Student LM (`gpt-4.1-nano`) for ~90–95% of inference calls and an analytical Reflection LM (`qwen3-next-80b-a3b-thinking`) for ~16 reflection steps on `NuminaMath-1.5`.",
        "Why Textual Feedback Matters: Explaining *why* a math CoT failed (e.g., unit conversion or formatting errors) lets the Reflection LM write targeted prompt rules, boosting baseline `~52%` accuracy by +10–20 points.",
        "Optuna HPO (`Hyperparameter Optimization with Optuna and Transformers`): Automates learning rate, batch size, and weight decay sweeps cleanly via Hugging Face `Trainer.hyperparameter_search(backend='optuna')`."
      ],
      codeSnippet: `import dspy

class GenerateResponse(dspy.Signature):
    """Solve the problem and provide the answer in the correct format."""
    problem = dspy.InputField()
    answer = dspy.OutputField()

program = dspy.ChainOfThought(GenerateResponse)
# GEPA uses metric_with_feedback(example, pred) -> dspy.Prediction(score=0/1, feedback="...")`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.5 Unit 5 Quiz
  // =========================================================================
  {
    id: "cb-5-5-quiz",
    courseId: "ai-cookbook",
    chapterNumber: 5,
    unitCode: "5.5",
    unitTitle: "Unit 5 Fine-Tuning & Reasoning Quiz",
    hook: "Verify your QLoRA, distilabel, GRPO, vLLM, and DSPy GEPA skills.",
    intuition: "Check how NF4 quantization, verifiable rewards, and reflective prompt evolution work in practice.",
    builder: "Complete all 5 questions on Cookbook fine-tuning and reasoning recipes.",
    stage: {
      kind: "quiz-preview",
      question: "How does GRPO dramatically reduce GPU memory compared to standard PPO?",
      options: [
        { text: "It removes the separate Value/Critic network and normalizes rewards across a group of sampled completions", correct: true },
        { text: "It freezes every layer and trains only the tokenizer", correct: false },
        { text: "It discards all reward functions during training", correct: false },
      ],
      explanation: "GRPO estimates baselines directly from G completions sampled per prompt, eliminating the memory-heavy Critic model.",
    },
    reference: {
      hfTitle: "Unit 5 Checkpoint Quiz: Fine-Tuning, Synthetic Data & Reasoning",
      hfUrl: "https://huggingface.co/learn/cookbook/en/fine_tuning_llm_grpo_trl",
      cardlets: [
        "Tests QLoRA NF4 setup, xLAM tags, distilabel + Argilla, GRPO + vLLM modes, and DSPy GEPA two-model reflection."
      ],
      quizzes: [
        {
          id: "cb-u5-q1",
          question: "1. What extra step is required right after loading a 4-bit quantized BitsAndBytes model before wrapping it with get_peft_model()?",
          options: [
            { text: "Calling prepare_model_for_kbit_training(model)", correct: true },
            { text: "Converting all weights to float64", correct: false },
            { text: "Running DuckDB array_cosine_distance", correct: false },
          ],
          explanation: "prepare_model_for_kbit_training() casts layernorms and sets up gradient checkpointing compatibility for 4-bit QLoRA.",
        },
        {
          id: "cb-u5-q2",
          question: "2. In the distilabel preference dataset recipe, what two tasks synthesize instruction-preference pairs?",
          options: [
            { text: "SelfInstructTask (instructions) and UltraFeedback (quality scoring), optionally curated in Argilla", correct: true },
            { text: "ColPali and SegFormer", correct: false },
            { text: "DDPM and SpatialSoftmax", correct: false },
          ],
          explanation: "distilabel pairs SelfInstructTask generation with UltraFeedback AI critique and exports cleanly to Argilla.",
        },
        {
          id: "cb-u5-q3",
          question: "3. Which two reward functions guide DeepSeek-R1 style math reasoning in the TRL GRPO recipe?",
          options: [
            { text: "format_reward (<think>...</think><answer>...</answer>) and accuracy_reward (via math_verify)", correct: true },
            { text: "BLEU-1 and image IoU", correct: false },
            { text: "Only token length penalty", correct: false },
          ],
          explanation: "Combining format enforcement with symbolic math verification via math_verify teaches structured reasoning without human labels.",
        },
        {
          id: "cb-u5-q4",
          question: "4. When should you pick vllm_mode='colocate' vs 'server' in TRL GRPO online training?",
          options: [
            { text: "colocate shares one GPU (e.g., Colab); server runs vLLM on dedicated GPUs over HTTP for multi-GPU setups", correct: true },
            { text: "colocate only runs on CPU and server only runs on mobile phones", correct: false },
            { text: "server disables vLLM completely", correct: false },
          ],
          explanation: "colocate maximizes single-GPU memory sharing while server scales generation and gradient updates across separate GPUs.",
        },
        {
          id: "cb-u5-q5",
          question: "5. Why does DSPy GEPA use both a Student LM and a Reflection LM?",
          options: [
            { text: "A cheap fast Student handles 90–95% of inference while a stronger Reflection LM analyzes textual error feedback to rewrite prompts", correct: true },
            { text: "Because DSPy requires two GPUs to tokenize numbers", correct: false },
            { text: "To train two competing GAN discriminators", correct: false },
          ],
          explanation: "This asymmetric architecture keeps optimization cost low while leveraging deep reasoning for error analysis.",
        },
      ],
    },
  },
];
