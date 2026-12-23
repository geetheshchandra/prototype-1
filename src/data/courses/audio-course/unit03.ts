import type { LearningCard } from "../../../types/curriculum";

export const AUDIO_UNIT_03_CARDS: LearningCard[] = [
  // =========================================================================
  // 3.1 Audio Inputs & Outputs in Transformer Architectures
  // =========================================================================
  {
    id: "audio-3-1-audio-transformers",
    courseId: "audio-course",
    chapterNumber: 3,
    unitCode: "3.1",
    unitTitle: "Audio Inputs & Outputs in Transformers",
    hook: "How do Transformers eat waveforms or spectrograms and emit speech?",
    intuition: "A small front-end CNN turns sound into embeddings; the Transformer backbone works as usual.",
    builder: "Wav2Vec2 embeds normalized waveforms (25ms/20ms); Whisper embeds (80, 3000) log-Mel; TTS uses a vocoder.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Waveform Input (Wav2Vec2 / HuBERT)",
      leftSubtitle: "Zero-mean unit-var -> CNN feature encoder (512-d / 20ms)",
      rightTitle: "Spectrogram Input (Whisper)",
      rightSubtitle: "30s audio -> (80, 3000) log-Mel -> compact CNN embeddings",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "3.1 Transformer Architectures for Audio: Inputs & Outputs",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter3/introduction",
      cardlets: [
        "Audio Transformers keep the standard encoder/decoder attention backbone and swap only the front-end embedder and back-end prediction head.",
        "Waveform front-ends (Wav2Vec2, HuBERT) normalize raw audio to zero mean & unit variance and subsample via a CNN feature encoder; 30s at 16 kHz = 480,000 samples.",
        "Spectrogram front-ends (Whisper) compress 30s clips into `(80, 3000)` log-Mel spectrograms first, cutting sequence length dramatically before the CNN.",
        "Outputs: ASR adds a linear LM head + softmax over text tokens; TTS (`SpeechT5`) predicts a log-Mel spectrogram refined by a convolutional post-net, then a separate neural vocoder recovers phase into a waveform.",
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.2 CTC Architectures (Wav2Vec2, HuBERT, M-CTC-T)
  // =========================================================================
  {
    id: "audio-3-2-ctc-architectures",
    courseId: "audio-course",
    chapterNumber: 3,
    unitCode: "3.2",
    unitTitle: "CTC Architectures & The Blank Token",
    hook: "How does an encoder transcribe speech without knowing word timestamps?",
    intuition: "It predicts one letter every 20ms and uses a special blank token to collapse duplicates.",
    builder: "CTC linear head emits 50 steps/sec over <50 chars; blank token '_' separates repeated letters.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. CNN + Encoder", detail: "1s audio -> 50 vectors (20ms stride)" },
        { label: "2. CTC Linear Head", detail: "(50, 32) char logits -> _ER_RRR_ORR" },
        { label: "3. Collapse + Strip _", detail: "Merge repeats per group -> ERROR" },
      ],
    },
    reference: {
      hfTitle: "3.2 CTC Architectures (Wav2Vec2, HuBERT, M-CTC-T)",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter3/ctc",
      cardlets: [
        "Speech datasets provide `(audio, text)` without per-character timestamps, only monotonic alignment. CTC solves alignment by predicting one character per 20 ms frame (50 frames/sec).",
        "Because sustained phonemes span >20 ms, characters repeat (`ERRRRORR`). A special CTC blank token (`_`, shared with pad token in Wav2Vec2) separates consecutive instances so `_ER_RRR_ORR` collapses to `_ER_R_OR` -> `ERROR`, while `|` marks word boundaries.",
        "CTC vocabularies stay tiny (<50 chars: alphabet + `'` + word separator + blank). Downside: acoustic-only CTC can misspell words phonetically unless paired with an external LM.",
        "Wav2Vec2 vs HuBERT: identical encoder + CTC architecture, but Wav2Vec2 masks latent speech units like BERT whereas HuBERT predicts discrete clustered speech units. M-CTC-T takes Mel spectrograms for multilingual CTC.",
      ],
      rawOutput: `Raw CTC:     _ER_RRR_ORR
Collapse:    _ER_R_OR
Remove '_':  ERROR`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.3 Seq2Seq Architectures (Whisper & SpeechT5)
  // =========================================================================
  {
    id: "audio-3-3-seq2seq",
    courseId: "audio-course",
    chapterNumber: 3,
    unitCode: "3.3",
    unitTitle: "Seq2Seq Audio: Whisper & SpeechT5",
    hook: "Unlock unequal input/output lengths with cross-attention decoders.",
    intuition: "Seq2Seq encodes the whole sound first, then decodes full word tokens or spectrogram slices.",
    builder: "Whisper decodes GPT-2 BPE tokens with cross-entropy (WER); SpeechT5 predicts spectrograms + stop-prob (MOS).",
    stage: {
      kind: "compare-pair",
      leftTitle: "Seq2Seq ASR (Whisper)",
      leftSubtitle: "Log-Mel -> Encoder -> Causal BPE Decoder (50k vocab, WER)",
      rightTitle: "Seq2Seq TTS (SpeechT5)",
      rightSubtitle: "Text tokens -> Encoder -> Mel Decoder + Stop Head + Post-net + Vocoder",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "3.3 Seq2Seq Architectures for ASR & TTS",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter3/seq2seq",
      cardlets: [
        "Unlike CTC (1 prediction per 20 ms), Seq2Seq encoder-decoder models decouple input and output sequence lengths using cross-attention and causal decoding.",
        "Whisper encodes `(80, 3000)` log-Mel spectrograms and autoregressively decodes GPT-2 BPE tokens (50k+ vocab) from `<SOT>` using cross-entropy loss—built-in language modeling prevents phonetic spelling errors, though decoding is slower.",
        "SpeechT5 flips inputs/outputs for TTS: text encoder -> spectrogram decoder starting from an all-zeros frame, predicting both next Mel frame and a stop-token probability (> 0.5 halts), refined by a CNN post-net and turned into audio by a vocoder.",
        "TTS is one-to-many (many valid ways to speak a sentence), so L1/MSE loss correlates weakly with quality; human Mean Opinion Score (MOS) is standard.",
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.4 Audio Classification Architectures & Official Unit 3 Quiz (7 Qs)
  // =========================================================================
  {
    id: "audio-3-4-classification-quiz",
    courseId: "audio-course",
    chapterNumber: 3,
    unitCode: "3.4",
    unitTitle: "AST, Frame Classifiers & Unit 3 Quiz (7 Qs)",
    hook: "Treat spectrograms like ViT image patches—with one frequency catch.",
    intuition: "Audio Spectrogram Transformer splits spectrograms into 16×16 patches, though vertical shifts alter pitch.",
    builder: "AST uses ViT on spectrograms; Wav2Vec2ForSequenceClassification pools frames vs AudioFrameClassification per 20ms.",
    stage: {
      kind: "quiz-preview",
      question: "True or false? When treating spectrograms as images for classification, shifting up/down always helps like in Vision.",
      options: [
        { text: "False — shifting a spectrogram vertically changes frequencies and sound identity", correct: true },
        { text: "True — spectrograms are strictly translation invariant along both axes", correct: false },
      ],
      explanation: "Images are invariant to vertical translation, whereas shifting a spectrogram up or down shifts all frequencies/pitches.",
    },
    reference: {
      hfTitle: "3.4 Audio Classification Architectures & Official Unit 3 Quiz (7 Qs)",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter3/quiz",
      cardlets: [
        "Audio Spectrogram Transformer (AST) splits 2D spectrograms into overlapping `16×16` patches and runs a ViT encoder + sigmoid classification head to capture global time-frequency context.",
        "Caution: Unlike natural images, spectrograms are NOT vertically translation-invariant—shifting along the y-axis changes pitch/frequencies!",
        "Any encoder-only audio model can classify via two heads: mean-pooling hidden states for clip-level labels (`Wav2Vec2ForSequenceClassification`) or per-frame logits every 20 ms for diarization (`Wav2Vec2ForAudioFrameClassification`).",
        "All 7 official Unit 3 quiz questions from Hugging Face Audio Course are embedded in the Quiz tab.",
      ],
      quizzes: [
        {
          id: "audio-u3-q1",
          question: "1. What is a vocoder?",
          options: [
            { text: "An additional neural network that turns the spectrogram output of a transformer into a waveform.", correct: true },
            { text: "A type of transformer layer that is responsible for creating audio embeddings.", correct: false },
            { text: "An additional neural network that preprocesses speech audio to remove background noise.", correct: false },
          ],
          explanation: "Spectrogram-generating transformers emit amplitudes without phase; a vocoder synthesizes the playable audio waveform.",
        },
        {
          id: "audio-u3-q2",
          question: "2. Wav2Vec2 is an example of",
          options: [
            { text: "Seq2Seq architecture", correct: false },
            { text: "CNN architecture", correct: false },
            { text: "CTC architecture", correct: true },
          ],
          explanation: "Wav2Vec2 uses a transformer encoder with a CTC linear head for speech recognition.",
        },
        {
          id: "audio-u3-q3",
          question: "3. What does a blank token in CTC algorithm do?",
          options: [
            { text: "Indicates breaks between individual words in the sentence.", correct: false },
            { text: "A predicted token serving as a hard boundary between character groups to filter duplicates.", correct: true },
            { text: "Used for sounds that do not match any tokens in the vocabulary (like <unk>).", correct: false },
          ],
          explanation: "The CTC blank token separates repeated character groups so 'RR_RR' collapses to 'RR' instead of 'R'.",
        },
        {
          id: "audio-u3-q4",
          question: "4. Which of the following statements about CTC models is FALSE?",
          options: [
            { text: "CTC models use only the encoder part of the transformer architecture.", correct: false },
            { text: "Wav2Vec2 & HuBERT use the exact same architecture but are trained differently.", correct: false },
            { text: "CTC models tend to perform best for speech recognition compared to other architectures.", correct: true },
          ],
          explanation: "Seq2Seq encoder-decoder models (like Whisper) generally outperform pure CTC models because the decoder acts as an end-to-end LM.",
        },
        {
          id: "audio-u3-q5",
          question: "5. Whisper is an example of",
          options: [
            { text: "Seq2Seq architecture", correct: true },
            { text: "CNN architecture", correct: false },
            { text: "CTC architecture", correct: false },
          ],
          explanation: "Whisper is a transformer encoder-decoder (Seq2Seq) model.",
        },
        {
          id: "audio-u3-q6",
          question: "6. What is the easiest way to perform audio classification?",
          options: [
            { text: "Use encoder-decoder transformers on the audio waveform.", correct: false },
            { text: "Use spectrograms and treat the task as an image classification problem.", correct: true },
            { text: "Always train a CTC model from scratch with CTC loss.", correct: false },
          ],
          explanation: "Converting audio to a 2D spectrogram lets you apply standard image classifiers like ResNet or ViT (AST).",
        },
        {
          id: "audio-u3-q7",
          question: "7. True or false? When treating spectrograms as images for classification, you will always benefit from image augmentations like shifting, cropping, or resizing.",
          options: [
            { text: "True", correct: false },
            { text: "False", correct: true },
          ],
          explanation: "Vertical shifts change frequencies and cropping can cut off crucial temporal or spectral events.",
        },
      ],
    },
  },
];
