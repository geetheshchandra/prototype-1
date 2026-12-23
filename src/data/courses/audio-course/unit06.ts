import type { LearningCard } from "../../../types/curriculum";

export const AUDIO_UNIT_06_CARDS: LearningCard[] = [
  // =========================================================================
  // 6.1 TTS Datasets, Models & Responsible Voice Cloning
  // =========================================================================
  {
    id: "audio-6-1-tts-overview",
    courseId: "audio-course",
    chapterNumber: 6,
    unitCode: "6.1",
    unitTitle: "TTS Datasets, Models & Responsible AI",
    hook: "Flip ASR around: turn written text into natural multi-speaker speech.",
    intuition: "TTS models need clean single- or multi-speaker audio and explicit voice-consent ethics.",
    builder: "SpeechT5, Bark, and MMS-TTS synthesize speech; filter speakers and clean characters first.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a TTS application or prerequisite from Unit 6:",
      items: [
        { label: "Assistive & Audiobooks", output: "Screen readers & accessible narrated books" },
        { label: "Voice Assistants & NPCs", output: "Spoken responses after ASR + LLM reasoning" },
        { label: "Pretrained Checkpoints", output: "microsoft/speecht5_tts, suno/bark-small, facebook/mms-tts" },
        { label: "Ethics & Consent", output: "Never clone voices without explicit speaker consent" },
      ],
    },
    reference: {
      hfTitle: "6.1 Text-to-Speech Applications, Datasets & Ethics",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter6/introduction",
      cardlets: [
        "Text-to-speech (TTS) powers assistive readers, audiobook narration, virtual assistants (wake word -> ASR -> LLM -> TTS), and game NPC voices.",
        "Because realistic synthesis can enable voice impersonation or fraud, always obtain explicit informed consent before collecting speaker voice samples.",
        "Ideal TTS corpora have clean studio speech without background noise; ASR datasets like `qmeeus/voxpopuli` (`nl`, 20,968 clips) can also be filtered by speaker consistency for fine-tuning.",
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.2 Fine-Tuning SpeechT5 on Dutch VoxPopuli
  // =========================================================================
  {
    id: "audio-6-2-finetuning-speecht5",
    courseId: "audio-course",
    chapterNumber: 6,
    unitCode: "6.2",
    unitTitle: "Fine-Tuning SpeechT5 + HiFi-GAN",
    hook: "Adapt English SpeechT5 to Dutch using 512-dim X-vector speaker embeddings.",
    intuition: "Clean unsupported characters, encode speaker voice vectors, and decode spectrograms with HiFi-GAN.",
    builder: "SpeechT5Processor + speechbrain/spkrec-xvect-voxceleb + TTSDataCollatorWithPadding + SpeechT5HifiGan.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Text & Speaker Prep", detail: "Map à->a, filter 100–400 clips, 512-d xvector" },
        { label: "2. TTSDataCollator", detail: "Pad labels (-100) & round to reduction_factor=2" },
        { label: "3. SpeechT5 + HiFi-GAN", detail: "model.generate_speech(ids, spk_emb, vocoder)" },
      ],
    },
    reference: {
      hfTitle: "6.2 Fine-Tuning SpeechT5 on Dutch VoxPopuli",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter6/fine-tuning",
      cardlets: [
        "`SpeechT5Tokenizer` is character-level and lacks numbers or accented Dutch letters (`à`, `ç`, `ë`, `ü`); diff `dataset_vocab - tokenizer_vocab` and normalize them before mapping.",
        "Filter speakers with `100 <= speaker_counts[id] <= 400` (42 speakers, 9,973 clips) and compute 512-d voice identity vectors via `speechbrain/spkrec-xvect-voxceleb`.",
        "`TTSDataCollatorWithPadding` masks padded Mel spectrogram frames with `-100` and truncates target lengths to multiples of `model.config.reduction_factor` (2).",
        "Disable `model.config.use_cache = False` when `gradient_checkpointing=True`, then synthesize at inference using `SpeechT5HifiGan.from_pretrained('microsoft/speecht5_hifigan')`.",
      ],
      codeSnippet: `from transformers import SpeechT5Processor, SpeechT5ForTextToSpeech, SpeechT5HifiGan
import torch

checkpoint = "microsoft/speecht5_tts"
processor = SpeechT5Processor.from_pretrained(checkpoint)
model = SpeechT5ForTextToSpeech.from_pretrained(checkpoint)
vocoder = SpeechT5HifiGan.from_pretrained("microsoft/speecht5_hifigan")

inputs = processor(text="hallo allemaal, ik praat nederlands!", return_tensors="pt")
speech = model.generate_speech(inputs["input_ids"], speaker_embeddings, vocoder=vocoder)`,
      summaryOutput: "speaker_embeddings shape: (512,) | 80-bin log-Mel -> 16 kHz waveform",
      rawOutput: `processed_example.keys() -> ['input_ids', 'labels', 'stop_labels', 'speaker_embeddings']
speaker_embeddings.shape -> (512,)`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.3 Evaluating TTS Models (MOS vs Spectrogram Loss) (+ Unit 6 Quiz)
  // =========================================================================
  {
    id: "audio-6-3-tts-evaluation",
    courseId: "audio-course",
    chapterNumber: 6,
    unitCode: "6.3",
    unitTitle: "Evaluating TTS (MOS) & Unit 6 Quiz",
    hook: "Why can't MSE loss tell you if synthetic speech sounds robotic?",
    intuition: "One sentence has countless natural ways to be spoken, so human ears must judge.",
    builder: "TTS optimizes MSE/MAE spectrogram loss during training, but Mean Opinion Score (1–5) evaluates quality.",
    stage: {
      kind: "quiz-preview",
      question: "Why is Mean Opinion Score (MOS) preferred over L1/MSE loss for evaluating TTS quality?",
      options: [
        { text: "TTS is one-to-many (valid prosody/pacing varies), so pixel-wise spectrogram error ignores naturalness", correct: true },
        { text: "MSE cannot be computed on 80-bin Mel spectrograms", correct: false },
        { text: "MOS runs automatically in PyTorch without human listeners", correct: false },
      ],
      explanation: "Multiple intonations and speeds are valid for the same text, so human 1–5 MOS listening tests capture naturalness.",
    },
    reference: {
      hfTitle: "6.3 Evaluating Text-to-Speech Models (MOS)",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter6/evaluation",
      cardlets: [
        "TTS models train with MSE or MAE loss between predicted and ground-truth Mel spectrograms, yet low spectrogram loss does not guarantee natural speech.",
        "Because TTS is a one-to-many mapping (varied pitch, rhythm, and emphasis are all valid), human listening tests remain the gold standard.",
        "Mean Opinion Score (MOS) asks human evaluators to rate synthesized clips from 1 (bad) to 5 (excellent) on naturalness, clarity, and pronunciation.",
      ],
      quizzes: [
        {
          id: "audio-u6-q1",
          question: "1. What role does speaker_embeddings (512-d X-vector) play in SpeechT5?",
          options: [
            { text: "It conditions the TTS model on the target speaker's voice characteristics", correct: true },
            { text: "It replaces the HiFi-GAN vocoder at inference", correct: false },
            { text: "It translates Dutch text into English", correct: false },
          ],
          explanation: "SpeechBrain's X-vector captures vocal timbre so SpeechT5 can synthesize multi-speaker speech.",
        },
        {
          id: "audio-u6-q2",
          question: "2. Why does TTSDataCollatorWithPadding round target spectrogram lengths down to a multiple of reduction_factor (2)?",
          options: [
            { text: "SpeechT5's decoder reduces sequence length by factor 2 and predicts 2 frames per step", correct: true },
            { text: "HiFi-GAN only accepts even-numbered sample rates", correct: false },
            { text: "To double the batch size in memory", correct: false },
          ],
          explanation: "With reduction_factor=2, odd-length spectrograms would mismatch the decoder's 2x frame step.",
        },
        {
          id: "audio-u6-q3",
          question: "3. Why must you normalize unsupported accented characters (e.g., à -> a) before fine-tuning SpeechT5?",
          options: [
            { text: "Otherwise SpeechT5's English character tokenizer turns them into <unk> tokens, losing pronunciation cues", correct: true },
            { text: "Because Python strings cannot hold Unicode accents", correct: false },
            { text: "Because Datasets filters out any string with accents", correct: false },
          ],
          explanation: "Mapping rare accented characters to base ASCII letters preserves syllable pronunciation instead of emitting <unk>.",
        },
      ],
    },
  },
];
