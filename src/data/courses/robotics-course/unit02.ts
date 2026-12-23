import type { LearningCard } from "../../../types/curriculum";

export const ROBOTICS_UNIT_02_CARDS: LearningCard[] = [
  // =========================================================================
  // 2.1 Explicit vs Implicit vs Hybrid Motion Approaches
  // =========================================================================
  {
    id: "rob-2-1-motion-approaches",
    courseId: "robotics-course",
    chapterNumber: 2,
    unitCode: "2.1",
    unitTitle: "Explicit vs. Implicit Robot Motion",
    hook: "Write the physics equations by hand, or learn motion from data?",
    intuition: "Classical methods model physics explicitly; learning methods infer control implicitly from experience.",
    builder: "Hybrid stacks combine analytical kinematics/safety constraints with learned perception-to-action policies.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Explicit (Dynamics-Based)",
      leftSubtitle: "Hand-crafted physics models · PID, LQR, MPC · rigid factory cells",
      rightTitle: "Implicit (Learning-Based)",
      rightSubtitle: "Neural networks & RL · adapts to messy, unstructured worlds",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "2.1 Classical Robotics — Explicit, Implicit & Hybrid Models",
      hfUrl: "https://huggingface.co/learn/robotics-course/unit2/1",
      cardlets: [
        "Explicit (Dynamics-Based) Approaches: Rely on hand-crafted rigid-body mechanics, kinematics, and control theory (PID, LQR, MPC). Excel in structured industrial cells where physics are precisely known.",
        "Implicit (Learning-Based) Approaches: Learn mappings directly from sensory data to motor commands via neural networks, imitation learning, and reinforcement learning—handling unstructured environments.",
        "Hybrid Approaches: Combine analytical physics priors or low-level safety controllers with learned high-level policies to balance reliability and adaptability.",
        "Why Study Classical Robotics First: Understanding forward/inverse kinematics, Jacobians, and feedback loops clarifies exactly what modern learning policies replace—and what stays underneath."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.2 Types of Robot Motion & Accessible Hardware
  // =========================================================================
  {
    id: "rob-2-2-motion-types",
    courseId: "robotics-course",
    chapterNumber: 2,
    unitCode: "2.2",
    unitTitle: "Types of Robot Motion & Hardware",
    hook: "Ask one question to classify any robotics task: what changes most?",
    intuition: "World changes mean manipulation; robot moves mean locomotion; doing both is mobile manipulation.",
    builder: "Low-cost open arms like SO-100/101 and ALOHA-2 democratize research beyond $20k industrial arms.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a motion category to inspect its sensors and control scope:",
      items: [
        { label: "Manipulation", output: "Fixed base · alters object poses (SO-100, ALOHA-2, Panda)" },
        { label: "Locomotion", output: "Changes robot pose · wheeled bases, cars & legged Spot/Atlas" },
        { label: "Mobile Manipulation", output: "Both move together · base + arm coordination (LeKiwi)" },
        { label: "Open Hardware Shift", output: "SO-100 (~€100s, 3D-printed) vs Franka Panda (€10,000s)" },
      ],
    },
    reference: {
      hfTitle: "2.2 Types of Robot Motion & Low-Cost Platforms",
      hfUrl: "https://huggingface.co/learn/robotics-course/unit2/2",
      cardlets: [
        "Three Motion Families: (1) Manipulation—actuated arm + end-effector (gripper/tool) modifies objects from a fixed base; (2) Locomotion—wheeled or legged platforms move through space; (3) Mobile Manipulation—coordinates base mobility and arm dexterity simultaneously.",
        "Quick Classifier Rule: Ask 'what changes most?' World object state -> manipulation; robot pose -> locomotion; tightly coupled both -> mobile manipulation. This dictates which sensors to log and action spaces to predict.",
        "Hardware Democratization: Traditional research arms like the Franka Emika Panda cost tens of thousands of Euros, whereas open-source 3D-printable arms like SO-100/SO-101 cost a few hundred Euros and print in hours.",
        "Bimanual & Legged Platforms: ALOHA / ALOHA-2 enable low-cost two-arm teleoperation, while quadrupeds (Spot) and humanoids (1X NEO, Atlas, Unitree G1) push whole-body control."
      ],
      table: {
        headers: ["Category", "What Changes", "Example Platforms", "Key Control Challenge"],
        rows: [
          ["Manipulation", "Environment / object state", "SO-100, SO-101, ALOHA-2, Panda", "Contact, grasping, occlusion"],
          ["Locomotion", "Robot base pose", "Spot, Open-Duck, mobile bases", "Balance, terrain dynamics"],
          ["Mobile Manipulation", "Both robot & environment", "LeKiwi, Mobile ALOHA, Atlas", "High-DOF whole-body coordination"],
        ],
      },
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.3 Forward & Inverse Kinematics
  // =========================================================================
  {
    id: "rob-2-3-kinematics",
    courseId: "robotics-course",
    chapterNumber: 2,
    unitCode: "2.3",
    unitTitle: "Forward & Inverse Kinematics",
    hook: "Given joint angles, where is the hand—and how do you invert it?",
    intuition: "Forward kinematics computes hand position directly; inverse kinematics searches hard for joint angles.",
    builder: "Multiple solutions, nonlinear trig, obstacles, and joint limits turn IK into constrained optimization.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Forward Kinematics (FK)",
      leftSubtitle: "Joints q = [θ₁, θ₂] -> Pose p(q) · closed-form & unique",
      rightTitle: "Inverse Kinematics (IK)",
      rightSubtitle: "Target p* -> Joints q · non-unique, nonlinear & constrained",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "2.3 Understanding Robot Kinematics (2-DOF SO-100 Example)",
      hfUrl: "https://huggingface.co/learn/robotics-course/en/unit2/3",
      cardlets: [
        "Planar Simplification: Constraining a 6-DOF SO-100 arm to 2 planar joints ($q = [\\theta_1, \\theta_2]$ with equal link lengths $l$) isolates kinematic principles cleanly.",
        "Forward Kinematics (FK): Maps configuration $q$ to end-effector coordinates $p(q) = [l\\cos\\theta_1 + l\\cos(\\theta_1+\\theta_2),\\; l\\sin\\theta_1 + l\\sin(\\theta_1+\\theta_2)]^T$—always unique and fast.",
        "Inverse Kinematics (IK): Given target $p^*$, finds $q$ such that $p(q) = p^*$—often solved via constrained numerical optimization $\\min_{q \\in \\mathcal{Q}} \\|p(q) - p^*\\|_2^2$.",
        "Why IK Gets Hard: Elbow-up vs. elbow-down creates multiple valid solutions, trig nonlinearities block closed forms on 6+ DOFs, and floors, obstacles, and joint limits shrink the feasible set $\\mathcal{Q}$."
      ],
      codeSnippet: `import numpy as np

def forward_kinematics_2dof(theta1: float, theta2: float, link_len: float = 0.15):
    """Map joint angles (rad) to 2D end-effector position (x, y)."""
    x = link_len * np.cos(theta1) + link_len * np.cos(theta1 + theta2)
    y = link_len * np.sin(theta1) + link_len * np.sin(theta1 + theta2)
    return np.array([x, y])

p = forward_kinematics_2dof(np.pi / 4, -np.pi / 6)`,
      summaryOutput: "p = [0.251, 0.145] meters for q = [pi/4, -pi/6]",
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.4 Differential Kinematics & Feedback Control
  // =========================================================================
  {
    id: "rob-2-4-control-systems",
    courseId: "robotics-course",
    chapterNumber: 2,
    unitCode: "2.4",
    unitTitle: "Differential IK & Feedback Control",
    hook: "When absolute IK stalls, linearize small joint velocities with the Jacobian.",
    intuition: "The Jacobian links joint speeds to hand speeds; feedback loops correct real-world drift.",
    builder: "Closed-loop differential IK uses J(q)⁺(ṗ* + kₚΔp), alongside PID, LQR, and MPC controllers.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Measure Error", detail: "Δp = p* − p(q) from sensors" },
        { label: "2. Compute Jacobian", detail: "J(q) = ∂p/∂q local linearization" },
        { label: "3. Solve Velocities", detail: "q̇ = J(q)⁺(ṗ* + kₚ Δp)" },
        { label: "4. Stabilize Loop", detail: "PID / LQR / MPC rejects perturbations" },
      ],
    },
    reference: {
      hfTitle: "2.4 Differential Inverse Kinematics & Feedback Control Systems",
      hfUrl: "https://huggingface.co/learn/robotics-course/unit2/1",
      cardlets: [
        "Differential Kinematics: Applying the chain rule to $p(q)$ yields $\\dot{p} = J(q)\\dot{q}$, where the Jacobian matrix $J(q)$ maps joint velocities $\\dot{q}$ to end-effector velocities $\\dot{p}$.",
        "Moore-Penrose Pseudo-Inverse: Solving $\\min_{\\nu} \\|J(q)\\nu - \\dot{p}^*\\|_2^2$ gives the closed-form velocity command $\\dot{q} = J(q)^+ \\dot{p}^*$, avoiding full nonlinear IK at every step.",
        "Closed-Loop Feedback: Open-loop trajectory following drifts under modeling errors or disturbances. Adding proportional pose error $\\Delta p = p^* - p(q)$ gives $\\dot{q} = J(q)^+(\\dot{p}^* + k_p \\Delta p)$.",
        "Advanced Classical Controllers: Feedback linearization, PID, Linear Quadratic Regulator (LQR), and Model Predictive Control (MPC) stabilize tracking when dynamics are well modeled."
      ],
      codeSnippet: `import numpy as np

def differential_ik_step(q, p_target, p_dot_target, link_len=0.15, kp=2.0):
    t1, t2 = q
    p_curr = np.array([
        link_len * (np.cos(t1) + np.cos(t1 + t2)),
        link_len * (np.sin(t1) + np.sin(t1 + t2)),
    ])
    J = link_len * np.array([
        [-np.sin(t1) - np.sin(t1 + t2), -np.sin(t1 + t2)],
        [ np.cos(t1) + np.cos(t1 + t2),  np.cos(t1 + t2)],
    ])
    delta_p = p_target - p_curr
    return np.linalg.pinv(J) @ (p_dot_target + kp * delta_p)`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.5 Limitations of Classical Robotics & The Learning Revolution
  // =========================================================================
  {
    id: "rob-2-5-classical-limitations",
    courseId: "robotics-course",
    chapterNumber: 2,
    unitCode: "2.5",
    unitTitle: "Classical Limits & Robot Learning Shift",
    hook: "Why can't 60 years of control theory tie a shoelace?",
    intuition: "Hand-engineered pipelines break on deformable objects, raw multimodal pixels, and new robot bodies.",
    builder: "Four limits—integration brittleness, scalability, modeling friction, and ignoring data—drive RL, IL, and VLAs.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a limitation of dynamics-based robotics to see why learning helps:",
      items: [
        { label: "1. Integration Brittleness", output: "Sequential perception->plan->IK stacks compound errors" },
        { label: "2. Limited Scalability", output: "Hard to fuse raw RGB, depth, tactile & audio inputs" },
        { label: "3. Modeling Limits", output: "Rigid-body equations fail on cloth, cables & friction" },
        { label: "4. Overlooking Data", output: "Cannot improve as open community datasets scale" },
      ],
    },
    reference: {
      hfTitle: "2.5 From Classical to Learning-Based Robotics",
      hfUrl: "https://huggingface.co/learn/robotics-course/en/unit2/5",
      cardlets: [
        "Four Core Limitations of Dynamics-Based Robotics: (1) Integration challenges across modular pipelines with fixed interfaces, (2) Limited scalability to raw high-dimensional sensors (RGB, tactile, audio), (3) Modeling approximations breaking on contact, friction, and deformable objects, (4) Overlooking open robotics data growth.",
        "Three Learning Advantages: Tighter perception-to-action integration (Levine et al., 2016), cross-task/cross-embodiment transfer with less manual engineering, and scaling curves with larger datasets.",
        "What Comes Next in Robot Learning: Reinforcement Learning (trial-and-error rewards, e.g. OpenAI dexterous manipulation), Imitation Learning / Behavioral Cloning (no reward engineering), and Robotics Foundation Models (language-conditioned generalist policies).",
        "Recommended First Project: Start with a small imitation learning pick-and-place task using `LeRobotDataset` on SO-100/SO-101—delivering end-to-end results without reward design."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 2.6 Unit 2 Official Final Chapter Quiz (All 9 Questions)
  // =========================================================================
  {
    id: "rob-2-6-unit2-quiz",
    courseId: "robotics-course",
    chapterNumber: 2,
    unitCode: "2.6",
    unitTitle: "Unit 2 Official Quiz (9 Qs)",
    hook: "Can you distinguish FK, IK, Jacobians, and classical control limits?",
    intuition: "Test your grasp of classical kinematics, differential control, and why open datasets matter.",
    builder: "Complete all 9 official Unit 2 Classical Robotics questions in the Quiz tab.",
    stage: {
      kind: "quiz-preview",
      question: "In differential kinematics, what does the Jacobian J(q) represent?",
      options: [
        { text: "A mapping from joint velocities to end-effector velocities", correct: true },
        { text: "A mapping from end-effector positions to joint torques", correct: false },
        { text: "The feasible configuration workspace of the robot", correct: false },
      ],
      explanation: "Taking the time derivative of forward kinematics p(q) via the chain rule gives ṗ = J(q)q̇, relating joint velocities to end-effector velocities.",
    },
    reference: {
      hfTitle: "2.5 Official Final Chapter Quiz (All 9 Questions)",
      hfUrl: "https://huggingface.co/learn/robotics-course/en/unit2/5",
      cardlets: [
        "All 9 official questions from the end of Unit 2 ('Classical Robotics') are embedded in the Quiz tab with detailed explanations."
      ],
      quizzes: [
        {
          id: "rob-u2-q1",
          question: "1. Which set best categorizes types of robot motion discussed in this unit?",
          options: [
            { text: "Navigation, mapping, and planning", correct: false },
            { text: "Manipulation, locomotion, and mobile manipulation", correct: true },
            { text: "Simulation, perception, and control", correct: false },
            { text: "End-effector, joints, and sensors", correct: false },
          ],
          explanation: "Unit 2 classifies robot behaviors by what changes: manipulation (world), locomotion (robot), and mobile manipulation (both).",
        },
        {
          id: "rob-u2-q2",
          question: "2. What is the essential difference between forward kinematics (FK) and inverse kinematics (IK)?",
          options: [
            { text: "FK maps joint angles to end-effector pose, whereas IK maps a desired pose to joint angles", correct: true },
            { text: "FK is about velocities and IK is about positions", correct: false },
            { text: "FK is only for 2-DoF robots", correct: false },
            { text: "IK is always faster to compute than FK", correct: false },
          ],
          explanation: "FK answers 'where is the hand given the joints?' while IK asks 'what joint angles reach this hand pose?'",
        },
        {
          id: "rob-u2-q3",
          question: "3. In differential kinematics, what does the Jacobian J(q) represent?",
          options: [
            { text: "A mapping from joint velocities to end-effector velocities", correct: true },
            { text: "A mapping from end-effector positions to joint torques", correct: false },
            { text: "The feasible workspace of the robot", correct: false },
            { text: "A motion planner for obstacle avoidance", correct: false },
          ],
          explanation: "Differentiating p(q) yields ṗ = J(q)q̇, making J(q) the linear map from joint velocities to end-effector velocities.",
        },
        {
          id: "rob-u2-q4",
          question: "4. The closed-form differential IK solution uses J(q)^+. What does the superscript '+' denote?",
          options: [
            { text: "The Moore-Penrose pseudo-inverse", correct: true },
            { text: "The transpose of the Jacobian", correct: false },
            { text: "The determinant of the Jacobian", correct: false },
            { text: "The adjugate of the Jacobian", correct: false },
          ],
          explanation: "J(q)^+ is the Moore-Penrose pseudo-inverse, solving the least-squares velocity objective min ||J(q)v - ṗ*||².",
        },
        {
          id: "rob-u2-q5",
          question: "5. How do obstacles and joint limits affect IK in the planar manipulator example?",
          options: [
            { text: "They restrict the feasible set of configurations and make IK harder", correct: true },
            { text: "They have no effect on IK solutions", correct: false },
            { text: "They only change the FK mapping", correct: false },
            { text: "They guarantee a unique IK solution", correct: false },
          ],
          explanation: "Workspace obstacles and joint bounds constrain the valid configuration space Q, eliminating simple analytical solutions.",
        },
        {
          id: "rob-u2-q6",
          question: "6. Which statement best characterizes classical robotics pipelines as presented in this unit?",
          options: [
            { text: "They are modular stacks with fixed interfaces (perception, state estimation, planning, control)", correct: true },
            { text: "They are single end-to-end learned policies", correct: false },
            { text: "They do not require expert tuning", correct: false },
            { text: "They inherently integrate raw high-dimensional inputs", correct: false },
          ],
          explanation: "Classical stacks chain separate engineered modules sequentially, creating integration friction and compounding errors.",
        },
        {
          id: "rob-u2-q7",
          question: "7. Which set lists the core limitations highlighted for dynamics-based approaches?",
          options: [
            { text: "Integration challenges, limited scalability, modeling limitations, and overlooking data trends", correct: true },
            { text: "Cost, accuracy, speed, and energy consumption", correct: false },
            { text: "Hardware reliability, software licensing, and safety standards", correct: false },
            { text: "Planner optimality, sensor calibration, and actuator wear", correct: false },
          ],
          explanation: "Those four structural bottlenecks directly motivate end-to-end learning-based robot control.",
        },
        {
          id: "rob-u2-q8",
          question: "8. What key advantage of learning-based approaches is emphasized as a contrast to classical methods?",
          options: [
            { text: "They can learn end-to-end from data and generalize across tasks/embodiments", correct: true },
            { text: "They eliminate the need for sensors", correct: false },
            { text: "They require no compute resources", correct: false },
            { text: "They do not need datasets", correct: false },
          ],
          explanation: "Learning-based policies process raw multimodal inputs directly and scale across tasks and robot bodies.",
        },
        {
          id: "rob-u2-q9",
          question: "9. Why does the availability of open robotics datasets matter in this unit's context?",
          options: [
            { text: "It enables learning-based methods to scale and transfer knowledge", correct: true },
            { text: "It reduces manufacturing costs of robot arms", correct: false },
            { text: "It removes the need for control theory entirely", correct: false },
            { text: "It guarantees perfect generalization", correct: false },
          ],
          explanation: "Decentralized, community-shared datasets unlock scaling laws and cross-task transfer just as ImageNet did for vision.",
        },
      ],
    },
  },
];
