import type { LearningCard } from "../../../types/curriculum";

export const AUDIO_UNIT_01_CARDS: LearningCard[] = [
  // =========================================================================
  // 1.1 Course Overview & Digital Audio Fundamentals
  // =========================================================================
  {
    id: "audio-1-1-audio-data",
    courseId: "audio-course",
    chapterNumber: 1,
    unitCode: "1.1",
    unitTitle: "Digital Audio: Sampling Rate & Bit Depth",
    hook: "How does a continuous sound wave become a 1D array of numbers?",
    intuition: "Microphones sample air pressure thousands of times per second and round each value.",
    builder: "Sampling rate (Hz) sets Nyquist limit (SR/2); bit depth sets amplitude precision (float [-1, 1]).",
    stage: {
      kind: "compare-pair",
      leftTitle: "Sampling Rate (Time Axis)",
      leftSubtitle: "16 kHz speech · 44.1 kHz CD · Nyquist = SR / 2",
      rightTitle: "Bit Depth & Decibels (Amplitude)",
      rightSubtitle: "16-bit int (65k steps) · 32-bit float [-1.0, 1.0] · -6 dB = half",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "1.1 Welcome & Introduction to Audio Data",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter1/audio_data",
      cardlets: [
        "Continuous sound waves are digitized by an Analog-to-Digital Converter (ADC) into discrete arrays stored as `.wav`, `.flac` (lossless), or `.mp3` (lossy).",
        "Sampling rate (measured in Hz) counts samples per second. The Nyquist limit (half the sampling rate) is the highest capturable frequency: 16 kHz covers human speech (< 8 kHz), while CD audio uses 44.1 kHz.",
        "Always match your dataset's sampling rate to the pretrained model's rate (e.g., 16 kHz for Whisper/Wav2Vec2)—5s at 16 kHz is 80,000 samples vs 40,000 at 8 kHz.",
        "Bit depth (16-bit = 65,536 levels, 24-bit = 16.7M, 32-bit float in `[-1.0, 1.0]`) controls quantization noise; digital amplitude in dB uses `0 dB` as max loudness (`-6 dB` halves amplitude).",
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.2 Waveforms, Frequency Spectra & Mel Spectrograms
  // =========================================================================
  {
    id: "audio-1-2-spectrograms",
    courseId: "audio-course",
    chapterNumber: 1,
    unitCode: "1.2",
    unitTitle: "Waveforms, FFT & Mel Spectrograms",
    hook: "See sound in time, frequency, and human-tuned Mel bands.",
    intuition: "Waveforms track loudness over time; spectrograms stack short snapshots of frequency energy.",
    builder: "librosa computes waveforms, rfft spectra, STFT spectrograms, and perceptual log-Mel spectrograms.",
    stage: {
      kind: "task-picker",
      prompt: "Tap an audio representation to inspect what it reveals:",
      items: [
        { label: "Waveform", output: "Time-domain amplitude [-1, 1] via librosa.display.waveshow" },
        { label: "Spectrum (DFT)", output: "Frequency peaks via np.fft.rfft & amplitude_to_db" },
        { label: "STFT Spectrogram", output: "2048-sample windows stacked -> time × Hz × dB" },
        { label: "Mel Spectrogram", output: "Perceptual Mel filterbank (40–128 bins) + power_to_db" },
      ],
    },
    reference: {
      hfTitle: "1.2 Waveforms, Frequency Spectrum, STFT & Mel Spectrograms",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter1/audio_data",
      cardlets: [
        "Waveforms plot amplitude vs time (`librosa.display.waveshow`); DFT (`np.fft.rfft`) reveals frequencies at one slice, showing harmonic peaks (e.g., 620 Hz E-flat on `trumpet`).",
        "STFT (`librosa.stft`, default 2048 samples/window) stacks sliding spectra into a 2D time-frequency spectrogram. Reversing STFT requires phase; ML models only predict amplitude so neural vocoders (e.g., HiFi-GAN) or Griffin-Lim reconstruct phase.",
        "Mel spectrograms warp Hz onto the perceptual Mel scale (`n_mels=80` or `128`) and convert power to decibels (`librosa.power_to_db`), matching human logarithmic hearing.",
        "Watch Mel scale conventions (`htk` vs `slaney`, `log` vs `dB`) so preprocessing matches what your model expects.",
      ],
      codeSnippet: `import librosa
import librosa.display
import numpy as np

array, sr = librosa.load(librosa.ex("trumpet"))
# 1. STFT Spectrogram
D = librosa.stft(array)
S_db = librosa.amplitude_to_db(np.abs(D), ref=np.max)

# 2. Log-Mel Spectrogram
S = librosa.feature.melspectrogram(y=array, sr=sr, n_mels=128, fmax=8000)
S_mel_db = librosa.power_to_db(S, ref=np.max)`,
      summaryOutput: "Loaded 'trumpet' waveform [-1, 1] -> STFT & 128-bin Mel spectrogram",
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.3 Loading & Preprocessing Audio Datasets
  // =========================================================================
  {
    id: "audio-1-3-preprocessing",
    courseId: "audio-course",
    chapterNumber: 1,
    unitCode: "1.3",
    unitTitle: "Resampling, Filtering & Feature Extractors",
    hook: "Prepare any Hub audio dataset for Whisper in three clean steps.",
    intuition: "Resample audio properly, filter overly long clips, and extract model-ready spectrogram features.",
    builder: "cast_column(Audio(16_000)) resamples on the fly; WhisperFeatureExtractor pads to 30s log-Mel.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Resample", detail: "cast_column('audio', Audio(16_000))" },
        { label: "2. Filter", detail: "Keep clips < 20s (654 -> 624 rows)" },
        { label: "3. FeatureExtractor", detail: "Pad/truncate 30s -> log-Mel input_features" },
      ],
    },
    reference: {
      hfTitle: "1.3 Load, Explore & Preprocess an Audio Dataset",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter1/preprocessing",
      cardlets: [
        "`minds.cast_column('audio', Audio(sampling_rate=16_000))` lazily resamples 8 kHz MINDS-14 clips to 16 kHz on access. Never downsample by dropping every other sample—that causes aliasing distortion.",
        "`minds.filter(is_audio_length_in_range, input_columns=['duration'])` trims clips over 20s (654 -> 624 examples) to prevent GPU OOM errors.",
        "`WhisperFeatureExtractor.from_pretrained('openai/whisper-small')` pads/truncates every clip to 30s and converts waveforms into `(80, 3000)` log-Mel spectrograms (Whisper needs no attention mask).",
        "`AutoProcessor.from_pretrained(...)` bundles both the audio feature extractor and text tokenizer for multimodal speech tasks.",
      ],
      codeSnippet: `from datasets import load_dataset, Audio
from transformers import WhisperFeatureExtractor, AutoProcessor

minds = load_dataset("PolyAI/minds14", name="en-AU", split="train")
minds = minds.cast_column("audio", Audio(sampling_rate=16_000))

feature_extractor = WhisperFeatureExtractor.from_pretrained("openai/whisper-small")
def prepare_dataset(example):
    audio = example["audio"]
    return feature_extractor(audio["array"], sampling_rate=audio["sampling_rate"], padding=True)

minds = minds.map(prepare_dataset)
processor = AutoProcessor.from_pretrained("openai/whisper-small")`,
      summaryOutput: "MINDS-14 resampled 8->16 kHz, filtered to 624 rows, mapped to log-Mel input_features",
      rawOutput: `Dataset({features: ["path", "audio", "transcription", "intent_class", "input_features"], num_rows: 624})`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.4 Streaming Audio Datasets & Official Unit 1 Quiz (7 Qs)
  // =========================================================================
  {
    id: "audio-1-4-streaming-quiz",
    courseId: "audio-course",
    chapterNumber: 1,
    unitCode: "1.4",
    unitTitle: "Streaming Audio & Unit 1 Quiz (7 Qs)",
    hook: "Stream 1TB speech corpora immediately without filling your hard drive.",
    intuition: "Streaming loads one audio example at a time instead of downloading everything upfront.",
    builder: "load_dataset(..., streaming=True) returns an IterableDataset with take(n) and next(iter()).",
    stage: {
      kind: "quiz-preview",
      question: "How should you downsample a 32 kHz custom dataset to 16 kHz for a speech model?",
      options: [
        { text: "Use the Audio module from 🤗 Datasets (cast_column) to resample safely", correct: true },
        { text: "Throw away every other sample by slicing [::2]", correct: false },
        { text: "Use 32 kHz as-is; models automatically ignore sample rate", correct: false },
      ],
      explanation: "Naive decimation causes aliasing; Datasets' Audio module applies proper anti-aliasing resampling filters.",
    },
    reference: {
      hfTitle: "1.4 Streaming Audio Data & Official Unit 1 Quiz (All 7 Questions)",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter1/quiz",
      cardlets: [
        "1 minute of uncompressed CD audio (44.1 kHz, 16-bit) takes >5 MB; `speechcolab/gigaspeech` `xl` (10,000 hrs) exceeds 1 TB.",
        "Setting `streaming=True` unlocks zero-disk usage, instant start on the first example, and fast multi-dataset evaluation; trade-off is no local disk cache across epochs.",
        "With streaming, index with `next(iter(ds['train']))` or `.take(2)` instead of `ds['train'][0]`.",
        "All 7 official Unit 1 quiz questions from Hugging Face Audio Course are included in the Quiz tab.",
      ],
      codeSnippet: `from datasets import load_dataset

gigaspeech = load_dataset("speechcolab/gigaspeech", "xs", streaming=True)
first_example = next(iter(gigaspeech["train"]))
first_two = list(gigaspeech["train"].take(2))`,
      summaryOutput: "Streams GigaSpeech xs (13 GB) instantly without downloading to disk",
      quizzes: [
        {
          id: "audio-u1-q1",
          question: "1. What units is the sampling rate measured in?",
          options: [
            { text: "dB", correct: false },
            { text: "Hz", correct: true },
            { text: "bit", correct: false },
          ],
          explanation: "Sampling rate is measured in Hertz (Hz), samples captured per second.",
        },
        {
          id: "audio-u1-q2",
          question: "2. When streaming a large audio dataset, how soon can you start using it?",
          options: [
            { text: "As soon as the full dataset is downloaded.", correct: false },
            { text: "As soon as the first 16 examples are downloaded.", correct: false },
            { text: "As soon as the first example is downloaded.", correct: true },
          ],
          explanation: "Streaming fetches and preprocesses examples lazily one-by-one, starting immediately with example #1.",
        },
        {
          id: "audio-u1-q3",
          question: "3. What is a spectrogram?",
          options: [
            { text: "A device used to digitize audio captured by a microphone.", correct: false },
            { text: "A plot that shows how the amplitude of an audio signal changes over time (time domain).", correct: false },
            { text: "A visual representation of the frequency spectrum of a signal as it varies with time.", correct: true },
          ],
          explanation: "A spectrogram stacks STFT spectra over time to display time, frequency, and amplitude together.",
        },
        {
          id: "audio-u1-q4",
          question: "4. What is the easiest way to convert raw audio data into log-mel spectrogram expected by Whisper?",
          codeContext: `A. librosa.feature.melspectrogram(audio["array"])
B. feature_extractor = WhisperFeatureExtractor.from_pretrained("openai/whisper-small"); feature_extractor(audio["array"])
C. dataset.feature(audio["array"], model="whisper")`,
          options: [
            { text: "A", correct: false },
            { text: "B", correct: true },
            { text: "C", correct: false },
          ],
          explanation: "WhisperFeatureExtractor automatically pads/truncates to 30s and computes the exact log-mel bins Whisper expects.",
        },
        {
          id: "audio-u1-q5",
          question: "5. How do you load a dataset from 🤗 Hub?",
          options: [
            { text: "from datasets import load_dataset; dataset = load_dataset(DATASET_NAME_ON_HUB)", correct: true },
            { text: "import librosa; dataset = librosa.load(PATH_TO_DATASET)", correct: false },
            { text: "from transformers import load_dataset; dataset = load_dataset(DATASET_NAME_ON_HUB)", correct: false },
          ],
          explanation: "load_dataset lives in the `datasets` library.",
        },
        {
          id: "audio-u1-q6",
          question: "6. Your custom dataset has 32 kHz audio, and your ASR model expects 16 kHz. What should you do?",
          options: [
            { text: "Use the examples as is; the model will generalize.", correct: false },
            { text: "Use the Audio module from the 🤗 Datasets library to downsample the examples.", correct: true },
            { text: "Downsample by a factor 2x by throwing away every other sample.", correct: false },
          ],
          explanation: "Throwing away samples introduces aliasing artifacts; Datasets' Audio(sampling_rate=16_000) resamples cleanly.",
        },
        {
          id: "audio-u1-q7",
          question: "7. How can you convert a spectrogram generated by a machine learning model into a waveform?",
          options: [
            { text: "Use a neural network called a vocoder to reconstruct a waveform from the spectrogram.", correct: true },
            { text: "Use the inverse STFT directly on the generated spectrogram.", correct: false },
            { text: "You can't convert a generated spectrogram into a waveform.", correct: false },
          ],
          explanation: "Generated spectrograms lack phase information, so a vocoder (like HiFi-GAN) estimates phase and synthesizes the waveform.",
        },
      ],
    },
  },
];
