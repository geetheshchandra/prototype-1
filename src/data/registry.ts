import type { LearningCard } from "../types/curriculum";

import { LLM_CHAPTER_01_CARDS } from "./courses/llm-course/chapter01";
import { LLM_CHAPTER_02_CARDS } from "./courses/llm-course/chapter02";
import { LLM_CHAPTER_03_CARDS } from "./courses/llm-course/chapter03";
import { LLM_CHAPTER_04_CARDS } from "./courses/llm-course/chapter04";
import { LLM_CHAPTER_05_CARDS } from "./courses/llm-course/chapter05";
import { LLM_CHAPTER_06_CARDS } from "./courses/llm-course/chapter06";
import { LLM_CHAPTER_07_CARDS } from "./courses/llm-course/chapter07";
import { LLM_CHAPTER_08_CARDS } from "./courses/llm-course/chapter08";
import { LLM_CHAPTER_09_CARDS } from "./courses/llm-course/chapter09";
import { LLM_CHAPTER_10_CARDS } from "./courses/llm-course/chapter10";
import { LLM_CHAPTER_11_CARDS } from "./courses/llm-course/chapter11";
import { LLM_CHAPTER_12_CARDS } from "./courses/llm-course/chapter12";

import { AGENTS_UNIT_01_CARDS } from "./courses/agents-course/unit01";
import { AGENTS_UNIT_02_CARDS } from "./courses/agents-course/unit02";
import { AGENTS_UNIT_03_CARDS } from "./courses/agents-course/unit03";
import { AGENTS_UNIT_04_CARDS } from "./courses/agents-course/unit04";

import { MCP_UNIT_01_CARDS } from "./courses/mcp-course/unit01";
import { MCP_UNIT_02_CARDS } from "./courses/mcp-course/unit02";
import { MCP_UNIT_03_CARDS } from "./courses/mcp-course/unit03";

import { CONTEXT_UNIT_01_CARDS } from "./courses/context-course/unit01";
import { CONTEXT_UNIT_02_CARDS } from "./courses/context-course/unit02";
import { CONTEXT_UNIT_03_CARDS } from "./courses/context-course/unit03";
import { CONTEXT_UNIT_04_CARDS } from "./courses/context-course/unit04";
import { CONTEXT_UNIT_05_CARDS } from "./courses/context-course/unit05";

import { SMOL_CHAPTERS } from "./courses/smol-course";
import { TRAINING_AGENTS_CHAPTERS } from "./courses/training-agents-course";
import { DIFFUSION_CHAPTERS } from "./courses/diffusion-course";
import { CV_CHAPTERS } from "./courses/computer-vision-course";
import { AUDIO_CHAPTERS } from "./courses/audio-course";
import { DEEP_RL_CHAPTERS } from "./courses/deep-rl-course";
import { ROBOTICS_CHAPTERS } from "./courses/robotics-course";
import { COOKBOOK_CHAPTERS } from "./courses/ai-cookbook";

export interface ChapterEntry {
  chapterNumber: number;
  label: string;
  title: string;
  cards: LearningCard[];
}

export interface CourseEntry {
  id: string;
  wave: 1 | 2 | 3;
  order: number;
  shortTitle: string;
  title: string;
  chapters: ChapterEntry[];
}

export const ALL_COURSES: CourseEntry[] = [
  // Wave 1 — Core AI & Agents Stack
  {
    id: "llm-course",
    wave: 1,
    order: 1,
    shortTitle: "1. LLM",
    title: "LLM Course",
    chapters: [
      { chapterNumber: 1, label: "Ch 1", title: "Transformer Models", cards: LLM_CHAPTER_01_CARDS },
      { chapterNumber: 2, label: "Ch 2", title: "Using 🤗 Transformers", cards: LLM_CHAPTER_02_CARDS },
      { chapterNumber: 3, label: "Ch 3", title: "Fine-Tuning a Pretrained Model", cards: LLM_CHAPTER_03_CARDS },
      { chapterNumber: 4, label: "Ch 4", title: "Sharing Models & Tokenizers", cards: LLM_CHAPTER_04_CARDS },
      { chapterNumber: 5, label: "Ch 5", title: "The 🤗 Datasets Library", cards: LLM_CHAPTER_05_CARDS },
      { chapterNumber: 6, label: "Ch 6", title: "The 🤗 Tokenizers Library", cards: LLM_CHAPTER_06_CARDS },
      { chapterNumber: 7, label: "Ch 7", title: "Classical NLP Tasks", cards: LLM_CHAPTER_07_CARDS },
      { chapterNumber: 8, label: "Ch 8", title: "How to Ask for Help & Debug", cards: LLM_CHAPTER_08_CARDS },
      { chapterNumber: 9, label: "Ch 9", title: "Building & Sharing Demos", cards: LLM_CHAPTER_09_CARDS },
      { chapterNumber: 10, label: "Ch 10", title: "Curate High-Quality Datasets", cards: LLM_CHAPTER_10_CARDS },
      { chapterNumber: 11, label: "Ch 11", title: "Fine-Tune Large Language Models", cards: LLM_CHAPTER_11_CARDS },
      { chapterNumber: 12, label: "Ch 12", title: "Build Reasoning Models", cards: LLM_CHAPTER_12_CARDS },
    ],
  },
  {
    id: "agents-course",
    wave: 1,
    order: 2,
    shortTitle: "2. Agents",
    title: "AI Agents Course",
    chapters: [
      { chapterNumber: 1, label: "Unit 1", title: "Introduction to Agents", cards: AGENTS_UNIT_01_CARDS },
      { chapterNumber: 2, label: "Unit 2", title: "Frameworks (smolagents, LlamaIndex, LangGraph)", cards: AGENTS_UNIT_02_CARDS },
      { chapterNumber: 3, label: "Unit 3", title: "Use Case: Agentic RAG", cards: AGENTS_UNIT_03_CARDS },
      { chapterNumber: 4, label: "Unit 4", title: "Final Project, Evals & Bonus", cards: AGENTS_UNIT_04_CARDS },
    ],
  },
  {
    id: "mcp-course",
    wave: 1,
    order: 3,
    shortTitle: "3. MCP",
    title: "Model Context Protocol (MCP)",
    chapters: [
      { chapterNumber: 1, label: "Unit 1", title: "MCP Fundamentals & Architecture", cards: MCP_UNIT_01_CARDS },
      { chapterNumber: 2, label: "Unit 2", title: "End-to-End MCP Application", cards: MCP_UNIT_02_CARDS },
      { chapterNumber: 3, label: "Unit 3", title: "Custom Workflow Servers & PR Agent", cards: MCP_UNIT_03_CARDS },
    ],
  },
  {
    id: "context-course",
    wave: 1,
    order: 4,
    shortTitle: "4. Context",
    title: "The Context Course",
    chapters: [
      { chapterNumber: 1, label: "Unit 1", title: "Agent Skills", cards: CONTEXT_UNIT_01_CARDS },
      { chapterNumber: 2, label: "Unit 2", title: "Model Context Protocol", cards: CONTEXT_UNIT_02_CARDS },
      { chapterNumber: 3, label: "Unit 3", title: "Plugins", cards: CONTEXT_UNIT_03_CARDS },
      { chapterNumber: 4, label: "Unit 4", title: "Sub-agents", cards: CONTEXT_UNIT_04_CARDS },
      { chapterNumber: 5, label: "Unit 5", title: "Hooks & Nano Harness", cards: CONTEXT_UNIT_05_CARDS },
    ],
  },

  // Wave 2 — Post-Training & Multimodality
  {
    id: "smol-course",
    wave: 2,
    order: 5,
    shortTitle: "5. Smol",
    title: "a smol course",
    chapters: SMOL_CHAPTERS,
  },
  {
    id: "training-agents-course",
    wave: 2,
    order: 6,
    shortTitle: "6. Train Agents",
    title: "Training Agents Course",
    chapters: TRAINING_AGENTS_CHAPTERS,
  },
  {
    id: "diffusion-course",
    wave: 2,
    order: 7,
    shortTitle: "7. Diffusion",
    title: "Diffusion Course",
    chapters: DIFFUSION_CHAPTERS,
  },
  {
    id: "computer-vision-course",
    wave: 2,
    order: 8,
    shortTitle: "8. Vision",
    title: "Community Computer Vision Course",
    chapters: CV_CHAPTERS,
  },
  {
    id: "audio-course",
    wave: 2,
    order: 9,
    shortTitle: "9. Audio",
    title: "Audio Course",
    chapters: AUDIO_CHAPTERS,
  },

  // Wave 3 — RL, Robotics & Applied Recipes
  {
    id: "deep-rl-course",
    wave: 3,
    order: 10,
    shortTitle: "10. Deep RL",
    title: "Deep RL Course",
    chapters: DEEP_RL_CHAPTERS,
  },
  {
    id: "robotics-course",
    wave: 3,
    order: 11,
    shortTitle: "11. Robotics",
    title: "Robotics Course (LeRobot)",
    chapters: ROBOTICS_CHAPTERS,
  },
  {
    id: "ai-cookbook",
    wave: 3,
    order: 12,
    shortTitle: "12. Cookbook",
    title: "Open-Source AI Cookbook",
    chapters: COOKBOOK_CHAPTERS,
  },
];

export const ALL_CARDS: LearningCard[] = ALL_COURSES.flatMap((course) =>
  course.chapters.flatMap((ch) => ch.cards)
);

export function getCourse(courseId: string): CourseEntry {
  return ALL_COURSES.find((c) => c.id === courseId) ?? ALL_COURSES[0];
}

export function getChapter(courseId: string, chapterNumber: number): ChapterEntry {
  const course = getCourse(courseId);
  return course.chapters.find((ch) => ch.chapterNumber === chapterNumber) ?? course.chapters[0];
}

export function getNextChapterLocation(
  courseId: string,
  chapterNumber: number
): { courseId: string; chapterNumber: number; title: string; courseTitle: string } | null {
  const cIdx = ALL_COURSES.findIndex((c) => c.id === courseId);
  if (cIdx === -1) return null;
  const course = ALL_COURSES[cIdx];
  const chIdx = course.chapters.findIndex((ch) => ch.chapterNumber === chapterNumber);
  if (chIdx !== -1 && chIdx + 1 < course.chapters.length) {
    const nextCh = course.chapters[chIdx + 1];
    return {
      courseId: course.id,
      chapterNumber: nextCh.chapterNumber,
      title: `${nextCh.label}: ${nextCh.title}`,
      courseTitle: course.title,
    };
  }
  if (cIdx + 1 < ALL_COURSES.length) {
    const nextCourse = ALL_COURSES[cIdx + 1];
    const firstCh = nextCourse.chapters[0];
    return {
      courseId: nextCourse.id,
      chapterNumber: firstCh.chapterNumber,
      title: `${firstCh.label}: ${firstCh.title}`,
      courseTitle: nextCourse.title,
    };
  }
  return null;
}
