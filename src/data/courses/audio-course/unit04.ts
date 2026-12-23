import type { LearningCard } from "../../../types/curriculum";

export const AUDIO_UNIT_04_CARDS: LearningCard[] = [
  // =========================================================================
  // 4.1 Pretrained Models & Datasets for Audio Classification
  // =========================================================================
  {
    id: "audio-4-1-classification-models",
    courseId: "audio-course",
    chapterNumber: 4,
    unitCode: "4.1",
    unitTitle: "Keyword Spotting, LID & Zero-Shot CLAP",
    hook: "One task string covers wake words, 102 languages, and barking dogs.",
    intuition: "Pick a pretrained audio classifier—or let CLAP match sound directly to text labels.",
    builder: "AST handles Speech Commands; Whisper LID handles 102 FLEURS languages; CLAP enables zero-shot classification.",
    stage: {
      kind: "task-picker",
      prompt: "Tap an audio classification family to inspect its Hub model & dataset:",
      items: [
        { label: "Keyword Spotting", output: "speech_commands + MIT/ast-finetuned-speech-commands-v2" },
        { label: "Language ID (102 langs)", output: "google/fleurs + whisper-medium-fleurs-lang-id" },
        { label: "Zero-Shot (CLAP)", output: "ashraq/esc50 + laion/clap-htsat-unfused (99.97% dog)" },
        { label: "Why Encoder-Only?", output: "Mean-pools hidden states -> fast single label prediction" },
      ],
    },
    reference: {
      hfTitle: "4.1 Pretrained Models & Datasets for Audio Classification",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter4/classification_models",
      cardlets: [
        "Encoder-only audio transformers dominate classification: they mean-pool sequence hidden states and project to class logits, avoiding slow autoregressive decoding.",
        "Keyword Spotting (`speech_commands`, 15 command words + silence + unknown) uses tiny low-power models (`MIT/ast-finetuned-speech-commands-v2`) as always-on wake-word detectors before triggering larger ASR models.",
        "Language Identification (`google/fleurs`, 102 languages) routes incoming speech to the right language-specific ASR model (`sanchit-gandhi/whisper-medium-fleurs-lang-id`).",
        "Zero-shot classification (`laion/clap-htsat-unfused`) scores similarity between an audio clip and arbitrary `candidate_labels` text prompts (best for environmental sounds like ESC-50 rather than spoken language ID).",
      ],
      codeSnippet: `from datasets import load_dataset
from transformers import pipeline

dataset = load_dataset("ashraq/esc50", split="train", streaming=True)
audio_sample = next(iter(dataset))["audio"]["array"]

classifier = pipeline(
    task="zero-shot-audio-classification",
    model="laion/clap-htsat-unfused",
)
classifier(audio_sample, candidate_labels=["Sound of a dog", "Sound of vacuum cleaner"])`,
      summaryOutput: "Sound of a dog (0.9997) vs Sound of vacuum cleaner (0.0003)",
      rawOutput: `[{'score': 0.9997242093086243, 'label': 'Sound of a dog'},
 {'score': 0.0002758323971647769, 'label': 'Sound of vacuum cleaner'}]`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.2 Fine-Tuning DistilHuBERT on GTZAN
  // =========================================================================
  {
    id: "audio-4-2-finetuning-gtzan",
    courseId: "audio-course",
    chapterNumber: 4,
    unitCode: "4.2",
    unitTitle: "Fine-Tuning DistilHuBERT on GTZAN",
    hook: "Fine-tune a fast distilled HuBERT to classify 10 music genres.",
    intuition: "Normalize waveforms to zero mean and unit variance, then train a classification head.",
    builder: "AutoFeatureExtractor('ntu-spml/distilhubert') + AutoModelForAudioClassification + Trainer hit 83% accuracy.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. marsyas/gtzan", detail: "999 songs · 90/10 split · cast 16 kHz" },
        { label: "2. FeatureExtractor", detail: "Mean ~0, Var=1.0 · max 30s truncation" },
        { label: "3. Trainer (10 epochs)", detail: "83% eval accuracy (target >=87% in lab)" },
      ],
    },
    reference: {
      hfTitle: "4.2 Fine-Tuning DistilHuBERT for Music Genre Classification",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter4/fine-tuning",
      cardlets: [
        "`marsyas/gtzan` contains 999 30-second clips across 10 music genres (1 corrupted track removed) sampled at 22,050 Hz—resample to 16,000 Hz via `cast_column`.",
        "`ntu-spml/distilhubert` is ~73% faster than full HuBERT while retaining most accuracy. `AutoFeatureExtractor(..., do_normalize=True, return_attention_mask=True)` rescales each waveform from variance `0.049` to mean `~0`, variance `1.0`.",
        "Rename `'genre'` to `'label'` for `Trainer`, pass `id2label`/`label2id` into `AutoModelForAudioClassification.from_pretrained`, and evaluate with `evaluate.load('accuracy')`.",
        "10 epochs reach 83% test accuracy (`sanchit-gandhi/distilhubert-finetuned-gtzan`); the Unit 4 certificate exercise challenges you to reach >=87%.",
      ],
      codeSnippet: `from datasets import load_dataset, Audio
from transformers import AutoFeatureExtractor, AutoModelForAudioClassification, TrainingArguments, Trainer

gtzan = load_dataset("marsyas/gtzan", "all")["train"].train_test_split(seed=42, test_size=0.1)
model_id = "ntu-spml/distilhubert"
fe = AutoFeatureExtractor.from_pretrained(model_id, do_normalize=True, return_attention_mask=True)
gtzan = gtzan.cast_column("audio", Audio(sampling_rate=fe.sampling_rate))

model = AutoModelForAudioClassification.from_pretrained(
    model_id, num_labels=len(id2label), label2id=label2id, id2label=id2label
)
args = TrainingArguments("distilhubert-finetuned-gtzan", eval_strategy="epoch", learning_rate=5e-5, num_train_epochs=10, fp16=True)
trainer = Trainer(model, args, train_dataset=gtzan_encoded["train"], eval_dataset=gtzan_encoded["test"], tokenizer=fe, compute_metrics=compute_metrics)
trainer.train()`,
      summaryOutput: "Epoch 1: 44% acc -> Epoch 6/9: 83% accuracy (val loss 0.5355)",
      rawOutput: `Epoch 1.0 | Val Loss: 1.8011 | Accuracy: 0.44
Epoch 6.0 | Val Loss: 0.5411 | Accuracy: 0.83
Epoch 9.0 | Val Loss: 0.5355 | Accuracy: 0.83`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.3 Building a Gradio Music Classifier Demo (+ Unit 4 Quiz)
  // =========================================================================
  {
    id: "audio-4-3-gradio-demo",
    courseId: "audio-course",
    chapterNumber: 4,
    unitCode: "4.3",
    unitTitle: "Gradio Music Demo & Unit 4 Quiz",
    hook: "Ship your fine-tuned GTZAN classifier as an interactive Space in minutes.",
    intuition: "Wrap your Hub checkpoint in pipeline() and wire microphone or upload audio to Gradio.",
    builder: "pipeline('audio-classification', model=...) + gr.Interface(gr.Audio, gr.Label) + push_to_hub.",
    stage: {
      kind: "quiz-preview",
      question: "Why does AutoFeatureExtractor normalize raw waveforms to zero mean and unit variance before DistilHuBERT?",
      options: [
        { text: "To stabilize activations and gradients across recordings with different loudness/dynamic ranges", correct: true },
        { text: "To convert 1D waveforms into 2D RGB PNG images", correct: false },
        { text: "To encrypt the audio file before uploading to the Hub", correct: false },
      ],
      explanation: "Feature scaling ensures quiet and loud recordings produce consistent activation scales during fine-tuning.",
    },
    reference: {
      hfTitle: "4.3 Build a Demo with Gradio & Unit 4 Checkpoint",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter4/demo",
      cardlets: [
        "Calling `trainer.push_to_hub(**kwargs)` with `dataset_tags`, `tasks: 'audio-classification'`, and `finetuned_from` populates the model card and leaderboard metadata automatically.",
        "Once on the Hub, your custom classifier drops straight into `pipeline('audio-classification', model='your-username/distilhubert-finetuned-gtzan')`.",
        "A Gradio `gr.Interface` with `gr.Audio(type='filepath')` and `gr.Label()` lets anyone test songs on Hugging Face Spaces.",
      ],
      codeSnippet: `import gradio as gr
from transformers import pipeline

pipe = pipeline("audio-classification", model="sanchit-gandhi/distilhubert-finetuned-gtzan")

def classify_audio(filepath):
    preds = pipe(filepath)
    return {p["label"]: p["score"] for p in preds}

gr.Interface(fn=classify_audio, inputs=gr.Audio(type="filepath"), outputs=gr.Label()).launch()`,
      summaryOutput: "Interactive Gradio demo classifying uploaded songs into 10 GTZAN genres",
      quizzes: [
        {
          id: "audio-u4-q1",
          question: "1. Why can't CLAP zero-shot classification reliably replace a dedicated Language ID (LID) model?",
          options: [
            { text: "CLAP was pretrained on generic audio/environmental sounds, not fine-grained speech language distinctions", correct: true },
            { text: "CLAP only accepts 3-channel RGB images", correct: false },
            { text: "CLAP cannot accept more than 1 candidate label", correct: false },
          ],
          explanation: "CLAP knows both clips are speech, but dedicated LID models (like Whisper on FLEURS) distinguish 102 spoken languages.",
        },
        {
          id: "audio-u4-q2",
          question: "2. Why did we rename the 'genre' column to 'label' in gtzan_encoded before calling Trainer?",
          options: [
            { text: "Hugging Face Trainer expects target class IDs in a column named 'label' (or 'labels')", correct: true },
            { text: "Trainer deletes any string column not named 'label'", correct: false },
            { text: "DistilHuBERT only accepts binary genres", correct: false },
          ],
          explanation: "AutoModelForAudioClassification's forward() expects the ground-truth targets under the `labels`/`label` key.",
        },
        {
          id: "audio-u4-q3",
          question: "3. What does attention_mask indicate when DistilHuBERT batches audio clips of varying lengths?",
          options: [
            { text: "Which timesteps are real audio (1) versus zero-padded filler (0)", correct: true },
            { text: "Which music genre has the highest probability", correct: false },
            { text: "The sampling rate in Hz of each clip", correct: false },
          ],
          explanation: "attention_mask tells self-attention layers which padded positions to ignore.",
        },
      ],
    },
  },
];
