import type { LearningCard } from "../../../types/curriculum";

export const CV_UNIT_05_CARDS: LearningCard[] = [
  // =========================================================================
  // 5.1 Generative vs Discriminative Models & Evaluation (VAEs, FID, CLIP Score)
  // =========================================================================
  {
    id: "cv-5-1-generative-metrics",
    courseId: "computer-vision-course",
    chapterNumber: 5,
    unitCode: "5.1",
    unitTitle: "Generative Models, VAEs & Evaluation Metrics",
    hook: "How do you score generated art without a single ground truth?",
    intuition: "Generative models learn data distributions; FID and CLIP Score measure realism and prompt fit.",
    builder: "VAEs regularize latent space via KL divergence; evaluate with FID (lower=better), SSIM, PSNR, CLIP Score.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a generative vision metric to check its meaning:",
      items: [
        { label: "FID (Lower = Better)", output: "Fréchet distance between real & fake Inception-v3 features" },
        { label: "CLIP Score (0–100)", output: "Cosine similarity between prompt & generated image" },
        { label: "PSNR (dB)", output: "Reconstruction fidelity; 25–34 OK, 34+ very good" },
        { label: "SSIM (0–1)", output: "Luminance, contrast & structural similarity (1 = exact)" },
      ],
    },
    reference: {
      hfTitle: "5.1 Generative Vision Models, VAEs & Evaluation Metrics",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit5/generative-models/introduction/introduction",
      cardlets: [
        "Discriminative models learn decision boundaries between classes (`P(y|x)`), whereas generative models learn the underlying data distribution (`P(x)` or `P(x|y)`) to synthesize new samples.",
        "Variational Autoencoders (VAEs) encode inputs into a continuous Gaussian latent distribution `(mu, sigma)` regularized by KL divergence + reconstruction loss, preventing dead gaps in latent space.",
        "Fréchet Inception Distance (FID) compares Inception-v3 feature distributions of real vs generated images (lower = sharper, closer to real data), while `CLIP Score` evaluates text-to-image alignment without needing reference images.",
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.2 GANs, StyleGAN & CycleGAN
  // =========================================================================
  {
    id: "cv-5-2-gans-stylegan-cyclegan",
    courseId: "computer-vision-course",
    chapterNumber: 5,
    unitCode: "5.2",
    unitTitle: "GANs, StyleGAN & CycleGAN",
    hook: "Two rival networks—a forger and a detective—teach each other photorealism.",
    intuition: "The Generator creates fake images while the Discriminator spots fakes in a minimax game.",
    builder: "StyleGAN injects latent styles via AdaIN; CycleGAN translates unpaired domains with cycle-consistency loss.",
    stage: {
      kind: "compare-pair",
      leftTitle: "StyleGAN (Noise -> High-Res Face)",
      leftSubtitle: "Mapping network z->w · coarse-to-fine style injection",
      rightTitle: "CycleGAN (Unpaired Image->Image)",
      rightSubtitle: "Horse <-> Zebra via cycle-consistency loss F(G(x)) ≈ x",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "5.2 GANs, StyleGAN Variants & CycleGAN",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit5/generative-models/introduction/introduction",
      cardlets: [
        "Generative Adversarial Networks (GANs) pit a Generator `G(z)` against a Discriminator `D(x)` trying to distinguish real from synthetic images.",
        "`StyleGAN` maps latent noise `z` through an MLP into an intermediate disentangled style vector `w`, injecting style at multiple resolutions for fine control over pose, hair, and lighting.",
        "`CycleGAN` performs unpaired image-to-image translation (e.g., horses <-> zebras, summer <-> winter) without paired training photos by enforcing cycle consistency (`F(G(x)) ≈ x`).",
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 5.3 Diffusion Control: DreamBooth, LoRA & ControlNet (+ Unit 5 Quiz)
  // =========================================================================
  {
    id: "cv-5-3-control-lora-controlnet",
    courseId: "computer-vision-course",
    chapterNumber: 5,
    unitCode: "5.3",
    unitTitle: "SDXL LoRA, ControlNet & Unit 5 Quiz",
    hook: "Lock image pose or edges with ControlNet and restyle via lightweight LoRA.",
    intuition: "LoRA swaps style in small weight files; ControlNet guides diffusion using edges, depth, or pose.",
    builder: "StableDiffusionXLPipeline.load_lora_weights() + fuse_lora(0.8); ControlNet conditions spatial layout.",
    stage: {
      kind: "quiz-preview",
      question: "How does ControlNet keep generated diffusion images faithful to a specific pose or edge outline?",
      options: [
        { text: "It conditions the diffusion model with an extra spatial map (edges, depth, or pose) alongside the text prompt", correct: true },
        { text: "It replaces the VAE with a CycleGAN discriminator", correct: false },
        { text: "It freezes guidance_scale at 0", correct: false },
      ],
      explanation: "ControlNet injects spatial conditioning maps (Canny edges, OpenPose, depth) so every generated image obeys the input structure.",
    },
    reference: {
      hfTitle: "5.3 Control over Diffusion Models: DreamBooth, LoRA & ControlNet",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit5/generative-models/diffusion-models/simple-explanation",
      cardlets: [
        "DreamBooth teaches Stable Diffusion a specific subject from ~4 photos using a rare token, whereas `LoRA` (Low-Rank Adaptation) freezes base weights and trains compact 50–500 MB rank-factorized adapter matrices.",
        "In `diffusers`, load and blend SDXL LoRA weights dynamically with `pipe.load_lora_weights(...)` and `pipe.fuse_lora(lora_scale=0.8)` (`unfuse_lora()` restores the base model).",
        "`ControlNet` adds spatial conditioning (Canny edges, depth maps, human pose skeletons) so outputs keep exact composition across diverse prompts and styles.",
        "Privacy & Societal Concerns: generative models risk deepfakes, copyright disputes, and amplifying dataset biases—requiring watermarking, model cards, and consent safeguards.",
      ],
      codeSnippet: `from diffusers import StableDiffusionXLPipeline
import torch

pipe = StableDiffusionXLPipeline.from_pretrained(
    "stabilityai/stable-diffusion-xl-base-1.0",
    torch_dtype=torch.float16,
)
pipe.load_lora_weights("ostris/crayon_style_lora_sdxl")
pipe.fuse_lora(lora_scale=0.8)`,
      summaryOutput: "Fuses SDXL crayon-style LoRA weights at scale 0.8 (reversible via unfuse_lora)",
      quizzes: [
        {
          id: "cv-u5-q1",
          question: "1. For Fréchet Inception Distance (FID), does a lower or higher score indicate better image quality?",
          options: [
            { text: "Lower is better (smaller distance between real and generated Inception-v3 feature distributions)", correct: true },
            { text: "Higher is better (maximum distance from real data)", correct: false },
            { text: "FID is always fixed at 1.0", correct: false },
          ],
          explanation: "FID measures the Fréchet distance between real and generated feature Gaussians; 0 means identical distributions.",
        },
        {
          id: "cv-u5-q2",
          question: "2. How does CycleGAN learn image-to-image translation without paired before/after training images?",
          options: [
            { text: "Cycle-consistency loss ensures translating A -> B -> A reconstructs the original image A", correct: true },
            { text: "It uses CLIP text prompts for every pixel", correct: false },
            { text: "It requires exact 3D mesh scans of every object", correct: false },
          ],
          explanation: "Cycle-consistency constrains the forward and inverse generators so content is preserved across unpaired domains.",
        },
        {
          id: "cv-u5-q3",
          question: "3. Why are LoRA adapters preferred over full DreamBooth fine-tuning for sharing SDXL styles?",
          options: [
            { text: "LoRA files are small (50–500 MB), fast to train, and can be fused/unfused on top of a frozen base model", correct: true },
            { text: "LoRA eliminates the need for a text prompt", correct: false },
            { text: "LoRA converts diffusion models into 1-step GANs automatically", correct: false },
          ],
          explanation: "Low-rank adapter matrices adapt behavior efficiently without duplicating multi-gigabyte base checkpoints.",
        },
      ],
    },
  },
];
