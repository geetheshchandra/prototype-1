export type ThemeMode = "day" | "dusk" | "amber";
export type LensMode = "intuition" | "builder";

export interface QuizQuestion {
  id: string;
  question: string;
  codeContext?: string;
  options: {
    text: string;
    correct: boolean;
  }[];
  explanation: string;
}

export interface ComparisonTable {
  headers: string[];
  rows: string[][];
}

export type StageConfig =
  | {
      kind: "compare-pair";
      leftTitle: string;
      leftSubtitle: string;
      rightTitle: string;
      rightSubtitle: string;
      defaultSide: "left" | "right";
    }
  | {
      kind: "task-picker";
      prompt: string;
      items: {
        label: string;
        output: string;
      }[];
    }
  | {
      kind: "pipeline-flow";
      steps: {
        label: string;
        detail: string;
      }[];
    }
  | {
      kind: "pos-encoding";
      tokens: string[];
    }
  | {
      kind: "arch-spotlight";
      tokens: string[];
    }
  | {
      kind: "sampling-dial";
      prompt: string;
      candidates: {
        word: string;
        logit: number;
      }[];
    }
  | {
      kind: "bias-probe";
      prompts: {
        label: string;
        sentence: string;
        topOutputs: string[];
      }[];
    }
  | {
      kind: "quiz-preview";
      question: string;
      options: {
        text: string;
        correct: boolean;
      }[];
      explanation: string;
    };

export interface LearningCard {
  id: string;
  courseId: string;
  chapterNumber: number;
  unitCode: string; // e.g. "1.1", "1.3a"
  unitTitle: string;
  hook: string; // <= 12 words, 22px editorial serif
  intuition: string; // <= 15 words, 18px humanist sans
  builder: string; // <= 15 words, 18px humanist sans
  stage: StageConfig;
  reference: {
    hfTitle: string;
    hfUrl: string;
    cardlets: string[];
    codeSnippet?: string;
    summaryOutput?: string;
    rawOutput?: string;
    table?: ComparisonTable;
    quizzes: QuizQuestion[];
  };
}

export interface CourseChapterManifest {
  chapter: number;
  title: string;
  status: "migrated" | "pending";
  subtopicsTotal: number;
  subtopicsMigrated: number;
}

export interface CourseManifest {
  id: string;
  wave: 1 | 2 | 3;
  order: number;
  title: string;
  url: string;
  license: string;
  chapters: CourseChapterManifest[];
}
