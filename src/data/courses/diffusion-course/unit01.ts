import type { LearningCard } from "../../../types/curriculum";

export const DIFFUSION_UNIT_01_CARDS: LearningCard[] = [
  // =========================================================================
  // 1.1 Introduction to Diffusion Models
  // =========================================================================
  {
    id: "diff-1-1-intro",
    courseId: "diffusion-course",
    chapterNumber: 1,
    unitCode: "1.1",
    unitTitle: "What Are Diffusion Models?",
    hook: "How do diffusion models turn pure static into crisp images?",
    intuition: "They start from random noise and remove a tiny bit over many steps.",
    builder: "Forward process adds Gaussian noise; reverse UNet predicts noise to iteratively denoise.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Forward Diffusion (Training)",
      leftSubtitle: "Clean image x0 -> add scheduled noise -> noisy xt",
      rightTitle: "Reverse Diffusion (Sampling)",
      rightSubtitle: "Pure noise xT -> iterative UNet denoising -> crisp x0",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "Unit 1: An Introduction to Diffusion Models",
      hfUrl: "https://huggingface.co/learn/diffusion-course/unit1/1",
      cardlets: [
        "Generative models learn to synthesize diverse outputs resembling the training distribution without copying exact training examples.",
        "Diffusion works iteratively: starting from pure Gaussian noise, each step estimates a cleaner target and nudges the sample slightly so early errors can be corrected later.",
        "Training loop in 5 steps: (1) load training images, (2) add noise at varying random timesteps, (3) pass noisy images into the model, (4) score denoising accuracy via MSE, (5) update weights.",
        "Course roadmap (Apache-2.0): Unit 1 covers Diffusers & from-scratch DDPM; Unit 2 covers fine-tuning, guidance, and class conditioning; Unit 3 covers Stable Diffusion; Unit 4 covers DDIM inversion & audio diffusion.",
      ],
      table: {
        headers: ["Unit", "Focus", "Key Notebooks"],
        rows: [
          ["Unit 1", "Diffusion fundamentals & UNet", "Introduction to Diffusers, Diffusion from Scratch"],
          ["Unit 2", "Fine-tuning, guidance & conditioning", "Fine-Tuning & Guidance, Class-Conditioned MNIST"],
          ["Unit 3", "Latent diffusion & text prompts", "Stable Diffusion Intro, DreamBooth Hackathon"],
          ["Unit 4", "Inversion, editing & audio", "DDIM Inversion, Diffusion for Audio"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.2a Introduction to Diffusers: Pipelines & Schedulers
  // =========================================================================
  {
    id: "diff-1-2a-diffusers-schedulers",
    courseId: "diffusion-course",
    chapterNumber: 1,
    unitCode: "1.2a",
    unitTitle: "Diffusers: Pipelines & Schedulers",
    hook: "Three core building blocks power every Diffusers workflow.",
    intuition: "Pipelines wrap everything; models predict noise; schedulers control noise levels.",
    builder: "DDPMScheduler computes sqrt(alpha_bar) signal scaling and adds noise via add_noise().",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Load Dataset", detail: "huggan/smithsonian_butterflies (32px)" },
        { label: "2. DDPMScheduler", detail: "squaredcos_cap_v2 · T=1000" },
        { label: "3. add_noise()", detail: "q(xt|x0) = sqrt(ā_t)x0 + sqrt(1-ā_t)ε" },
      ],
    },
    reference: {
      hfTitle: "1.2 Introduction to 🤗 Diffusers — MVP Pipeline & Schedulers",
      hfUrl: "https://huggingface.co/learn/diffusion-course/unit1/2",
      cardlets: [
        "🤗 Diffusers divides its API into three pillars: Pipelines (end-to-end inference like `DDPMPipeline`), Models (architectures like `UNet2DModel`), and Schedulers (`DDPMScheduler`, `DDIMScheduler`).",
        "Training images are normalized to `[-1, 1]` via `transforms.Normalize([0.5], [0.5])` so pixel magnitudes match standard Gaussian noise.",
        "Closed-form forward noising jumps directly to any timestep t: `noisy_x = sqrt(alpha_bar_t) * x0 + sqrt(1 - alpha_bar_t) * noise`, handled automatically by `noise_scheduler.add_noise(xb, noise, timesteps)`.",
        "For small images like 32×32 butterflies, the cosine schedule (`beta_schedule='squaredcos_cap_v2'`) preserves structure better than a linear beta schedule.",
      ],
      codeSnippet: `from diffusers import DDPMPipeline, DDPMScheduler
import torch

# Quick inference with a pretrained butterfly pipeline
butterfly_pipe = DDPMPipeline.from_pretrained("johnowhitaker/ddpm-butterflies-32px")
images = butterfly_pipe(batch_size=8).images

# Define noise schedule for training
noise_scheduler = DDPMScheduler(
    num_train_timesteps=1000,
    beta_schedule="squaredcos_cap_v2",
)
timesteps = torch.linspace(0, 999, 8).long()
noise = torch.randn_like(xb)
noisy_xb = noise_scheduler.add_noise(xb, noise, timesteps)`,
      summaryOutput: "X shape: torch.Size([8, 3, 32, 32]) | Noisy X shape: torch.Size([8, 3, 32, 32])",
      rawOutput: `X shape: torch.Size([8, 3, 32, 32])
Noisy X shape torch.Size([8, 3, 32, 32])`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.2b UNet2DModel, Training Loop & Hub Sharing
  // =========================================================================
  {
    id: "diff-1-2b-unet-training",
    courseId: "diffusion-course",
    chapterNumber: 1,
    unitCode: "1.2b",
    unitTitle: "UNet2DModel, Training & Hub",
    hook: "Why does a UNet predict noise instead of clean pixels?",
    intuition: "Skip connections keep fine details while the network predicts exact added noise.",
    builder: "UNet2DModel mixes DownBlock2D and AttnDownBlock2D; MSE loss trains against sampled epsilon.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a Diffusers training/inference component to inspect its role:",
      items: [
        { label: "UNet2DModel", output: "Down/Up ResNet + spatial self-attention + skip links" },
        { label: "Training Loss", output: "F.mse_loss(noise_pred, noise) with AdamW(lr=4e-4)" },
        { label: "Sampling Loop", output: "noise_scheduler.step(residual, t, sample).prev_sample" },
        { label: "Accelerate + Hub", output: "accelerate launch train_unconditional.py -> push_to_hub" },
      ],
    },
    reference: {
      hfTitle: "1.2 UNet2DModel, PyTorch Training Loop & 🤗 Accelerate",
      hfUrl: "https://huggingface.co/learn/diffusion-course/unit1/2",
      cardlets: [
        "`UNet2DModel` processes `(B, 3, 32, 32)` images through `DownBlock2D` and `AttnDownBlock2D` (self-attention placed at lower resolutions to save VRAM) and mirrors them with `AttnUpBlock2D` and `UpBlock2D`.",
        "During training, each batch samples random timesteps `t ~ Uniform(0, 1000)`, corrupts clean images with `noise`, and minimizes `F.mse_loss(noise_pred, noise)`.",
        "Saving with `DDPMPipeline(unet=model, scheduler=noise_scheduler).save_pretrained('my_pipeline')` writes `model_index.json`, `scheduler/`, and `unet/` ready for `HfApi` upload.",
        "For longer multi-GPU runs, Diffusers ships `train_unconditional.py` launched via `accelerate launch` with mixed precision and experiment logging.",
      ],
      codeSnippet: `import torch
import torch.nn.functional as F
from diffusers import UNet2DModel, DDPMScheduler, DDPMPipeline

model = UNet2DModel(
    sample_size=32, in_channels=3, out_channels=3, layers_per_block=2,
    block_out_channels=(64, 128, 128, 256),
    down_block_types=("DownBlock2D", "DownBlock2D", "AttnDownBlock2D", "AttnDownBlock2D"),
    up_block_types=("AttnUpBlock2D", "AttnUpBlock2D", "UpBlock2D", "UpBlock2D"),
).to(device)

optimizer = torch.optim.AdamW(model.parameters(), lr=4e-4)
noise = torch.randn_like(clean_images)
timesteps = torch.randint(0, 1000, (clean_images.shape[0],), device=device).long()
noisy_images = noise_scheduler.add_noise(clean_images, noise, timesteps)
noise_pred = model(noisy_images, timesteps, return_dict=False)[0]
loss = F.mse_loss(noise_pred, noise)
loss.backward(); optimizer.step(); optimizer.zero_grad()`,
      summaryOutput: "Epoch 5 loss: 0.163 -> Epoch 30 loss: 0.075 (butterflies generated)",
      rawOutput: `Epoch:5, loss: 0.16273280512541533
Epoch:10, loss: 0.11161588924005628
Epoch:20, loss: 0.08302505919709802
Epoch:30, loss: 0.07474562455900013`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.3 Diffusion Models from Scratch (MNIST + Unit 1 Quiz)
  // =========================================================================
  {
    id: "diff-1-3-from-scratch",
    courseId: "diffusion-course",
    chapterNumber: 1,
    unitCode: "1.3",
    unitTitle: "Diffusion from Scratch & Unit 1 Quiz",
    hook: "Build a working UNet diffusion model in 30 lines of PyTorch.",
    intuition: "Mix clean digits with noise, predict the clean image, and step iteratively.",
    builder: "BasicUNet adds skip connections; Diffusers improves it with timestep conditioning and epsilon targets.",
    stage: {
      kind: "quiz-preview",
      question: "Which schedule preserves structure better on small 32×32 images in DDPMScheduler?",
      options: [
        { text: "beta_schedule='squaredcos_cap_v2'", correct: true },
        { text: "beta_end=0.004 with no noise", correct: false },
        { text: "Removing the timestep input t", correct: false },
      ],
      explanation: "The cosine schedule ('squaredcos_cap_v2') avoids destroying small 32px image structure too early.",
    },
    reference: {
      hfTitle: "1.3 Diffusion Models from Scratch (BasicUNet on MNIST)",
      hfUrl: "https://huggingface.co/learn/diffusion-course/unit1/3",
      cardlets: [
        "Toy linear corruption mixes input `x` and uniform random noise: `x * (1 - amount) + noise * amount` with `amount` reshaped to `(B, 1, 1, 1)`.",
        "`BasicUNet` (~300k params) uses three `Conv2d(..., kernel_size=5, padding=2)` down layers, `SiLU` activations, `MaxPool2d(2)`, `Upsample(scale_factor=2)`, and additive skip connections (`x += h.pop()`).",
        "Unlike `BasicUNet` (which predicts clean `x0` directly without `t`), Diffusers' `UNet2DModel` injects sinusoidal timestep embeddings into ResNet blocks and predicts noise `epsilon` with a variance-preserving DDPM schedule.",
      ],
      codeSnippet: `class BasicUNet(nn.Module):
    def __init__(self, in_channels=1, out_channels=1):
        super().__init__()
        self.down_layers = nn.ModuleList([
            nn.Conv2d(in_channels, 32, 5, padding=2),
            nn.Conv2d(32, 64, 5, padding=2),
            nn.Conv2d(64, 64, 5, padding=2),
        ])
        self.up_layers = nn.ModuleList([
            nn.Conv2d(64, 64, 5, padding=2),
            nn.Conv2d(64, 32, 5, padding=2),
            nn.Conv2d(32, out_channels, 5, padding=2),
        ])
        self.act = nn.SiLU()
        self.downscale = nn.MaxPool2d(2)
        self.upscale = nn.Upsample(scale_factor=2)

    def forward(self, x):
        h = []
        for i, l in enumerate(self.down_layers):
            x = self.act(l(x))
            if i < 2: h.append(x); x = self.downscale(x)
        for i, l in enumerate(self.up_layers):
            if i > 0: x = self.upscale(x); x += h.pop()
            x = self.act(l(x))
        return x`,
      summaryOutput: "BasicUNet(torch.rand(8, 1, 28, 28)).shape -> torch.Size([8, 1, 28, 28]) (~309k params)",
      quizzes: [
        {
          id: "diff-u1-q1",
          question: "1. What are the three core component classes in the 🤗 Diffusers API?",
          options: [
            { text: "Pipelines, Models (e.g., UNet2DModel), and Schedulers", correct: true },
            { text: "Tokenizers, FeatureExtractors, and Collators", correct: false },
            { text: "Optimizers, LossFunctions, and DataLoaders", correct: false },
          ],
          explanation: "Diffusers centers on Pipelines for end-to-end sampling, Models for neural denoising, and Schedulers for noising/stepping.",
        },
        {
          id: "diff-u1-q2",
          question: "2. Why do we normalize training images with transforms.Normalize([0.5], [0.5]) before adding noise?",
          options: [
            { text: "To map pixels from [0, 1] into [-1, 1], matching zero-mean unit-variance noise", correct: true },
            { text: "To convert RGB images to grayscale", correct: false },
            { text: "To double the spatial resolution of the UNet", correct: false },
          ],
          explanation: "DDPM forward diffusion adds standard normal noise N(0, I) centered at 0, so inputs are scaled to [-1, 1].",
        },
        {
          id: "diff-u1-q3",
          question: "3. In UNet2DModel, why are spatial self-attention blocks (AttnDownBlock2D) placed at the lowest resolutions?",
          options: [
            { text: "Self-attention memory scales quadratically with spatial pixels, so small feature maps save VRAM", correct: true },
            { text: "Convolution layers cannot run on small feature maps", correct: false },
            { text: "Attention only works on single-channel tensors", correct: false },
          ],
          explanation: "Attention complexity is O((H×W)²); keeping it in deeper, smaller feature maps avoids out-of-memory errors.",
        },
        {
          id: "diff-u1-q4",
          question: "4. During the unit1/2 training loop, what is the UNet's prediction target in F.mse_loss(noise_pred, target)?",
          options: [
            { text: "The random Gaussian noise epsilon that was added to the clean image", correct: true },
            { text: "The integer class label of the butterfly", correct: false },
            { text: "The timestep index t", correct: false },
          ],
          explanation: "Standard DDPM training minimizes MSE between the model's noise prediction and the actual sampled noise.",
        },
      ],
    },
  },
];
