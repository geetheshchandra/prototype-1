import type { LensMode, ThemeMode } from "../types/curriculum";

export interface AppProgressState {
  theme: ThemeMode;
  pwmVeilPct: number;
  lens: LensMode;
  activeCourseId: string;
  activeChapterNumber: number;
  activeCardIndex: number;
  completedCardIds: string[];
  laptopQueueIds: string[];
  quizResults: Record<string, { selectedIdx: number; correct: boolean }>;
  activeDates: string[]; // ISO YYYY-MM-DD dates for guilt-free weekly rhythm
  breathCounter: number;
}

const STORAGE_KEY = "prototype_1_offline_state_v2";

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export const defaultAppState: AppProgressState = {
  theme: "day",
  pwmVeilPct: 15,
  lens: "intuition",
  activeCourseId: "llm-course",
  activeChapterNumber: 1,
  activeCardIndex: 0,
  completedCardIds: [],
  laptopQueueIds: [],
  quizResults: {},
  activeDates: [todayIso()],
  breathCounter: 0,
};

export function loadAppState(): AppProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultAppState };
    const parsed = JSON.parse(raw) as Partial<AppProgressState>;
    const today = todayIso();
    const dates = Array.isArray(parsed.activeDates) ? parsed.activeDates : [];
    const withToday = dates.includes(today) ? dates : [...dates.slice(-13), today];
    return {
      ...defaultAppState,
      ...parsed,
      activeDates: withToday,
    };
  } catch {
    return { ...defaultAppState };
  }
}

export function saveAppState(state: AppProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function getActiveDaysThisWeek(activeDates: string[]): number {
  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);
  return activeDates.filter((d) => d >= sevenDaysAgo).length;
}
