import type { LearningCard } from "../../../types/curriculum";

export const CV_UNIT_13_CARDS: LearningCard[] = [
  // =========================================================================
  // 13.1 Hiera & I-JEPA: Pretext Tasks Over Architectural Complexity
  // =========================================================================
  {
    id: "cv-13-1-hiera-ijepa",
    courseId: "computer-vision-course",
    chapterNumber: 13,
    unitCode: "13.1",
    unitTitle: "Hiera (MAE) & I-JEPA",
    hook: "Can a stronger pretraining task replace complex hierarchical ViT blocks?",
    intuition: "Hiera strips away custom vision modules by pretraining with Masked Autoencoders instead.",
    builder: "Hiera simplifies MViTv2 via 75% patch masking (MAE); I-JEPA predicts masked latent blocks.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Hiera (MAE Pretraining)",
      leftSubtitle: "Drops ~75% patches -> learns spatial bias without MViTv2 bloat",
      rightTitle: "I-JEPA (Latent Prediction)",
      rightSubtitle: "Predicts masked block embeddings in abstract representation space",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "13.1 Outlook: Hiera & Image-based Joint-Embedding Predictive Architecture (I-JEPA)",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit13/hiera",
      cardlets: [
        "`Hiera` (Hierarchical Vision Transformer) proves hierarchical ViTs don't need slow, bespoke relative-pos/shifted-window tricks from `MViTv2`—pretraining with Masked Autoencoders (MAE, masking ~75% of patches) teaches spatial reasoning directly, making Hiera faster and more accurate.",
        "`I-JEPA` (Meta AI) avoids wasting capacity on pixel-level reconstruction (like MAE) or brittle hand-crafted view augmentations (like SimCLR): given a context block, it predicts abstract Transformer representations of masked target blocks.",
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 13.2 Retention in Vision (ViR / MaSA) & Hyena (+ Unit 13 Quiz)
  // =========================================================================
  {
    id: "cv-13-2-retention-hyena",
    courseId: "computer-vision-course",
    chapterNumber: 13,
    unitCode: "13.2",
    unitTitle: "Retention Networks, Hyena & Unit 13 Quiz",
    hook: "Replace quadratic self-attention with O(1) retention and sub-quadratic Hyena convolutions.",
    intuition: "RetNet and Hyena process high-resolution patches fast without KV caches or quadratic memory.",
    builder: "ViR uses Multi-Head Retention (parallel/recurrent/chunkwise); MaSA adds Manhattan decay; Hyena gates long convs.",
    stage: {
      kind: "quiz-preview",
      question: "What inference advantage does Multi-Head Retention give ViR over standard Vision Transformers?",
      options: [
        { text: "Recurrent inference runs in O(1) memory/compute per step without a KV cache while training in parallel", correct: true },
        { text: "It forces all images to be 1D audio waveforms", correct: false },
        { text: "It eliminates all learnable weights from the network", correct: false },
      ],
      explanation: "RetNet/ViR supports parallel GPU training, O(1) recurrent inference without KV cache, and chunkwise long-sequence mode.",
    },
    reference: {
      hfTitle: "13.2 Retention in Vision (ViR / MaSA) & Hyena Operators",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit13/retention",
      cardlets: [
        "`ViR` (Vision Retention Networks) replaces Multi-Head Attention with Multi-Head Retention (`MHR`), switching seamlessly between Parallel (fast GPU training), Recurrent (`O(1)` inference without KV cache), and Chunkwise modes.",
        "`MaSA` (Manhattan Self-Attention) adapts RetNet's 1D temporal decay into a 2D bidirectional Manhattan-distance spatial decay decomposed along horizontal and vertical axes for linear complexity.",
        "`Hyena` generalizes `H3` into a sub-quadratic attention surrogate using implicitly parameterized long convolutions (global receptive field) interleaved with multiplicative gating.",
      ],
      quizzes: [
        {
          id: "cv-u13-q1",
          question: "1. What is the core insight behind Hiera's design compared to MViTv2 or Swin?",
          options: [
            { text: "Strong MAE (75% masked patch) pretraining lets a simple hierarchical ViT learn spatial bias without complex architectural add-ons", correct: true },
            { text: "Replacing all neural layers with SIFT descriptors", correct: false },
            { text: "Training exclusively on 1D text prompts", correct: false },
          ],
          explanation: "Hiera removes specialized vision blocks from MViTv2 and relies on MAE pretraining for speed and accuracy.",
        },
        {
          id: "cv-u13-q2",
          question: "2. How does I-JEPA differ from Masked Autoencoders (MAE) during self-supervised pretraining?",
          options: [
            { text: "I-JEPA predicts embeddings of target blocks in latent space rather than reconstructing raw pixels", correct: true },
            { text: "I-JEPA requires manual ImageNet-21K class labels", correct: false },
            { text: "I-JEPA is a GAN discriminator for 3D meshes", correct: false },
          ],
          explanation: "Predicting semantic latent representations avoids spending capacity on unpredictable low-level pixel details.",
        },
        {
          id: "cv-u13-q3",
          question: "3. How does the Hyena operator replace O(N²) self-attention?",
          options: [
            { text: "By recursively combining implicitly parameterized long convolutions (global receptive field) with element-wise gating", correct: true },
            { text: "By cropping 90% of the image before encoding", correct: false },
            { text: "By running K-nearest neighbors in RGB space", correct: false },
          ],
          explanation: "Hyena achieves sub-quadratic global mixing via FFT-accelerated long convolutions and multiplicative gating.",
        },
      ],
    },
  },
];
