import type { LearningCard } from "../../../types/curriculum";

export const ROBOTICS_UNIT_03_CARDS: LearningCard[] = [
  // =========================================================================
  // 3.1 Leader-Follower Teleoperation & Calibration
  // =========================================================================
  {
    id: "rob-3-1-teleoperation",
    courseId: "robotics-course",
    chapterNumber: 3,
    unitCode: "3.1",
    unitTitle: "Teleoperation & Hardware Calibration",
    hook: "How do human movements become clean robot training demonstrations?",
    intuition: "Move a matching leader arm by hand while the follower mirrors every joint angle.",
    builder: "Run lerobot-teleoperate with consistent --robot.id so calibration files stay aligned across runs.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Calibrate IDs", detail: "Persistent JSON keyed by --robot.id" },
        { label: "2. Read Leader", detail: "action = teleop_device.get_action()" },
        { label: "3. Drive Follower", detail: "robot.send_action(action) at 30 Hz" },
        { label: "4. Connect Cameras", detail: "Attach wrist + top OpenCV streams" },
      ],
    },
    reference: {
      hfTitle: "Teleoperation & Calibration in LeRobot (SO-101 / Koch / ALOHA)",
      hfUrl: "https://huggingface.co/docs/lerobot/en/il_robots",
      cardlets: [
        "Leader-Follower Teleoperation: A lightweight unpowered or compliant leader arm (`so101_leader`) is moved by a human operator while the follower arm (`so101_follower`) mirrors joint positions in real time.",
        "Calibration Persistence: `lerobot-teleoperate` automatically detects missing calibration files and runs an interactive calibration routine keyed by `--robot.id` and `--teleop.id`. Always reuse the exact same IDs during recording and deployment.",
        "Alternative Teleoperators: Besides leader arms, LeRobot supports keyboard teleop (X11/macOS/Windows), mobile phone teleop, and VR/Isaac teleop for 6-DOF end-effector displacement control.",
        "Python Control Loop: `SO101Leader.get_action()` and `SO101Follower.send_action()` expose the same loop in clean Python if you need custom pacing or logging."
      ],
      codeSnippet: `# CLI: Calibrate and teleoperate SO-101 leader + follower
lerobot-teleoperate \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.id=my_follower_arm \\
  --teleop.type=so101_leader \\
  --teleop.port=/dev/ttyACM1 \\
  --teleop.id=my_leader_arm`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.2 Multi-Camera Setup & Rerun Visualization
  // =========================================================================
  {
    id: "rob-3-2-cameras-rerun",
    courseId: "robotics-course",
    chapterNumber: 3,
    unitCode: "3.2",
    unitTitle: "Cameras, Keys & Live Visualization",
    hook: "Could you complete the task watching only your robot's camera feeds?",
    intuition: "If a human cannot see the target clearly on camera, no policy will learn it.",
    builder: "Camera keys map to observation.images.<name>; pass --display_data=true to stream to Rerun.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a camera or visualization setting to inspect its impact:",
      items: [
        { label: "Top / Front View", output: "Global workspace context -> observation.images.top" },
        { label: "Wrist Camera", output: "Close-up grasp alignment -> observation.images.wrist" },
        { label: "Fixed Mounts & Light", output: "Consistent lighting beats ultra-high resolution" },
        { label: "--display_data=true", output: "Streams synced frames & joints live to Rerun/Foxglove" },
      ],
    },
    reference: {
      hfTitle: "Adding Cameras & Live Telemetry with Rerun / Foxglove",
      hfUrl: "https://huggingface.co/docs/lerobot/en/il_robots",
      cardlets: [
        "Camera Key Contract: Dictionary keys in `--robot.cameras` (e.g., `wrist`, `top`) become dataset feature keys `observation.images.wrist` and `observation.images.top`. Trained policies require the exact same keys and resolutions at rollout (or a `--rename_map`).",
        "Practical Camera Rules: Lock camera mounts rigidly, keep manipulated objects clearly visible at all times, and prioritize uniform lighting over raw pixel resolution—motion blur ruins policies.",
        "Live Visualization: Passing `--display_data=true` streams synchronized RGB frames, proprioceptive states, and teleop actions to Rerun (or Foxglove via API) at 30 Hz.",
        "Pacing Budget: At 30 FPS (`TIME_PER_FRAME = 33.3 ms`), slow USB camera reads (`observe` calls) are the #1 bottleneck that can saturate the control loop."
      ],
      codeSnippet: `from lerobot.cameras.opencv import OpenCVCameraConfig
from lerobot.robots.so_follower import SO101Follower, SO101FollowerConfig
from lerobot.utils.visualization_utils import init_visualization, log_visualization_data

robot_cfg = SO101FollowerConfig(
    port="/dev/ttyACM0",
    id="my_follower_arm",
    cameras={
        "wrist": OpenCVCameraConfig(index_or_path=0, width=640, height=480, fps=30),
        "top": OpenCVCameraConfig(index_or_path=1, width=640, height=480, fps=30),
    },
)
init_visualization("rerun", session_name="teleoperation")`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.3 Recording, Resuming & Cadence Reporting
  // =========================================================================
  {
    id: "rob-3-3-recording-datasets",
    courseId: "robotics-course",
    chapterNumber: 3,
    unitCode: "3.3",
    unitTitle: "Recording & Resuming Demonstrations",
    hook: "One CLI records synchronized episodes, encodes MP4s, and pushes to Hub.",
    intuition: "lerobot-record captures demos, lets you discard bad takes with one key, and uploads datasets.",
    builder: "Use Right/Left/Esc to advance, re-record, or finish; inspect cadence headroom before training.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a recording control or flag to see what happens during capture:",
      items: [
        { label: "→ or 'n' (Next)", output: "End episode or reset early and save trajectory" },
        { label: "← or 'r' (Re-record)", output: "Discard botched episode buffer and try again" },
        { label: "ESC or 'q' (Quit)", output: "Finalize dataset, encode MP4s & push to Hub" },
        { label: "--resume=true", output: "Append additional episodes to a timestamped repo" },
      ],
    },
    reference: {
      hfTitle: "Recording Datasets, Streaming Encoding & Cadence Reporting",
      hfUrl: "https://huggingface.co/docs/lerobot/en/il_robots",
      cardlets: [
        "Session Workflow: Each episode runs for `--dataset.episode_time_s` (default 60s), followed by `--dataset.reset_time_s` where the human resets the scene without recording frames.",
        "Streaming Video Encoding: `--dataset.streaming_encoding=true` encodes MP4 frames on the fly during recording, avoiding long post-session waits.",
        "Headless-Safe Controls: Arrow keys (`→`, `←`, `ESC`) and letter equivalents (`n`, `r`, `q`) work over SSH and Wayland directly in the focused terminal without `$DISPLAY`.",
        "Cadence Digest: `lerobot-record` prints effective Hz vs. target (e.g., `29.88 Hz vs 30 Hz`), per-step breakdown (`observe`, `teleop`, `send`, `record`), and pacing headroom so you catch timing drift before training."
      ],
      codeSnippet: `lerobot-record \\
  --robot.type=so101_follower --robot.port=/dev/ttyACM0 --robot.id=my_follower \\
  --robot.cameras="{ wrist: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30}, top: {type: opencv, index_or_path: 1, width: 640, height: 480, fps: 30}}" \\
  --teleop.type=so101_leader --teleop.port=/dev/ttyACM1 --teleop.id=my_leader \\
  --dataset.repo_id=\${HF_USER}/so101_pickplace \\
  --dataset.num_episodes=50 \\
  --dataset.single_task="Grab the black cube and place it in the bin" \\
  --dataset.streaming_encoding=true`,
      summaryOutput: "Cadence: 29.88 Hz vs 30 Hz target · observe 74.4% · pacing headroom 15.1 ms/tick",
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.4 Visualizing, Replaying & Data Quality Best Practices
  // =========================================================================
  {
    id: "rob-3-4-replay-quality",
    courseId: "robotics-course",
    chapterNumber: 3,
    unitCode: "3.4",
    unitTitle: "Replay, Visualization & Data Hygiene",
    hook: "Can your robot repeat a recorded demo before any neural network trains?",
    intuition: "Replay an episode on hardware first to verify motor repeatability and smooth trajectories.",
    builder: "Collect >=50 consistent episodes across fixed spatial buckets (10×5 positions) before adding clutter.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Inspect in Browser", detail: "LeRobot Dataset Visualizer Space" },
        { label: "2. Replay Episode 0", detail: "lerobot-replay tests motor repeatability" },
        { label: "3. Structure Coverage", detail: "10 demos × 5 object positions = 50 eps" },
        { label: "4. Scale Slowly", detail: "Prove baseline before adding lighting/clutter" },
      ],
    },
    reference: {
      hfTitle: "Dataset Visualizer, Episode Replay & Data Collection Guidelines",
      hfUrl: "https://huggingface.co/docs/lerobot/en/il_robots",
      cardlets: [
        "Browser Visualizer: Uploaded datasets work immediately in `huggingface.co/spaces/lerobot/visualize_dataset`, scrubbing synced multi-camera videos alongside joint states and action plots.",
        "Hardware Sanity Check (`lerobot-replay`): Replays recorded `action` columns at `1.0 / dataset.fps` (`precise_sleep`) to catch loose cables, backlash, or calibration mismatches before spending GPU hours.",
        "Structured Variation Rule: Start with >=50 episodes organized cleanly (e.g., 5 target positions × 10 demonstrations each, as in `lerobot/svla_so100_pickplace`). 25 episodes often underfits.",
        "Consistent Grasp Style: Avoid mixing conflicting human strategies early on; lock camera angles and grasping habits first, then introduce controlled perturbations once baseline policy succeeds."
      ],
      codeSnippet: `# Replay recorded episode 0 on the follower robot to verify repeatability
lerobot-replay \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.id=my_follower \\
  --dataset.repo_id=\${HF_USER}/so101_pickplace \\
  --dataset.episode=0`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 3.5 Unit 3 Quiz
  // =========================================================================
  {
    id: "rob-3-5-quiz",
    courseId: "robotics-course",
    chapterNumber: 3,
    unitCode: "3.5",
    unitTitle: "Unit 3 Teleoperation & Data Quiz",
    hook: "Verify your teleoperation, camera, and recording workflow.",
    intuition: "Check key rules around calibration IDs, cadence budgets, and structured demo collection.",
    builder: "Answer 5 practical questions on LeRobot data collection.",
    stage: {
      kind: "quiz-preview",
      question: "Why must you keep the same --robot.id across teleoperation, recording, and rollout?",
      options: [
        { text: "LeRobot keys the hardware calibration file by the robot ID", correct: true },
        { text: "It sets the USB baud rate for the cameras", correct: false },
        { text: "It automatically chooses the policy architecture", correct: false },
      ],
      explanation: "Calibration offsets are stored and loaded using --robot.id; changing the ID triggers recalibration or mismatches joint zero positions.",
    },
    reference: {
      hfTitle: "Unit 3 Checkpoint Quiz: Teleoperation & Data Collection",
      hfUrl: "https://huggingface.co/docs/lerobot/en/il_robots",
      cardlets: [
        "Tests calibration IDs, camera key contracts, cadence diagnostics, keyboard shortcuts, and replay verification."
      ],
      quizzes: [
        {
          id: "rob-u3-q1",
          question: "1. What happens if you change camera names (e.g. 'top' -> 'cam0') between dataset recording and policy rollout without a rename map?",
          options: [
            { text: "LeRobot raises a feature mismatch because policies expect matching observation.images.* keys", correct: true },
            { text: "The policy automatically guesses which camera is the wrist camera", correct: false },
            { text: "The cameras record at double the FPS", correct: false },
          ],
          explanation: "Camera keys become dataset feature names (`observation.images.<name>`) baked into policy input configs and normalization stats.",
        },
        {
          id: "rob-u3-q2",
          question: "2. During lerobot-record, which key cancels and re-records the current flawed episode?",
          options: [
            { text: "Right Arrow (→) or 'n'", correct: false },
            { text: "Left Arrow (←) or 'r'", correct: true },
            { text: "Spacebar", correct: false },
          ],
          explanation: "Left Arrow or 'r' clears the current episode buffer so you can immediately re-record that demonstration.",
        },
        {
          id: "rob-u3-q3",
          question: "3. Why does lerobot-record report 'cadence' and 'pacing headroom' after a session?",
          options: [
            { text: "Because running below target FPS makes recorded motions play back faster than real time", correct: true },
            { text: "To measure GPU VRAM temperature during recording", correct: false },
            { text: "To compress Parquet files into JSON", correct: false },
          ],
          explanation: "Timestamps derive from frame index and nominal FPS; if slow cameras drop actual loop Hz, recorded trajectories distort real-world timing.",
        },
        {
          id: "rob-u3-q4",
          question: "4. What is the purpose of running lerobot-replay on episode 0 before training a neural policy?",
          options: [
            { text: "To verify mechanical repeatability, calibration, and smooth trajectory execution on the physical robot", correct: true },
            { text: "To pretrain the ResNet vision backbone", correct: false },
            { text: "To convert MP4 files into Parquet format", correct: false },
          ],
          explanation: "Replay isolates hardware and calibration issues before you invest time training a policy.",
        },
        {
          id: "rob-u3-q5",
          question: "5. Which data collection strategy best helps a first policy generalize across table positions?",
          options: [
            { text: "Collect ~50 episodes structured as ~10 demonstrations per distinct object position with consistent grasping", correct: true },
            { text: "Collect 5 episodes while randomly moving cameras and lighting every second", correct: false },
            { text: "Record only 1 long 10-minute episode without resetting", correct: false },
          ],
          explanation: "Structured coverage (like 10 demos × 5 positions in svla_so100_pickplace) gives strong coverage without overwhelming early training.",
        },
      ],
    },
  },
];
