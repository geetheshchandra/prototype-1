import type { LearningCard } from "../../../types/curriculum";

export const COOKBOOK_UNIT_04_CARDS: LearningCard[] = [
  // =========================================================================
  // 4.1 Custom Vision Fine-Tuning: ViT, Object Detection & SegFormer
  // =========================================================================
  {
    id: "cb-4-1-vit-segformer",
    courseId: "ai-cookbook",
    chapterNumber: 4,
    unitCode: "4.1",
    unitTitle: "Custom Vision: ViT, Detection & SegFormer",
    hook: "Adapt ImageNet backbones to medical scans and sidewalk segmentation in minutes.",
    intuition: "Swap classification or segmentation heads with ignore_mismatched_sizes and apply domain augmentations.",
    builder: "Train ViTForImageClassification on medical ultrasound or SegformerForSemanticSegmentation with mean IoU.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a Computer Vision Cookbook recipe to inspect its model & metric:",
      items: [
        { label: "ViT Medical Classify", output: "vit-large-patch16-224 · 3 classes · Confusion Matrix & Recall" },
        { label: "Object Detection", output: "Custom bounding boxes · Spaces + Gradio API deployment" },
        { label: "SegFormer Sidewalk", output: "nvidia/mit-b0 · Albumentations · evaluate.load('mean_iou')" },
        { label: "InferenceClient API", output: "client.image_segmentation() once model card task is set" },
      ],
    },
    reference: {
      hfTitle: "Computer Vision Recipes — ViT Classification, Object Detection & SegFormer",
      hfUrl: "https://huggingface.co/learn/cookbook/en/fine_tuning_vit_custom_dataset",
      cardlets: [
        "Biomedical ViT Fine-Tuning (`fine_tuning_vit_custom_dataset`): Adapts `google/vit-large-patch16-224` (1,000 ImageNet classes -> 3 breast ultrasound classes) using `ignore_mismatched_sizes=True`, reaching `91.0%` test accuracy.",
        "Semantic Segmentation (`semantic_segmentation_fine_tuning_inference`): Fine-tunes `nvidia/mit-b0` (`SegformerForSemanticSegmentation`) on 34 sidewalk classes (`segments/sidewalk-semantic`) with `Albumentations` (flips, crops, color jitter) and `mean_iou` evaluation.",
        "Object Detection & Gradio API: Fine-tunes an object detector on custom bounding-box annotations and exposes a live Gradio Space API.",
        "Serverless Inference Tip: Before calling `InferenceClient.image_segmentation()`, ensure your Hub model card declares the matching `pipeline_tag`."
      ],
      codeSnippet: `from transformers import ViTForImageClassification, SegformerForSemanticSegmentation

# 1. Swap 1000-class ImageNet head for 3 medical classes
vit = ViTForImageClassification.from_pretrained(
    "google/vit-large-patch16-224", id2label=id2label, label2id=label2id, ignore_mismatched_sizes=True
)
# 2. Load SegFormer B0 for 34-class semantic segmentation
segformer = SegformerForSemanticSegmentation.from_pretrained(
    "nvidia/mit-b0", id2label=sidewalk_id2label, label2id=sidewalk_label2id
)`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.2 Diffusion Prompt & Latent Interpolation
  // =========================================================================
  {
    id: "cb-4-2-diffusion-interpolation",
    courseId: "ai-cookbook",
    chapterNumber: 4,
    unitCode: "4.2",
    unitTitle: "Diffusion Prompt & Latent Interpolation",
    hook: "Morph smoothly between two concepts or walk circles inside latent noise.",
    intuition: "Interpolate CLIP prompt embeddings or noise latents across steps to animate coherent transitions.",
    builder: "Blend text embeddings and latents inside StableDiffusionPipeline with fixed generators.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Prompt Embedding Interpolation",
      leftSubtitle: "Blends text encoder vectors · morphs subject A -> subject B",
      rightTitle: "Latent Space Interpolation",
      rightSubtitle: "Slerp / circular walks in noise z · keeps prompt, shifts scene",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "Images Interpolation with Stable Diffusion",
      hfUrl: "https://huggingface.co/learn/cookbook/en/stable_diffusion_interpolation",
      cardlets: [
        "Four Interpolation Modes: (1) Prompt interpolation between two text descriptions, (2) Diffusion latents interpolation for a single prompt, (3) Multi-prompt keyframe interpolation, (4) Circular latent walk for seamless looping videos.",
        "Prompt Embedding Blending: Encode both prompts via the pipeline's text encoder and linearly blend `t * emb_b + (1 - t) * emb_a` before passing `prompt_embeds=` into denoising.",
        "Latent Noise Walks: Fixing `prompt_embeds` while interpolating initial Gaussian noise tensors `z_0` and `z_1` (typically via spherical linear interpolation `slerp`) avoids collapsing variance.",
        "Reproducibility: Pass explicit `torch.Generator` seeds so intermediate frames remain temporally coherent."
      ],
      codeSnippet: `import torch

def slerp(val: float, low: torch.Tensor, high: torch.Tensor) -> torch.Tensor:
    low_norm = low / torch.norm(low, dim=-1, keepdim=True)
    high_norm = high / torch.norm(high, dim=-1, keepdim=True)
    omega = torch.acos((low_norm * high_norm).sum(-1).clamp(-1, 1)).unsqueeze(-1)
    so = torch.sin(omega)
    return (torch.sin((1.0 - val) * omega) / so) * low + (torch.sin(val * omega) / so) * high`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.3 Multimodal Similarity Search with CLIP & FAISS
  // =========================================================================
  {
    id: "cb-4-3-clip-faiss",
    courseId: "ai-cookbook",
    chapterNumber: 4,
    unitCode: "4.3",
    unitTitle: "Multimodal Embeddings: CLIP & FAISS",
    hook: "Query thousands of images or paintings using natural language via shared embeddings.",
    intuition: "Project text and images into CLIP space and persist FAISS indices on Hub.",
    builder: "Embed datasets with CLIP, call add_faiss_index / save_faiss_index, and reload via snapshot_download.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Encode Images", detail: "CLIP vision tower -> 512-d vectors" },
        { label: "2. Build FAISS", detail: "dataset.add_faiss_index('embeddings')" },
        { label: "3. Save & Push", detail: "save_faiss_index -> HF Dataset repo" },
        { label: "4. Cross-Modal Search", detail: "Text query retrieves matching artworks" },
      ],
    },
    reference: {
      hfTitle: "Multimodal Similarity Search & Artistic Style Retrieval with CLIP + FAISS",
      hfUrl: "https://huggingface.co/learn/cookbook/faiss_with_hf_datasets_and_clip",
      cardlets: [
        "Shared Multimodal Space: CLIP aligns image and text embeddings in the same vector space, enabling text-to-image, image-to-image, and artistic style similarity search (`Analyzing Artistic Styles`).",
        "🤗 Datasets + FAISS Integration: `dataset.add_faiss_index(column='embeddings')` indexes vectors in memory; `get_nearest_examples('embeddings', query_vec, k=5)` returns top matches.",
        "Index Persistence on the Hub: Export indices with `dataset.save_faiss_index(...)`, upload to a dataset repository, and restore via `snapshot_download` + `load_faiss_index(...)` without recomputing embeddings.",
        "Practical Pattern: Works across product catalogs, art archives, and multimodal dataset deduplication."
      ],
      codeSnippet: `# Index CLIP image embeddings in 🤗 Datasets and persist to Hub
ds.add_faiss_index(column="embeddings")
scores, samples = ds.get_nearest_examples("embeddings", text_embedding, k=5)

ds.save_faiss_index("embeddings", "clip_index.faiss")
# Later reload without recomputing:
ds.load_faiss_index("embeddings", "clip_index.faiss")`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.4 Multimodal Document RAG with ColPali, ColQwen2 & ColSmolVLM
  // =========================================================================
  {
    id: "cb-4-4-multimodal-rag",
    courseId: "ai-cookbook",
    chapterNumber: 4,
    unitCode: "4.4",
    unitTitle: "Multimodal Document RAG (ColPali)",
    hook: "Skip brittle PDF OCR—index entire document pages visually with ColPali.",
    intuition: "Late-interaction VLMs retrieve visually rich PDF pages directly and pass images to a VLM reader.",
    builder: "Index PDFs with byaldi (ColPali, ColQwen2, or ColSmolVLM), optionally rerank with MonoQwen2, and answer.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Traditional Text OCR RAG",
      leftSubtitle: "Breaks on diagrams, IKEA manuals, charts & multi-column layouts",
      rightTitle: "Visual Document RAG (ColPali)",
      rightSubtitle: "Byaldi embeds page images -> Qwen2-VL / SmolVLM reads raw pages",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "Multimodal RAG with ColPali, ColQwen2 + MonoQwen2 Reranker & ColSmolVLM",
      hfUrl: "https://huggingface.co/learn/cookbook/en/multimodal_rag_using_document_retrieval_and_vlms",
      cardlets: [
        "Why Visual Retrieval Wins: OCR pipelines destroy diagrams, tables, and visual assembly guides (like IKEA manuals or Our World in Data charts). ColPali (`vidore/colpali-v1.2`) embeds raw page images using multi-vector late interaction.",
        "Three Cookbook Variants: (1) `ColPali` + `Qwen2-VL-7B-Instruct`, (2) `ColQwen2` (native dynamic aspect ratio) + `MonoQwen2-VL-v0.1` reranker + quantized VLM on a single L4 GPU, (3) `ColSmolVLM` + `SmolVLM` on free Colab T4 GPUs.",
        "Indexing & Search with `byaldi`: `RAGMultiModalModel.from_pretrained(...)` indexes a folder of PDFs directly and returns 1-indexed `page_num` + `doc_id` matches.",
        "Bounding Image Tokens: Pass `min_pixels = 224*224` and `max_pixels = 1024*1024` to `Qwen2VLProcessor` so multiple retrieved pages fit comfortably in GPU VRAM."
      ],
      codeSnippet: `from byaldi import RAGMultiModalModel

retriever = RAGMultiModalModel.from_pretrained("vidore/colpali-v1.2")
retriever.index(input_path="data/", index_name="ikea_index", overwrite=True)

results = retriever.search("How many people are needed to assemble the Malm?", k=3)
pages = [all_images[r["doc_id"]][r["page_num"] - 1] for r in results]  # 1-indexed page_num`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.5 Fine-Tuning VLMs with TRL (SFT, Grounding, DPO/MPO & GRPO)
  // =========================================================================
  {
    id: "cb-4-5-vlm-finetuning",
    courseId: "ai-cookbook",
    chapterNumber: 4,
    unitCode: "4.5",
    unitTitle: "Fine-Tuning VLMs with TRL (SFT to GRPO)",
    hook: "Fine-tune Qwen2-VL, SmolVLM, and Granite Vision—from ChartQA SFT to GRPO reasoning.",
    intuition: "TRL SFTTrainer auto-collates chat images with 4-bit QLoRA, while DPO, MPO, and GRPO align VLMs.",
    builder: "Load 4-bit NF4 VLMs, train adapters via SFTTrainer, or post-train with MPO and GRPOTrainer.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a VLM post-training recipe in the Cookbook:",
      items: [
        { label: "VLM SFT (Qwen2-VL / SmolVLM)", output: "4-bit NF4 QLoRA + SFTConfig on ChartQA & Granite Vision" },
        { label: "Object Grounding SFT", output: "Fine-tunes VLM to predict bounding-box coordinates" },
        { label: "VLM Alignment (DPO & MPO)", output: "Mixed Preference Optimization on chosen/rejected pairs" },
        { label: "VLM Reasoning (GRPO)", output: "Qwen2.5-VL-3B on multimodal-open-r1-8k-verified" },
      ],
    },
    reference: {
      hfTitle: "Fine-Tuning VLMs with TRL: SFT, QLoRA, Grounding, DPO, MPO & GRPO",
      hfUrl: "https://huggingface.co/learn/cookbook/en/fine_tuning_smol_vlm_sft_trl",
      cardlets: [
        "VLM SFT on Consumer GPUs: Formats datasets as `[system, user(image + query), assistant]` chat turns. `SFTTrainer` detects VLMs automatically and applies `DataCollatorForVisionLanguageModeling` across `Qwen2-VL-7B`, `SmolVLM`, and `Granite Vision`.",
        "4-bit QLoRA Memory Savings: `BitsAndBytesConfig(load_in_4bit=True, bnb_4bit_use_double_quant=True, bnb_4bit_quant_type='nf4', bnb_4bit_compute_dtype=torch.bfloat16)` + LoRA adapters fit fine-tuning on a single L4/A100 GPU, tracked with `trackio`.",
        "Preference Alignment (DPO & MPO): Fine-tunes `SmolVLM` with Direct Preference Optimization (DPO) or Mixed Preference Optimization (MPO) on `HuggingFaceH4/rlaif-v_formatted` (`image, prompt, chosen, rejected`).",
        "Multimodal Reasoning (GRPO): Post-trains `Qwen/Qwen2.5-VL-3B-Instruct` via `GRPOConfig` + `GRPOTrainer` with verifiable reward functions on `lmms-lab/multimodal-open-r1-8k-verified`."
      ],
      codeSnippet: `from transformers import BitsAndBytesConfig
from trl import SFTConfig, SFTTrainer
import torch

bnb_config = BitsAndBytesConfig(
    load_in_4bit=True, bnb_4bit_use_double_quant=True,
    bnb_4bit_quant_type="nf4", bnb_4bit_compute_dtype=torch.bfloat16,
)
# SFTTrainer automatically applies DataCollatorForVisionLanguageModeling for VLM chat data`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.6 Unit 4 Quiz
  // =========================================================================
  {
    id: "cb-4-6-quiz",
    courseId: "ai-cookbook",
    chapterNumber: 4,
    unitCode: "4.6",
    unitTitle: "Unit 4 Vision & Multimodal Quiz",
    hook: "Test your ViT, SegFormer, ColPali, and VLM fine-tuning knowledge.",
    intuition: "Check class-head adaptation, spherical latent walks, visual document RAG, and VLM QLoRA.",
    builder: "Complete all 5 questions on Vision, Diffusion, and Multimodal recipes.",
    stage: {
      kind: "quiz-preview",
      question: "Why does the Multimodal RAG recipe use ColPali/ColQwen2 instead of a standard PDF text + OCR pipeline?",
      options: [
        { text: "It embeds page images directly via late-interaction VLMs, preserving charts, diagrams, and layouts", correct: true },
        { text: "ColPali only works on plain ASCII .txt files", correct: false },
        { text: "OCR models cannot run on Linux machines", correct: false },
      ],
      explanation: "Visual retrievers like ColPali preserve visual structure (diagrams, tables, assembly manuals) that text-only OCR strips away.",
    },
    reference: {
      hfTitle: "Unit 4 Checkpoint Quiz: Vision, Diffusion & Multimodal Recipes",
      hfUrl: "https://huggingface.co/learn/cookbook/en/multimodal_rag_using_document_retrieval_and_vlms",
      cardlets: [
        "Tests ViT ignore_mismatched_sizes, SegFormer mean_iou, Diffusion slerp, CLIP+FAISS persistence, ColPali, and VLM TRL."
      ],
      quizzes: [
        {
          id: "cb-u4-q1",
          question: "1. Why pass ignore_mismatched_sizes=True when loading google/vit-large-patch16-224 for a 3-class medical dataset?",
          options: [
            { text: "It replaces the pretrained 1000-class ImageNet classifier head with a new 3-class linear head without error", correct: true },
            { text: "It deletes all transformer attention layers", correct: false },
            { text: "It resizes training labels to 224x224 images", correct: false },
          ],
          explanation: "ImageNet checkpoints have a 1000-dim output head; ignore_mismatched_sizes lets Transformers reinitialize the new 3-class head.",
        },
        {
          id: "cb-u4-q2",
          question: "2. Which primary evaluation metric is used in the SegFormer sidewalk semantic segmentation recipe?",
          options: [
            { text: "mean Intersection over Union (mean_iou) via evaluate.load('mean_iou')", correct: true },
            { text: "BLEU score on pixel hex codes", correct: false },
            { text: "Pearson correlation between RGB channels", correct: false },
          ],
          explanation: "mean_iou measures per-class mask overlap across all 34 sidewalk categories.",
        },
        {
          id: "cb-u4-q3",
          question: "3. What bug occurs if you forget that byaldi's search() returns 1-indexed page_num values?",
          options: [
            { text: "An off-by-one error when indexing 0-indexed Python image lists (must use page_num - 1)", correct: true },
            { text: "The PDF files are deleted from disk", correct: false },
            { text: "The VLM switches from English to French", correct: false },
          ],
          explanation: "doc_id in byaldi is 0-indexed while page_num is 1-indexed, so page indexing uses all_images[doc_id][page_num - 1].",
        },
        {
          id: "cb-u4-q4",
          question: "4. How does ColQwen2 improve over the original ColPali retriever?",
          options: [
            { text: "It handles native dynamic image resolutions and aspect ratios (up to 768 patches) instead of distorting to one fixed square", correct: true },
            { text: "It removes the vision encoder and relies solely on BM25 keywords", correct: false },
            { text: "It requires 8 H100 GPUs just to index 5 PDFs", correct: false },
          ],
          explanation: "Dynamic resolution preserves fine text and chart aspect ratios inside dense documents.",
        },
        {
          id: "cb-u4-q5",
          question: "5. What does TRL's SFTTrainer automatically apply when given a Vision-Language Model and chat image dataset?",
          options: [
            { text: "DataCollatorForVisionLanguageModeling to preprocess images and chat prompts together", correct: true },
            { text: "FAISS vector indexing over every pixel", correct: false },
            { text: "Spherical interpolation of diffusion noise", correct: false },
          ],
          explanation: "SFTTrainer detects VLM architectures and handles image-text batch collation alongside QLoRA/PeftConfig.",
        },
      ],
    },
  },
];
