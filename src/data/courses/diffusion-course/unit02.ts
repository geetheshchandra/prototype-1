import type { LearningCard } from "../../../types/curriculum";

export const DIFFUSION_UNIT_02_CARDS: LearningCard[] = [
  // =========================================================================
  // 2.1 Fine-Tuning, Guidance & Conditioning Overview
  // =========================================================================
  {
    id: "diff-2-1-overview",
    courseId: "diffusion-course",
    chapterNumber: 2,
    unitCode: "2.1",
    unitTitle: "Fine-Tuning vs Guidance vs Conditioning",
    hook: "How do we steer an unconditional diffusion model toward what we want?",
    intuition: "Fine-tune weights for a new style, guide sampling with losses, or pass conditions.",
    builder: "Transfer pretrained denoisers (LSUN Bedrooms -> WikiArt) or inject embeddings at inference/training.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Guidance (Inference-Time)",
      leftSubtitle: "Steers an existing unconditional model via loss gradients",
      rightTitle: "Conditioning (Training-Time)",
      rightSubtitle: "Feeds labels, masks, or text embeddings into the UNet",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "Unit 2: Fine-Tuning, Guidance and Conditioning",
      hfUrl: "https://huggingface.co/learn/diffusion-course/unit2/1",
      cardlets: [
        "Fine-tuning starts from a pretrained denoiser (e.g., `google/ddpm-bedroom-256`) rather than random weights—even jumping across domains to `WikiArt` in 500 steps works surprisingly well.",
        "Guidance modifies the sampling trajectory of an already-trained unconditional model using gradients from any differentiable scoring function (e.g., target color or CLIP text similarity).",
        "Conditioning supplies extra inputs during training via three main mechanisms: (1) extra UNet input channels (masks/depth/expanded class embeddings), (2) adding projected vectors to ResNet block outputs (timesteps, CLIP image vectors), or (3) cross-attention layers for text sequences.",
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.2a Faster Sampling (DDIM) & Fine-Tuning with Gradient Accumulation
  // =========================================================================
  {
    id: "diff-2-2a-ddim-finetune",
    courseId: "diffusion-course",
    chapterNumber: 2,
    unitCode: "2.2a",
    unitTitle: "DDIM Sampling & Fine-Tuning",
    hook: "Cut sampling from 1,000 steps to 40 with one scheduler swap.",
    intuition: "DDIM jumps across timesteps cleanly; gradient accumulation lets small GPUs mimic big batches.",
    builder: "Swap DDIMScheduler(40 steps) and call optimizer.step() every N gradient accumulation batches.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. DDIMScheduler", detail: "set_timesteps(40) · 25x speedup" },
        { label: "2. Micro-batch Loss", detail: "batch_size=4 -> loss.backward()" },
        { label: "3. Accumulate Grads", detail: "step() every 2 steps + W&B sample logs" },
      ],
    },
    reference: {
      hfTitle: "2.2 Faster Sampling with DDIM & Fine-Tuning on 256px Images",
      hfUrl: "https://huggingface.co/learn/diffusion-course/unit2/2",
      cardlets: [
        "`DDIMScheduler.from_pretrained('google/ddpm-celebahq-256')` with `set_timesteps(40)` jumps 25 original steps per iteration, cutting generation latency dramatically.",
        "Inside a custom sampling loop, `scheduler.step(noise_pred, t, x)` returns `.prev_sample` (next less-noisy tensor) and `.pred_original_sample` (current estimate of clean `x0`).",
        "Fine-tuning at 256×256 forces small batch sizes (e.g., `batch_size=4`). Calling `loss.backward()` across `grad_accumulation_steps=2` before `optimizer.step()` reduces update variance without extra VRAM.",
        "Loss curves barely drop during domain shifts (bedrooms -> WikiArt), so visually logging sample grids to Weights & Biases (`finetune_model.py`) is essential.",
      ],
      codeSnippet: `from diffusers import DDIMScheduler, DDPMPipeline
import torch, torch.nn.functional as F

image_pipe = DDPMPipeline.from_pretrained("google/ddpm-celebahq-256").to(device)
scheduler = DDIMScheduler.from_pretrained("google/ddpm-celebahq-256")
scheduler.set_timesteps(num_inference_steps=40)
image_pipe.scheduler = scheduler

# Fine-tuning with gradient accumulation (batch_size=4, accum=2)
optimizer = torch.optim.AdamW(image_pipe.unet.parameters(), lr=1e-5)
for step, batch in enumerate(train_dataloader):
    noise = torch.randn_like(batch["images"])
    t = torch.randint(0, 1000, (batch["images"].shape[0],), device=device).long()
    noisy = image_pipe.scheduler.add_noise(batch["images"], noise, t)
    noise_pred = image_pipe.unet(noisy, t, return_dict=False)[0]
    loss = F.mse_loss(noise_pred, noise)
    loss.backward()
    if (step + 1) % 2 == 0:
        optimizer.step(); optimizer.zero_grad()`,
      summaryOutput: "Epoch 0 average loss: 0.0133 | 40-step DDIM CelebA/WikiArt samples",
      rawOutput: `Epoch 0 average loss: 0.013324214214226231`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.2b Loss Guidance, CLIP Guidance & Gradio Demo
  // =========================================================================
  {
    id: "diff-2-2b-guidance-clip-gradio",
    courseId: "diffusion-course",
    chapterNumber: 2,
    unitCode: "2.2b",
    unitTitle: "Color & CLIP Guidance + Gradio",
    hook: "Guide any unconditional diffusion model using gradients from a loss function.",
    intuition: "Measure how far the predicted image is from your goal and nudge noise accordingly.",
    builder: "Backprop color_loss or OpenCLIP Great Circle Distance w.r.t. noisy x, scaled by sqrt(alpha_bar).",
    stage: {
      kind: "sampling-dial",
      prompt: "Adjusting guidance_loss_scale on color_loss(x0, teal)",
      candidates: [
        { word: "scale=0 (unconditional)", logit: 0.0 },
        { word: "scale=5 (subtle tint)", logit: 1.4 },
        { word: "scale=40 (strong teal)", logit: 3.2 },
        { word: "scale=100 (oversaturated)", logit: 2.1 },
      ],
    },
    reference: {
      hfTitle: "2.2 Color Guidance, OpenCLIP Text Guidance & Gradio Spaces",
      hfUrl: "https://huggingface.co/learn/diffusion-course/unit2/2",
      cardlets: [
        "Guidance loop: at each step, mark `x = x.detach().requires_grad_()`, compute `x0 = scheduler.step(noise_pred, t, x).pred_original_sample`, compute `loss(x0)`, take `cond_grad = -torch.autograd.grad(loss, x)[0]`, and shift `x` before stepping.",
        "Shortcut Variant 1 keeps `requires_grad` only after the UNet forward pass (half VRAM); Variant 2 sets `requires_grad` before the UNet pass (more faithful to the data manifold).",
        "CLIP Guidance uses `open_clip` (`ViT-B-32`) with random cutouts/augmentations (`n_cuts=4`) and Squared Great Circle Distance between normalized image and text embeddings, scaled by `alpha_bar.sqrt()`.",
        "Any custom guided loop wraps cleanly into `gradio.Interface` (`gr.ColorPicker`, `gr.Slider` -> `gr.Image`) for deployment on Hugging Face Spaces.",
      ],
      codeSnippet: `# CLIP guidance step inside the DDIM loop
def clip_loss(image, text_features):
    img_feat = clip_model.encode_image(tfms(image))
    in_norm = F.normalize(img_feat.unsqueeze(1), dim=2)
    tx_norm = F.normalize(text_features.unsqueeze(0), dim=2)
    dists = in_norm.sub(tx_norm).norm(dim=2).div(2).arcsin().pow(2).mul(2)
    return dists.mean()

# Inside loop:
x = x.detach().requires_grad_()
x0 = scheduler.step(noise_pred, t, x).pred_original_sample
loss = clip_loss(x0, text_features) * guidance_scale
cond_grad -= torch.autograd.grad(loss, x)[0] / n_cuts
x = x.detach() + cond_grad * scheduler.alphas_cumprod[i].sqrt()
x = scheduler.step(noise_pred, t, x).prev_sample`,
      summaryOutput: "Step 0 Guidance loss: 7.44 -> Step 25 Guidance loss: 7.17 (rose paintings)",
      rawOutput: `Step: 0 , Guidance loss: 7.437869548797607
Step: 25 , Guidance loss: 7.174620628356934`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.3 Class-Conditioned Diffusion Model (+ Unit 2 Quiz)
  // =========================================================================
  {
    id: "diff-2-3-class-conditioned",
    courseId: "diffusion-course",
    chapterNumber: 2,
    unitCode: "2.3",
    unitTitle: "Class-Conditioned UNet & Unit 2 Quiz",
    hook: "Append a learned class embedding map so the UNet draws any digit.",
    intuition: "Turn each digit label into extra image channels so the UNet knows what to draw.",
    builder: "nn.Embedding(10, 4) expands to (B, 4, 28, 28) and concatenates with noisy x (5 channels).",
    stage: {
      kind: "quiz-preview",
      question: "Why does gradient accumulation help when fine-tuning 256×256 diffusion models on limited GPU RAM?",
      options: [
        { text: "It sums gradients over multiple small batches before stepping, reducing noisy updates without extra VRAM", correct: true },
        { text: "It compresses 256×256 images down to 32×32 automatically", correct: false },
        { text: "It removes the need for a noise scheduler during training", correct: false },
      ],
      explanation: "Accumulating gradients across micro-batches gives the stability of a larger effective batch size within tight VRAM limits.",
    },
    reference: {
      hfTitle: "2.3 Making a Class-Conditioned Diffusion Model (MNIST)",
      hfUrl: "https://huggingface.co/learn/diffusion-course/unit2/3",
      cardlets: [
        "`ClassConditionedUnet` maps integer labels `0..9` through `nn.Embedding(10, 4)`, reshapes to `(B, 4, 1, 1)`, expands to `(B, 4, 28, 28)`, and concatenates along channel dim 1 with the 1-channel MNIST image (`in_channels = 5`).",
        "During training, ground-truth labels `y` are passed to `net(noisy_x, timesteps, y)`; at inference time, any chosen digit vector steers the generated sample.",
        "This input-channel concatenation pattern generalizes to spatial conditioning like segmentation masks, depth maps, or low-res super-resolution inputs.",
      ],
      codeSnippet: `class ClassConditionedUnet(nn.Module):
    def __init__(self, num_classes=10, class_emb_size=4):
        super().__init__()
        self.class_emb = nn.Embedding(num_classes, class_emb_size)
        self.model = UNet2DModel(
            sample_size=28, in_channels=1 + class_emb_size, out_channels=1,
            layers_per_block=2, block_out_channels=(32, 64, 64),
            down_block_types=("DownBlock2D", "AttnDownBlock2D", "AttnDownBlock2D"),
            up_block_types=("AttnUpBlock2D", "AttnUpBlock2D", "UpBlock2D"),
        )

    def forward(self, x, t, class_labels):
        bs, _, w, h = x.shape
        cond = self.class_emb(class_labels).view(bs, -1, 1, 1).expand(bs, -1, w, h)
        return self.model(torch.cat((x, cond), 1), t).sample`,
      summaryOutput: "net_input shape: (8, 5, 28, 28) -> output shape: (8, 1, 28, 28)",
      quizzes: [
        {
          id: "diff-u2-q1",
          question: "1. What is the main advantage of swapping DDPMScheduler for DDIMScheduler at inference?",
          options: [
            { text: "Generates comparable images in far fewer steps (e.g., 40 instead of 1,000)", correct: true },
            { text: "Doubles the training dataset size automatically", correct: false },
            { text: "Eliminates the UNet entirely during sampling", correct: false },
          ],
          explanation: "DDIM skips intermediate timesteps cleanly, producing sharp samples in 20–50 steps.",
        },
        {
          id: "diff-u2-q2",
          question: "2. In guidance, what quantity do we differentiate with respect to the noisy image x?",
          options: [
            { text: "The guidance loss computed on the predicted clean image pred_original_sample (x0)", correct: true },
            { text: "The training dataset's validation accuracy", correct: false },
            { text: "The optimizer's learning rate", correct: false },
          ],
          explanation: "Guidance evaluates a differentiable loss (like color_loss or CLIP similarity) on x0 and takes -grad(loss, x).",
        },
        {
          id: "diff-u2-q3",
          question: "3. Which three conditioning strategies are used to feed extra signals into a diffusion UNet?",
          options: [
            { text: "Extra input channels, projected embeddings added to ResNet blocks, and cross-attention layers", correct: true },
            { text: "Only renaming the checkpoint file on the Hub", correct: false },
            { text: "Replacing AdamW with SGD and dropping skip connections", correct: false },
          ],
          explanation: "Spatial maps use extra input channels; vectors like timesteps add into ResNet blocks; text tokens use cross-attention.",
        },
      ],
    },
  },
];
