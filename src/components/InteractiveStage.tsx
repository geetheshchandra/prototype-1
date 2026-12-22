import { useState } from "react";
import type { StageConfig } from "../types/curriculum";

interface Props {
  stage: StageConfig;
  cardId: string;
}

export function InteractiveStage({ stage, cardId }: Props) {
  const [compareSide, setCompareSide] = useState<"left" | "right">(
    stage.kind === "compare-pair" ? stage.defaultSide : "left"
  );
  const [selectedTaskIdx, setSelectedTaskIdx] = useState(0);
  const [pipeStep, setPipeStep] = useState(1);
  const [posOn, setPosOn] = useState(false);
  const [archMode, setArchMode] = useState<"encoder" | "decoder">("encoder");
  const [temperature, setTemperature] = useState(0.3);
  const [biasIdx, setBiasIdx] = useState(0);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);

  if (stage.kind === "compare-pair") {
    const isLeft = compareSide === "left";
    return (
      <div className="stage-well" key={cardId}>
        <div className="seg-switch">
          <button
            type="button"
            className={`seg-option ${isLeft ? "seg-option--active" : ""}`}
            onClick={() => setCompareSide("left")}
          >
            {stage.leftTitle}
          </button>
          <button
            type="button"
            className={`seg-option ${!isLeft ? "seg-option--sky" : ""}`}
            onClick={() => setCompareSide("right")}
          >
            {stage.rightTitle}
          </button>
        </div>
        <div
          className="stage-node stage-node--active"
          style={{ justifyContent: "center", textAlign: "center", minHeight: "64px" }}
        >
          <span style={{ fontSize: "17px", lineHeight: 1.45 }}>
            {isLeft ? stage.leftSubtitle : stage.rightSubtitle}
          </span>
        </div>
      </div>
    );
  }

  if (stage.kind === "task-picker") {
    const current = stage.items[selectedTaskIdx] ?? stage.items[0];
    return (
      <div className="stage-well" key={cardId}>
        <div className="stage-grid-2">
          {stage.items.map((item, idx) => {
            const active = idx === selectedTaskIdx;
            return (
              <button
                key={item.label}
                type="button"
                className={`stage-node ${active ? "stage-node--active" : ""}`}
                style={{
                  justifyContent: "center",
                  borderColor: active ? "var(--p-sage)" : "var(--p-border)",
                  color: active ? "var(--p-sage)" : "var(--p-text)",
                }}
                onClick={() => setSelectedTaskIdx(idx)}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
        <div
          className="stage-node"
          style={{ justifyContent: "center", textAlign: "center", color: "var(--p-text)" }}
        >
          <span style={{ fontSize: "16px", lineHeight: 1.4 }}>{current.output}</span>
        </div>
      </div>
    );
  }

  if (stage.kind === "pipeline-flow") {
    return (
      <div className="stage-well" key={cardId}>
        {stage.steps.map((s, idx) => {
          const active = pipeStep >= idx + 1;
          return (
            <button
              key={s.label}
              type="button"
              className={`stage-node ${active ? "stage-node--active" : "stage-node--muted"}`}
              onClick={() => setPipeStep(idx + 1)}
            >
              <span style={{ fontSize: "16px" }}>{s.label}</span>
              <span
                style={{
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  fontSize: "14px",
                  color: active ? "var(--p-sage)" : "var(--p-muted)",
                }}
              >
                {active ? s.detail : "Tap"}
              </span>
            </button>
          );
        })}
      </div>
    );
  }

  if (stage.kind === "pos-encoding") {
    const items = posOn
      ? stage.tokens.map((w, i) => ({ w, pos: String(i + 1) }))
      : [
          { w: stage.tokens[2] ?? "chased", pos: "?" },
          { w: stage.tokens[3] ?? "cat", pos: "?" },
          { w: stage.tokens[0] ?? "The", pos: "?" },
          { w: stage.tokens[1] ?? "dog", pos: "?" },
        ];
    return (
      <div className="stage-well" key={cardId}>
        <div className="stage-grid-2">
          {items.map((it, idx) => (
            <div
              key={`${it.w}-${idx}`}
              className={`stage-node ${posOn ? "stage-node--active" : ""}`}
            >
              <span style={{ fontSize: "17px" }}>{it.w}</span>
              <span
                style={{
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: posOn ? "var(--p-sage)" : "var(--p-amber)",
                }}
              >
                #{it.pos}
              </span>
            </div>
          ))}
        </div>
        <button
          type="button"
          className={`stage-btn-full ${posOn ? "stage-btn-full--on" : ""}`}
          onClick={() => setPosOn((prev) => !prev)}
        >
          {posOn ? "Positional IDs: ON ✓" : "Positional IDs: OFF · Tap"}
        </button>
      </div>
    );
  }

  if (stage.kind === "arch-spotlight") {
    const isEnc = archMode === "encoder";
    return (
      <div className="stage-well" key={cardId}>
        <div className="seg-switch">
          <button
            type="button"
            className={`seg-option ${isEnc ? "seg-option--active" : ""}`}
            onClick={() => setArchMode("encoder")}
          >
            Encoder
          </button>
          <button
            type="button"
            className={`seg-option ${!isEnc ? "seg-option--sky" : ""}`}
            onClick={() => setArchMode("decoder")}
          >
            Decoder
          </button>
        </div>
        <div className="stage-grid-3">
          {stage.tokens.map((w, i) => {
            const masked = !isEnc && i === stage.tokens.length - 1;
            return (
              <div
                key={w}
                className={`stage-node ${!masked ? "stage-node--active" : "stage-node--muted"}`}
                style={{ justifyContent: "center" }}
              >
                <span style={{ fontSize: "17px" }}>{masked ? "🔒" : w}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (stage.kind === "sampling-dial") {
    const exps = stage.candidates.map((c) => Math.exp(c.logit / Math.max(0.1, temperature)));
    const total = exps.reduce((a, b) => a + b, 0);
    const probs = stage.candidates.map((c, i) => ({
      word: c.word,
      pct: Math.round((exps[i] / total) * 100),
    }));

    return (
      <div className="stage-well" key={cardId}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "15px" }}>
          <span style={{ color: "var(--p-muted)" }}>{stage.prompt}</span>
          <span style={{ color: "var(--p-amber)", fontWeight: 600 }}>T = {temperature.toFixed(1)}</span>
        </div>
        <div className="stage-grid-2">
          {probs.map((p) => (
            <div key={p.word} className="stage-node">
              <span style={{ fontSize: "16px" }}>{p.word}</span>
              <span style={{ fontSize: "15px", color: "var(--p-sage)", fontWeight: 600 }}>{p.pct}%</span>
            </div>
          ))}
        </div>
        <input
          type="range"
          min="0.1"
          max="1.5"
          step="0.1"
          value={temperature}
          aria-label="Sampling temperature"
          className="pwm-range"
          onChange={(e) => setTemperature(parseFloat(e.target.value))}
        />
      </div>
    );
  }

  if (stage.kind === "bias-probe") {
    const active = stage.prompts[biasIdx] ?? stage.prompts[0];
    return (
      <div className="stage-well" key={cardId}>
        <div className="seg-switch">
          {stage.prompts.map((p, idx) => (
            <button
              key={p.label}
              type="button"
              className={`seg-option ${biasIdx === idx ? "seg-option--active" : ""}`}
              onClick={() => setBiasIdx(idx)}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div style={{ fontSize: "16px", textAlign: "center", color: "var(--p-text)" }}>
          "{active.sentence}"
        </div>
        <div className="stage-grid-2">
          {active.topOutputs.map((out) => (
            <div key={out} className="stage-node" style={{ justifyContent: "center" }}>
              <span style={{ fontSize: "16px", color: "var(--p-amber)" }}>{out}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (stage.kind === "quiz-preview") {
    return (
      <div className="stage-well" key={cardId}>
        <div style={{ fontSize: "16px", fontWeight: 500, lineHeight: 1.4, color: "var(--p-text)" }}>
          {stage.question}
        </div>
        {stage.options.map((opt, idx) => {
          const picked = quizChoice === idx;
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
              style={{ borderColor: borderCol, textAlign: "left", justifyContent: "space-between" }}
              onClick={() => setQuizChoice(idx)}
            >
              <span style={{ fontSize: "15px" }}>{opt.text}</span>
              {picked && (
                <span style={{ color: opt.correct ? "var(--p-sage)" : "var(--p-amber)" }}>
                  {opt.correct ? "✓" : "Hint"}
                </span>
              )}
            </button>
          );
        })}
        {quizChoice !== null && (
          <div style={{ fontSize: "15px", color: "var(--p-sage)", lineHeight: 1.45 }}>
            {stage.explanation}
          </div>
        )}
      </div>
    );
  }

  return null;
}
