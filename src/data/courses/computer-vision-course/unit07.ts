import type { LearningCard } from "../../../types/curriculum";

export const CV_UNIT_07_CARDS: LearningCard[] = [
  // =========================================================================
  // 7.1 Video Fundamentals & Processing Challenges
  // =========================================================================
  {
    id: "cv-7-1-video-basics",
    courseId: "computer-vision-course",
    chapterNumber: 7,
    unitCode: "7.1",
    unitTitle: "Video Basics & Spatio-Temporal Processing",
    hook: "Adding a time axis multiplies vision compute and storage demands overnight.",
    intuition: "A video is a sequence of 2D frames whose motion across time carries meaning.",
    builder: "Balance resolution, FPS (24/30/60), bitrate, and codecs; capture temporal continuity & motion.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a core video property or challenge from Unit 7:",
      items: [
        { label: "Resolution & FPS", output: "HD/4K frame size × 24/30/60 frames per second" },
        { label: "Bitrate & Codecs", output: "kbps/mbps bandwidth · lossless vs lossy compression" },
        { label: "Applications", output: "Surveillance, autonomous driving, surgical video" },
        { label: "Core Challenges", output: "High compute/storage, dataset sparsity & privacy" },
      ],
    },
    reference: {
      hfTitle: "7.1 Video & Video Processing Fundamentals",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit7/video-processing/introduction-to-video",
      cardlets: [
        "Video adds a temporal dimension `t` to 2D spatial frames `(x, y)`, creating the illusion of motion at 24, 30, or 60 fps.",
        "Video processing models analyze both spatial content (what is in each frame) and temporal dynamics (motion estimation, action recognition, object tracking, background subtraction).",
        "Key engineering hurdles: huge storage/VRAM footprints, real-time latency constraints, privacy risks in surveillance/medical streams, and sparser labeled datasets than static images.",
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 7.2 Deep Learning for Video: 3D CNNs, ViViT & TimeSFormer (+ Unit 7 Quiz)
  // =========================================================================
  {
    id: "cv-7-2-vivit-timesformer",
    courseId: "computer-vision-course",
    chapterNumber: 7,
    unitCode: "7.2",
    unitTitle: "ViViT, TimeSFormer & Unit 7 Quiz",
    hook: "How do Transformers process 3D video tubes without quadratic memory blowup?",
    intuition: "Factorize attention across space and time—and initialize weights from pretrained image ViTs.",
    builder: "ViViT uses tubelet embeddings & factorized encoders; TimeSFormer uses divided space-time attention.",
    stage: {
      kind: "quiz-preview",
      question: "How does ViViT Model 2 (Factorised Encoder) avoid prohibitive spatio-temporal attention cost?",
      options: [
        { text: "It runs a Spatial ViT per frame first, then feeds frame embeddings into a Temporal Transformer", correct: true },
        { text: "It deletes every frame except frame 0", correct: false },
        { text: "It replaces self-attention with 1D audio spectrograms", correct: false },
      ],
      explanation: "Factorizing spatial and temporal attention sequentially cuts memory dramatically while keeping strong accuracy.",
    },
    reference: {
      hfTitle: "7.2 Transformers in Video Processing (ViViT & TimeSFormer)",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit7/video-processing/transformers-based-models",
      cardlets: [
        "Video tokenization uses Uniform Frame Sampling or `Tubelet Embedding` (extracting 3D spatio-temporal tubes and projecting them linearly).",
        "`ViViT` explores 4 attention factorizations: Model 1 (full joint spatio-temporal—highest accuracy, slowest), Model 2 (Factorised Encoder—best efficiency/speed trade-off), Model 3 (Factorised Self-Attention), Model 4 (Factorised Dot-Product).",
        "`TimeSFormer` compares 5 schemes, notably Divided Space-Time Attention (temporal attention across frames at the same patch position, then spatial attention within each frame).",
        "Because video datasets are smaller than image datasets, ViViT initializes weights from pretrained 2D image ViTs (`VivitForVideoClassification`).",
      ],
      codeSnippet: `from transformers import VivitImageProcessor, VivitForVideoClassification
import torch

processor = VivitImageProcessor.from_pretrained("google/vivit-b-16x2-kinetics400")
model = VivitForVideoClassification.from_pretrained("google/vivit-b-16x2-kinetics400")

# video_frames: list of 32 RGB frames (uniformly sampled)
inputs = processor(list(video_frames), return_tensors="pt")
with torch.no_grad():
    logits = model(**inputs).logits
print(model.config.id2label[logits.argmax(-1).item()])`,
      summaryOutput: "Predicts Kinetics-400 human action class from 32 sampled video frames",
      quizzes: [
        {
          id: "cv-u7-q1",
          question: "1. What is a Tubelet Embedding in ViViT?",
          options: [
            { text: "A 3D spatio-temporal volume spanning multiple frames and spatial pixels projected into a single token", correct: true },
            { text: "A lossy MP4 compression codec", correct: false },
            { text: "A 1D audio waveform filter", correct: false },
          ],
          explanation: "Tubelet embeddings fuse spatial and temporal patches directly during video tokenization.",
        },
        {
          id: "cv-u7-q2",
          question: "2. How does TimeSFormer's Divided Space-Time Attention work?",
          options: [
            { text: "Each patch attends temporally across frames at its location, then spatially across patches in the same frame", correct: true },
            { text: "It ignores temporal order completely", correct: false },
            { text: "It converts every video into a single averaged grayscale image", correct: false },
          ],
          explanation: "Splitting temporal and spatial attention reduces quadratic complexity over n_t × n_w × n_h tokens.",
        },
        {
          id: "cv-u7-q3",
          question: "3. Why are ViViT models typically initialized from pretrained 2D ViT image checkpoints?",
          options: [
            { text: "Video datasets are sparser than image datasets, so image pretraining gives a strong spatial starting point", correct: true },
            { text: "ViViT cannot load weights unless trained on MNIST first", correct: false },
            { text: "2D ViTs automatically output 3D point clouds", correct: false },
          ],
          explanation: "Initializing from ImageNet-pretrained ViTs helps ViViT generalize on smaller video datasets.",
        },
      ],
    },
  },
];
