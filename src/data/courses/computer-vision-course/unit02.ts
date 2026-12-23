import type { LearningCard } from "../../../types/curriculum";

export const CV_UNIT_02_CARDS: LearningCard[] = [
  // =========================================================================
  // 2.1 Convolution, Padding, Striding & Pooling
  // =========================================================================
  {
    id: "cv-2-1-cnn-basics",
    courseId: "computer-vision-course",
    chapterNumber: 2,
    unitCode: "2.1",
    unitTitle: "Convolutions, Pooling & Parameter Sharing",
    hook: "Why learn kernels via backprop instead of hand-coding edge filters?",
    intuition: "Sliding small learned filters over an image detects features everywhere with few parameters.",
    builder: "Conv2D shares weights across space (sparse interactions); MaxPool downsamples for translation robustness.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Conv2D Kernels", detail: "Slide 3×3 filter -> feature maps (edges/textures)" },
        { label: "2. MaxPooling2D", detail: "Downsample 2×2 -> shift robustness, fewer params" },
        { label: "3. Flatten + Dense", detail: "Dropout(0.5) -> softmax class logits" },
      ],
    },
    reference: {
      hfTitle: "2.1 Introduction to Convolutional Neural Networks",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit2/cnns/introduction",
      cardlets: [
        "Classical filters like Prewitt (`[-1, 0, 1]`) and Sobel detect horizontal/vertical edges, but hand-crafting filters fails on complex real-world datasets.",
        "CNNs learn optimal filter kernels via backpropagation. Two key efficiency wins over dense layers: Parameter Sharing ('weight tying' across all spatial locations) and Sparse Interactions (small 3×3 receptive fields).",
        "Padding preserves border dimensions (`same`); striding controls step size; Pooling (`MaxPool2D`, `AvgPool2D`) shrinks feature maps and adds robustness to small shifts.",
      ],
      codeSnippet: `model = keras.Sequential([
    keras.Input(shape=(28, 28, 1)),
    layers.Conv2D(32, kernel_size=(3, 3), activation="relu"),
    layers.MaxPooling2D(pool_size=(2, 2)),
    layers.Conv2D(64, kernel_size=(3, 3), activation="relu"),
    layers.MaxPooling2D(pool_size=(2, 2)),
    layers.Flatten(),
    layers.Dropout(0.5),
    layers.Dense(10, activation="softmax"),
])`,
      summaryOutput: "34,826 trainable params: (28,28,1) -> (26,26,32) -> (13,13,32) -> (5,5,64) -> 10",
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.2 Classic to Modern CNNs: VGG, GoogLeNet, MobileNet, ResNet, ConvNeXt
  // =========================================================================
  {
    id: "cv-2-2-resnet-convnext",
    courseId: "computer-vision-course",
    chapterNumber: 2,
    unitCode: "2.2",
    unitTitle: "VGG, MobileNet, ResNet & ConvNeXt",
    hook: "How did skip connections unlock 152-layer deep vision networks?",
    intuition: "Adding the input directly to a block output lets gradients flow unimpeded backward.",
    builder: "ResNet learns residual F(x)=y-x (dL/dx includes +1); ConvNeXt modernizes ConvNets toward ViT scale.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Plain Deep CNN",
      leftSubtitle: "Degradation problem · harder identity mapping & vanishing grads",
      rightTitle: "ResNet Residual Block (y = F(x) + x)",
      rightSubtitle: "Identity shortcut passes gradients directly (+1 term in backprop)",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "2.2 VGG, GoogLeNet, MobileNet, ResNet & ConvNeXt",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit2/cnns/resnet",
      cardlets: [
        "Architecture lineage: `VGG16/19` proved deep 3×3 stacks work; `GoogLeNet` introduced multi-scale Inception blocks; `MobileNet` used depthwise separable convolutions for edge speed; `ConvNeXt` (2022) modernized ConvNets with ViT-inspired design choices.",
        "Stacking plain layers suffers from the degradation problem (higher training error—not overfitting). ResNet solves this by learning the residual `F(x)` so `y = F(x) + x`.",
        "In backprop, `dL/dx = dL/dF * dF/dx + dL/dF * 1`, creating a direct gradient highway across hundreds of layers; mismatched dimensions use zero-padding or `1×1` projection shortcuts.",
      ],
      codeSnippet: `from transformers import AutoFeatureExtractor, ResNetForImageClassification
from datasets import load_dataset
import torch

image = load_dataset("huggingface/cats-image")["test"]["image"][0]
fe = AutoFeatureExtractor.from_pretrained("microsoft/resnet-50")
model = ResNetForImageClassification.from_pretrained("microsoft/resnet-50")

inputs = fe(image, return_tensors="pt")
with torch.no_grad():
    logits = model(**inputs).logits
print(model.config.id2label[logits.argmax(-1).item()])`,
      summaryOutput: "Predicts ImageNet class (e.g., 'Egyptian cat') via microsoft/resnet-50",
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.3 Transfer Learning, timm & YOLO (+ Unit 2 Quiz)
  // =========================================================================
  {
    id: "cv-2-3-timm-transfer",
    courseId: "computer-vision-course",
    chapterNumber: 2,
    unitCode: "2.3",
    unitTitle: "Transfer Learning, timm & Unit 2 Quiz",
    hook: "Load hundreds of pretrained PyTorch image models in one timm call.",
    intuition: "Reuse ImageNet features from timm or VGG19 instead of training millions of weights from scratch.",
    builder: "timm.create_model('mobilenetv3_large_100', pretrained=True); Mobile-Former & YOLO extend CNNs.",
    stage: {
      kind: "quiz-preview",
      question: "Why do ResNet residual blocks y = F(x) + x cure deep network degradation?",
      options: [
        { text: "Skip connections add a direct +1 gradient term and make learning identity mappings trivial (F(x)≈0)", correct: true },
        { text: "They remove all activation functions and convolutions", correct: false },
        { text: "They automatically double the image resolution at every block", correct: false },
      ],
      explanation: "Residual shortcuts preserve gradient flow during backprop and let layers learn small perturbations around the identity.",
    },
    reference: {
      hfTitle: "2.3 Transfer Learning, MobileNet with timm & YOLO",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit2/cnns/mobilenetextra",
      cardlets: [
        "Transfer learning adapts pretrained backbones (like VGG19 or ResNet) to small custom datasets—though strong domain mismatch ('entrenched vices') can require unfreezing more layers.",
        "`timm` (PyTorch Image Models, hosted on HF) provides unified access to hundreds of pretrained CNNs and ViTs (e.g., `mobilenetv3_large_100`), training utilities, and feature extraction.",
        "Hybrid `Mobile-Former` bridges MobileNet's local convolutions with Transformer global context, while `YOLO` (You Only Look Once) turns CNNs into single-shot real-time object detectors.",
      ],
      codeSnippet: `import timm
import torch

model = timm.create_model("mobilenetv3_large_100", pretrained=True)
model.eval()
input_tensor = torch.rand(1, 3, 224, 224)
output = model(input_tensor)
print(output.shape)`,
      summaryOutput: "torch.Size([1, 1000]) logits from timm MobileNetV3-Large",
      quizzes: [
        {
          id: "cv-u2-q1",
          question: "1. What are the two primary efficiency advantages of CNNs over dense fully-connected layers on images?",
          options: [
            { text: "Parameter sharing (weight tying across pixels) and sparse interactions (local kernels)", correct: true },
            { text: "Sorting pixel values alphabetically and discarding RGB channels", correct: false },
            { text: "Using 1000-layer RNNs per pixel", correct: false },
          ],
          explanation: "Reusing the same small kernel across the image drastically cuts parameter count and memory.",
        },
        {
          id: "cv-u2-q2",
          question: "2. How does ResNet resolve dimension mismatches when adding x to F(x) across downsampling stages?",
          options: [
            { text: "Zero-padding shortcuts or 1×1 projection convolutions", correct: true },
            { text: "Cropping the image to 1×1 pixels", correct: false },
            { text: "Dropping the skip connection at every layer", correct: false },
          ],
          explanation: "Zero-padding or 1×1 conv shortcuts align channel counts and spatial strides so F(x) + x is valid.",
        },
        {
          id: "cv-u2-q3",
          question: "3. What is the timm library primarily used for?",
          options: [
            { text: "Accessing pretrained PyTorch image models (CNNs & ViTs) with unified training/inference utilities", correct: true },
            { text: "Audio waveform resampling and diarization", correct: false },
            { text: "Compiling CUDA kernels into WebAssembly", correct: false },
          ],
          explanation: "timm (PyTorch Image Models) hosts hundreds of pretrained vision backbones on the Hugging Face Hub.",
        },
      ],
    },
  },
];
