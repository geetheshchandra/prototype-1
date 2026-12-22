import { useEffect, useState } from "react";

interface Props {
  activeDaysThisWeek: number;
  laptopQueueCount: number;
  chapterCompletedTitle?: string;
  nextDestinationLabel?: string;
  nextCardHook?: string;
  onBackToCards: () => void;
  onKeepExploring: () => void;
}

export function ClosureCard({
  activeDaysThisWeek,
  laptopQueueCount,
  chapterCompletedTitle,
  nextDestinationLabel,
  nextCardHook,
  onBackToCards,
  onKeepExploring,
}: Props) {
  const [secondsLeft, setSecondsLeft] = useState(20);
  const [running, setRunning] = useState(false);
  const [seedOpen, setSeedOpen] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const handleTimerClick = () => {
    if (running) return;
    if (secondsLeft === 0) setSecondsLeft(20);
    setRunning(true);
  };

  return (
    <div className="card-surface card-surface--next">
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px" }}>
          <span style={{ color: "var(--p-sage)", fontWeight: 600 }}>
            {chapterCompletedTitle ? `${chapterCompletedTitle} Complete` : "3-Card Breath Complete"}
          </span>
          <span style={{ color: "var(--p-muted)" }}>Active: {activeDaysThisWeek} of 7 days</span>
        </div>
        <h1 className="card-hook">
          {chapterCompletedTitle
            ? "Unit complete. Rest your eyes."
            : "Three ideas unlocked. Rest your eyes."}
        </h1>
        <p className="insight-text" style={{ color: "var(--p-muted)", fontSize: "16.5px" }}>
          Good place to pause guilt-free ({laptopQueueCount} saved for laptop).
        </p>
      </div>

      <div className="stage-well" style={{ alignItems: "center", textAlign: "center", padding: "20px 14px" }}>
        <div style={{ fontSize: "18px", fontWeight: 500 }}>
          Look 20 ft away for{" "}
          <span style={{ color: "var(--p-sage)", fontWeight: 700 }}>{secondsLeft}s</span>
        </div>
        <button
          type="button"
          className="dock-next-btn"
          style={{ minHeight: "46px", padding: "0 22px" }}
          onClick={handleTimerClick}
        >
          {running
            ? "Resting Gaze..."
            : secondsLeft === 0
              ? "Eyes Refreshed ✓"
              : "Start 20s Gaze Reset"}
        </button>
      </div>

      {nextCardHook && (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <button
            type="button"
            className="stage-node"
            style={{ color: "var(--p-amber)" }}
            onClick={() => setSeedOpen((p) => !p)}
          >
            <span>
              {nextDestinationLabel ? `Next up: ${nextDestinationLabel}` : "Next curiosity seed"}
            </span>
            <span>{seedOpen ? "▴" : "▾"}</span>
          </button>
          {seedOpen && (
            <p className="insight-text" style={{ fontSize: "16.5px", padding: "0 4px" }}>
              {nextCardHook}
            </p>
          )}
        </div>
      )}

      <div className="thumb-dock">
        <button type="button" className="dock-nav-btn" style={{ padding: "0 16px" }} onClick={onBackToCards}>
          ← Back
        </button>
        <button type="button" className="dock-next-btn" style={{ flex: 1 }} onClick={onKeepExploring}>
          {nextDestinationLabel ? `Start ${nextDestinationLabel} →` : "Keep Exploring →"}
        </button>
      </div>
    </div>
  );
}
