# Prototype 1 — Unified Psychology & Medical Vision Design System

This document locks in the visual, ergonomic, and behavioral architecture validated across our UX Psychology and Ophthalmological research passes.

## 1. Medical Vision Floor (Digital Eye Strain Prevention)
- **Zero `<14px` text anywhere** (ban `12px`/`13px` prose, captions, and controls).
- **Typography Scale:**
  - Zone 1 Curiosity Hook: `22px–24px` warm editorial serif (`Newsreader` / `Fraunces` / `Georgia`), max `10–12` words.
  - Zone 3 Single Insight: `18px` humanist sans (`Atkinson Hyperlegible` / `Plus Jakarta Sans` / system sans), `1.55–1.6` line-height, max `12–15` words.
  - Zone 2 Stage Pills: `16–17px` unclipped labels (`2×2` grids or vertical flow stacks; `grid-cols-4` and `truncate` are banned).
  - Drawer Micro-Cardlets: `17.5px` prose (`line-height: 1.65`, `16px` vertical breathing space).
  - Code Blocks: `14.5px–15px` monospace with ligatures disabled and anti-chromostereopsis colors (no neon red+blue).
- **Surface Word Ceiling:** `≤ 26` visible words per card screen.
- **Audio Offloading & Eye Rest:** One-tap `▶ Hear` on every card, `▶ Listen (Eyes-Free)` inside the drawer, subtle blink cues on transitions, and a **20-20-20 Distant Gaze Reset** on every 3-Card Breath closure.

## 2. Three Circadian & Polarity Themes (`7:1–12:1` Contrast)
1. **Day Paper** *(Bright light default — positive polarity constricts pupil to eliminate astigmatic halation)*: Canvas `#F4EDE0`, Card `#FAF5EB`, Ink `#2B2F36` (`11.4:1`), Sage `#2D6A58`, Terracotta `#9E4B28`.
2. **Dusk Sepia** *(Dim rooms — warm umber replaces blue slate)*: Canvas `#1C1915`, Card `#24201B`, Chalk `#EAE2D3` (`11.2:1`), Sage `#73B89C`, Amber `#DFA06B`.
3. **Night Amber + PWM Dimmer Veil** *(Late night — protects `480 nm` melanopsin & avoids OLED low-brightness PWM flicker)*: Canvas `#1F1912`, Card `#272017`, Amber-Ivory `#E4C89A` (`8.9:1`), plus adjustable software veil (`0%–45%`).

## 3. Behavioral & Habit Architecture
- **Zero-Decision Launch (`0` taps):** Opens straight onto the user's active card (`localStorage` resume), never a cluttered dashboard.
- **1-to-1 Lossless Iceberg:** Playful visual surface card + 1-tap Slide-Up Sheet holding 100% of HF concepts, code, outputs, and quizzes, plus `☆ Save for Laptop`.
- **Today's 3-Card Breath + Guilt-Free Continuity:** Calm closure & 20-20-20 reset every 3 cards; weekly active-days rhythm (`Rest-Day Safe`) instead of punishing streaks.
