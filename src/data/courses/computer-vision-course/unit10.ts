import type { LearningCard } from "../../../types/curriculum";

export const CV_UNIT_10_CARDS: LearningCard[] = [
  // =========================================================================
  // 10.1 Synthetic Data Creation: BlenderProc, DCGANs & Point Clouds
  // =========================================================================
  {
    id: "cv-10-1-synthetic-render-dcgan",
    courseId: "computer-vision-course",
    chapterNumber: 10,
    unitCode: "10.1",
    unitTitle: "3D Renderers, DCGANs & Synthetic Data",
    hook: "What if real training images are scarce, private, or costly?",
    intuition: "Simulate photorealistic 3D scenes or train generative models to synthesize labeled data.",
    builder: "BlenderProc renders free ground-truth 3D labels; DCGAN synthesizes medical images; watch privacy leaks.",
    stage: {
      kind: "compare-pair",
      leftTitle: "3D Simulation (CAD / BlenderProc)",
      leftSubtitle: "Exact ground-truth boxes/masks · limited realism & diversity",
      rightTitle: "Deep Generative (DCGAN / Diffusion)",
      rightSubtitle: "High diversity & domain style · risks bias, repetition & leakage",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "10.1 Synthetic Data, 3D Rendering (BlenderProc) & DCGAN",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit10/introduction",
      cardlets: [
        "Synthetic data mimics real data's statistical properties to solve scarcity (e.g., medical imaging), high annotation cost, class imbalance, and data-sharing privacy constraints.",
        "Physically-based 3D renderers like `BlenderProc` generate photorealistic scenes with exact free ground-truth segmentation masks, depth, and bounding boxes.",
        "`DCGAN` trains generator vs discriminator to synthesize domain imagery (e.g., synthetic lung X-rays), while point-cloud methods synthesize 3D geometric training data.",
        "Critical warning: synthetic data is NOT automatically private—generative models can memorize outliers and leak training samples unless paired with Differential Privacy.",
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 10.2 Synthetic Data with Diffusion, SDXL Turbo & Auto-Labeling (+ Unit 10 Quiz)
  // =========================================================================
  {
    id: "cv-10-2-diffusion-autolabel",
    courseId: "computer-vision-course",
    chapterNumber: 10,
    unitCode: "10.2",
    unitTitle: "SDXL Turbo, Auto-Labeling & Unit 10 Quiz",
    hook: "Generate custom datasets with diffusion and auto-label them using OWLv2 and BLIP-2.",
    intuition: "Personalize diffusion for rare scenes, generate fast with SDXL Turbo, and label via VLMs.",
    builder: "Textual Inversion, LoRA, DreamBooth, Custom Diffusion, SDXL Turbo + OWLv2/BLIP-2 labeling.",
    stage: {
      kind: "quiz-preview",
      question: "Is synthetic data produced by a deep generative model automatically privacy-safe for medical datasets?",
      options: [
        { text: "No — generative models can memorize and leak training examples unless formal Differential Privacy is enforced", correct: true },
        { text: "Yes — any generated image is mathematically unlinked from training data", correct: false },
        { text: "Yes — as long as images are saved as PNG instead of JPEG", correct: false },
      ],
      explanation: "Overparameterized GANs and diffusion models can memorize outliers; privacy requires mechanisms like differentially private training.",
    },
    reference: {
      hfTitle: "10.2 Synthetic Data with Diffusion Models, SDXL Turbo & Auto-Labeling",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit10/datagen-diffusion-models",
      cardlets: [
        "Personalizing diffusion for dataset creation: `Textual Inversion` (learns a new token embedding), `LoRA` (low-rank weight updates), `DreamBooth` (full subject binding with rare token), and `Custom Diffusion` (learns multiple concepts simultaneously).",
        "Distilled fast generators like `stabilityai/sdxl-turbo` generate synthetic training images in 1–4 steps.",
        "Automated dataset annotation notebooks combine `OWLv2` (open-vocabulary bounding boxes) and `BLIP-2` (automated image captions) to build labeled datasets at scale.",
      ],
      codeSnippet: `from diffusers import AutoPipelineForText2Image
import torch

pipe = AutoPipelineForText2Image.from_pretrained("stabilityai/sdxl-turbo", torch_dtype=torch.float16, variant="fp16")
image = pipe(prompt="CCTV footage of a warehouse forklift aisle", num_inference_steps=1, guidance_scale=0.0).images[0]`,
      summaryOutput: "1-step SDXL Turbo synthetic image generation (pair with OWLv2/BLIP-2 labeling)",
      quizzes: [
        {
          id: "cv-u10-q1",
          question: "1. What is the key advantage of Custom Diffusion over single-concept DreamBooth for synthetic datasets?",
          options: [
            { text: "It can learn multiple concepts simultaneously while updating only a lightweight subset of weights", correct: true },
            { text: "It requires zero training images", correct: false },
            { text: "It replaces images with 3D audio spectrograms", correct: false },
          ],
          explanation: "Custom Diffusion fine-tunes cross-attention projections so multiple new concepts compose together cleanly.",
        },
        {
          id: "cv-u10-q2",
          question: "2. Which pair of models in Unit 10's notebooks automates dataset annotation for generated or raw images?",
          options: [
            { text: "OWLv2 for bounding-box detection and BLIP-2 for image captioning", correct: true },
            { text: "Wav2Vec2 for bounding boxes and SpeechT5 for captions", correct: false },
            { text: "BasicUNet for detection and ResNet-18 for captions", correct: false },
          ],
          explanation: "OWLv2 auto-labels object bounding boxes from text queries while BLIP-2 generates rich captions.",
        },
        {
          id: "cv-u10-q3",
          question: "3. What is a major strength of BlenderProc (3D rendering) compared to GANs/Diffusion for synthetic data?",
          options: [
            { text: "Exact pixel-accurate ground-truth labels (masks, depth, pose, boxes) come directly from the simulator", correct: true },
            { text: "Zero setup effort for photorealistic human faces", correct: false },
            { text: "Infinite diversity without modeling 3D assets", correct: false },
          ],
          explanation: "3D renderers know exact scene geometry, producing error-free annotations automatically.",
        },
      ],
    },
  },
];
