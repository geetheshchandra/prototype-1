import type { LearningCard } from "../../../types/curriculum";

export const DIFFUSION_UNIT_04_CARDS: LearningCard[] = [
  // =========================================================================
  // 4.1 Distillation, Training Tricks & Post-UNet Architectures
  // =========================================================================
  {
    id: "diff-4-1-advanced-research",
    courseId: "diffusion-course",
    chapterNumber: 4,
    unitCode: "4.1",
    unitTitle: "Distillation, Training & DiT Architectures",
    hook: "How do diffusion models shrink to 4 steps and drop UNets?",
    intuition: "Distill two teacher steps into one student step, or swap the UNet for Transformers.",
    builder: "Progressive distillation cuts to 4–8 steps; EDM, MoDE, DiT, MaskGIT, and Cold Diffusion advance refinement.",
    stage: {
      kind: "task-picker",
      prompt: "Tap an advanced diffusion breakthrough from Unit 4:",
      items: [
        { label: "Progressive Distillation", output: "Student learns 2 teacher steps in 1 -> 4–8 step sampling" },
        { label: "Training Tricks", output: "EDM noise/loss design, T5 embeddings, Cascaded super-res, MoDE" },
        { label: "Image Editing Family", output: "SDEdit, Null-text Inversion, DiffEdit, Prompt-to-Prompt, InstructPix2Pix" },
        { label: "DiT / Cold Diffusion", output: "Transformers replace UNets (DiT); non-Gaussian corruptions (Cold)" },
      ],
    },
    reference: {
      hfTitle: "Unit 4: Distillation, Training Improvements & Iterative Refinement",
      hfUrl: "https://huggingface.co/learn/diffusion-course/unit4/1",
      cardlets: [
        "Progressive Distillation initializes a student from the teacher and trains it to match two teacher steps in one—halving inference steps repeatedly down to 4 or 8 (even with CFG guidance).",
        "Key training improvements: EDM (Karras et al.) tuning noise schedules and loss weights, multi-aspect-ratio bucketing, cascaded super-res (Imagen / DALL-E 2), T5 text encoders, and Mixture of Denoising Experts (ERNIE-ViLG 2.0).",
        "Video diffusion extends UNets to 3D space-time (`3D UNets`) and pairs low-res/low-FPS generation with spatial + temporal super-resolution.",
        "Beyond Gaussian UNets: `DiT` replaces the UNet with a Transformer; `MaskGIT` and `Muse` unmask discrete visual tokens; `Cold Diffusion` inverts arbitrary corruptions like blur or masking.",
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.2 DDIM Inversion & Prompt-Based Image Editing
  // =========================================================================
  {
    id: "diff-4-2-ddim-inversion",
    courseId: "diffusion-course",
    chapterNumber: 4,
    unitCode: "4.2",
    unitTitle: "DDIM Inversion for Image Editing",
    hook: "Run the deterministic DDIM equation backwards to edit real photos cleanly.",
    intuition: "Invert a photo into intermediate latents, then re-sample with one swapped word.",
    builder: "Deterministic DDIM (σ=0) reverses x_t -> x_{t+1}; sampling from start_step preserves background.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. VAE Encode", detail: "Puppy photo -> 0.18215 * latents" },
        { label: "2. Invert (0 -> T)", detail: "reversed(timesteps) saves intermediate latents" },
        { label: "3. Edit Prompt", detail: "'puppy'->'cat' from start_step=10 keeps lawn" },
      ],
    },
    reference: {
      hfTitle: "4.2 DDIM Inversion & Real Image Editing",
      hfUrl: "https://huggingface.co/learn/diffusion-course/unit4/2",
      cardlets: [
        "Setting noise scale `sigma = 0` makes DDIM sampling fully deterministic, enabling a reversible ODE trajectory between clean latents `x0` and noisy latents `xT`.",
        "Inversion walks `reversed(pipe.scheduler.timesteps)` from `t=0` to `T`, solving the rearranged DDIM update step to compute `x_{t+1}` from `x_t`.",
        "Because 50-step inversion accumulates small approximation errors (assuming `eps_t ≈ eps_{t+1}`), starting re-sampling at `start_step=10` from saved `intermediate_latents` preserves the lawn/background while changing `'puppy'` to `'cat'` far better than `img2img`.",
      ],
      codeSnippet: `pipe.scheduler = DDIMScheduler.from_config(pipe.scheduler.config)

# Rearranged deterministic DDIM inversion step (t -> t+1)
alpha_t = pipe.scheduler.alphas_cumprod[current_t]
alpha_t_next = pipe.scheduler.alphas_cumprod[next_t]
latents = (
    (latents - (1 - alpha_t).sqrt() * noise_pred)
    * (alpha_t_next.sqrt() / alpha_t.sqrt())
    + (1 - alpha_t_next).sqrt() * noise_pred
)
intermediate_latents.append(latents)

# Edit image from start_step=10 with modified prompt
edited = sample(
    "Photograph of a cat on the grass",
    start_latents=intermediate_latents[-(start_step + 1)][None],
    start_step=10, num_inference_steps=50,
)[0]`,
      summaryOutput: "Swaps 'puppy' -> 'cat' while keeping identical grass background & framing",
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.3 Diffusion for Audio (+ Unit 4 Quiz)
  // =========================================================================
  {
    id: "diff-4-3-audio-diffusion",
    courseId: "diffusion-course",
    chapterNumber: 4,
    unitCode: "4.3",
    unitTitle: "Diffusion for Audio & Unit 4 Quiz",
    hook: "Generate music by diffusing 2D Mel spectrograms like grayscale images.",
    intuition: "Convert audio clips into spectrogram pictures, run 2D UNet diffusion, then invert back.",
    builder: "DiffusionPipeline('teticio/audio-diffusion-instrumental-hiphop-256') + pipe.mel + torchaudio Resample.",
    stage: {
      kind: "quiz-preview",
      question: "How does teticio/audio-diffusion generate music using a 2D image UNet?",
      options: [
        { text: "It generates 256×256 Mel spectrogram images and converts them back to waveforms via pipe.mel", correct: true },
        { text: "It passes raw 44.1 kHz MP3 bytes directly to CLIP's text encoder", correct: false },
        { text: "It replaces the UNet with a speech-to-text Whisper decoder", correct: false },
      ],
      explanation: "Audio diffusion turns waveforms into 2D Mel spectrograms, diffuses them with a 2D UNet, and reconstructs audio via pipe.mel.",
    },
    reference: {
      hfTitle: "4.3 Diffusion for Audio (Mel Spectrograms & Genre Fine-Tuning)",
      hfUrl: "https://huggingface.co/learn/diffusion-course/unit4/3",
      cardlets: [
        "Audio waveforms can be transformed via STFT and Mel filterbanks into 2D log-Mel spectrograms (time on x-axis, Mel frequencies on y-axis), allowing standard 2D image UNets to generate audio (as in Riffusion and Audio Diffusion).",
        "`DiffusionPipeline.from_pretrained('teticio/audio-diffusion-instrumental-hiphop-256')` outputs both `output.images[0]` (256×256 spectrogram) and `output.audios[0]` (waveform) via `pipe.mel`.",
        "To fine-tune on `lewtun/music_genres` (44.1 kHz), resample to `pipe.mel.get_sample_rate()` (22,050 Hz) using `torchaudio.transforms.Resample`, slice via `pipe.mel.audio_slice_to_image()`, rescale tensors to `[-1, 1]`, and fine-tune `pipe.unet`.",
        "Passing a wider noise tensor `(1, 1, H, W * 4)` generates longer continuous music clips at inference time.",
      ],
      codeSnippet: `from diffusers import DiffusionPipeline
from torchaudio import transforms as AT
import torch

pipe = DiffusionPipeline.from_pretrained("teticio/audio-diffusion-instrumental-hiphop-256").to(device)
output = pipe()  # returns output.images[0] (spectrogram) & output.audios[0] (waveform)

# Resample 44.1 kHz dataset audio to pipeline sample rate (22,050 Hz) & slice
resampler = AT.Resample(44100, pipe.mel.get_sample_rate(), dtype=torch.float32)
audio_tensor = resampler(torch.tensor(audio_array).float())
pipe.mel.load_audio(raw_audio=audio_tensor.numpy())
spec_img = pipe.mel.audio_slice_to_image(0)`,
      summaryOutput: "Batch shape: torch.Size([4, 1, 256, 256]) | Sample rate: 22050 Hz",
      rawOutput: `torch.Size([4, 1, 256, 256])`,
      quizzes: [
        {
          id: "diff-u4-q1",
          question: "1. What is the goal of Progressive Distillation in diffusion models?",
          options: [
            { text: "Train a student model to match two teacher denoising steps in one step, cutting inference to 4–8 steps", correct: true },
            { text: "Increase the number of inference steps from 50 to 5,000", correct: false },
            { text: "Convert a UNet into an audio vocoder", correct: false },
          ],
          explanation: "Progressive distillation repeatedly halves the required sampling steps while preserving sample quality.",
        },
        {
          id: "diff-u4-q2",
          question: "2. Why does DDIM Inversion preserve a photo's layout better than plain Img2Img for text edits?",
          options: [
            { text: "It reverses the deterministic ODE trajectory to recover latents specific to the original image", correct: true },
            { text: "It deletes the VAE encoder and runs directly in RGB space", correct: false },
            { text: "It sets guidance_scale to 0 during every edit", correct: false },
          ],
          explanation: "Img2Img adds random Gaussian noise that blurs fine layout; DDIM inversion computes trajectory latents that reconstruct the source image.",
        },
        {
          id: "diff-u4-q3",
          question: "3. What happens if you play generated audio with the wrong sample rate (e.g., 44,100 instead of 22,050 Hz)?",
          options: [
            { text: "The audio plays back at 2× speed and shifted pitch", correct: true },
            { text: "The spectrogram image doubles in height", correct: false },
            { text: "The UNet automatically retrains on the fly", correct: false },
          ],
          explanation: "Sample rate defines how many amplitude samples represent 1 second; doubling it plays the samples twice as fast.",
        },
      ],
    },
  },
];
