import type { LearningCard } from "../../../types/curriculum";

export const AUDIO_UNIT_02_CARDS: LearningCard[] = [
  // =========================================================================
  // 2.1 Audio Classification with pipeline()
  // =========================================================================
  {
    id: "audio-2-1-classification-pipeline",
    courseId: "audio-course",
    chapterNumber: 2,
    unitCode: "2.1",
    unitTitle: "Audio Classification with pipeline()",
    hook: "Classify caller intent or sounds in three lines of Transformers.",
    intuition: "Pass a resampled waveform array to pipeline() and get ranked class probabilities back.",
    builder: "pipeline('audio-classification', model='anton-l/xtreme_s_xlsr_300m_minds14') scores intents.",
    stage: {
      kind: "task-picker",
      prompt: "Tap an audio task from Unit 2 to see its pipeline:",
      items: [
        { label: "Audio Classification", output: "pay_bill (96.3%) on MINDS-14 e-banking calls" },
        { label: "Speech Recognition", output: "Transcribes spoken audio to text strings" },
        { label: "Speaker Diarization", output: "Identifies who spoke when (Alice vs Bob)" },
        { label: "Text-to-Speech / Music", output: "Generates narrated speech (Bark) or music (MusicGen)" },
      ],
    },
    reference: {
      hfTitle: "2.1 Tour of Audio Apps & Audio Classification Pipeline",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter2/audio_classification_pipeline",
      cardlets: [
        "Unit 2 surveys four major audio tasks: Audio Classification, Automatic Speech Recognition (ASR), Speaker Diarization, and Text-to-Speech / Audio Generation.",
        "Using `anton-l/xtreme_s_xlsr_300m_minds14` on 16 kHz resampled `PolyAI/minds14` (`en-AU`), `pipeline('audio-classification')` handles all feature extraction automatically.",
        "If your downstream classes differ from a Hub checkpoint's labels, fine-tune the model to calibrate it to your label set (covered in Unit 4).",
      ],
      codeSnippet: `from datasets import load_dataset, Audio
from transformers import pipeline

minds = load_dataset("PolyAI/minds14", name="en-AU", split="train")
minds = minds.cast_column("audio", Audio(sampling_rate=16_000))

classifier = pipeline("audio-classification", model="anton-l/xtreme_s_xlsr_300m_minds14")
classifier(minds[0]["audio"]["array"])`,
      summaryOutput: "Top prediction: pay_bill (0.963) | ground truth: pay_bill",
      rawOutput: `[{'score': 0.96315, 'label': 'pay_bill'},
 {'score': 0.02820, 'label': 'freeze'},
 {'score': 0.00328, 'label': 'card_issues'}]`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.2 Automatic Speech Recognition with pipeline()
  // =========================================================================
  {
    id: "audio-2-2-asr-pipeline",
    courseId: "audio-course",
    chapterNumber: 2,
    unitCode: "2.2",
    unitTitle: "Speech Recognition with pipeline()",
    hook: "One pipeline call transcribes English accents or switches to German.",
    intuition: "Swap the Hub model ID inside pipeline() to switch languages or improve accuracy.",
    builder: "pipeline('automatic-speech-recognition') defaults to English; swap 'maxidl/wav2vec2-large-xlsr-german' for German.",
    stage: {
      kind: "compare-pair",
      leftTitle: "English Default (en-AU)",
      leftSubtitle: "'...USING MY COD...' (accent quirk on 'card')",
      rightTitle: "German Checkpoint (de-DE)",
      rightSubtitle: "wav2vec2-large-xlsr-german -> 'ich möchte gerne...'",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "2.2 Automatic Speech Recognition with a Pipeline",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter2/asr_pipeline",
      cardlets: [
        "`pipeline('automatic-speech-recognition')` preprocesses raw NumPy audio arrays, runs the ASR model, and decodes CTC/seq2seq tokens to text.",
        "On Australian English (`en-AU`), the default English model misheard silent-r `'card'` as `'COD'`—illustrating why accent-matched checkpoints or fine-tuning matter.",
        "Filter Hub models by task + language (e.g., `maxidl/wav2vec2-large-xlsr-german` on `de-DE`) to run non-English ASR in one line.",
      ],
      codeSnippet: `from datasets import load_dataset, Audio
from transformers import pipeline

minds_de = load_dataset("PolyAI/minds14", name="de-DE", split="train")
minds_de = minds_de.cast_column("audio", Audio(sampling_rate=16_000))

asr = pipeline("automatic-speech-recognition", model="maxidl/wav2vec2-large-xlsr-german")
asr(minds_de[0]["audio"]["array"])`,
      summaryOutput: "{'text': 'ich möchte gerne geld auf mein konto einzallen'}",
      rawOutput: `{"text": "ich möchte gerne geld auf mein konto einzallen"}`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.3 Audio Generation (Bark & MusicGen) + Unit 2 Quiz
  // =========================================================================
  {
    id: "audio-2-3-generation-pipeline",
    courseId: "audio-course",
    chapterNumber: 2,
    unitCode: "2.3",
    unitTitle: "Speech & Music Generation + Unit 2 Quiz",
    hook: "Generate multilingual speech, singing, and rock riffs from text prompts.",
    intuition: "The text-to-audio pipeline powers both expressive Bark speech and MusicGen tracks.",
    builder: "Use suno/bark-small for speech/singing and facebook/musicgen-small with max_new_tokens for music.",
    stage: {
      kind: "quiz-preview",
      question: "Which pipeline task alias generates both spoken narration (Bark) and music (MusicGen)?",
      options: [
        { text: "'text-to-audio' (with 'text-to-speech' as an alias)", correct: true },
        { text: "'audio-classification'", correct: false },
        { text: "'automatic-speech-recognition'", correct: false },
      ],
      explanation: "Transformers 4.32+ added 'text-to-audio' (aliased as 'text-to-speech') for Bark, MusicGen, and similar generative audio models.",
    },
    reference: {
      hfTitle: "2.3 Audio Generation with a Pipeline (Bark & MusicGen)",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter2/tts_pipeline",
      cardlets: [
        "`pipeline('text-to-speech', model='suno/bark-small')` synthesizes expressive multilingual speech (e.g., English, French) and even singing (`♪ ... ♪`) without explicit language flags.",
        "`pipeline('text-to-audio', model='facebook/musicgen-small')` turns text descriptions like `'90s rock song with electric guitar and heavy drums'` into audio; `forward_params={'max_new_tokens': 512}` controls clip length.",
        "Always check `output['sampling_rate']` when playing back `output['audio']` via `IPython.display.Audio`.",
      ],
      codeSnippet: `from transformers import pipeline

tts = pipeline("text-to-speech", model="suno/bark-small")
speech = tts("♪ In the jungle, the mighty jungle, the ladybug was seen. ♪")

music_pipe = pipeline("text-to-audio", model="facebook/musicgen-small")
track = music_pipe(
    "90s rock song with electric guitar and heavy drums",
    forward_params={"max_new_tokens": 512},
)`,
      summaryOutput: "Generates singing audio (Bark) & 512-token rock track (MusicGen)",
      quizzes: [
        {
          id: "audio-u2-q1",
          question: "1. What input format does pipeline('audio-classification') expect from a Hugging Face Audio dataset example?",
          options: [
            { text: "The 1D NumPy waveform array under example['audio']['array'] (resampled to 16 kHz)", correct: true },
            { text: "Only the raw .wav filename string without loading audio", correct: false },
            { text: "A tokenized text prompt", correct: false },
          ],
          explanation: "Pass example['audio']['array'] (matching the model's 16 kHz sample rate) and the pipeline handles normalization/features.",
        },
        {
          id: "audio-u2-q2",
          question: "2. How do you control the duration of music generated by facebook/musicgen-small in pipeline()?",
          options: [
            { text: "Pass forward_params={'max_new_tokens': 512}", correct: true },
            { text: "Set sampling_rate=512", correct: false },
            { text: "Pass candidate_labels=['rock']", correct: false },
          ],
          explanation: "MusicGen is autoregressive; max_new_tokens bounds how many audio codec tokens are generated.",
        },
        {
          id: "audio-u2-q3",
          question: "3. Why start an audio project with pipeline() even if the default model is imperfect?",
          options: [
            { text: "It establishes a fast end-to-end baseline and verifies pre/post-processing before fine-tuning", correct: true },
            { text: "It permanently freezes your dataset to 8 kHz", correct: false },
            { text: "It prevents uploading fine-tuned models to the Hub", correct: false },
          ],
          explanation: "pipeline() gives an instant baseline and immediately works with your fine-tuned checkpoints later.",
        },
      ],
    },
  },
];
