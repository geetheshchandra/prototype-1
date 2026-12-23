import type { LearningCard } from "../../../types/curriculum";

import { TRAINING_AGENTS_UNIT_01_CARDS } from "./unit01";
import { TRAINING_AGENTS_UNIT_02_CARDS } from "./unit02";

export const TRAINING_AGENTS_COURSE_ID = "training-agents-course";

export { TRAINING_AGENTS_UNIT_01_CARDS, TRAINING_AGENTS_UNIT_02_CARDS };

export const TRAINING_AGENTS_CHAPTERS: {
  chapterNumber: number;
  label: string;
  title: string;
  cards: LearningCard[];
}[] = [
  {
    chapterNumber: 1,
    label: "Unit 1",
    title: "Foundations: Training an Agent",
    cards: TRAINING_AGENTS_UNIT_01_CARDS,
  },
  {
    chapterNumber: 2,
    label: "Unit 2",
    title: "SFT on Agent Traces",
    cards: TRAINING_AGENTS_UNIT_02_CARDS,
  },
];
