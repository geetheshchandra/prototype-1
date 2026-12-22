import { useState } from "react";
import { ALL_WAVE1_CARDS, WAVE1_COURSES } from "../data/registry";

interface Props {
  open: boolean;
  activeCourseId: string;
  activeChapterNumber: number;
  activeCardIndex: number;
  completedCardIds: string[];
  laptopQueueIds: string[];
  onSelectLocation: (courseId: string, chapterNumber: number, cardIndex: number) => void;
  onClose: () => void;
}

export function ChapterDrawer({
  open,
  activeCourseId,
  activeChapterNumber,
  activeCardIndex,
  completedCardIds,
  laptopQueueIds,
  onSelectLocation,
  onClose,
}: Props) {
  const [browsingCourseId, setBrowsingCourseId] = useState(activeCourseId);

  if (!open) return null;

  const selectedCourse =
    WAVE1_COURSES.find((c) => c.id === browsingCourseId) ?? WAVE1_COURSES[0];
  const laptopCards = ALL_WAVE1_CARDS.filter((c) => laptopQueueIds.includes(c.id));

  return (
    <div className="chapter-drawer" role="dialog" aria-label="Wave 1 Course & Chapter Explorer">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: "10px",
          borderBottom: "1px solid var(--p-border)",
        }}
      >
        <span style={{ fontSize: "16px", fontWeight: 600 }}>Wave 1 Curriculum</span>
        <button type="button" className="dock-nav-btn" onClick={onClose} aria-label="Close menu">
          ✕
        </button>
      </div>

      {/* Course Selector Pills (4 Wave 1 Courses) */}
      <div className="stage-grid-2">
        {WAVE1_COURSES.map((course) => {
          const isSelected = course.id === selectedCourse.id;
          return (
            <button
              key={course.id}
              type="button"
              className={`stage-node ${isSelected ? "stage-node--active" : ""}`}
              style={{
                justifyContent: "center",
                backgroundColor: isSelected ? "var(--p-sage)" : "var(--p-card)",
                color: isSelected ? "var(--p-sage-ink)" : "var(--p-text)",
                borderColor: isSelected ? "transparent" : "var(--p-border)",
              }}
              onClick={() => setBrowsingCourseId(course.id)}
            >
              <span style={{ fontSize: "15px" }}>{course.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Laptop Queue Across All Wave 1 Courses */}
      {laptopCards.length > 0 && (
        <div className="stage-well">
          <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--p-amber)" }}>
            ★ Saved for Laptop ({laptopCards.length})
          </div>
          {laptopCards.map((c) => {
            const course = WAVE1_COURSES.find((cr) => cr.id === c.courseId);
            const ch = course?.chapters.find((item) => item.chapterNumber === c.chapterNumber);
            const idx = ch?.cards.findIndex((item) => item.id === c.id) ?? 0;
            return (
              <button
                key={c.id}
                type="button"
                className="stage-node"
                onClick={() => {
                  onSelectLocation(c.courseId, c.chapterNumber, Math.max(0, idx));
                  onClose();
                }}
              >
                <span style={{ fontSize: "15px", textAlign: "left" }}>
                  {c.unitCode} · {c.unitTitle}
                </span>
                <span style={{ color: "var(--p-amber)" }}>→</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Chapters / Units inside Selected Course */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--p-muted)" }}>
          {selectedCourse.title} ({selectedCourse.chapters.length} units)
        </div>

        {selectedCourse.chapters.map((ch) => {
          const isCurrentChapter =
            selectedCourse.id === activeCourseId && ch.chapterNumber === activeChapterNumber;
          const doneCount = ch.cards.filter((c) => completedCardIds.includes(c.id)).length;
          return (
            <div
              key={ch.chapterNumber}
              style={{ display: "flex", flexDirection: "column", gap: "6px" }}
            >
              <button
                type="button"
                className={`stage-node ${isCurrentChapter ? "stage-node--active" : ""}`}
                style={{
                  backgroundColor: isCurrentChapter ? "var(--p-stage)" : "var(--p-card)",
                  textAlign: "left",
                }}
                onClick={() => {
                  onSelectLocation(selectedCourse.id, ch.chapterNumber, 0);
                  onClose();
                }}
              >
                <span style={{ fontSize: "15px" }}>
                  {ch.label} · {ch.title}
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    color: doneCount === ch.cards.length ? "var(--p-sage)" : "var(--p-muted)",
                    flexShrink: 0,
                  }}
                >
                  {doneCount}/{ch.cards.length}
                </span>
              </button>

              {isCurrentChapter && (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    paddingLeft: "12px",
                  }}
                >
                  {ch.cards.map((card, idx) => {
                    const active = idx === activeCardIndex;
                    const done = completedCardIds.includes(card.id);
                    return (
                      <button
                        key={card.id}
                        type="button"
                        className={`stage-node ${active ? "stage-node--active" : ""}`}
                        style={{
                          minHeight: "42px",
                          padding: "8px 12px",
                          backgroundColor: active ? "var(--p-stage)" : "var(--p-card)",
                          textAlign: "left",
                        }}
                        onClick={() => {
                          onSelectLocation(selectedCourse.id, ch.chapterNumber, idx);
                          onClose();
                        }}
                      >
                        <span style={{ fontSize: "14.5px" }}>
                          {card.unitCode} · {card.unitTitle}
                        </span>
                        <span
                          style={{
                            fontSize: "14px",
                            color: done ? "var(--p-sage)" : "var(--p-muted)",
                          }}
                        >
                          {active ? "Active" : done ? "✓" : "→"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
