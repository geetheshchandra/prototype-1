import type { LearningCard } from "../../../types/curriculum";

import { ROBOTICS_UNIT_01_CARDS } from "./unit01";
import { ROBOTICS_UNIT_02_CARDS } from "./unit02";
import { ROBOTICS_UNIT_03_CARDS } from "./unit03";
import { ROBOTICS_UNIT_04_CARDS } from "./unit04";
import { ROBOTICS_UNIT_05_CARDS } from "./unit05";
import { ROBOTICS_UNIT_06_CARDS } from "./unit06";

export const ROBOTICS_CHAPTERS: {
  chapterNumber: number;
  label: string;
  title: string;
  cards: LearningCard[];
}[] = [
  {
    chapterNumber: 1,
    label: "Unit 1",
    title: "Robot Learning & LeRobot Ecosystem",
    cards: ROBOTICS_UNIT_01_CARDS,
  },
  {
    chapterNumber: 2,
    label: "Unit 2",
    title: "Classical Robotics & Limitations",
    cards: ROBOTICS_UNIT_02_CARDS,
  },
  {
    chapterNumber: 3,
    label: "Unit 3",
    title: "Teleoperation & Data Collection",
    cards: ROBOTICS_UNIT_03_CARDS,
  },
  {
    chapterNumber: 4,
    label: "Unit 4",
    title: "Imitation Learning: ACT & Diffusion Policy",
    cards: ROBOTICS_UNIT_04_CARDS,
  },
  {
    chapterNumber: 5,
    label: "Unit 5",
    title: "Vision-Language-Action Models (VLAs)",
    cards: ROBOTICS_UNIT_05_CARDS,
  },
  {
    chapterNumber: 6,
    label: "Unit 6",
    title: "Evaluation, Deployment & RL Finetuning",
    cards: ROBOTICS_UNIT_06_CARDS,
  },
];

export {
  ROBOTICS_UNIT_01_CARDS,
  ROBOTICS_UNIT_02_CARDS,
  ROBOTICS_UNIT_03_CARDS,
  ROBOTICS_UNIT_04_CARDS,
  ROBOTICS_UNIT_05_CARDS,
  ROBOTICS_UNIT_06_CARDS,
};
