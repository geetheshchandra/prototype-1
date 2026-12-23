import type { LearningCard } from "../../../types/curriculum";

import { CV_UNIT_01_CARDS } from "./unit01";
import { CV_UNIT_02_CARDS } from "./unit02";
import { CV_UNIT_03_CARDS } from "./unit03";
import { CV_UNIT_04_CARDS } from "./unit04";
import { CV_UNIT_05_CARDS } from "./unit05";
import { CV_UNIT_06_CARDS } from "./unit06";
import { CV_UNIT_07_CARDS } from "./unit07";
import { CV_UNIT_08_CARDS } from "./unit08";
import { CV_UNIT_09_CARDS } from "./unit09";
import { CV_UNIT_10_CARDS } from "./unit10";
import { CV_UNIT_11_CARDS } from "./unit11";
import { CV_UNIT_12_CARDS } from "./unit12";
import { CV_UNIT_13_CARDS } from "./unit13";

export const courseId = "computer-vision-course";

export const CV_CHAPTERS: {
  chapterNumber: number;
  label: string;
  title: string;
  cards: LearningCard[];
}[] = [
  {
    chapterNumber: 1,
    label: "Unit 1",
    title: "Fundamentals of Computer Vision",
    cards: CV_UNIT_01_CARDS,
  },
  {
    chapterNumber: 2,
    label: "Unit 2",
    title: "Convolutional Neural Networks (CNNs)",
    cards: CV_UNIT_02_CARDS,
  },
  {
    chapterNumber: 3,
    label: "Unit 3",
    title: "Vision Transformers",
    cards: CV_UNIT_03_CARDS,
  },
  {
    chapterNumber: 4,
    label: "Unit 4",
    title: "Multimodal Models",
    cards: CV_UNIT_04_CARDS,
  },
  {
    chapterNumber: 5,
    label: "Unit 5",
    title: "Generative Models",
    cards: CV_UNIT_05_CARDS,
  },
  {
    chapterNumber: 6,
    label: "Unit 6",
    title: "Basic Computer Vision Tasks",
    cards: CV_UNIT_06_CARDS,
  },
  {
    chapterNumber: 7,
    label: "Unit 7",
    title: "Video and Video Processing",
    cards: CV_UNIT_07_CARDS,
  },
  {
    chapterNumber: 8,
    label: "Unit 8",
    title: "3D Vision, Scene Rendering & Reconstruction",
    cards: CV_UNIT_08_CARDS,
  },
  {
    chapterNumber: 9,
    label: "Unit 9",
    title: "Model Optimization",
    cards: CV_UNIT_09_CARDS,
  },
  {
    chapterNumber: 10,
    label: "Unit 10",
    title: "Synthetic Data Creation",
    cards: CV_UNIT_10_CARDS,
  },
  {
    chapterNumber: 11,
    label: "Unit 11",
    title: "Zero Shot Computer Vision",
    cards: CV_UNIT_11_CARDS,
  },
  {
    chapterNumber: 12,
    label: "Unit 12",
    title: "Ethics and Biases in Computer Vision",
    cards: CV_UNIT_12_CARDS,
  },
  {
    chapterNumber: 13,
    label: "Unit 13",
    title: "Outlook and Emerging Trends",
    cards: CV_UNIT_13_CARDS,
  },
];
