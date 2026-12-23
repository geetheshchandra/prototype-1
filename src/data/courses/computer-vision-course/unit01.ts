import type { LearningCard } from "../../../types/curriculum";

export const CV_UNIT_01_CARDS: LearningCard[] = [
  // =========================================================================
  // 1.1 Vision, Definition & Levels of Image Understanding
  // =========================================================================
  {
    id: "cv-1-1-definition",
    courseId: "computer-vision-course",
    chapterNumber: 1,
    unitCode: "1.1",
    unitTitle: "What Is Computer Vision?",
    hook: "How do we teach a machine to understand grids of numbers?",
    intuition: "Computer vision extracts meaning from pixels across low, mid, and high cognitive levels.",
    builder: "Moves from hand-crafted features + classical ML to end-to-end deep learning representations.",
    stage: {
      kind: "task-picker",
      prompt: "Tap an image understanding level to inspect what it produces:",
      items: [
        { label: "Low-Level (Image->Image)", output: "Sharpening, contrast adjustment, denoising" },
        { label: "Mid-Level (Image->Attrs)", output: "Segmentation masks, object descriptions, classification" },
        { label: "High-Level (Cognition)", output: "Scene reconstruction, tracking, image-to-text" },
        { label: "Classical vs DL", output: "Hand-engineered descriptors vs learned deep representations" },
      ],
    },
    reference: {
      hfTitle: "1.1 Welcome, Vision & What Is Computer Vision?",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit1/chapter1/definition",
      cardlets: [
        "Built by 60+ Hugging Face community contributors across 13 units: Fundamentals -> CNNs -> ViTs -> Multimodal -> Generative -> Basic Tasks -> Video -> 3D -> Optimization -> Synthetic Data -> Zero-Shot -> Ethics -> Emerging Trends.",
        "Computer vision builds theoretical and algorithmic methods to acquire, process, analyze, and interpret visual data (Forsyth & Ponce).",
        "Image understanding spans three levels: Low-level (image -> image preprocessing), Mid-level (image -> segmentation/labels), and High-level (scene understanding, 3D reconstruction, captioning).",
        "Task complexity depends heavily on visual conditions—lighting, occlusions, resolution, and camera noise—not just human intuition.",
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.2 Digital Images, Imaging & Preprocessing
  // =========================================================================
  {
    id: "cv-1-2-images-preprocessing",
    courseId: "computer-vision-course",
    chapterNumber: 1,
    unitCode: "1.2",
    unitTitle: "Images, Imaging & Preprocessing",
    hook: "Why can wrong channel order silently break a pretrained vision model?",
    intuition: "Digital images are pixel matrices whose size, scale, and color order must match training.",
    builder: "Resize, normalize RGB with model mean/std (ImageNet), and augment with albumentations or torchvision.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Acquire RGB Tensor", detail: "Convert BGR (OpenCV) -> RGB (H×W×3)" },
        { label: "2. Resize & Augment", detail: "RandomFlip, Crop, ColorJitter" },
        { label: "3. Normalize", detail: "mean=[0.485,0.456,0.406], std=[0.229,0.224,0.225]" },
      ],
    },
    reference: {
      hfTitle: "1.2 Image, Imaging & Pre-processing for Computer Vision",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit1/image_and_imaging/image",
      cardlets: [
        "Digital images store discrete pixel intensities in 2D (grayscale) or 3D `(H, W, C)` RGB arrays; cameras project 3D scenes onto 2D sensors.",
        "Low-level preprocessing (resizing, cropping, histogram equalization, noise reduction) prepares clean inputs and supplies data augmentation to fight overfitting.",
        "Always pair pretrained models with their exact `AutoImageProcessor` (or ImageNet mean/std and RGB channel order)—feeding OpenCV's default BGR order crashes accuracy.",
      ],
      codeSnippet: `from transformers import AutoImageProcessor
from PIL import Image
import requests

url = "http://images.cocodataset.org/val2017/000000039769.jpg"
image = Image.open(requests.get(url, stream=True).raw).convert("RGB")
processor = AutoImageProcessor.from_pretrained("google/vit-base-patch16-224")
inputs = processor(images=image, return_tensors="pt")
print(inputs["pixel_values"].shape)`,
      summaryOutput: "pixel_values shape: torch.Size([1, 3, 224, 224]) normalized to model stats",
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.3 Classical Feature Extraction: SIFT, SURF & Matching (+ Unit 1 Quiz)
  // =========================================================================
  {
    id: "cv-1-3-feature-extraction",
    courseId: "computer-vision-course",
    chapterNumber: 1,
    unitCode: "1.3",
    unitTitle: "SIFT, SURF, Matching & Unit 1 Quiz",
    hook: "How did vision match landmarks across rotated photos before deep learning?",
    intuition: "Algorithms found distinctive keypoints and built scale- and rotation-invariant descriptors.",
    builder: "SIFT uses Difference of Gaussians gradients; SURF speeds up via Hessian and Haar wavelets.",
    stage: {
      kind: "quiz-preview",
      question: "How does SIFT achieve rotation invariance for detected image keypoints?",
      options: [
        { text: "It assigns each keypoint a dominant orientation from local image gradient directions", correct: true },
        { text: "It forces every input image to be square 224×224", correct: false },
        { text: "It discards all color channels except blue", correct: false },
      ],
      explanation: "SIFT computes a dominant local gradient orientation per keypoint and normalizes descriptor coordinates relative to it.",
    },
    reference: {
      hfTitle: "1.3 Feature Description (SIFT / SURF) & Feature Matching",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit1/feature-extraction/feature_description",
      cardlets: [
        "SIFT (Scale-Invariant Feature Transform) works in 5 stages: (1) Scale-space extrema via Difference of Gaussians, (2) sub-pixel keypoint localization, (3) dominant gradient orientation assignment, (4) local gradient descriptor generation, (5) descriptor matching.",
        "SURF speeds up keypoint detection using integral images, Hessian matrix determinants, and Haar wavelet responses—suited for real-time tracking and stitching.",
        "Good descriptors are repeatable, noise-robust, computationally fast, and compatible with distance-based matching for panorama stitching, object tracking, and 3D reconstruction.",
      ],
      quizzes: [
        {
          id: "cv-u1-q1",
          question: "1. Which level of image understanding outputs attributes like segmentation masks or object labels rather than a processed image?",
          options: [
            { text: "Low-level processing", correct: false },
            { text: "Mid-level processing", correct: true },
            { text: "Analog acquisition", correct: false },
          ],
          explanation: "Low-level transforms image->image; mid-level extracts segmentation masks, object descriptors, and labels.",
        },
        {
          id: "cv-u1-q2",
          question: "2. What makes SURF faster than SIFT for real-time feature extraction?",
          options: [
            { text: "Integral images and Haar wavelet approximations over Hessian determinants", correct: true },
            { text: "Running a 152-layer Transformer on every pixel", correct: false },
            { text: "Skipping scale selection completely", correct: false },
          ],
          explanation: "SURF approximates Gaussian derivatives with box filters and integral images for rapid computation.",
        },
        {
          id: "cv-u1-q3",
          question: "3. Why do deep learning models use AutoImageProcessor instead of manual resizing alone?",
          options: [
            { text: "It enforces the exact resolution, RGB order, and channel mean/std used during pretraining", correct: true },
            { text: "It trains a brand-new SIFT detector inside PyTorch", correct: false },
            { text: "It compresses PNGs into MP3 files", correct: false },
          ],
          explanation: "Mismatched channel order (BGR vs RGB) or normalization statistics degrades pretrained vision accuracy.",
        },
      ],
    },
  },
];
