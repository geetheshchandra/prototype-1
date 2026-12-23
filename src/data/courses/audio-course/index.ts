import type { LearningCard } from "../../../types/curriculum";

import { AUDIO_UNIT_01_CARDS } from "./unit01";
import { AUDIO_UNIT_02_CARDS } from "./unit02";
import { AUDIO_UNIT_03_CARDS } from "./unit03";
import { AUDIO_UNIT_04_CARDS } from "./unit04";
import { AUDIO_UNIT_05_CARDS } from "./unit05";
import { AUDIO_UNIT_06_CARDS } from "./unit06";
import { AUDIO_UNIT_07_CARDS } from "./unit07";

export const courseId = "audio-course";

export const AUDIO_CHAPTERS: {
  chapterNumber: number;
  label: string;
  title: string;
  cards: LearningCard[];
}[] = [
  {
    chapterNumber: 1,
    label: "Unit 1",
    title: "Working with Audio Data",
    cards: AUDIO_UNIT_01_CARDS,
  },
  {
    chapterNumber: 2,
    label: "Unit 2",
    title: "A Gentle Introduction to Audio Applications",
    cards: AUDIO_UNIT_02_CARDS,
  },
  {
    chapterNumber: 3,
    label: "Unit 3",
    title: "Transformer Architectures for Audio",
    cards: AUDIO_UNIT_03_CARDS,
  },
  {
    chapterNumber: 4,
    label: "Unit 4",
    title: "Build a Music Genre Classifier",
    cards: AUDIO_UNIT_04_CARDS,
  },
  {
    chapterNumber: 5,
    label: "Unit 5",
    title: "Automatic Speech Recognition",
    cards: AUDIO_UNIT_05_CARDS,
  },
  {
    chapterNumber: 6,
    label: "Unit 6",
    title: "From Text to Speech",
    cards: AUDIO_UNIT_06_CARDS,
  },
  {
    chapterNumber: 7,
    label: "Unit 7",
    title: "Putting It All Together",
    cards: AUDIO_UNIT_07_CARDS,
  },
];
