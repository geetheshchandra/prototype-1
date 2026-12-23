import type { LearningCard } from "../../../types/curriculum";
import { DEEP_RL_UNIT_01_CARDS } from "./unit01";
import { DEEP_RL_UNIT_02_CARDS } from "./unit02";
import { DEEP_RL_UNIT_03_CARDS } from "./unit03";
import { DEEP_RL_UNIT_04_CARDS } from "./unit04";
import { DEEP_RL_UNIT_05_CARDS } from "./unit05";
import { DEEP_RL_UNIT_06_CARDS } from "./unit06";
import { DEEP_RL_UNIT_07_CARDS } from "./unit07";
import { DEEP_RL_UNIT_08_CARDS } from "./unit08";
import { DEEP_RL_BONUS_CARDS } from "./unit09";

export interface DeepRlChapterEntry {
  chapterNumber: number;
  label: string;
  title: string;
  cards: LearningCard[];
}

export const DEEP_RL_CHAPTERS: DeepRlChapterEntry[] = [
  {
    chapterNumber: 1,
    label: "Unit 1",
    title: "Introduction to Deep Reinforcement Learning",
    cards: DEEP_RL_UNIT_01_CARDS,
  },
  {
    chapterNumber: 2,
    label: "Unit 2",
    title: "Introduction to Q-Learning",
    cards: DEEP_RL_UNIT_02_CARDS,
  },
  {
    chapterNumber: 3,
    label: "Unit 3",
    title: "Deep Q-Learning with Atari Games",
    cards: DEEP_RL_UNIT_03_CARDS,
  },
  {
    chapterNumber: 4,
    label: "Unit 4",
    title: "Policy Gradient with PyTorch",
    cards: DEEP_RL_UNIT_04_CARDS,
  },
  {
    chapterNumber: 5,
    label: "Unit 5",
    title: "Introduction to Unity ML-Agents",
    cards: DEEP_RL_UNIT_05_CARDS,
  },
  {
    chapterNumber: 6,
    label: "Unit 6",
    title: "Actor-Critic Methods with Robotics",
    cards: DEEP_RL_UNIT_06_CARDS,
  },
  {
    chapterNumber: 7,
    label: "Unit 7",
    title: "Multi-Agents & AI vs. AI",
    cards: DEEP_RL_UNIT_07_CARDS,
  },
  {
    chapterNumber: 8,
    label: "Unit 8",
    title: "Proximal Policy Optimization (PPO) & Doom",
    cards: DEEP_RL_UNIT_08_CARDS,
  },
  {
    chapterNumber: 9,
    label: "Bonus",
    title: "Huggy, Optuna, Advanced RL & Godot Imitation",
    cards: DEEP_RL_BONUS_CARDS,
  },
];

export {
  DEEP_RL_UNIT_01_CARDS,
  DEEP_RL_UNIT_02_CARDS,
  DEEP_RL_UNIT_03_CARDS,
  DEEP_RL_UNIT_04_CARDS,
  DEEP_RL_UNIT_05_CARDS,
  DEEP_RL_UNIT_06_CARDS,
  DEEP_RL_UNIT_07_CARDS,
  DEEP_RL_UNIT_08_CARDS,
  DEEP_RL_BONUS_CARDS,
};
