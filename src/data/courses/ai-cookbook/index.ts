import type { LearningCard } from "../../../types/curriculum";

import { COOKBOOK_UNIT_01_CARDS } from "./unit01";
import { COOKBOOK_UNIT_02_CARDS } from "./unit02";
import { COOKBOOK_UNIT_03_CARDS } from "./unit03";
import { COOKBOOK_UNIT_04_CARDS } from "./unit04";
import { COOKBOOK_UNIT_05_CARDS } from "./unit05";
import { COOKBOOK_UNIT_06_CARDS } from "./unit06";

export const COOKBOOK_CHAPTERS: {
  chapterNumber: number;
  label: string;
  title: string;
  cards: LearningCard[];
}[] = [
  {
    chapterNumber: 1,
    label: "Unit 1",
    title: "RAG & Semantic Search Recipes",
    cards: COOKBOOK_UNIT_01_CARDS,
  },
  {
    chapterNumber: 2,
    label: "Unit 2",
    title: "Structured Generation & Extraction",
    cards: COOKBOOK_UNIT_02_CARDS,
  },
  {
    chapterNumber: 3,
    label: "Unit 3",
    title: "AI Agents & Multi-Agent Recipes",
    cards: COOKBOOK_UNIT_03_CARDS,
  },
  {
    chapterNumber: 4,
    label: "Unit 4",
    title: "Vision, Diffusion & Multimodal Recipes",
    cards: COOKBOOK_UNIT_04_CARDS,
  },
  {
    chapterNumber: 5,
    label: "Unit 5",
    title: "Fine-Tuning, Synthetic Data & Reasoning",
    cards: COOKBOOK_UNIT_05_CARDS,
  },
  {
    chapterNumber: 6,
    label: "Unit 6",
    title: "Evaluation, Observability & Serving",
    cards: COOKBOOK_UNIT_06_CARDS,
  },
];

export {
  COOKBOOK_UNIT_01_CARDS,
  COOKBOOK_UNIT_02_CARDS,
  COOKBOOK_UNIT_03_CARDS,
  COOKBOOK_UNIT_04_CARDS,
  COOKBOOK_UNIT_05_CARDS,
  COOKBOOK_UNIT_06_CARDS,
};
