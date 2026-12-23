import type { LearningCard } from "../../../types/curriculum";

export const CV_UNIT_03_CARDS: LearningCard[] = [
  // =========================================================================
  // 3.1 Vision Transformers vs CNNs & Image Classification
  // =========================================================================
  {
    id: "cv-3-1-vit-vs-cnn",
    courseId: "computer-vision-course",
    chapterNumber: 3,
    unitCode: "3.1",
    unitTitle: "ViT vs CNN Inductive Biases",
    hook: "Why did Transformers need millions of images to beat ResNets?",
    intuition: "CNNs bake in locality and shift invariance; ViTs learn spatial structure from raw patches.",
    builder: "ViT splits images into 16×16 patch tokens; transfer learning + Accelerate fine-tunes multi-class/multi-label.",
    stage: {
      kind: "compare-pair",
      leftTitle: "CNNs (Strong Inductive Bias)",
      leftSubtitle: "Locality & translational equivariance · wins on small data",
      rightTitle: "Vision Transformers (ViT)",
      rightSubtitle: "16×16 patches + global attention · scales best on huge data",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "3.1 Transfer Learning & Fine-Tuning Vision Transformers",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit3/vision-transformers/vision-transformers-for-image-classification",
      cardlets: [
        "ViT ('An Image is Worth 16x16 Words') slices images into 2D grids of 16×16 patches, linearly embeds them with positional encodings, and passes them as tokens through a Transformer encoder.",
        "CNNs hardcode two inductive biases—Translational Equivariance and Locality—giving them an edge on smaller datasets.",
        "ViTs lack those biases, so they rely on large pretraining (e.g., ImageNet-21k) to shine, then transfer cheaply via Hub checkpoints (`google/vit-base-patch16-224`) for both multi-class and multi-label tasks with 🤗 Accelerate.",
      ],
      codeSnippet: `from transformers import AutoImageProcessor, ViTForImageClassification
import torch

model_id = "google/vit-base-patch16-224"
processor = AutoImageProcessor.from_pretrained(model_id)
model = ViTForImageClassification.from_pretrained(model_id)

inputs = processor(images=image, return_tensors="pt")
with torch.no_grad():
    logits = model(**inputs).logits
print(model.config.id2label[logits.argmax(-1).item()])`,
      summaryOutput: "Fine-tuned ViT classifies dog/cat breeds or multi-label image tags",
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.2 Hierarchical & Hybrid ViTs: Swin, CvT, DiNAT, MobileViT v2
  // =========================================================================
  {
    id: "cv-3-2-hierarchical-vits",
    courseId: "computer-vision-course",
    chapterNumber: 3,
    unitCode: "3.2",
    unitTitle: "Swin, CvT, DiNAT & MobileViT v2",
    hook: "Bring multi-scale pyramids and linear speed back to Vision Transformers.",
    intuition: "Windowed attention and conv-attention hybrids keep global power without quadratic cost.",
    builder: "Swin shifts local windows; CvT uses conv projections; DiNAT dilates neighborhoods; MobileViT runs on edge.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a Vision Transformer variant from Unit 3 to inspect its innovation:",
      items: [
        { label: "Swin Transformer", output: "Hierarchical shifted windows -> O(N) linear scaling" },
        { label: "CvT (Conv ViT)", output: "Convolutional token embedding & Q/K/V projections" },
        { label: "DiNAT", output: "Dilated Neighborhood Attention expands receptive field" },
        { label: "MobileViT v2", output: "Separable self-attention built for mobile/edge latency" },
      ],
    },
    reference: {
      hfTitle: "3.2 Swin, CvT, DiNAT & MobileViT v2",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit3/vision-transformers/cvt",
      cardlets: [
        "Standard ViT uses global attention at fixed single-scale resolution, which scales quadratically (`O(N²)`) for high-res detection or segmentation.",
        "`Swin Transformer` builds multi-scale feature maps like a CNN and restricts self-attention to local non-overlapping windows, shifting windows across layers to connect neighbors.",
        "`CvT` (Convolutional Vision Transformer) injects convolutional token embeddings and projections; `DiNAT` combines local and dilated neighborhood attention; `MobileViT v2` uses linear-complexity separable attention for mobile devices.",
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.3 DETR, OneFormer, Knowledge Distillation & LoRA (+ Unit 3 Quiz)
  // =========================================================================
  {
    id: "cv-3-3-detr-distill-lora",
    courseId: "computer-vision-course",
    chapterNumber: 3,
    unitCode: "3.3",
    unitTitle: "DETR, OneFormer, LoRA & Unit 3 Quiz",
    hook: "Detect objects without anchors or NMS using DETR object queries.",
    intuition: "Transformers predict a fixed set of boxes directly, and LoRA/distillation keep fine-tuning lightweight.",
    builder: "DETR uses bipartite matching; OneFormer unifies segmentation; LoRA & distillation shrink ViT training.",
    stage: {
      kind: "quiz-preview",
      question: "Why do CNNs often outperform Vision Transformers when trained from scratch on small datasets?",
      options: [
        { text: "CNNs encode locality and translational equivariance inductive biases directly in their kernels", correct: true },
        { text: "Vision Transformers cannot process RGB color channels", correct: false },
        { text: "CNNs use self-attention over 16×16 patches by default", correct: false },
      ],
      explanation: "ViTs lack spatial inductive biases, needing large pretraining datasets (or transfer learning) to match CNNs on small data.",
    },
    reference: {
      hfTitle: "3.3 DETR, Segmentation ViTs (OneFormer), Distillation & LoRA",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit3/vision-transformers/vision-transformer-for-objection-detection",
      cardlets: [
        "`DETR` (DEtection TRansformer) combines a CNN backbone with a Transformer encoder-decoder and learned object queries trained via bipartite Hungarian matching—eliminating hand-designed anchor boxes and Non-Maximum Suppression (NMS).",
        "`OneFormer` is a multi-task Transformer achieving semantic, instance, and panoptic segmentation with one unified architecture.",
        "Efficient ViT adaptation: Knowledge Distillation transfers a large teacher ViT into a compact student (`DeiT`/`ViT`), while `LoRA` freezes pretrained weights and trains tiny low-rank adapter matrices.",
      ],
      codeSnippet: `from transformers import AutoImageProcessor, AutoModelForObjectDetection
import torch

processor = AutoImageProcessor.from_pretrained("facebook/detr-resnet-50")
model = AutoModelForObjectDetection.from_pretrained("facebook/detr-resnet-50")
inputs = processor(images=image, return_tensors="pt")
outputs = model(**inputs)
results = processor.post_process_object_detection(outputs, target_sizes=[image.size[::-1]], threshold=0.9)`,
      summaryOutput: "DETR outputs bounding boxes, class IDs, and confidence scores without NMS",
      quizzes: [
        {
          id: "cv-u3-q1",
          question: "1. How does Swin Transformer reduce ViT's quadratic O(N²) self-attention complexity on high-resolution images?",
          options: [
            { text: "By computing attention inside local shifted windows across hierarchical feature stages", correct: true },
            { text: "By dropping positional embeddings completely", correct: false },
            { text: "By downsizing all images to 16×16 pixels", correct: false },
          ],
          explanation: "Windowed attention scales linearly with image size while shifted windows allow cross-window communication.",
        },
        {
          id: "cv-u3-q2",
          question: "2. What traditional object-detection heuristics does DETR eliminate?",
          options: [
            { text: "Anchor box generation and Non-Maximum Suppression (NMS) post-processing", correct: true },
            { text: "Image normalization and resizing", correct: false },
            { text: "Cross-entropy classification loss", correct: false },
          ],
          explanation: "DETR's set-based bipartite matching loss trains unique object queries directly without anchors or NMS.",
        },
        {
          id: "cv-u3-q3",
          question: "3. How does LoRA speed up fine-tuning a large Vision Transformer?",
          options: [
            { text: "It freezes the backbone weights and trains small low-rank decomposition matrices", correct: true },
            { text: "It deletes half of the Transformer encoder layers", correct: false },
            { text: "It replaces the Transformer with SIFT keypoints", correct: false },
          ],
          explanation: "LoRA reduces trainable parameters dramatically while preserving pretrained knowledge.",
        },
      ],
    },
  },
];
