import type { LearningCard } from "../../../types/curriculum";

import { SMOL_UNIT_01_CARDS } from "./unit01";
import { SMOL_UNIT_02_CARDS } from "./unit02";
import { SMOL_UNIT_03_CARDS } from "./unit03";
import { SMOL_UNIT_04_CARDS } from "./unit04";

export const SMOL_COURSE_ID = "smol-course";

export {
  SMOL_UNIT_01_CARDS,
  SMOL_UNIT_02_CARDS,
  SMOL_UNIT_03_CARDS,
  SMOL_UNIT_04_CARDS,
};

export const SMOL_CHAPTERS: {
  chapterNumber: number;
  label: string;
  title: string;
  cards: LearningCard[];
}[] = [
  {
    chapterNumber: 1,
    label: "Unit 1",
    title: "Instruction Tuning",
    cards: SMOL_UNIT_01_CARDS,
  },
  {
    chapterNumber: 2,
    label: "Unit 2",
    title: "Preference Alignment",
    cards: SMOL_UNIT_02_CARDS,
  },
  {
    chapterNumber: 3,
    label: "Unit 3",
    title: "Vision Language Models",
    cards: SMOL_UNIT_03_CARDS,
  },
  {
    chapterNumber: 4,
    label: "Unit 4",
    title: "Model Evaluation",
    cards: SMOL_UNIT_04_CARDS,
  },
];
