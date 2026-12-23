import type { LearningCard } from "../../../types/curriculum";

export const CV_UNIT_06_CARDS: LearningCard[] = [
  // =========================================================================
  // 6.1 Object Detection (DETR, IoU & mAP)
  // =========================================================================
  {
    id: "cv-6-1-object-detection",
    courseId: "computer-vision-course",
    chapterNumber: 6,
    unitCode: "6.1",
    unitTitle: "Object Detection, IoU & mAP",
    hook: "Combine classification and bounding-box localization in a single pass.",
    intuition: "Object detection finds every object in a scene, draws its box, and labels it.",
    builder: "pipeline('object-detection', model='facebook/detr-resnet-50'); evaluated via IoU and mAP.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Input Image", detail: "Multi-object RGB photo" },
        { label: "2. DETR ResNet-50", detail: "Predicts boxes + class scores" },
        { label: "3. Evaluate (IoU & mAP)", detail: "Box overlap & precision-recall across classes" },
      ],
    },
    reference: {
      hfTitle: "6.1 Object Detection & Evaluation (IoU, mAP)",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit6/basic-cv-tasks/object_detection",
      cardlets: [
        "Classification answers 'what is in the image?'; Localization adds 'where is it?'; Object Detection solves both simultaneously for multiple objects.",
        "Real-world impact: autonomous driving, medical lesion detection, factory surface defect inspection, and AR.",
        "Evaluation metrics: `IoU` (Intersection over Union / Jaccard index) measures box overlap (0%–100%); `mAP` (mean Average Precision) aggregates precision-recall curves across classes and IoU thresholds.",
      ],
      codeSnippet: `from transformers import pipeline
from PIL import Image

pipe = pipeline("object-detection", model="facebook/detr-resnet-50")
image = Image.open("path/to/your/image.jpg").convert("RGB")
bounding_boxes = pipe(image)`,
      summaryOutput: "Returns list of {'score', 'label', 'box': {'xmin', 'ymin', 'xmax', 'ymax'}}",
      quizzes: [],
    },
  },

  // =========================================================================
  // 6.2 Image Segmentation & SAM (+ Unit 6 Quiz)
  // =========================================================================
  {
    id: "cv-6-2-segmentation-sam",
    courseId: "computer-vision-course",
    chapterNumber: 6,
    unitCode: "6.2",
    unitTitle: "Segmentation, SAM & Unit 6 Quiz",
    hook: "Move from boxes to pixel-perfect masks with Meta's Segment Anything.",
    intuition: "Segmentation labels every pixel by class, object instance, or both together.",
    builder: "Semantic vs Instance vs Panoptic; pipeline('mask-generation', 'facebook/sam-vit-base') + Dice/IoU.",
    stage: {
      kind: "quiz-preview",
      question: "Which segmentation type distinguishes two separate cats in the same photo with distinct masks?",
      options: [
        { text: "Instance Segmentation (or Panoptic Segmentation)", correct: true },
        { text: "Semantic Segmentation alone", correct: false },
        { text: "Image-level Classification", correct: false },
      ],
      explanation: "Semantic segmentation groups all 'cat' pixels together; Instance and Panoptic assign a unique mask per cat.",
    },
    reference: {
      hfTitle: "6.2 Image Segmentation: Semantic, Instance, Panoptic & SAM",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit6/basic-cv-tasks/segmentation",
      cardlets: [
        "Three segmentation types: Semantic (class per pixel, merges two cats), Instance (unique mask per object), and Panoptic (combines semantic background classes + instance foreground objects, e.g., `Mask2Former`).",
        "`SAM` (Segment Anything Model, Meta AI) is a ViT-based promptable segmentation model trained on 1B+ masks over 11M images for zero-shot mask generation.",
        "Metrics: `IoU` (robust to class imbalance), `Pixel Accuracy` (skewed by large background classes), and `Dice Coefficient` (`2 * intersection / (|pred| + |gt|)`).",
      ],
      codeSnippet: `from transformers import pipeline
from PIL import Image

pipe = pipeline("mask-generation", model="facebook/sam-vit-base", device=0)
raw_image = Image.open("path/to/image").convert("RGB")
masks = pipe(raw_image)`,
      summaryOutput: "Zero-shot segmentation masks generated for every object in the scene",
      quizzes: [
        {
          id: "cv-u6-q1",
          question: "1. Why can Pixel Accuracy be a misleading metric for segmentation datasets with small foreground objects?",
          options: [
            { text: "A model predicting only background pixels still achieves high pixel accuracy due to class imbalance", correct: true },
            { text: "Pixel accuracy only measures bounding box corners", correct: false },
            { text: "Pixel accuracy ignores RGB images", correct: false },
          ],
          explanation: "IoU and Dice coefficient handle class imbalance much better than raw pixel accuracy.",
        },
        {
          id: "cv-u6-q2",
          question: "2. What does Panoptic Segmentation combine?",
          options: [
            { text: "Semantic segmentation (class per pixel) and Instance segmentation (unique ID per object instance)", correct: true },
            { text: "Text-to-speech and audio classification", correct: false },
            { text: "Only edge detection and histogram equalization", correct: false },
          ],
          explanation: "Panoptic segmentation assigns both a semantic class and an instance ID where applicable.",
        },
        {
          id: "cv-u6-q3",
          question: "3. What enables Meta's SAM (facebook/sam-vit-base) to generalize zero-shot to unseen objects?",
          options: [
            { text: "Promptable ViT architecture pretrained on over 1 billion masks across 11 million images", correct: true },
            { text: "Hardcoded SIFT descriptors for 10 COCO classes", correct: false },
            { text: "Running 1,000 steps of DDPM diffusion per pixel", correct: false },
          ],
          explanation: "SAM's promptable design and massive SA-1B mask corpus unlock strong zero-shot segmentation.",
        },
      ],
    },
  },
];
