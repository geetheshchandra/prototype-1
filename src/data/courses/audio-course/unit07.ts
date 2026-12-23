import type { LearningCard } from "../../../types/curriculum";

export const AUDIO_UNIT_07_CARDS: LearningCard[] = [
  // =========================================================================
  // 7.1 Speech-to-Speech Translation (S2ST)
  // =========================================================================
  {
    id: "audio-7-1-speech-to-speech",
    courseId: "audio-course",
    chapterNumber: 7,
    unitCode: "7.1",
    unitTitle: "Speech-to-Speech Translation (S2ST)",
    hook: "Speak Italian into a microphone and hear translated English back out.",
    intuition: "Chain Whisper speech translation directly into SpeechT5 synthesis inside one Gradio app.",
    builder: "Whisper (task='translate') -> SpeechT5 + HiFi-GAN -> int16 scaling for Gradio Audio output.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Source Speech (it)", detail: "VoxPopuli Italian waveform" },
        { label: "2. Whisper Translate", detail: "task='translate' -> English text" },
        { label: "3. SpeechT5 + HiFi-GAN", detail: "int16 waveform -> Gradio TabbedInterface" },
      ],
    },
    reference: {
      hfTitle: "7.1 Cascaded Speech-to-Speech Translation",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter7/speech-to-speech",
      cardlets: [
        "Cascading Whisper (`generate_kwargs={'task': 'translate'}`) directly into SpeechT5 (`microsoft/speecht5_tts` + `speecht5_hifigan` + `cmu-arctic-xvectors`) builds a 2-stage S2ST system with zero extra training.",
        "Compared to 3-stage ASR -> MT -> TTS, using Whisper's direct speech-to-English-text translation cuts one error-propagating model and reduces latency.",
        "Normalize float waveforms to `np.int16` (`(speech * max_range).astype(np.int16)`) for Gradio `gr.Audio` output; emerging direct S2ST models bypass intermediate text to preserve speaker prosody.",
      ],
      codeSnippet: `import numpy as np

def speech_to_speech_translation(audio):
    translated_text = pipe(audio, max_new_tokens=256, generate_kwargs={"task": "translate"})["text"]
    inputs = processor(text=translated_text, return_tensors="pt")
    speech = model.generate_speech(inputs["input_ids"].to(device), speaker_embeddings.to(device), vocoder=vocoder)
    synthesised = (speech.cpu().numpy() * np.iinfo(np.int16).max).astype(np.int16)
    return 16000, synthesised`,
      summaryOutput: "Italian VoxPopuli clip -> English SpeechT5 audio at 16 kHz",
      quizzes: [],
    },
  },

  // =========================================================================
  // 7.2 Building an End-to-End Voice Assistant ("Marvin")
  // =========================================================================
  {
    id: "audio-7-2-voice-assistant",
    courseId: "audio-course",
    chapterNumber: 7,
    unitCode: "7.2",
    unitTitle: "End-to-End Voice Assistant (Marvin)",
    hook: "Wire wake word, Whisper, a cloud LLM, and TTS into Siri-like Marvin.",
    intuition: "Run a tiny wake-word detector locally, wake Whisper on trigger, query an LLM, and speak.",
    builder: "AST wake-word ('marvin') + ffmpeg_microphone_live -> whisper-base.en -> falcon-7b-instruct -> SpeechT5.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Wake Word (On-Device)", detail: "AST Speech Commands: 'marvin' > 0.5" },
        { label: "2. Live ASR (On-Device)", detail: "whisper-base.en + ffmpeg_microphone_live" },
        { label: "3. Cloud LLM + TTS", detail: "falcon-7b-instruct / HfAgent -> SpeechT5" },
      ],
    },
    reference: {
      hfTitle: "7.2 Creating a Voice Assistant (Marvin 🤖)",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter7/voice-assistant",
      cardlets: [
        "Stage 1 (Wake Word): `MIT/ast-finetuned-speech-commands-v2` runs continuously over `ffmpeg_microphone_live(chunk_length_s=2.0, stream_chunk_s=0.25)` until `'marvin'` (id 27) exceeds `prob_threshold=0.5`.",
        "Stage 2 (Local ASR): `openai/whisper-base.en` transcribes the spoken query locally for low latency; `stream_chunk_s` trades real-time responsiveness vs accuracy.",
        "Stage 3 & 4 (Reasoning + Voice): send the tiny text query to a cloud LLM (`tiiuae/falcon-7b-instruct` via Inference API, or multimodal `HfAgent` for image+speech tools), then speak the reply with SpeechT5.",
      ],
      codeSnippet: `from transformers import pipeline
from transformers.pipelines.audio_utils import ffmpeg_microphone_live

classifier = pipeline("audio-classification", model="MIT/ast-finetuned-speech-commands-v2")
mic = ffmpeg_microphone_live(sampling_rate=16000, chunk_length_s=2.0, stream_chunk_s=0.25)

for pred in classifier(mic):
    if pred[0]["label"] == "marvin" and pred[0]["score"] > 0.5:
        print("Wake word detected!")
        break`,
      summaryOutput: "Listening -> 'marvin' (0.9999) -> Whisper ASR -> Falcon-7B -> SpeechT5 audio",
      rawOutput: `{'score': 0.0599, 'label': 'tree'}
{'score': 0.999913215637207, 'label': 'marvin'}`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 7.3 Transcribing Meetings with Speaker Diarization (+ Unit 7 Quiz)
  // =========================================================================
  {
    id: "audio-7-3-transcribe-meeting",
    courseId: "audio-course",
    chapterNumber: 7,
    unitCode: "7.3",
    unitTitle: "Meeting Diarization & Unit 7 Quiz",
    hook: "Combine pyannote diarization and Whisper timestamps to label who spoke when.",
    intuition: "One model finds speaker turn times, another transcribes text, and Speechbox aligns them.",
    builder: "pyannote/speaker-diarization@2.1 + whisper-base(return_timestamps=True) + ASRDiarizationPipeline.",
    stage: {
      kind: "quiz-preview",
      question: "How does speechbox.ASRDiarizationPipeline combine pyannote speaker turns with Whisper text chunks?",
      options: [
        { text: "It aligns diarization and transcription timestamps by minimizing absolute distance between boundaries", correct: true },
        { text: "It retrains Whisper on speaker IDs during inference", correct: false },
        { text: "It discards timestamps and splits text evenly by character count", correct: false },
      ],
      explanation: "Because pyannote and Whisper boundaries differ slightly (e.g., 14.5s vs 13.88/15.48s), Speechbox matches each chunk to the nearest speaker boundary.",
    },
    reference: {
      hfTitle: "7.3 Transcribe a Meeting (Diarization + Whisper + Speechbox)",
      hfUrl: "https://huggingface.co/learn/audio-course/chapter7/transcribe-meeting",
      cardlets: [
        "Speaker diarization predicts 'who spoke when' as `(start, end, SPEAKER_XX)` segments using `pyannote/speaker-diarization@2.1` (expects `(channels, seq_len)` PyTorch tensor).",
        "Whisper (`return_timestamps=True`) produces text chunks with `(start, end)` timestamps, e.g. `(0.0, 3.56)` and `(15.48, 19.44)`.",
        "`speechbox.ASRDiarizationPipeline(asr_pipeline=..., diarization_pipeline=...)` aligns both timestamp streams by minimum boundary distance into clean speaker-labeled meeting transcripts.",
        "Course Finale (Unit 8): Complete >=80% of hands-on exercises (Units 2, 4, 5, 6, 7) for a Certificate of Completion, or 100% for Honors.",
      ],
      codeSnippet: `from pyannote.audio import Pipeline
from transformers import pipeline
from speechbox import ASRDiarizationPipeline

diarization = Pipeline.from_pretrained("pyannote/speaker-diarization@2.1", use_auth_token=True)
asr = pipeline("automatic-speech-recognition", model="openai/whisper-base")

meeting_pipe = ASRDiarizationPipeline(asr_pipeline=asr, diarization_pipeline=diarization)
segments = meeting_pipe(sample["audio"].copy())`,
      summaryOutput: "SPEAKER_01 (0.0, 15.5) ... | SPEAKER_00 (15.5, 21.3) ...",
      rawOutput: `SPEAKER_01 (0.0, 15.5) The second and importance is as follows. Sovereignty may be defined...
SPEAKER_00 (15.5, 21.3) He was in a favored state of mind, owing to the blight...`,
      quizzes: [
        {
          id: "audio-u7-q1",
          question: "1. Why do voice assistants run wake-word detection with a tiny audio classifier instead of running Whisper continuously?",
          options: [
            { text: "Small classifiers (~few M params) save battery on-device and only wake the heavy ASR model when triggered", correct: true },
            { text: "Whisper cannot transcribe English wake words", correct: false },
            { text: "Audio classifiers automatically also generate TTS responses", correct: false },
          ],
          explanation: "Running a lightweight wake-word classifier on-device keeps power usage tiny until the trigger word is heard.",
        },
        {
          id: "audio-u7-q2",
          question: "2. Why does the voice assistant send text to a Cloud LLM while keeping ASR and TTS on-device?",
          options: [
            { text: "Raw audio files are huge to upload, whereas text tokens are tiny and Cloud GPUs accelerate billion-parameter LLMs", correct: true },
            { text: "LLMs cannot run over HTTP APIs unless audio is removed", correct: false },
            { text: "SpeechT5 requires a 7B GPU cluster to run", correct: false },
          ],
          explanation: "Local ASR avoids uploading heavy audio; sending compact text tokens to a Cloud LLM minimizes network latency.",
        },
        {
          id: "audio-u7-q3",
          question: "3. What is the main limitation of a cascaded S2ST pipeline (Whisper translate -> SpeechT5) compared to direct S2ST?",
          options: [
            { text: "Error propagation across stages, additive latency, and loss of the original speaker's prosody/intonation", correct: true },
            { text: "It requires training a brand new vocoder from scratch", correct: false },
            { text: "It only works on 8 kHz mono MP3 files", correct: false },
          ],
          explanation: "Cascaded pipelines compound stage errors, wait sequentially, and lose source speaker vocal expressiveness.",
        },
      ],
    },
  },
];
