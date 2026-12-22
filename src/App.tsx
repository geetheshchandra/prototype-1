import { useEffect, useState } from "react";
import {
  getChapter,
  getCourse,
  getNextChapterLocation,
} from "./data/registry";
import { InteractiveStage } from "./components/InteractiveStage";
import { ReferenceSheet } from "./components/ReferenceSheet";
import { ClosureCard } from "./components/ClosureCard";
import { ChapterDrawer } from "./components/ChapterDrawer";
import {
  getActiveDaysThisWeek,
  loadAppState,
  saveAppState,
  type AppProgressState,
} from "./lib/storage";
import type { ThemeMode } from "./types/curriculum";

const THEMES: { id: ThemeMode; cls: string; icon: string; label: string }[] = [
  { id: "day", cls: "mode-day", icon: "☀", label: "Day" },
  { id: "dusk", cls: "mode-dusk", icon: "◐", label: "Dusk" },
  { id: "amber", cls: "mode-amber", icon: "☾", label: "Amber" },
];

export function App() {
  const [appState, setAppState] = useState<AppProgressState>(() => loadAppState());
  const [navDir, setNavDir] = useState<"next" | "prev">("next");
  const [showClosure, setShowClosure] = useState(false);
  const [chapterFinished, setChapterFinished] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [blinkToastVisible, setBlinkToastVisible] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const currentCourse = getCourse(appState.activeCourseId);
  const currentChapter = getChapter(currentCourse.id, appState.activeChapterNumber);
  const cards = currentChapter.cards;
  const safeIndex = Math.min(Math.max(0, appState.activeCardIndex), cards.length - 1);
  const currentCard = cards[safeIndex];
  const currentTheme = THEMES.find((t) => t.id === appState.theme) ?? THEMES[0];
  const nextChapterLoc = getNextChapterLocation(currentCourse.id, currentChapter.chapterNumber);

  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  const stopSpeech = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  };

  const toggleSpeak = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    if (speaking) {
      setSpeaking(false);
      return;
    }
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.96;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const triggerBlinkCue = () => {
    setBlinkToastVisible(true);
    window.setTimeout(() => setBlinkToastVisible(false), 1600);
  };

  const handleCycleTheme = () => {
    const idx = THEMES.findIndex((t) => t.id === appState.theme);
    const next = THEMES[(idx + 1) % THEMES.length];
    setAppState((prev) => ({ ...prev, theme: next.id }));
  };

  const handleNext = () => {
    stopSpeech();
    setNavDir("next");
    const completed = appState.completedCardIds.includes(currentCard.id)
      ? appState.completedCardIds
      : [...appState.completedCardIds, currentCard.id];

    const isLastInChapter = safeIndex >= cards.length - 1;
    if (isLastInChapter) {
      setAppState((prev) => ({
        ...prev,
        completedCardIds: completed,
        breathCounter: 0,
      }));
      setChapterFinished(true);
      setShowClosure(true);
      return;
    }

    const nextBreath = (appState.breathCounter + 1) % 3;
    if (nextBreath === 0) {
      setAppState((prev) => ({
        ...prev,
        completedCardIds: completed,
        breathCounter: 0,
      }));
      setChapterFinished(false);
      setShowClosure(true);
      return;
    }

    if (nextBreath === 2) {
      triggerBlinkCue();
    }

    setAppState((prev) => ({
      ...prev,
      activeCardIndex: safeIndex + 1,
      completedCardIds: completed,
      breathCounter: nextBreath,
    }));
  };

  const handlePrev = () => {
    stopSpeech();
    setNavDir("prev");
    if (showClosure) {
      setShowClosure(false);
      setChapterFinished(false);
      return;
    }
    const prevIdx = Math.max(0, safeIndex - 1);
    setAppState((prev) => ({
      ...prev,
      activeCardIndex: prevIdx,
      breathCounter: Math.max(0, prev.breathCounter - 1),
    }));
  };

  const handleKeepExploring = () => {
    setShowClosure(false);
    setNavDir("next");
    if (chapterFinished) {
      setChapterFinished(false);
      if (nextChapterLoc) {
        setAppState((prev) => ({
          ...prev,
          activeCourseId: nextChapterLoc.courseId,
          activeChapterNumber: nextChapterLoc.chapterNumber,
          activeCardIndex: 0,
          breathCounter: 0,
        }));
      } else {
        setAppState((prev) => ({
          ...prev,
          activeCourseId: "llm-course",
          activeChapterNumber: 1,
          activeCardIndex: 0,
          breathCounter: 0,
        }));
      }
      return;
    }

    const nextIdx = safeIndex + 1 < cards.length ? safeIndex + 1 : 0;
    setAppState((prev) => ({
      ...prev,
      activeCardIndex: nextIdx,
      breathCounter: 0,
    }));
  };

  const handleToggleLaptopSave = (cardId: string) => {
    setAppState((prev) => {
      const exists = prev.laptopQueueIds.includes(cardId);
      return {
        ...prev,
        laptopQueueIds: exists
          ? prev.laptopQueueIds.filter((id) => id !== cardId)
          : [...prev.laptopQueueIds, cardId],
      };
    });
  };

  const handleAnswerQuiz = (quizId: string, selectedIdx: number, correct: boolean) => {
    setAppState((prev) => ({
      ...prev,
      quizResults: {
        ...prev.quizResults,
        [quizId]: { selectedIdx, correct },
      },
    }));
  };

  const activeDays = getActiveDaysThisWeek(appState.activeDates);
  const insightText =
    appState.lens === "builder" ? currentCard.builder : currentCard.intuition;

  const nextHookPreview = chapterFinished
    ? nextChapterLoc
      ? getChapter(nextChapterLoc.courseId, nextChapterLoc.chapterNumber).cards[0]?.hook
      : "Wave 1 Complete! Replay from LLM Course Ch 1."
    : safeIndex + 1 < cards.length
      ? cards[safeIndex + 1].hook
      : cards[0].hook;

  return (
    <div className={`app-outer ${currentTheme.cls}`}>
      <div className="phone-frame">
        {/* PWM-safe software dimmer veil for Night Amber */}
        <div
          className="pwm-veil"
          style={{
            opacity: appState.theme === "amber" ? appState.pwmVeilPct / 100 : 0,
          }}
        />

        {/* Zone 0: Whisper Top Bar */}
        <header className="whisper-bar">
          <button
            type="button"
            className="pill-btn pill-btn--muted"
            onClick={() => setChaptersOpen((p) => !p)}
          >
            <span>☰</span>
            <span>
              {currentCourse.shortTitle.replace(/^\d+\.\s*/, "")} · {currentCard.unitCode}
            </span>
          </button>

          <div className="breath-dots" aria-label="3-Card Breath Progress">
            {[0, 1, 2].map((dotIdx) => {
              const active = showClosure || dotIdx <= appState.breathCounter;
              const current = !showClosure && dotIdx === appState.breathCounter;
              return (
                <span
                  key={dotIdx}
                  className="breath-dot"
                  style={{
                    width: current ? "18px" : "7px",
                    backgroundColor: active ? "var(--p-sage)" : "var(--p-border)",
                  }}
                />
              );
            })}
          </div>

          <button
            type="button"
            className="pill-btn"
            onClick={handleCycleTheme}
            title="Cycle Day Paper -> Dusk Sepia -> Night Amber"
          >
            <span>{currentTheme.icon}</span>
            <span>{currentTheme.label}</span>
          </button>
        </header>

        {/* PWM Dimmer Strip in Night Amber */}
        {appState.theme === "amber" && (
          <div className="pwm-strip">
            <span style={{ color: "var(--p-amber)", fontWeight: 500 }}>PWM Veil</span>
            <input
              type="range"
              min={0}
              max={45}
              step={5}
              value={appState.pwmVeilPct}
              aria-label="Night Amber dimmer veil"
              className="pwm-range"
              onChange={(e) =>
                setAppState((prev) => ({
                  ...prev,
                  pwmVeilPct: parseInt(e.target.value, 10),
                }))
              }
            />
            <span style={{ color: "var(--p-muted)" }}>{appState.pwmVeilPct}%</span>
          </div>
        )}

        {/* Non-blocking Blink Cue */}
        <div className="blink-toast" style={{ opacity: blinkToastVisible ? 1 : 0 }}>
          Blink twice · relax gaze
        </div>

        {/* Main Viewport */}
        <main className="card-viewport">
          {showClosure ? (
            <ClosureCard
              activeDaysThisWeek={activeDays}
              laptopQueueCount={appState.laptopQueueIds.length}
              chapterCompletedTitle={
                chapterFinished ? `${currentCourse.shortTitle} ${currentChapter.label}` : undefined
              }
              nextDestinationLabel={
                chapterFinished && nextChapterLoc ? nextChapterLoc.title : undefined
              }
              nextCardHook={nextHookPreview}
              onBackToCards={handlePrev}
              onKeepExploring={handleKeepExploring}
            />
          ) : (
            <article
              key={currentCard.id}
              className={`card-surface ${
                navDir === "next" ? "card-surface--next" : "card-surface--prev"
              }`}
            >
              {/* Zone 1: Editorial Hook */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span className="card-unit-tag">
                    {currentCard.unitCode} · {currentCard.unitTitle}
                  </span>
                  <span style={{ fontSize: "14px", color: "var(--p-muted)" }}>
                    {safeIndex + 1}/{cards.length}
                  </span>
                </div>
                <h1 className="card-hook">{currentCard.hook}</h1>
              </div>

              {/* Zone 2: Tactile Visual Stage */}
              <InteractiveStage stage={currentCard.stage} cardId={currentCard.id} />

              {/* Zone 3: Single 18px Insight + Lens Swap & Audio */}
              <div className="insight-block">
                <p className="insight-text">{insightText}</p>
                <div className="insight-actions">
                  <button
                    type="button"
                    className="chip-btn"
                    style={{
                      color:
                        appState.lens === "builder" ? "var(--p-sky)" : "var(--p-sage)",
                    }}
                    onClick={() =>
                      setAppState((prev) => ({
                        ...prev,
                        lens: prev.lens === "intuition" ? "builder" : "intuition",
                      }))
                    }
                  >
                    {appState.lens === "builder"
                      ? "Builder ⇄ Intuition"
                      : "Intuition ⇄ Builder"}
                  </button>
                  <button
                    type="button"
                    className="chip-btn"
                    onClick={() =>
                      toggleSpeak(`${currentCard.hook} ${insightText}`)
                    }
                  >
                    {speaking ? "■ Stop Audio" : "▶ Hear"}
                  </button>
                </div>
              </div>

              {/* Zone 4: Thumb Dock */}
              <div className="thumb-dock">
                <button
                  type="button"
                  className="dock-notes-btn"
                  onClick={() => {
                    stopSpeech();
                    setSheetOpen(true);
                  }}
                >
                  ↑ Notes · Code
                  {currentCard.reference.quizzes.length > 0
                    ? ` · Quiz (${currentCard.reference.quizzes.length})`
                    : ""}
                </button>
                <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                  <button
                    type="button"
                    className="dock-nav-btn"
                    disabled={safeIndex === 0}
                    onClick={handlePrev}
                    aria-label="Previous card"
                  >
                    ←
                  </button>
                  <button type="button" className="dock-next-btn" onClick={handleNext}>
                    {safeIndex >= cards.length - 1
                      ? "Finish Unit →"
                      : appState.breathCounter === 2
                        ? "Rest →"
                        : "Next →"}
                  </button>
                </div>
              </div>
            </article>
          )}
        </main>

        {/* Wave 1 Course & Chapter Explorer */}
        <ChapterDrawer
          key={chaptersOpen ? `open-${currentCourse.id}` : "closed"}
          open={chaptersOpen}
          activeCourseId={currentCourse.id}
          activeChapterNumber={currentChapter.chapterNumber}
          activeCardIndex={safeIndex}
          completedCardIds={appState.completedCardIds}
          laptopQueueIds={appState.laptopQueueIds}
          onSelectLocation={(courseId, chapterNumber, cardIndex) => {
            stopSpeech();
            setShowClosure(false);
            setChapterFinished(false);
            setNavDir("next");
            setAppState((prev) => ({
              ...prev,
              activeCourseId: courseId,
              activeChapterNumber: chapterNumber,
              activeCardIndex: cardIndex,
              breathCounter: 0,
            }));
          }}
          onClose={() => setChaptersOpen(false)}
        />

        {/* Slide-Up Lossless HF Notes, Code & Quiz Sheet */}
        <ReferenceSheet
          key={`${currentCard.id}-${sheetOpen ? "open" : "closed"}`}
          card={currentCard}
          open={sheetOpen}
          isLaptopSaved={appState.laptopQueueIds.includes(currentCard.id)}
          quizResults={appState.quizResults}
          speaking={speaking}
          onClose={() => {
            stopSpeech();
            setSheetOpen(false);
          }}
          onToggleLaptopSave={handleToggleLaptopSave}
          onAnswerQuiz={handleAnswerQuiz}
          onToggleListen={toggleSpeak}
        />
      </div>
    </div>
  );
}

export default App;
