import { useState } from "react";
import type { LearningCard } from "../types/curriculum";

interface Props {
  card: LearningCard;
  open: boolean;
  isLaptopSaved: boolean;
  quizResults: Record<string, { selectedIdx: number; correct: boolean }>;
  speaking: boolean;
  onClose: () => void;
  onToggleLaptopSave: (cardId: string) => void;
  onAnswerQuiz: (quizId: string, selectedIdx: number, correct: boolean) => void;
  onToggleListen: (text: string) => void;
}

const PYTHON_KEYWORDS = new Set(["from", "import", "print", "def", "return", "for", "in"]);

function renderAntiChromostereopsisCode(code: string) {
  return code.split("\n").map((line, lineIdx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("#")) {
      return (
        <div key={lineIdx} className="code-cm">
          {line}
        </div>
      );
    }
    // Lightweight tokenizer for strings and keywords without neon red/blue contrast
    const parts = line.split(/("[^"]*"|'[^']*')/g);
    return (
      <div key={lineIdx}>
        {parts.map((part, partIdx) => {
          if (part.startsWith('"') || part.startsWith("'")) {
            return (
              <span key={partIdx} className="code-st">
                {part}
              </span>
            );
          }
          return part.split(/(\b\w+\b)/g).map((tok, tokIdx) =>
            PYTHON_KEYWORDS.has(tok) ? (
              <span key={`${partIdx}-${tokIdx}`} className="code-kw">
                {tok}
              </span>
            ) : (
              <span key={`${partIdx}-${tokIdx}`}>{tok}</span>
            )
          );
        })}
      </div>
    );
  });
}

export function ReferenceSheet({
  card,
  open,
  isLaptopSaved,
  quizResults,
  speaking,
  onClose,
  onToggleLaptopSave,
  onAnswerQuiz,
  onToggleListen,
}: Props) {
  const [tab, setTab] = useState<"notes" | "quiz">(
    card.reference.quizzes.length > 0 && card.unitCode === "1.7" ? "quiz" : "notes"
  );
  const [rawOpen, setRawOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const hasQuizzes = card.reference.quizzes.length > 0;
  const fullAudioText = `${card.reference.hfTitle}. ${card.reference.cardlets.join(" ")}`;

  const handleCopy = () => {
    if (!card.reference.codeSnippet) return;
    navigator.clipboard?.writeText(card.reference.codeSnippet).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      className={`hf-sheet ${open ? "hf-sheet--open" : "hf-sheet--closed"}`}
      aria-hidden={!open}
    >
      <div className="hf-sheet-header">
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            type="button"
            className="pill-btn"
            style={{
              backgroundColor: tab === "notes" ? "var(--p-sage)" : "var(--p-card)",
              color: tab === "notes" ? "var(--p-sage-ink)" : "var(--p-muted)",
              borderColor: tab === "notes" ? "transparent" : "var(--p-border)",
            }}
            onClick={() => setTab("notes")}
          >
            HF Notes & Code
          </button>
          {hasQuizzes && (
            <button
              type="button"
              className="pill-btn"
              style={{
                backgroundColor: tab === "quiz" ? "var(--p-amber)" : "var(--p-card)",
                color: tab === "quiz" ? "var(--p-sage-ink)" : "var(--p-muted)",
                borderColor: tab === "quiz" ? "transparent" : "var(--p-border)",
              }}
              onClick={() => setTab("quiz")}
            >
              Quiz ({card.reference.quizzes.length})
            </button>
          )}
        </div>

        <button
          type="button"
          className="dock-nav-btn"
          onClick={onClose}
          aria-label="Close reference sheet"
        >
          ↓
        </button>
      </div>

      <div className="hf-sheet-audio">
        <button
          type="button"
          className="pill-btn"
          style={{ color: "var(--p-sage)" }}
          onClick={() => onToggleListen(fullAudioText)}
        >
          {speaking ? "■ Stop Audio" : "▶ Listen (Eyes-Free)"}
        </button>

        <button
          type="button"
          className="pill-btn"
          style={{ color: isLaptopSaved ? "var(--p-amber)" : "var(--p-muted)" }}
          onClick={() => onToggleLaptopSave(card.id)}
        >
          {isLaptopSaved ? "★ Laptop Queue" : "☆ Save for Laptop"}
        </button>
      </div>

      <div className="hf-sheet-body">
        {tab === "notes" ? (
          <>
            <h2
              style={{
                margin: 0,
                fontFamily: 'Georgia, "Times New Roman", serif',
                fontSize: "20px",
                lineHeight: 1.32,
              }}
            >
              {card.reference.hfTitle}
            </h2>

            {card.reference.cardlets.map((text, idx) => (
              <div key={idx} className="micro-cardlet">
                {text}
              </div>
            ))}

            {card.reference.table && (
              <div className="code-well">
                <div style={{ fontSize: "15px", fontWeight: 600, color: "var(--p-sage)" }}>
                  Quick Reference Matrix
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {card.reference.table.rows.map((row, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: "10px 12px",
                        borderRadius: "12px",
                        backgroundColor: "var(--p-card)",
                        border: "1px solid var(--p-border)",
                        fontSize: "15px",
                        lineHeight: 1.5,
                      }}
                    >
                      <div style={{ fontWeight: 600, color: "var(--p-text)" }}>{row[0]}</div>
                      <div style={{ color: "var(--p-amber)", marginTop: "2px" }}>{row[1]}</div>
                      <div style={{ color: "var(--p-muted)", marginTop: "2px" }}>{row[2]}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {card.reference.codeSnippet && (
              <div className="code-well">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: "14px",
                    color: "var(--p-muted)",
                  }}
                >
                  <span>Python (🤗 Transformers)</span>
                  <button
                    type="button"
                    className="chip-btn"
                    style={{ minHeight: "34px", color: "var(--p-sky)" }}
                    onClick={handleCopy}
                  >
                    {copied ? "Copied ✓" : "Copy"}
                  </button>
                </div>

                <pre className="code-pre">
                  {renderAntiChromostereopsisCode(card.reference.codeSnippet)}
                </pre>

                {card.reference.summaryOutput && (
                  <div
                    style={{
                      paddingTop: "10px",
                      borderTop: "1px solid var(--p-border)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px",
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                          fontSize: "14px",
                          color: "var(--p-sage)",
                        }}
                      >
                        → {card.reference.summaryOutput}
                      </span>
                      {card.reference.rawOutput && (
                        <button
                          type="button"
                          className="chip-btn"
                          style={{ minHeight: "34px" }}
                          onClick={() => setRawOpen((p) => !p)}
                        >
                          {rawOpen ? "Hide raw ▴" : "Raw output ▾"}
                        </button>
                      )}
                    </div>

                    {rawOpen && card.reference.rawOutput && (
                      <pre
                        className="code-pre"
                        style={{ color: "var(--p-muted)", whiteSpace: "pre-wrap" }}
                      >
                        {card.reference.rawOutput}
                      </pre>
                    )}
                  </div>
                )}
              </div>
            )}

            <div style={{ fontSize: "14px", color: "var(--p-muted)" }}>
              Adapted 1-to-1 from Hugging Face LLM Course (Apache-2.0) · Stored 100% offline.
            </div>
          </>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {card.reference.quizzes.map((q) => {
              const ans = quizResults[q.id];
              return (
                <div
                  key={q.id}
                  className="code-well"
                  style={{ backgroundColor: "var(--p-card)" }}
                >
                  <div style={{ fontSize: "17px", fontWeight: 500, lineHeight: 1.45 }}>
                    {q.question}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {q.options.map((opt, idx) => {
                      const picked = ans && ans.selectedIdx === idx;
                      const borderCol = picked
                        ? opt.correct
                          ? "var(--p-sage)"
                          : "var(--p-amber)"
                        : "var(--p-border)";
                      return (
                        <button
                          key={opt.text}
                          type="button"
                          className="stage-node"
                          style={{
                            borderColor: borderCol,
                            backgroundColor: "var(--p-stage)",
                            minHeight: "48px",
                            textAlign: "left",
                          }}
                          onClick={() => onAnswerQuiz(q.id, idx, opt.correct)}
                        >
                          <span style={{ fontSize: "16px", lineHeight: 1.4 }}>{opt.text}</span>
                        </button>
                      );
                    })}
                  </div>
                  {ans && (
                    <div
                      style={{
                        fontSize: "15.5px",
                        lineHeight: 1.5,
                        color: ans.correct ? "var(--p-sage)" : "var(--p-amber)",
                      }}
                    >
                      {ans.correct ? "Spot on — " : "Gentle hint — "}
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
