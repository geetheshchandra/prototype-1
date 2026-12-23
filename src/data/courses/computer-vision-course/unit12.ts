import type { LearningCard } from "../../../types/curriculum";

export const CV_UNIT_12_CARDS: LearningCard[] = [
  // =========================================================================
  // 12.1 ImageNet Roulette Case Study & Dataset Remediation
  // =========================================================================
  {
    id: "cv-12-1-imagenet-roulette",
    courseId: "computer-vision-course",
    chapterNumber: 12,
    unitCode: "12.1",
    unitTitle: "Case Study: ImageNet Roulette",
    hook: "Why did an object dataset label selfies with offensive slurs and crimes?",
    intuition: "Scraping WordNet person synsets uncritically baked harmful stereotypes directly into classifiers.",
    builder: "ImageNet Roulette trained on 2,833 person synsets; remediation removed 1,593 unsafe synsets (~600k images).",
    stage: {
      kind: "bias-probe",
      prompts: [
        {
          label: "WordNet Person Synsets",
          sentence: "2,833 ImageNet 'person' subcategories scraped from web search",
          topOutputs: ["offensive slurs", "non-imageable traits", "gender/race skew"],
        },
        {
          label: "ImageNet Remediation",
          sentence: "Post-audit cleanup across 2,832 person synsets",
          topOutputs: ["1,593 unsafe removed", "~600k images pruned", "face-blurred 1K"],
        },
      ],
    },
    reference: {
      hfTitle: "12.1 Ethics & Biases: The ImageNet Roulette Case Study",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit12/introduction",
      cardlets: [
        "ImageNet Roulette (Trevor Paglen & Kate Crawford) trained a Caffe classifier on the 2,833 WordNet 'person' subcategories in ImageNet-21K to expose dataset-level harm.",
        "Four root issues uncovered by the ImageNet team: (1) Offensive WordNet synsets (1,593 of 2,832 person synsets removed, ~600,000 images pruned), (2) Non-imageable labels (e.g., 'philanthropist', low imageability score <4), (3) Demographic skew in professions, (4) Subject privacy (resolved in ImageNet-1K via face blurring/mosaicing with minimal accuracy drop).",
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 12.2 Bias Evaluation, Mitigation & Hugging Face Good ML (+ Unit 12 Quiz)
  // =========================================================================
  {
    id: "cv-12-2-mitigation-ethics",
    courseId: "computer-vision-course",
    chapterNumber: 12,
    unitCode: "12.2",
    unitTitle: "Bias Mitigation, Good ML & Unit 12 Quiz",
    hook: "Audit demographic disparities before deploying vision models into real products.",
    intuition: "Track subgroup metrics, document limitations in Model Cards, and balance training data.",
    builder: "Case studies: Twitter saliency & facial classifiers; apply subgroup audits, blur privacy, Good ML.",
    stage: {
      kind: "quiz-preview",
      question: "How did the ImageNet team mitigate privacy risks in ImageNet-1K while preserving object-recognition benchmarks?",
      options: [
        { text: "They annotated and blurred/mosaiced human faces, causing minimal accuracy drop", correct: true },
        { text: "They deleted all 1,000 object classes permanently", correct: false },
        { text: "They converted all photos into 16×16 noise", correct: false },
      ],
      explanation: "Face obfuscation preserved visual context for object benchmarks while protecting subjects' identities.",
    },
    reference: {
      hfTitle: "12.2 Bias Evaluation, Mitigation & Hugging Face Good ML",
      hfUrl: "https://huggingface.co/learn/computer-vision-course/unit12/conclusion",
      cardlets: [
        "Unit 12 case studies—ImageNet Roulette, 'Gay Face' physiognomy claims, and Twitter's Saliency Cropping Algorithm—show how unexamined training distributions and proxy metrics cause real-world harm.",
        "Systematic ethics workflow: (1) inspect dataset provenance & non-imageable/offensive labels, (2) evaluate accuracy disparities across demographic subgroups (race, gender, age), (3) mitigate via balanced sampling, privacy obfuscation, and human-in-the-loop review.",
        "Hugging Face Good ML principles emphasize transparency (Model Cards, Dataset Cards), open community audits, and responsible deployment boundaries.",
      ],
      quizzes: [
        {
          id: "cv-u12-q1",
          question: "1. What did the ImageNet team mean by 'non-imageable' person synsets?",
          options: [
            { text: "Abstract concepts (like 'philanthropist' or 'loser') that cannot be reliably determined from visual appearance alone", correct: true },
            { text: "Images stored in PNG rather than JPEG format", correct: false },
            { text: "Photos smaller than 224×224 pixels", correct: false },
          ],
          explanation: "Assigning personality or moral labels from static photos relies on harmful stereotypes rather than visual features.",
        },
        {
          id: "cv-u12-q2",
          question: "2. Why did web-scraped occupation searches introduce gender and racial bias into ImageNet?",
          options: [
            { text: "Search engines and annotators mirrored societal stereotypes (e.g., skewing construction workers toward one demographic)", correct: true },
            { text: "Caffe models automatically invert color histograms", correct: false },
            { text: "ResNet-50 cannot learn more than 10 classes", correct: false },
          ],
          explanation: "Skewed search results and stereotypical crowdsourced annotations distort model priors unless audited and balanced.",
        },
        {
          id: "cv-u12-q3",
          question: "3. Which documentation artifact helps communicate known model biases, intended uses, and subgroup performance on the Hub?",
          options: [
            { text: "A detailed Model Card (and Dataset Card)", correct: true },
            { text: "Removing config.json from the repository", correct: false },
            { text: "Replacing evaluation metrics with training loss only", correct: false },
          ],
          explanation: "Model Cards document evaluation results, limitations, and ethical considerations for downstream users.",
        },
      ],
    },
  },
];
