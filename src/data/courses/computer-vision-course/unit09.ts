import type { LearningCard } from "../../../types/curriculum";

export const CV_UNIT_09_CARDS: LearningCard[] = [
  // =========================================================================
  // 9.1 Model Optimization Principles & Trade-offs
  // =========================================================================
  {
    id: "cv-9-1-optimization-concepts",
    courseId: "computer-vision-course",
    chapterNumber: 9,
    unitCode: "9.1",
    unitTitle: "Pruning, Quantization & Edge Trade-offs",
    hook: "Shrink a heavy GPU vision model to run real-time on edge devices.",
    intuition: "Remove redundant weights, lower number precision, or train a small student to mimic a teacher.",
    builder: "Balance accuracy, latency, and resource usage via pruning, INT8 quantization, distillation, and low-rank.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a model optimization technique from Unit 9:",
      items: [
        { label: "Pruning", output: "Zeroes out/removes redundant weights & channels" },
        { label: "Quantization (INT8)", output: "FP32 -> FP16/INT8 shrinks size & RAM bandwidth ~4×" },
        { label: "Knowledge Distillation", output: "Small student mimics large teacher logits/features" },
        { label: "Low-Rank Approximation", output: "Factorizes large matrices into smaller products" },
      ],
    },
    reference: {
      hfTitle: "9.1 Introduction to Model Optimization & Deployment Trade-offs",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit9/intro_to_model_optimization",
      cardlets: [
        "Deployment hardware (smartphones, drones, IoT/edge) has strict memory, latency, and battery limits compared to training GPUs.",
        "Optimization navigates a three-way trade-off between Accuracy, Performance (inference latency), and Resource Usage (RAM, CPU, storage).",
        "Core techniques: Pruning (removing redundant connections), Quantization (FP32 -> FP16/INT8 for ~4× size & bandwidth savings), Knowledge Distillation (teacher -> student), and Low-Rank Approximation.",
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 9.2 Optimization Tools: ONNX, TensorRT, OpenVINO, Optimum (+ Unit 9 Quiz)
  // =========================================================================
  {
    id: "cv-9-2-tools-frameworks",
    courseId: "computer-vision-course",
    chapterNumber: 9,
    unitCode: "9.2",
    unitTitle: "ONNX, TensorRT, OpenVINO, Optimum & Quiz",
    hook: "Export once and accelerate vision inference across CPUs, GPUs, and Edge TPUs.",
    intuition: "Hardware-aware runtimes compile and quantize your model for target chips automatically.",
    builder: "onnxruntime, tensorrt (NVIDIA), openvino (Intel), optimum (HF), TMO/TFLite, and Edge TPU.",
    stage: {
      kind: "quiz-preview",
      question: "What typical memory/size reduction does converting a PyTorch FP32 model to INT8 quantization achieve?",
      options: [
        { text: "Roughly 4× reduction in model size and memory bandwidth", correct: true },
        { text: "100× reduction with zero precision change", correct: false },
        { text: "It doubles the model size to store both FP32 and INT8", correct: false },
      ],
      explanation: "Moving from 32-bit floats (4 bytes) to 8-bit integers (1 byte) reduces weight storage and bandwidth by ~4×.",
    },
    reference: {
      hfTitle: "9.2 Model Optimization Tools & Frameworks",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit9/tools_and_frameworks",
      cardlets: [
        "`PyTorch Quantization` (`torch.quantization`) supports post-training static/dynamic quantization and Quantization-Aware Training (QAT) with fake-quant modules.",
        "`ONNX Runtime` (`onnxruntime` / `onnxruntime-gpu`) deploys models from PyTorch/TF across Python, C++, C#, and Java; `NVIDIA TensorRT` fuses layers for maximum GPU throughput; `Intel OpenVINO` optimizes for Intel CPUs/iGPUs.",
        "`🤗 Optimum` (`pip install optimum`) brings hardware acceleration (ONNX Runtime, TensorRT, OpenVINO, BetterTransformer, Habana, Trainium/Inferentia) directly to Transformers models; `TMO` & `EdgeTPU` target mobile/edge ASICs.",
      ],
      codeSnippet: `from optimum.onnxruntime import ORTModelForImageClassification
from transformers import AutoImageProcessor

model_id = "google/vit-base-patch16-224"
processor = AutoImageProcessor.from_pretrained(model_id)
ort_model = ORTModelForImageClassification.from_pretrained(model_id, export=True)

inputs = processor(images=image, return_tensors="pt")
logits = ort_model(**inputs).logits`,
      summaryOutput: "Exports ViT to ONNX and runs accelerated ONNX Runtime inference",
      quizzes: [
        {
          id: "cv-u9-q1",
          question: "1. What is the difference between Post-Training Quantization (PTQ) and Quantization-Aware Training (QAT)?",
          options: [
            { text: "PTQ converts weights after FP32 training; QAT simulates quantization errors during training via fake-quant modules", correct: true },
            { text: "QAT only works on TensorRT and never uses backpropagation", correct: false },
            { text: "PTQ increases bit-width from 32-bit to 64-bit", correct: false },
          ],
          explanation: "QAT models quantization noise in forward/backward passes so weights adapt to INT8 precision.",
        },
        {
          id: "cv-u9-q2",
          question: "2. Which Hugging Face library provides a unified interface to accelerate Transformers on ONNX Runtime, OpenVINO, and specialized AI hardware?",
          options: [
            { text: "🤗 Optimum", correct: true },
            { text: "🤗 Datasets", correct: false },
            { text: "🤗 Speechbox", correct: false },
          ],
          explanation: "Optimum extends Transformers with export, quantization, and hardware-specific runtimes.",
        },
        {
          id: "cv-u9-q3",
          question: "3. Which accelerator framework is built specifically for NVIDIA GPUs vs Intel CPUs/GPUs?",
          options: [
            { text: "TensorRT for NVIDIA GPUs; OpenVINO for Intel hardware", correct: true },
            { text: "EdgeTPU for NVIDIA GPUs; TensorRT for Intel CPUs", correct: false },
            { text: "Both are exclusive to mobile Apple Silicon", correct: false },
          ],
          explanation: "NVIDIA TensorRT targets NVIDIA GPUs; Intel OpenVINO optimizes across Intel processors and accelerators.",
        },
      ],
    },
  },
];
