import type { LearningCard } from "../../../types/curriculum";

export const CV_UNIT_04_CARDS: LearningCard[] = [
  // =========================================================================
  // 4.1 Vision-Language Models (VLMs), Fusion Strategies & Datasets
  // =========================================================================
  {
    id: "cv-4-1-vlm-intro",
    courseId: "computer-vision-course",
    chapterNumber: 4,
    unitCode: "4.1",
    unitTitle: "Vision-Language Models & Fusion",
    hook: "How do models connect pixels and words in one embedding space?",
    intuition: "VLMs align image and text encoders with contrastive, generative, or matching objectives.",
    builder: "Four fusion patterns: joint patch tokens, frozen LM prefix, cross-attention, and training-free decoding.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a VLM fusion strategy from Unit 4:",
      items: [
        { label: "Joint Patch Tokens", output: "Image patches treated as text tokens (VisualBERT, SimVLM)" },
        { label: "Frozen LM Prefix", output: "Learn image prefix aligned to frozen LLM (Frozen, ClipCap)" },
        { label: "Cross-Attention", output: "Fuse visual features inside LM layers (VisualGPT, Flamingo)" },
        { label: "Training-Free", output: "Guided decoding across frozen models (MAGiC)" },
      ],
    },
    reference: {
      hfTitle: "4.1 Introduction to Vision-Language Models (VLMs)",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit4/multimodal-models/vlm-intro",
      cardlets: [
        "Multimodal learning tackles representation and alignment despite noise, missing modalities, or one modality dominating.",
        "Three core VLM pretraining objectives: Contrastive (pull paired image-text together, push mismatches apart), Generative (captioning / masked image-text generation), and Alignment (global or region-word matching).",
        "Key VLM datasets: `MSCOCO` (328k images × 5 captions), `NoCaps` (unseen concepts), `Conceptual Captions` (3M), `ALIGN` (1B+ alt-text pairs), `LAION` (billions, used for Stable Diffusion), `CLEVR`, `Hateful Memes`, and `Winoground` (compositional reasoning test).",
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.2 CLIP: Contrastive Language-Image Pre-training
  // =========================================================================
  {
    id: "cv-4-2-clip",
    courseId: "computer-vision-course",
    chapterNumber: 4,
    unitCode: "4.2",
    unitTitle: "CLIP & Contrastive Pre-training",
    hook: "Classify any category zero-shot by scoring cosine similarity against captions.",
    intuition: "CLIP trains an image encoder and text encoder together to match correct image-caption pairs.",
    builder: "Symmetric cross-entropy maximizes batch diagonal cosine similarities; CLIPModel scores arbitrary prompts.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Standard Supervised Classifier",
      leftSubtitle: "Fixed 1,000 ImageNet classes · cannot name new objects",
      rightTitle: "CLIP (Contrastive Dual Encoder)",
      rightSubtitle: "Zero-shot on any text prompt · 'a photo of a cat' (99.49%)",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "4.2 Contrastive Language-Image Pre-training (CLIP)",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit4/multimodal-models/clip-and-relatives/clip",
      cardlets: [
        "Given a batch of N `(image, text)` pairs, CLIP builds an N×N cosine similarity matrix and optimizes symmetric cross-entropy so the N matched diagonal pairs score high and N²-N off-diagonal pairs score low.",
        "Dual-encoder modularity lets you pair ViT or ResNet image backbones with Transformer text encoders—powering zero-shot classification, image retrieval, clustering, and Stable Diffusion conditioning.",
        "Limitations: task-specific fine-tuned models still beat zero-shot CLIP, compositional reasoning struggles on Winoground, and FairFace audits revealed demographic accuracy disparities.",
      ],
      codeSnippet: `from PIL import Image
import requests
from transformers import CLIPProcessor, CLIPModel

model = CLIPModel.from_pretrained("openai/clip-vit-base-patch32")
processor = CLIPProcessor.from_pretrained("openai/clip-vit-base-patch32")
image = Image.open(requests.get("http://images.cocodataset.org/val2017/000000039769.jpg", stream=True).raw)

inputs = processor(text=["a photo of a cat", "a photo of a dog"], images=image, return_tensors="pt", padding=True)
probs = model(**inputs).logits_per_image.softmax(dim=1)
print(probs)`,
      summaryOutput: "'a photo of a cat': 99.49% | 'a photo of a dog': 0.51%",
      rawOutput: `tensor([[0.9949, 0.0051]])`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 4.3 CLIP Relatives: BLIP & OWL-ViT (+ Unit 4 Quiz)
  // =========================================================================
  {
    id: "cv-4-3-blip-owlvit",
    courseId: "computer-vision-course",
    chapterNumber: 4,
    unitCode: "4.3",
    unitTitle: "BLIP, OWL-ViT & Unit 4 Quiz",
    hook: "Go beyond whole-image labels to captioning, VQA, and open-vocabulary detection.",
    intuition: "BLIP generates image captions and answers questions; OWL-ViT finds any text-described object.",
    builder: "BlipForConditionalGeneration captions/VQA; OwlViTForObjectDetection detects unseen text queries.",
    stage: {
      kind: "quiz-preview",
      question: "What does CLIP optimize across an N×N batch matrix of image and text embeddings?",
      options: [
        { text: "Symmetric cross-entropy maximizing cosine similarity on matched diagonal pairs and minimizing off-diagonals", correct: true },
        { text: "Pixel-wise L1 reconstruction loss inside a VAE", correct: false },
        { text: "CTC blank-token alignment over audio frames", correct: false },
      ],
      explanation: "Contrastive pretraining pulls matched (image, caption) pairs together and pushes N² - N mismatched pairs apart.",
    },
    reference: {
      hfTitle: "4.3 Multimodal Text Generation (BLIP) & Object Detection (OWL-ViT)",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit4/multimodal-models/clip-and-relatives/owl_vit",
      cardlets: [
        "`BLIP` (Bootstrapping Language-Image Pre-training) unifies image-text understanding and generation (captioning & VQA) using a multimodal mixture of encoder-decoder and synthetic caption filtering (`CapFilt`).",
        "`OWL-ViT` transfers CLIP's image-text representations into open-vocabulary object detection by attaching lightweight box + class heads to ViT patch tokens, detecting arbitrary text queries zero-shot.",
        "Unit 4 hands-on notebooks also cover `Clip Crop`, `CLIP clustering`, `Image Retrieval with Prompts`, and fine-tuning CLIP on custom pairs.",
      ],
      codeSnippet: `from transformers import OwlViTProcessor, OwlViTForObjectDetection
import torch

processor = OwlViTProcessor.from_pretrained("google/owlvit-base-patch32")
model = OwlViTForObjectDetection.from_pretrained("google/owlvit-base-patch32")

inputs = processor(text=[["a photo of a cat", "a photo of a remote control"]], images=image, return_tensors="pt")
outputs = model(**inputs)
results = processor.post_process_object_detection(outputs, threshold=0.1, target_sizes=torch.tensor([image.size[::-1]]))`,
      summaryOutput: "Open-vocabulary detection of cats & remote controls from text queries alone",
      quizzes: [
        {
          id: "cv-u4-q1",
          question: "1. What is the difference between zero-shot evaluation and linear probing for a VLM like CLIP?",
          options: [
            { text: "Zero-shot matches embeddings directly with prompts; linear probing freezes CLIP and trains a linear classifier on embeddings", correct: true },
            { text: "Linear probing trains a brand new ViT from random weights", correct: false },
            { text: "Zero-shot requires fine-tuning on 100 epochs of MSCOCO", correct: false },
          ],
          explanation: "Linear probing measures representation quality by training only a lightweight linear head on frozen VLM features.",
        },
        {
          id: "cv-u4-q2",
          question: "2. What problem does the Winoground dataset expose in models like CLIP?",
          options: [
            { text: "Difficulty grasping compositional word order and spatial relationships despite high bag-of-words accuracy", correct: true },
            { text: "Inability to load JPEG files from URLs", correct: false },
            { text: "Missing support for 224×224 input resizing", correct: false },
          ],
          explanation: "Winoground swaps word order in captions (e.g., 'person hugs tree' vs 'tree hugs person') to test compositional reasoning.",
        },
        {
          id: "cv-u4-q3",
          question: "3. Which CLIP-based model enables open-vocabulary object detection using arbitrary text queries?",
          options: [
            { text: "OWL-ViT", correct: true },
            { text: "ResNet-50", correct: false },
            { text: "BasicUNet", correct: false },
          ],
          explanation: "OWL-ViT adapts pretrained CLIP encoders to predict bounding boxes for arbitrary text labels.",
        },
      ],
    },
  },
];
