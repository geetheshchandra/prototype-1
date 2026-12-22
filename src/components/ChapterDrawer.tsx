import manifestData from "../data/manifest.json";
import type { CourseManifest, LearningCard } from "../types/curriculum";

interface Props {
  open: boolean;
  cards: LearningCard[];
  activeCardIndex: number;
  completedCardIds: string[];
  laptopQueueIds: string[];
  onSelectCard: (index: number) => void;
  onClose: () => void;
}

export function ChapterDrawer({
  open,
  cards,
  activeCardIndex,
  completedCardIds,
  laptopQueueIds,
  onSelectCard,
  onClose,
}: Props) {
  if (!open) return null;

  const courses = manifestData.wave1Order as CourseManifest[];
  const laptopCards = cards.filter((c) => laptopQueueIds.includes(c.id));

  return (
    <div className="chapter-drawer" role="dialog" aria-label="Chapter & Wave 1 Roadmap">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: "10px",
          borderBottom: "1px solid var(--p-border)",
        }}
      >
        <span style={{ fontSize: "16px", fontWeight: 600 }}>Wave 1 · LLM Chapter 1</span>
        <button type="button" className="dock-nav-btn" onClick={onClose} aria-label="Close menu">
          ✕
        </button>
      </div>

      {laptopCards.length > 0 && (
        <div className="stage-well">
          <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--p-amber)" }}>
            ★ Saved for Laptop ({laptopCards.length})
          </div>
          {laptopCards.map((c) => {
            const idx = cards.findIndex((item) => item.id === c.id);
            return (
              <button
                key={c.id}
                type="button"
                className="stage-node"
                onClick={() => {
                  onSelectCard(idx);
                  onClose();
                }}
              >
                <span style={{ fontSize: "15px" }}>
                  {c.unitCode} · {c.unitTitle}
                </span>
                <span style={{ color: "var(--p-amber)" }}>→</span>
              </button>
            );
          })}
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--p-muted)" }}>
          Chapter 1 Cards (1-to-1 Order)
        </div>
        {cards.map((card, idx) => {
          const active = idx === activeCardIndex;
          const done = completedCardIds.includes(card.id);
          return (
            <button
              key={card.id}
              type="button"
              className={`stage-node ${active ? "stage-node--active" : ""}`}
              style={{
                backgroundColor: active ? "var(--p-stage)" : "var(--p-card)",
                textAlign: "left",
              }}
              onClick={() => {
                onSelectCard(idx);
                onClose();
              }}
            >
              <span style={{ fontSize: "15px" }}>
                {card.unitCode} · {card.unitTitle}
              </span>
              <span style={{ fontSize: "14px", color: done ? "var(--p-sage)" : "var(--p-muted)" }}>
                {active ? "Active" : done ? "✓" : "→"}
              </span>
            </button>
          );
        })}
      </div>

      <div
        style={{
          paddingTop: "12px",
          borderTop: "1px solid var(--p-border)",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
      >
        <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--p-muted)" }}>
          Wave 1 Sequence Roadmap
        </div>
        {courses.map((course) => {
          const migratedCount = course.chapters.filter((ch) => ch.status === "migrated").length;
          return (
            <div
              key={course.id}
              className="stage-node"
              style={{ cursor: "default", backgroundColor: "var(--p-stage)" }}
            >
              <span style={{ fontSize: "15px" }}>
                {course.order}. {course.title}
              </span>
              <span style={{ fontSize: "14px", color: migratedCount > 0 ? "var(--p-sage)" : "var(--p-muted)" }}>
                {migratedCount}/{course.chapters.length} ch
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
