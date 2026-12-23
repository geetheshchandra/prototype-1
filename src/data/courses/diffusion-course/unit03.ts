import type { LearningCard } from "../../../types/curriculum";

export const DIFFUSION_UNIT_03_CARDS: LearningCard[] = [
  // =========================================================================
  // 3.1 Latent Diffusion, VAE & Text Conditioning
  // =========================================================================
  {
    id: "diff-3-1-latent-diffusion",
    courseId: "diffusion-course",
    chapterNumber: 3,
    unitCode: "3.1",
    unitTitle: "Latent Diffusion, VAE & CLIP Cross-Attention",
    hook: "How does Stable Diffusion generate 512px images without melting GPUs?",
    intuition: "It compresses images 8x into tiny latent space and diffuses there instead.",
    builder: "VAE maps 3×512×512 -> 4×64×64 latents (scale 0.18215); CLIP feeds 77×1024 cross-attention tokens.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Prompt -> CLIP", detail: "77 tokens × 768/1024 dims" },
        { label: "2. Latent UNet", detail: "Denoises 4×64×64 + cross-attention" },
        { label: "3. VAE Decode", detail: "latents / 0.18215 -> 3×512×512 RGB" },
      ],
    },
    reference: {
      hfTitle: "Unit 3: Stable Diffusion — Latent Space, VAE & Text Conditioning",
      hfUrl: "https://huggingface.co/learn/diffusion-course/unit3/1",
      cardlets: [
        "Self-attention scales quadratically with pixel count (2x side length = 4x pixels = 16x attention cost), making pixel-space diffusion at 512×512 prohibitively expensive.",
        "Stable Diffusion uses a Variational Autoencoder (VAE) with an 8× spatial reduction factor: a `(3, 512, 512)` RGB image encodes into a `(4, 64, 64)` latent (requiring `width` and `height` divisible by 8).",
        "CLIP's tokenizer pads/truncates prompts to 77 tokens; the CLIP text encoder emits `(1, 77, 768)` (SD 1.x) or `(1, 77, 1024)` (SD 2.x) `encoder_hidden_states`.",
        "Cross-attention layers scattered through the UNet let every spatial latent location attend to relevant prompt tokens alongside timestep embeddings.",
      ],
      codeSnippet: `# Inspecting VAE compression and CLIP encoding inside StableDiffusionPipeline
images = torch.rand(1, 3, 512, 512).to(device) * 2 - 1
with torch.no_grad():
    latents = 0.18215 * pipe.vae.encode(images).latent_dist.mean
    decoded = pipe.vae.decode(latents / 0.18215).sample

input_ids = pipe.tokenizer(["A painting of a flooble"])["input_ids"]
with torch.no_grad():
    text_embeddings = pipe.text_encoder(torch.tensor(input_ids).to(device))["last_hidden_state"]`,
      summaryOutput: "512×512×3 image -> 4×64×64 latents | CLIP output: [1, 8, 1024]",
      rawOutput: `Input images shape: torch.Size([1, 3, 512, 512])
Encoded latents shape: torch.Size([1, 4, 64, 64])
Decoded images shape: torch.Size([1, 3, 512, 512])`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.2a Classifier-Free Guidance & StableDiffusionPipeline
  // =========================================================================
  {
    id: "diff-3-2a-cfg-pipeline",
    courseId: "diffusion-course",
    chapterNumber: 3,
    unitCode: "3.2a",
    unitTitle: "Classifier-Free Guidance & SD Pipeline",
    hook: "Why does Stable Diffusion run the UNet twice per step?",
    intuition: "It compares a blank prompt with your prompt and amplifies the difference.",
    builder: "noise_pred = uncond + guidance_scale * (text - uncond); supports negative_prompt and schedulers.",
    stage: {
      kind: "sampling-dial",
      prompt: "CFG guidance_scale on 'A collie with a pink hat'",
      candidates: [
        { word: "CFG 1.1 (ignores prompt)", logit: 0.4 },
        { word: "CFG 8.0 (balanced)", logit: 3.4 },
        { word: "CFG 12.0 (crisp, saturated)", logit: 2.8 },
        { word: "CFG 25.0 (fried artifacts)", logit: 0.9 },
      ],
    },
    reference: {
      hfTitle: "3.2 Classifier-Free Guidance (CFG), Memory Tricks & Schedulers",
      hfUrl: "https://huggingface.co/learn/diffusion-course/unit3/2",
      cardlets: [
        "During training, text conditioning is randomly dropped so one UNet learns both conditional and unconditional denoising.",
        "At inference, Classifier-Free Guidance (CFG) computes `uncond` (or `negative_prompt`) and `text` predictions, then extrapolates: `uncond + guidance_scale * (text - uncond)` (8–12 typically works best).",
        "VRAM savers: load `torch_dtype=torch.float16` (`revision='fp16'`) and call `pipe.enable_attention_slicing()`.",
        "Swap schedulers on any pipeline with `LMSDiscreteScheduler.from_config(pipe.scheduler.config)` to trade speed and visual texture.",
      ],
      codeSnippet: `from diffusers import StableDiffusionPipeline, LMSDiscreteScheduler
import torch

model_id = "stabilityai/stable-diffusion-2-1-base"
pipe = StableDiffusionPipeline.from_pretrained(model_id, torch_dtype=torch.float16).to(device)
pipe.enable_attention_slicing()
pipe.scheduler = LMSDiscreteScheduler.from_config(pipe.scheduler.config)

generator = torch.Generator(device=device).manual_seed(42)
image = pipe(
    prompt="Palette knife painting of an autumn cityscape",
    negative_prompt="Oversaturated, blurry, low quality",
    height=480, width=640, guidance_scale=8, num_inference_steps=35, generator=generator,
).images[0]`,
      summaryOutput: "Components: ['vae', 'text_encoder', 'tokenizer', 'unet', 'scheduler', ...]",
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.2b DIY Loop, Img2Img, Inpainting & Depth2Img
  // =========================================================================
  {
    id: "diff-3-2b-sd-pipelines",
    courseId: "diffusion-course",
    chapterNumber: 3,
    unitCode: "3.2b",
    unitTitle: "Img2Img, Inpainting & Depth2Img",
    hook: "Start denoising from an encoded photo, mask, or depth map.",
    intuition: "Reuse the same latent UNet to restyle photos, fill masked regions, or keep 3D depth.",
    builder: "StableDiffusionImg2ImgPipeline uses strength; Inpaint & Depth2Img add mask/depth conditioning.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a Stable Diffusion pipeline variant to inspect how it works:",
      items: [
        { label: "Img2Img", output: "Encode init_image -> add noise by strength (0..1) -> denoise" },
        { label: "Inpainting", output: "Keep unmasked background latents; regenerate white mask area" },
        { label: "Depth2Img", output: "Estimate depth map -> condition UNet to preserve layout" },
        { label: "DIY CFG Loop", output: "torch.cat([latents]*2) -> unet -> chunk(2) -> scheduler.step" },
      ],
    },
    reference: {
      hfTitle: "3.2 DIY Sampling Loop, Img2Img, Inpainting & Depth2Img",
      hfUrl: "https://huggingface.co/learn/diffusion-course/unit3/2",
      cardlets: [
        "`StableDiffusionImg2ImgPipeline` encodes an input photo into VAE latents, adds noise up to `int(num_inference_steps * strength)` steps, and denoises with your new prompt.",
        "`StableDiffusionInpaintPipeline` (`stabilityai/stable-diffusion-2-inpainting`) regenerates white mask pixels while keeping black mask regions intact; paired with CLIPSeg, masks can be created from text.",
        "`StableDiffusionDepth2ImgPipeline` (`stabilityai/stable-diffusion-2-depth`) feeds an estimated depth map as extra conditioning so composition stays fixed while textures change completely.",
      ],
      codeSnippet: `from diffusers import (
    StableDiffusionImg2ImgPipeline,
    StableDiffusionInpaintPipeline,
    StableDiffusionDepth2ImgPipeline,
)

img2img = StableDiffusionImg2ImgPipeline.from_pretrained("stabilityai/stable-diffusion-2-1-base").to(device)
res = img2img(prompt="An oil painting of a man on a bench", image=init_image, strength=0.6).images[0]

inpaint = StableDiffusionInpaintPipeline.from_pretrained("stabilityai/stable-diffusion-2-inpainting").to(device)
out = inpaint(prompt="A small robot sitting on a park bench", image=init_image, mask_image=mask_image).images[0]`,
      summaryOutput: "3 specialized SD pipelines: Img2Img (strength=0.6), Inpainting, Depth2Img",
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.3 DreamBooth Personalization (+ Unit 3 Quiz)
  // =========================================================================
  {
    id: "diff-3-3-dreambooth",
    courseId: "diffusion-course",
    chapterNumber: 3,
    unitCode: "3.3",
    unitTitle: "DreamBooth & Unit 3 Quiz",
    hook: "Teach Stable Diffusion a brand-new subject from just five photos.",
    intuition: "Bind a rare token like sks to your object so prompts place it anywhere.",
    builder: "DreamBooth fine-tunes SD on 4–5 images + rare identifier token with prior preservation.",
    stage: {
      kind: "quiz-preview",
      question: "Why must image width and height in StableDiffusionPipeline be divisible by 8?",
      options: [
        { text: "The VAE compresses each spatial dimension by a factor of 8 into 4-channel latents", correct: true },
        { text: "CLIP only accepts prompts whose character count is divisible by 8", correct: false },
        { text: "GPUs cannot allocate tensors unless dimensions end in 8", correct: false },
      ],
      explanation: "Stable Diffusion's VAE downsamples 512×512 pixels into 64×64 latents (512 / 8 = 64).",
    },
    reference: {
      hfTitle: "3.3 Fine-Tuning with DreamBooth",
      hfUrl: "https://huggingface.co/learn/diffusion-course/unit3/1",
      cardlets: [
        "DreamBooth (originally for Imagen, adapted for Stable Diffusion) fine-tunes a text-to-image model on 4–5 photos of a subject or style by binding it to a rare identifier token such as `sks`.",
        "Leaving out the rare token (e.g., `sks mr potato head`) falls back to the model's generic prior instead of the specific customized subject.",
        "Community checkpoints live in `sd-dreambooth-library` on the Hub and load directly with `StableDiffusionPipeline.from_pretrained(...)`.",
      ],
      codeSnippet: `from diffusers import StableDiffusionPipeline
import torch

pipe = StableDiffusionPipeline.from_pretrained(
    "sd-dreambooth-library/mr-potato-head",
    torch_dtype=torch.float16,
).to(device)
prompt = "an abstract oil painting of sks mr potato head by picasso"
image = pipe(prompt, num_inference_steps=50, guidance_scale=7.5).images[0]`,
      summaryOutput: "Generates custom 'sks mr potato head' in Picasso oil painting style",
      quizzes: [
        {
          id: "diff-u3-q1",
          question: "1. What shape does Stable Diffusion's VAE produce for a 512×512 RGB input image?",
          options: [
            { text: "(4, 64, 64) latent tensor (8× spatial reduction)", correct: true },
            { text: "(3, 256, 256) RGB tensor", correct: false },
            { text: "(77, 1024) token tensor", correct: false },
          ],
          explanation: "SD's VAE maps 3×512×512 images into 4×64×64 latents scaled by 0.18215.",
        },
        {
          id: "diff-u3-q2",
          question: "2. How does Stable Diffusion inject CLIP prompt embeddings into the UNet?",
          options: [
            { text: "Through cross-attention layers scattered across the UNet blocks", correct: true },
            { text: "By concatenating raw ASCII text bytes onto RGB pixels", correct: false },
            { text: "By replacing the VAE decoder with a GPT-2 head", correct: false },
          ],
          explanation: "Cross-attention lets spatial latent features attend directly to the 77 CLIP token vectors.",
        },
        {
          id: "diff-u3-q3",
          question: "3. In Classifier-Free Guidance, what happens if guidance_scale is set to 1.0 or 0?",
          options: [
            { text: "The model barely follows the text prompt because unconditional weighting dominates", correct: true },
            { text: "Images become hyper-saturated and strictly obey every word", correct: false },
            { text: "The VAE skips decoding back to pixel space", correct: false },
          ],
          explanation: "Higher guidance_scale (e.g., 7.5–12) amplifies (noise_pred_text - noise_pred_uncond); values near 1 ignore prompt direction.",
        },
        {
          id: "diff-u3-q4",
          question: "4. In StableDiffusionImg2ImgPipeline, what does strength=0.6 control?",
          options: [
            { text: "How much noise is added to the encoded input image (and fraction of denoising steps run)", correct: true },
            { text: "The JPEG compression quality when saving the output image", correct: false },
            { text: "The number of GPUs used by Accelerate", correct: false },
          ],
          explanation: "strength near 0 barely alters the input image; strength=1.0 starts from near-total noise.",
        },
      ],
    },
  },
];
