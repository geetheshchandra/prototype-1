import type { LearningCard } from "../../../types/curriculum";

export const ROBOTICS_UNIT_01_CARDS: LearningCard[] = [
  // =========================================================================
  // 1.1 Welcome & Getting Started with LeRobot
  // =========================================================================
  {
    id: "rob-1-1-welcome",
    courseId: "robotics-course",
    chapterNumber: 1,
    unitCode: "1.1",
    unitTitle: "Welcome & Getting Started with LeRobot",
    hook: "Can you learn modern robotics without owning a physical robot?",
    intuition: "Simulate environments and stream community datasets on the Hub before touching real hardware.",
    builder: "Install lerobot via pip; follow Units 0–2 foundations through RL, IL, and VLAs.",
    stage: {
      kind: "compare-pair",
      leftTitle: "No Hardware Path",
      leftSubtitle: "Stream Hub datasets · train policies · benchmark in LIBERO/PushT",
      rightTitle: "Real Hardware Path",
      rightSubtitle: "SO-100/101 or ALOHA-2 · teleoperate, record & deploy policies",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "0.1–0.2 Welcome to the 🤗 Robotics Course & Getting Started with LeRobot",
      hfUrl: "https://huggingface.co/learn/robotics-course/unit0/1",
      cardlets: [
        "Course Goal: Distill the comprehensive Robot Learning Tutorial into an accessible, hands-on journey from classical kinematics and control to modern data-driven policies with LeRobot.",
        "Course Syllabus: Unit 0 (Welcome & Setup), Unit 1 (Robot Learning & LeRobot Ecosystem), Unit 2 (Classical Robotics & Limitations), plus advanced tracks on Reinforcement Learning, Imitation Learning, and Foundation Models (VLAs).",
        "Prerequisites: Basic Python (variables, functions, loops). Elementary linear algebra and calculus help, while PyTorch and robotics concepts are introduced step-by-step.",
        "No Robot Required: Every concept works with simulated environments (`gym-pusht`, `gym-aloha`, `LIBERO`) and open `LeRobotDataset` repositories on the Hugging Face Hub, translating directly to real hardware."
      ],
      codeSnippet: `# Install LeRobot core package (Python + PyTorch)
pip install lerobot

# Or install from source with simulation & policy extras
git clone https://github.com/huggingface/lerobot.git
cd lerobot && pip install -e ".[pusht,aloha]"`,
      table: {
        headers: ["Unit", "Topic", "Core Focus"],
        rows: [
          ["Unit 0", "Welcome & LeRobot", "Course syllabus, setup, sim vs hardware paths"],
          ["Unit 1", "Robot Learning & Data", "LeRobot architecture, LeRobotDataset, temporal windows"],
          ["Unit 2", "Classical Robotics", "FK/IK, Jacobian differential IK, PID/LQR/MPC limits"],
          ["Units 5–7", "RL, IL & VLAs", "ACT, Diffusion Policy, SmolVLA, π₀, LIBERO & HIL-SERL"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.2 Introduction to Robot Learning
  // =========================================================================
  {
    id: "rob-1-2-robot-learning",
    courseId: "robotics-course",
    chapterNumber: 1,
    unitCode: "1.2",
    unitTitle: "Introduction to Robot Learning",
    hook: "Why did robots take 70 years to bridge AI and physics?",
    intuition: "Robots now learn directly from demonstrations and experience instead of brittle hand-coded rules.",
    builder: "Two trends drive the shift: deep pattern-learning models and shared open robotics datasets.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a milestone or learning paradigm to inspect how robots acquire skills:",
      items: [
        { label: "Unimate (1961)", output: "First industrial robot arm · rigid pre-programmed motion" },
        { label: "ALVINN (1988)", output: "Early neural net mapping camera inputs directly to steering" },
        { label: "Imitation Learning", output: "Learn skills by watching human teleoperation demos" },
        { label: "Reinforcement Learning", output: "Improve behavior via trial-and-error reward feedback" },
      ],
    },
    reference: {
      hfTitle: "1.1 Introduction to Robot Learning",
      hfUrl: "https://huggingface.co/learn/robotics-course/unit1/1",
      cardlets: [
        "Core Idea: Teach robots to improve from data (videos, joint sensors, actions) and experience rather than hand-coding physics models and controllers for every single task.",
        "Why Now?: Modern deep learning excels at high-dimensional pattern recognition, while open robotics datasets (e.g., Open X-Embodiment, LeRobot community datasets) are finally easy to collect and share.",
        "Convergence Timeline: AI and robotics began separately in the 1950s (Unimate debuted in 1961); ALVINN (Pomerleau, 1988) pioneered end-to-end visuomotor driving; today foundation-model scaling mirrors GPT and CLIP.",
        "Key Shift: Perception and control merge into end-to-end policies consuming RGB, depth, tactile, and proprioceptive streams without requiring perfect analytical world models."
      ],
      codeSnippet: `# Conceptual shift: classical explicit pipeline vs learned end-to-end policy
# Classical: state = estimate_pose(image) -> q_target = solve_ik(state) -> pid(q_target)
# Learning:  action_chunk = policy.select_action(observation)  # pixels + joints -> actions`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.3 LeRobot: End-to-End Robot Learning Library
  // =========================================================================
  {
    id: "rob-1-3-lerobot-overview",
    courseId: "robotics-course",
    chapterNumber: 1,
    unitCode: "1.3",
    unitTitle: "LeRobot: Vertical Robotics Stack",
    hook: "One PyTorch toolkit from motor serial ports to foundation VLAs.",
    intuition: "LeRobot unifies hardware interfaces, multimodal datasets, and PyTorch policies in one repository.",
    builder: "Decoupling action planning from execution lets robots react smoothly at real-time control rates.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Teleoperate", detail: "Control SO-101 / ALOHA via leader arm" },
        { label: "2. Record", detail: "Save synchronized video + joints to Hub" },
        { label: "3. Train", detail: "Fit ACT, Diffusion, or VLA in PyTorch" },
        { label: "4. Deploy", detail: "Decoupled planning & execution on robot" },
      ],
    },
    reference: {
      hfTitle: "1.2 LeRobot: An End-to-End Robot Learning Library",
      hfUrl: "https://huggingface.co/learn/robotics-course/unit1/2",
      cardlets: [
        "Vertical Integration: LeRobot connects low-level hardware drivers, cameras, `LeRobotDataset` storage, PyTorch policy implementations (ACT, Diffusion, SmolVLA, π₀), and Hub sharing.",
        "Hardware-Agnostic Abstractions: Standardized `Robot` and `Teleoperator` interfaces support low-cost 3D-printed arms (`SO-100`, `SO-101`), bimanual rigs (`ALOHA`, `ALOHA-2`, `Koch v1.1`), mobile manipulators (`LeKiwi`), and humanoids (`Unitree G1`).",
        "Decoupled Thinking vs. Doing: Separating slow policy inference ('thinking') from high-frequency motor execution ('doing') prevents millisecond pauses and lets robots adapt smoothly in real time.",
        "Research Roots: Builds on RT-1 (scalable transformer control) and Open X-Embodiment (cross-embodiment dataset sharing across diverse robot morphologies)."
      ],
      codeSnippet: `from lerobot.policies.act.modeling_act import ACTPolicy

# Load any pretrained robotics policy directly from the Hugging Face Hub
policy = ACTPolicy.from_pretrained("lerobot/act_aloha_sim_transfer_cube_human")
policy.eval()`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.4 LeRobotDataset Format & Disk Architecture
  // =========================================================================
  {
    id: "rob-1-4-lerobot-dataset",
    courseId: "robotics-course",
    chapterNumber: 1,
    unitCode: "1.4",
    unitTitle: "LeRobotDataset Architecture",
    hook: "How do you store a billion robot camera frames without killing filesystems?",
    intuition: "Concatenate episodes into chunked MP4 videos and Parquet tables indexed by relational JSON metadata.",
    builder: "LeRobotDataset pairs tabular Parquet states, MP4 camera streams, and meta/info.json + stats.json.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a LeRobotDataset directory component to inspect its storage role:",
      items: [
        { label: "data/* (Parquet)", output: "Memory-mapped joint states, actions & timestamps" },
        { label: "videos/* (MP4)", output: "Concatenated multi-episode camera streams by view" },
        { label: "meta/info.json", output: "Feature schema, tensor shapes, fps & path templates" },
        { label: "meta/stats.json", output: "Mean, std, min, max (and quantiles) for normalization" },
      ],
    },
    reference: {
      hfTitle: "1.3 LeRobotDataset — Multi-Modal Storage & Relational Metadata",
      hfUrl: "https://huggingface.co/learn/robotics-course/unit1/3",
      cardlets: [
        "Why Robotics Data Differs from ImageNet: It is simultaneously Multi-modal (RGB + proprioception + actions), Temporal (sequential dynamics), Episodic (trajectory boundaries), and High-dimensional (multiple camera views).",
        "Three Storage Buckets: (1) Tabular Data in memory-mapped Parquet files (`data/*`), (2) Visual Data in concatenated MP4 videos per camera (`videos/*`), and (3) Relational Metadata (`meta/info.json`, `meta/stats.json`, `meta/tasks.jsonl`, `meta/episodes/*`).",
        "Solving the Small-Files Problem: Concatenating multiple episodes into chunked Parquet and MP4 files reduces millions of episodes down to hundreds of files while metadata indices seek exact frame offsets.",
        "Reading Guide: Always inspect `meta/info.json` first for `fps` and feature keys (`observation.state`, `observation.images.*`, `action`), then `dataset.meta.stats` for policy normalization."
      ],
      codeSnippet: `from lerobot.datasets.lerobot_dataset import LeRobotDataset

dataset = LeRobotDataset("lerobot/svla_so101_pickplace")
print("FPS:", dataset.fps, "Episodes:", dataset.num_episodes, "Frames:", dataset.num_frames)
print("Features:", list(dataset.features.keys()))
print("Action stats:", dataset.meta.stats["action"])`,
      table: {
        headers: ["Path", "Format", "Contents"],
        rows: [
          ["meta/info.json", "JSON", "Complete feature schema, shapes, dtypes, fps, version"],
          ["meta/stats.json", "JSON", "Per-feature mean, std, min, max (used for normalization)"],
          ["meta/tasks.jsonl", "JSONL", "Natural language task strings mapped to integer task indices"],
          ["meta/episodes/*", "Parquet/JSON", "Episode lengths, tasks, and byte/frame offsets into chunks"],
          ["data/*", "Parquet", "Memory-mapped tabular states, actions, frame/episode indices"],
          ["videos/*", "MP4", "Concatenated multi-episode video streams grouped by camera"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.5 Temporal Windowing, Streaming & DataLoader
  // =========================================================================
  {
    id: "rob-1-5-dataset-practice",
    courseId: "robotics-course",
    chapterNumber: 1,
    unitCode: "1.5",
    unitTitle: "Temporal Windows & Streaming",
    hook: "One dictionary turns single frames into history and future action chunks.",
    intuition: "Declare relative time offsets in delta_timestamps to fetch padded past observations and future actions.",
    builder: "Use LeRobotDataset locally or StreamingLeRobotDataset at 80–100 it/s with PyTorch DataLoader.",
    stage: {
      kind: "pos-encoding",
      tokens: ["t - 0.2s (obs)", "t - 0.1s (obs)", "t = 0.0s (now)", "t + 0.1s (act)", "t + 0.2s (act)"],
    },
    reference: {
      hfTitle: "1.4 Code Example: Temporal Windowing & Batching a Streaming Dataset",
      hfUrl: "https://huggingface.co/learn/robotics-course/unit1/4",
      cardlets: [
        "Temporal Windowing (`delta_timestamps`): Pass negative seconds (e.g. `[-0.2, -0.1, 0.0]`) for observation history and zero/positive seconds (`[0.0, 0.1, 0.2, 0.3]`) for action chunking.",
        "Automatic Boundary Handling: When requested timestamps cross episode start/end boundaries, `LeRobotDataset` pads missing frames automatically and returns boolean padding masks.",
        "Local vs. Streaming: `LeRobotDataset` caches locally for fastest random-access reads; `StreamingLeRobotDataset` streams straight from the Hub at ~80–100 it/s with near-zero disk footprint.",
        "PyTorch Integration: Wrap either dataset directly in `torch.utils.data.DataLoader(dataset, batch_size=16, shuffle=True)` to collate multi-modal dictionaries into GPU tensors."
      ],
      codeSnippet: `from torch.utils.data import DataLoader
from lerobot.datasets.lerobot_dataset import LeRobotDataset
from lerobot.datasets.streaming_dataset import StreamingLeRobotDataset

# Action Chunking + Observation History via delta_timestamps (in seconds)
delta_timestamps = {
    "observation.images.up": [-0.1, 0.0],       # 2 frames: 100ms ago + now
    "action": [0.0, 0.1, 0.2, 0.3],             # 4-step future action chunk
}

# Option A: Local cached dataset
dataset = LeRobotDataset("lerobot/svla_so101_pickplace", delta_timestamps=delta_timestamps)

# Option B: Zero-storage streaming directly from HF Hub
stream_ds = StreamingLeRobotDataset("lerobot/svla_so101_pickplace", delta_timestamps=delta_timestamps)
loader = DataLoader(dataset, batch_size=16, shuffle=True, num_workers=4)`,
      summaryOutput: "Images: [16, 2, C, H, W] | Actions: [16, 4, action_dim] | Streaming: 80-100 it/s",
      quizzes: [],
    },
  },

  // =========================================================================
  // 1.6 Unit 1 Official Section Quiz (All 11 Questions)
  // =========================================================================
  {
    id: "rob-1-6-unit1-quiz",
    courseId: "robotics-course",
    chapterNumber: 1,
    unitCode: "1.6",
    unitTitle: "Unit 1 Official Quiz (11 Qs)",
    hook: "Test your mastery of LeRobot and LeRobotDataset storage.",
    intuition: "Verify how LeRobot decouples control and structures multi-modal temporal datasets.",
    builder: "Complete all 11 official Unit 1 checkpoint questions in the Quiz tab.",
    stage: {
      kind: "quiz-preview",
      question: "What is the primary purpose of delta_timestamps in LeRobotDataset?",
      options: [
        { text: "Defines temporal windows for observation histories and action sequences", correct: true },
        { text: "Sets the hardware camera recording frame rate", correct: false },
        { text: "Compresses MP4 videos for smaller disk usage", correct: false },
      ],
      explanation: "delta_timestamps specifies relative time offsets (in seconds) around each frame so policies receive observation histories and future action chunks.",
    },
    reference: {
      hfTitle: "1.4 Official Unit 1 Section Quiz (All 11 Questions)",
      hfUrl: "https://huggingface.co/learn/robotics-course/unit1/4",
      cardlets: [
        "All 11 official questions from Unit 1 ('LeRobot and LeRobotDataset') are included in the Quiz tab with explanations."
      ],
      quizzes: [
        {
          id: "rob-u1-q1",
          question: "1. What makes LeRobot different from traditional robotics libraries?",
          options: [
            { text: "It only works with simulation environments.", correct: false },
            { text: "It provides end-to-end integration across the entire robotics stack with state-of-the-art learning algorithms.", correct: true },
            { text: "It requires expensive industrial robots to function.", correct: false },
            { text: "It only supports classical control methods.", correct: false },
          ],
          explanation: "LeRobot vertically integrates hardware interfaces, datasets, PyTorch learning algorithms, and Hub sharing in one unified library.",
        },
        {
          id: "rob-u1-q2",
          question: "2. Which of the following is NOT a key component of LeRobot's approach?",
          options: [
            { text: "Unified low-level robot configuration handling", correct: false },
            { text: "Native robotics dataset format (LeRobotDataset)", correct: false },
            { text: "Requiring expert knowledge for each new robot platform", correct: true },
            { text: "State-of-the-art learning algorithms with PyTorch implementations", correct: false },
          ],
          explanation: "LeRobot standardizes robot interfaces specifically to avoid reinventing custom expert pipelines for each new platform.",
        },
        {
          id: "rob-u1-q3",
          question: "3. What is the main advantage of LeRobot's optimized inference stack?",
          options: [
            { text: "It makes training faster on GPUs.", correct: false },
            { text: "It reduces the memory requirements for storing datasets.", correct: false },
            { text: "It decouples action planning from action execution for better real-time performance.", correct: true },
            { text: "It automatically generates training data from robot interactions.", correct: false },
          ],
          explanation: "Separating 'thinking' (action chunk prediction) from 'doing' (motor execution) eliminates pauses and improves real-time responsiveness.",
        },
        {
          id: "rob-u1-q4",
          question: "4. Which types of robotic platforms does LeRobot support?",
          options: [
            { text: "Only manipulation robots like robotic arms.", correct: false },
            { text: "Manipulation, locomotion, and whole-body control platforms.", correct: true },
            { text: "Only robots that cost more than $10,000.", correct: false },
            { text: "Only robots manufactured by specific companies.", correct: false },
          ],
          explanation: "LeRobot supports diverse embodiments from affordable arms (SO-100/101, Koch) and mobile bases (LeKiwi) to humanoids (Unitree G1).",
        },
        {
          id: "rob-u1-q5",
          question: "5. What does 'end-to-end integration with the robotics stack' mean in LeRobot?",
          options: [
            { text: "It only handles high-level planning, not low-level control.", correct: false },
            { text: "It covers everything from low-level hardware control to high-level learning algorithms.", correct: true },
            { text: "It requires separate tools for data handling and model training.", correct: false },
            { text: "It only works with specific operating systems.", correct: false },
          ],
          explanation: "LeRobot spans teleoperation, camera/motor drivers, dataset storage, PyTorch training, and policy rollout.",
        },
        {
          id: "rob-u1-q6",
          question: "6. What is the primary purpose of the delta_timestamps parameter in LeRobotDataset?",
          options: [
            { text: "It sets the frame rate for video recording.", correct: false },
            { text: "It defines temporal windows to access observation histories and action sequences.", correct: true },
            { text: "It synchronizes data across different robots.", correct: false },
            { text: "It compresses video data for storage efficiency.", correct: false },
          ],
          explanation: "delta_timestamps declares relative time offsets (e.g. [-0.1, 0.0] or [0.0, 0.1, 0.2]) for multi-step history and action chunking.",
        },
        {
          id: "rob-u1-q7",
          question: "7. Which best describes the three main components of LeRobotDataset?",
          options: [
            { text: "Images, Actions, and Rewards", correct: false },
            { text: "Tabular Data, Visual Data, and Metadata", correct: true },
            { text: "Training, Validation, and Test sets", correct: false },
            { text: "Simulation, Real Robot, and Hybrid data", correct: false },
          ],
          explanation: "LeRobotDataset separates Parquet tabular data, MP4 visual streams, and relational JSON metadata.",
        },
        {
          id: "rob-u1-q8",
          question: "8. What happens when you use StreamingLeRobotDataset instead of LeRobotDataset?",
          options: [
            { text: "The data is automatically augmented for better training.", correct: false },
            { text: "The dataset is downloaded faster to your local machine.", correct: false },
            { text: "Data is streamed from the Hugging Face Hub without downloading, saving storage space.", correct: true },
            { text: "The dataset is automatically split into train/validation sets.", correct: false },
          ],
          explanation: "StreamingLeRobotDataset fetches batches directly from the Hub (~80–100 it/s) without filling local disk storage.",
        },
        {
          id: "rob-u1-q9",
          question: "9. In robot learning, what does 'temporal windowing' refer to?",
          options: [
            { text: "The time it takes to train a robot learning model.", correct: false },
            { text: "Accessing multiple time steps of observations and actions around a given frame.", correct: true },
            { text: "The frequency at which robot sensors collect data.", correct: false },
            { text: "The duration of each robot episode or trajectory.", correct: false },
          ],
          explanation: "Temporal windowing gathers past observations for velocity/context and future actions for chunked control.",
        },
        {
          id: "rob-u1-q10",
          question: "10. What is the main advantage of LeRobotDataset's approach to storing video data?",
          options: [
            { text: "Videos are stored in the highest possible lossless quality.", correct: false },
            { text: "Each frame is stored as a separate file for easy access.", correct: false },
            { text: "Multiple episodes are concatenated into larger MP4 files to reduce file system stress.", correct: true },
            { text: "Videos are automatically generated using AI algorithms.", correct: false },
          ],
          explanation: "Concatenating episodes avoids the 'small files problem' so millions of frames live inside hundreds of chunked MP4s.",
        },
        {
          id: "rob-u1-q11",
          question: "11. Which statement about LeRobotDataset's compatibility is correct?",
          options: [
            { text: "It only works with specific robot brands like SO-100.", correct: false },
            { text: "It requires custom code for each new robot platform.", correct: false },
            { text: "It integrates seamlessly with PyTorch DataLoader and Hugging Face ecosystems.", correct: true },
            { text: "It only supports simulation data, not real robot data.", correct: false },
          ],
          explanation: "LeRobotDataset returns standard PyTorch tensor dictionaries that plug straight into DataLoader and Hub repos.",
        },
      ],
    },
  },
];
