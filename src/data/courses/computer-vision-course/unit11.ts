import type { LearningCard } from "../../../types/curriculum";

export const CV_UNIT_11_CARDS: LearningCard[] = [
  // =========================================================================
  // 11.1 Generalization, Domain Adaptation & Zero-Shot Learning
  // =========================================================================
  {
    id: "cv-11-1-zsl-foundations",
    courseId: "computer-vision-course",
    chapterNumber: 11,
    unitCode: "11.1",
    unitTitle: "Generalization vs Zero-Shot Learning",
    hook: "How can a model recognize a tiger if it only saw lions?",
    intuition: "Zero-shot vision bridges seen and unseen categories using text descriptions or attribute vectors.",
    builder: "ZSL tests unseen classes (GZSL adds seen+unseen) using semantic auxiliary bridges (attributes/captions/embeddings).",
    stage: {
      kind: "compare-pair",
      leftTitle: "Classic ZSL (Disjoint Unseen)",
      leftSubtitle: "Test set has ONLY unseen classes · unrealistic strict split",
      rightTitle: "Generalized ZSL (GZSL)",
      rightSubtitle: "Test set mixes seen + unseen classes · matches real world",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "11.1 Zero-Shot Computer Vision: Generalization & Semantic Bridges",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit11/1",
      cardlets: [
        "Generalization handles unseen samples from the same training distribution; Domain Adaptation bridges shifted distributions (real cats -> cartoon cats); Zero-Shot Learning (ZSL) classifies brand-new classes never seen during training.",
        "ZSL is supervised heterogeneous transfer learning ('dataless classification', 2008–2009; Generalized ZSL, 2013): it bridges visual features and unseen classes via Semantic/Auxiliary Information (attribute vectors, textual descriptions, or class-label embeddings).",
        "CLIP (2021) transformed ZSL into the post-CLIP era by learning a joint vision-language embedding space from 400M+ web image-text pairs.",
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 11.2 Embedding vs Generative ZSL & Related Paradigms (+ Unit 11 Quiz)
  // =========================================================================
  {
    id: "cv-11-2-zsl-methods",
    courseId: "computer-vision-course",
    chapterNumber: 11,
    unitCode: "11.2",
    unitTitle: "Embedding vs Generative ZSL & Unit 11 Quiz",
    hook: "Compare matching shared embeddings with hallucinating features for unseen classes.",
    intuition: "Either project images and words into one space, or synthesize unseen class features.",
    builder: "Embedding ZSL (CLIP) vs Generative ZSL (CVAE); contrast with OSR, OOD, and Open-Vocabulary Learning.",
    stage: {
      kind: "quiz-preview",
      question: "How does Open Set Recognition (OSR) differ from Zero-Shot Learning (ZSL)?",
      options: [
        { text: "OSR only flags whether a sample belongs to seen classes or 'unknown', without naming the unseen class", correct: true },
        { text: "OSR generates 3D NeRF meshes of every unseen object", correct: false },
        { text: "OSR requires labeled training images of every unseen class", correct: false },
      ],
      explanation: "OSR acts like 'Boolean ZSL' (known vs unknown), whereas ZSL predicts specific unseen class labels via semantic bridges.",
    },
    reference: {
      hfTitle: "11.2 ZSL Methods (Embedding vs Generative) & Related Paradigms",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit11/1",
      cardlets: [
        "Embedding-based ZSL (e.g., CLIP) projects visual and semantic representations into a shared space and predicts the nearest semantic neighbor; Generative-based ZSL (e.g., CVAE) synthesizes visual features for unseen classes from semantic attributes to turn ZSL into supervised training.",
        "Closely related problems: Domain Adaptation (requires target-domain data), Open Set Recognition (detects seen vs unknown), Out-of-Distribution (OOD) detection (flags distribution shifts), and Open Vocabulary Learning (handles both seen and arbitrary new classes/tasks).",
      ],
      codeSnippet: `from transformers import pipeline

zsl = pipeline("zero-shot-image-classification", model="openai/clip-vit-base-patch32")
preds = zsl(image, candidate_labels=["tiger", "lion", "zebra", "falcon"])`,
      summaryOutput: "Ranks unseen candidate labels via CLIP image-text cosine similarity",
      quizzes: [
        {
          id: "cv-u11-q1",
          question: "1. Is Zero-Shot Learning considered unsupervised learning?",
          options: [
            { text: "No — it is supervised heterogeneous transfer learning using semantic auxiliary information for unseen classes", correct: true },
            { text: "Yes — it never uses any labels or semantic descriptions during training", correct: false },
            { text: "Yes — it only runs k-means on raw pixels", correct: false },
          ],
          explanation: "ZSL relies on labeled seen classes plus semantic descriptions (attributes, text, embeddings) to bridge to unseen classes.",
        },
        {
          id: "cv-u11-q2",
          question: "2. What are the three common forms of Semantic / Auxiliary Information in ZSL?",
          options: [
            { text: "Attribute vectors, textual descriptions/captions, and class label embeddings", correct: true },
            { text: "JPEG headers, EXIF GPS tags, and file timestamps", correct: false },
            { text: "Optimizer momentum buffers, learning rates, and batch sizes", correct: false },
          ],
          explanation: "Attributes, captions, and word embeddings connect visual features of seen classes to unseen concepts.",
        },
        {
          id: "cv-u11-q3",
          question: "3. Which paradigm extends ZSL to handle seen classes plus potentially infinite new classes and tasks?",
          options: [
            { text: "Open Vocabulary Learning (OVL)", correct: true },
            { text: "Closed-set supervised classification", correct: false },
            { text: "Fixed 10-class MNIST classification", correct: false },
          ],
          explanation: "Open Vocabulary Learning generalizes across seen and arbitrary unseen categories.",
        },
      ],
    },
  },
];
