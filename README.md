# Prototype 1

Calm, eye-safe, offline-first interactive AI learning—migrating **Hugging Face Courses** 1-to-1 into bite-sized Motion Cards so learners can study anywhere on their phone without setup friction or browser navigation.

## Design Philosophy
- **Psychology-Driven:** Zero-decision launch (`0` taps to resume exact course, chapter, and card), `Today's 3-Card Breath`, guilt-free active-days rhythm, and `☆ Save for Laptop` bridge.
- **Medical Vision Ergonomics:** Zero `<14px` text (`22px` serif hooks, `18px` insights, `17.5px` drawer micro-cardlets), `<= 26` surface words/card, **Day Paper / Dusk Sepia / Night Amber + PWM Veil**, anti-chromostereopsis Python highlighting, one-tap audio offload (`▶ Hear`), and a **20-20-20** gaze reset.
- **1-to-1 Lossless Fidelity:** Every card preserves complete Hugging Face concepts, code snippets, outputs, tables, and quizzes inside a 1-tap slide-up sheet.

## Wave 1 Migration Status — Complete (4/4 Courses · 192 Cards · 257 Quizzes)
1. **LLM Course** — Chapters 1–12 (`106` cards, `132` official quiz questions) — **Complete**
2. **AI Agents Course** — Units 1–4 + Bonus Units (`25` cards, `44` quiz questions) — **Complete**
3. **Model Context Protocol (MCP) Course** — Units 1–3 (`26` cards, `23` quiz questions) — **Complete**
4. **The Context Course** — Units 1–5 + Bonus Nano Harness (`35` cards, `58` quiz questions) — **Complete**

See [docs/design-system.md](docs/design-system.md), [src/data/manifest.json](src/data/manifest.json), and [ATTRIBUTION.md](ATTRIBUTION.md).

## Development
```bash
npm install
npm run dev
npm run build
```
