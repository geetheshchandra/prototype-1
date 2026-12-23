import type { LearningCard } from "../../../types/curriculum";

export const AUDIO_UNIT_05_CARDS: LearningCard[] = [
  // =========================================================================
  // 5.1 Pretrained ASR: Wav2Vec2 CTC vs Whisper Seq2Seq & Long-Form Chunking
  // =========================================================================
  {
    id: "audio-5-1-asr-models",
    courseId: "audio-course",
    chapterNumber: 5,
    unitCode: "5.1",
    unitTitle: "Wav2Vec2 vs Whisper & Long-Form Audio",
    hook: "Why did Whisper replace CTC models across 96 spoken languages?",
    intuition: "Whisper trains on 680k hours of labeled speech to add punctuation, casing, and real spelling.",
    builder: "Use task='transcribe'|'translate', chunk_length_s=30, batch_size=8, and return_timestamps=True.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Wav2Vec2 (CTC Acoustic-Only)",
      leftSubtitle: "'CHRISTMAUS AND ROSE BEEF' · no casing or punctuation",
      rightTitle: "Whisper (Seq2Seq 680k hrs)",
      rightSubtitle: "'Christmas and roast beef...' · 96 langs + timestamps",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "5.1 Pre-trained Models for Automatic Speech Recognition",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter5/asr_models",
      cardlets: [
        "Acoustic-only CTC (`facebook/wav2vec2-base-100h`) lacks a strong language decoder, yielding phonetic errors (`CHRISTMAUS`, `ROSE`, `SIMALYIS`) without casing or punctuation.",
        "Whisper (`tiny` 39M -> `large` 1550M) was trained on 680,000 hours of labeled speech (117k hrs non-English), predicting cased, punctuated text across 96 languages and translating X -> English (`generate_kwargs={'task': 'translate'}`).",
        "Because Whisper natively processes 30s windows, passing `chunk_length_s=30, batch_size=8` enables stateless parallel long-form transcription (5+ min in ~3.4s on V100), and `return_timestamps=True` emits `(start, end)` segment bounds.",
      ],
      codeSnippet: `from transformers import pipeline
import torch

device = "cuda:0" if torch.cuda.is_available() else "cpu"
pipe = pipeline("automatic-speech-recognition", model="openai/whisper-base", device=device)

# Long-form multilingual transcription with timestamps
result = pipe(
    long_audio,
    max_new_tokens=256,
    generate_kwargs={"task": "transcribe"},
    chunk_length_s=30,
    batch_size=8,
    return_timestamps=True,
)["chunks"]`,
      summaryOutput: "Wav2Vec2: 'CHRISTMAUS' | Whisper: 'Christmas and roast beef...' + timestamps",
      rawOutput: `[{'timestamp': (0.0, 26.4), 'text': ' Entonces te deleitarás en Jehová...'},
 {'timestamp': (26.4, 32.48), 'text': ' mas Jehová cargó en él el pecado...'}]`,
      table: {
        headers: ["Size", "Params", "VRAM (GB)", "Rel Speed", "Multilingual"],
        rows: [
          ["tiny", "39 M", "1.4", "32x", "Yes (also .en)"],
          ["base", "74 M", "1.5", "16x", "Yes (also .en)"],
          ["small", "244 M", "2.3", "6x", "Yes (also .en)"],
          ["medium", "769 M", "4.2", "2x", "Yes (also .en)"],
          ["large", "1550 M", "7.5", "1x", "Multilingual only"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.2 Evaluation & Metrics for ASR (WER, CER, RTFx, Normalisation)
  // =========================================================================
  {
    id: "audio-5-2-asr-evaluation",
    courseId: "audio-course",
    chapterNumber: 5,
    unitCode: "5.2",
    unitTitle: "ASR Metrics: WER, CER, RTFx & Normalisation",
    hook: "How can Word Error Rate exceed 100%—and why normalize text?",
    intuition: "WER counts word edits divided by reference length; normalizing ignores punctuation quirks.",
    builder: "WER=(S+I+D)/N via evaluate.load('wer'); RTFx=duration/time; BasicTextNormalizer drops case.",
    stage: {
      kind: "task-picker",
      prompt: "Tap an ASR evaluation metric to inspect its formula and use case:",
      items: [
        { label: "WER = (S+I+D)/N", output: "De facto word metric; can exceed 100% if insertions I > N" },
        { label: "CER (Characters)", output: "Rewards partial spelling; essential for Mandarin/Japanese" },
        { label: "RTFx (Speed)", output: "Audio Duration / Processing Time (>1.0 = faster than real-time)" },
        { label: "Normalisation", output: "Train orthographic; evaluate with BasicTextNormalizer" },
      ],
    },
    reference: {
      hfTitle: "5.2 Evaluation Metrics for ASR (WER, CER, RTFx & Normalisation)",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter5/evaluation",
      cardlets: [
        "WER measures Substitutions (S), Insertions (I), and Deletions (D) over reference word count `N`: `WER = (S + I + D) / N`. Lower is better, and because `I` is unbounded, WER can exceed 1.0 (100%).",
        "CER operates per character (useful for languages without spaces like Mandarin/Japanese). RTFx (`Audio Duration / Processing Time`) measures speed (`>1.0` means faster than real-time).",
        "Best practice: train on orthographic text (with casing & punctuation), then evaluate both orthographic WER (`wer_ortho`) and normalized WER via `BasicTextNormalizer`.",
        "Evaluating `openai/whisper-small` on Common Voice 13 Dhivehi (`dv`) via `KeyDataset` gives a baseline of `167.3%` orthographic WER (`125.7%` normalized) before fine-tuning.",
      ],
      codeSnippet: `from evaluate import load
from transformers.models.whisper.english_normalizer import BasicTextNormalizer

wer_metric = load("wer")
normalizer = BasicTextNormalizer()

reference = "the cat sat on the mat"
prediction = "the cat sit on the"
print("Raw WER:", wer_metric.compute(references=[reference], predictions=[prediction]))
print("Norm:", normalizer("Christmas, roast beef!"))`,
      summaryOutput: "Raw WER: 0.333 (1 sub + 1 del / 6 words) | Whisper LibriSpeech norm WER: 6.25%",
      rawOutput: `0.3333333333333333
'christmas roast beef'`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.3 Fine-Tuning Whisper with Seq2SeqTrainer (+ Unit 5 Quiz)
  // =========================================================================
  {
    id: "audio-5-3-finetuning-whisper",
    courseId: "audio-course",
    chapterNumber: 5,
    unitCode: "5.3",
    unitTitle: "Fine-Tuning Whisper & Unit 5 Quiz",
    hook: "Teach Whisper an unseen low-resource language in just 7 hours of audio.",
    intuition: "Map to a linguistically close Whisper language, mask padding with -100, and train Seq2SeqTrainer.",
    builder: "WhisperProcessor(language='sinhalese') + DataCollatorSpeechSeq2SeqWithPadding(-100) + Seq2SeqTrainer.",
    stage: {
      kind: "quiz-preview",
      question: "Why does DataCollatorSpeechSeq2SeqWithPadding replace label padding tokens with -100?",
      options: [
        { text: "So PyTorch cross-entropy loss ignores padded label positions during training", correct: true },
        { text: "To downsample 48 kHz audio to 16 kHz automatically", correct: false },
        { text: "To convert Whisper into a CTC encoder-only model", correct: false },
      ],
      explanation: "PyTorch's CrossEntropyLoss uses ignore_index=-100 by default so padding tokens never distort gradients.",
    },
    reference: {
      hfTitle: "5.3 How to Fine-Tune an ASR System with Seq2SeqTrainer",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter5/fine-tuning",
      cardlets: [
        "When fine-tuning on an unsupported language like Dhivehi (`dv` in `mozilla-foundation/common_voice_13_0`), initialize `WhisperProcessor` with a closely related supported language (`language='sinhalese', task='transcribe'`).",
        "Resample 48 kHz Common Voice audio to 16 kHz with `cast_column`, filter clips >30s, and use `DataCollatorSpeechSeq2SeqWithPadding` to pad `input_features` separately from `labels` (replacing pad tokens with `-100` and trimming BOS).",
        "In `compute_metrics`, replace `-100` back with `pad_token_id` before decoding predictions and labels to compute normalized WER.",
        "Unit 5 Hands-on Exercise: fine-tune `openai/whisper-tiny` on `PolyAI/minds14` (`en-US`, first 450 rows train) and report fractional `wer` / `wer_ortho` (e.g., `0.42`).",
      ],
      codeSnippet: `from transformers import WhisperProcessor, WhisperForConditionalGeneration, Seq2SeqTrainer, Seq2SeqTrainingArguments

processor = WhisperProcessor.from_pretrained("openai/whisper-small", language="sinhalese", task="transcribe")
common_voice = common_voice.cast_column("audio", Audio(sampling_rate=16_000))

# In DataCollator: pad labels and mask padding with -100
labels = labels_batch["input_ids"].masked_fill(labels_batch.attention_mask.ne(1), -100)
if (labels[:, 0] == processor.tokenizer.bos_token_id).all().cpu().item():
    labels = labels[:, 1:]`,
      summaryOutput: "Fine-tunes Whisper on 7 hrs Dhivehi Common Voice 13 using 16GB T4 GPU",
      quizzes: [
        {
          id: "audio-u5-q1",
          question: "1. What causes a Word Error Rate (WER) greater than 100% (1.0)?",
          options: [
            { text: "The model predicted many extra insertion errors (S + I + D > N reference words)", correct: true },
            { text: "The audio was sampled at 48 kHz instead of 16 kHz", correct: false },
            { text: "WER is capped at 100%, so values above 100% are impossible", correct: false },
          ],
          explanation: "WER = (S + I + D) / N has no upper bound because insertions I can exceed reference length N.",
        },
        {
          id: "audio-u5-q2",
          question: "2. What does RTFx = 10 mean for an ASR deployment?",
          options: [
            { text: "The system transcribes audio 10× faster than real-time (100s audio in 10s)", correct: true },
            { text: "The Word Error Rate is 10%", correct: false },
            { text: "The audio must be chunked into 10-second clips", correct: false },
          ],
          explanation: "Inverse Real-Time Factor RTFx = Audio Duration / Processing Time; >1.0 means faster than real-time.",
        },
        {
          id: "audio-u5-q3",
          question: "3. Why does Whisper's long-form chunking (chunk_length_s=30, batch_size=8) run so quickly?",
          options: [
            { text: "Chunks are stateless and can be batched in parallel, then stitched at overlapping boundaries", correct: true },
            { text: "It skips decoding every odd 30-second chunk", correct: false },
            { text: "It removes the decoder and runs CTC instead", correct: false },
          ],
          explanation: "Stateless chunking lets the GPU transcribe multiple 30s windows concurrently in a single batch.",
        },
      ],
    },
  },
];
