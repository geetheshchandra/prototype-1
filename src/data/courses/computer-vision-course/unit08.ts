import type { LearningCard } from "../../../types/curriculum";

export const CV_UNIT_08_CARDS: LearningCard[] = [
  // =========================================================================
  // 8.1 3D Vision, Camera Models, Depth & Representations
  // =========================================================================
  {
    id: "cv-8-1-3d-representations",
    courseId: "computer-vision-course",
    chapterNumber: 8,
    unitCode: "8.1",
    unitTitle: "3D Geometry, Cameras & Representations",
    hook: "How do computers lift flat 2D photos back into 3D space?",
    intuition: "Camera intrinsics map 3D rays to pixels; scenes live as points, meshes, voxels, or fields.",
    builder: "Pinhole intrinsics (focal length, principal point), point clouds/meshes/voxels, and monocular depth.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a 3D scene representation from Unit 8:",
      items: [
        { label: "Point Clouds", output: "Unordered (x, y, z, RGB) points from LiDAR/RGB-D" },
        { label: "Meshes", output: "Vertices + triangular faces for surface rendering" },
        { label: "Voxel Grids", output: "3D pixel cubes; memory scales cubically O(N³)" },
        { label: "Implicit Neural Fields", output: "Continuous MLP f(x,y,z) -> color + density (NeRF)" },
      ],
    },
    reference: {
      hfTitle: "8.1 3D Vision: Applications, Camera Models & Representations",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit8/introduction/introduction",
      cardlets: [
        "3D Vision spans all three spatial axes `(x, y, z)` for autonomous driving, robotics grasping, mixed reality, and gaming.",
        "Camera models relate 3D world coordinates to 2D image pixels using intrinsic matrices (focal length `f`, principal point `(Ox, Oy)`) and extrinsic pose (rotation + translation).",
        "Explicit 3D representations (point clouds, meshes, voxel grids) store geometry directly, whereas monocular depth models estimate metric or relative depth from a single 2D photo.",
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 8.2 Stereo Vision & Novel View Synthesis (PixelNeRF & Zero123)
  // =========================================================================
  {
    id: "cv-8-2-stereo-nvs",
    courseId: "computer-vision-course",
    chapterNumber: 8,
    unitCode: "8.2",
    unitTitle: "Stereo Vision & Novel View Synthesis",
    hook: "Two cameras triangulate true depth—or let diffusion imagine unseen angles.",
    intuition: "Stereo uses two views to compute 3D depth; Zero123 rotates objects from one photo.",
    builder: "Calibrated vs uncalibrated stereo triangulation; PixelNeRF (3D MLP) vs Zero123 (view-conditioned SD).",
    stage: {
      kind: "compare-pair",
      leftTitle: "PixelNeRF (Intermediate 3D)",
      leftSubtitle: "Regresses NeRF volume from 1–2 views (blurs uncertain areas)",
      rightTitle: "Zero123 (Diffusion View Synthesis)",
      rightSubtitle: "Stable Diffusion + CLIP + polar camera pose -> sharp novel angles",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "8.2 Stereo Vision & Novel View Synthesis (PixelNeRF vs Zero123)",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit8/3d-vision/nvs",
      cardlets: [
        "Stereo vision captures two+ viewpoints to triangulate 3D coordinates `(x, y, z)`—calibrated stereo knows camera intrinsics/extrinsics, while uncalibrated stereo recovers relative pose from matching image keypoints.",
        "Novel View Synthesis (NVS) from a single image is underdetermined (occluded backsides are unknown): regression losses like MSE in `PixelNeRF` blur uncertain areas.",
        "`Zero123` fine-tunes Stable Diffusion Image Variations, concatenating CLIP image embeddings with spherical polar camera pose deltas to sample sharp, 3D-consistent novel viewpoints.",
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 8.3 Neural Radiance Fields (NeRFs) (+ Unit 8 Quiz)
  // =========================================================================
  {
    id: "cv-8-3-nerf",
    courseId: "computer-vision-course",
    chapterNumber: 8,
    unitCode: "8.3",
    unitTitle: "Neural Radiance Fields (NeRFs) & Unit 8 Quiz",
    hook: "Store an entire photorealistic 3D scene inside the weights of an MLP.",
    intuition: "Cast camera rays through 3D space, query color and density, and blend along each ray.",
    builder: "NeRF MLP (x,y,z,θ,φ)->(RGB,σ) + volumetric rendering; Instant-NGP, Mip-NeRF 360 & Zip-NeRF.",
    stage: {
      kind: "quiz-preview",
      question: "Why can NeRFs store detailed 3D scenes in a smaller memory footprint than dense voxel grids?",
      options: [
        { text: "NeRF stores the scene implicitly in compact MLP weights instead of O(N³) explicit voxel cubes", correct: true },
        { text: "NeRF discards all color channels and uses 1-bit silhouettes", correct: false },
        { text: "NeRF only renders 2D bounding boxes", correct: false },
      ],
      explanation: "Implicit neural representations avoid cubic voxel memory scaling by encoding radiance and density in network weights.",
    },
    reference: {
      hfTitle: "8.3 Neural Radiance Fields (NeRFs) & Recent Advances",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit8/nerf",
      cardlets: [
        "NeRF rendering pipeline: (a) sample 3D points + viewing rays `(x,y,z,θ,φ)`, (b) MLP outputs `(RGB, volume density σ)`, (c) volumetric rendering integrates samples into a 2D pixel, (d) backprop photometric loss against real views.",
        "Smart sampling via a proposal network avoids wasting MLP queries in empty space (`Mip-NeRF 360` also adds scene contraction for unbounded outdoor scenes).",
        "Speed leaps: NVIDIA `Instant-NGP` adds trainable multi-resolution hash-table encodings to shrink the MLP; `Zip-NeRF` combines Instant-NGP + Mip-NeRF 360 for fast unbounded rendering.",
      ],
      quizzes: [
        {
          id: "cv-u8-q1",
          question: "1. What are the inputs and outputs of a standard NeRF Multi-Layer Perceptron (MLP)?",
          options: [
            { text: "Input: 3D position + 2D viewing direction; Output: RGB color + volume density σ", correct: true },
            { text: "Input: raw audio waveform; Output: Mel spectrogram", correct: false },
            { text: "Input: text prompt; Output: 2D bounding boxes", correct: false },
          ],
          explanation: "Querying (x, y, z, θ, φ) yields view-dependent RGB color and local opacity/density σ.",
        },
        {
          id: "cv-u8-q2",
          question: "2. Why does Zero123 use a diffusion model instead of PixelNeRF's MSE regression for single-image view synthesis?",
          options: [
            { text: "Unseen occluded regions are ambiguous; diffusion samples plausible sharp details instead of averaging into gray blur", correct: true },
            { text: "Diffusion models require zero GPU memory", correct: false },
            { text: "Zero123 only works on 3D CAD meshes", correct: false },
          ],
          explanation: "MSE regression averages across multiple possible back-views, causing blur; diffusion models sample crisp modes.",
        },
        {
          id: "cv-u8-q3",
          question: "3. What key technique made NVIDIA's Instant-NGP dramatically faster to train than vanilla NeRF?",
          options: [
            { text: "Trainable multi-resolution hash-table encodings paired with a tiny MLP", correct: true },
            { text: "Replacing rays with SIFT feature matching", correct: false },
            { text: "Running 1,000-step DDPM per pixel", correct: false },
          ],
          explanation: "Hash-grid feature lookups offload high-frequency spatial detail from the MLP.",
        },
      ],
    },
  },
];
