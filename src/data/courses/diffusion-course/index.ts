import type { LearningCard } from "../../../types/curriculum";

import { DIFFUSION_UNIT_01_CARDS } from "./unit01";
import { DIFFUSION_UNIT_02_CARDS } from "./unit02";
import { DIFFUSION_UNIT_03_CARDS } from "./unit03";
import { DIFFUSION_UNIT_04_CARDS } from "./unit04";

export const courseId = "diffusion-course";

export const DIFFUSION_CHAPTERS: {
  chapterNumber: number;
  label: string;
  title: string;
  cards: LearningCard[];
}[] = [
  {
    chapterNumber: 1,
    label: "Unit 1",
    title: "Introduction to Diffusion Models",
    cards: DIFFUSION_UNIT_01_CARDS,
  },
  {
    chapterNumber: 2,
    label: "Unit 2",
    title: "Fine-Tuning, Guidance & Conditioning",
    cards: DIFFUSION_UNIT_02_CARDS,
  },
  {
    chapterNumber: 3,
    label: "Unit 3",
    title: "Stable Diffusion",
    cards: DIFFUSION_UNIT_03_CARDS,
  },
  {
    chapterNumber: 4,
    label: "Unit 4",
    title: "Going Further with Diffusion Models",
    cards: DIFFUSION_UNIT_04_CARDS,
  },
];
