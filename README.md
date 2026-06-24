# Motion Graphic Seeding

A [Remotion](https://www.remotion.dev/) (React) project for building and previewing motion graphics in the browser, then rendering them out as video/stills.

## Requirements

- [Node.js](https://nodejs.org/) 18 or later, with npm
- No other system dependencies — Remotion manages its own rendering browser. The very first `npm start` or render may take a little longer while it downloads that binary.

## Setup

```bash
npm install
```

## Commands

| Command | What it does |
|---|---|
| `npm start` | Opens Remotion Studio (`http://localhost:3000`) for live preview/scrubbing. |
| `npx remotion compositions` | Lists every registered composition with its fps, resolution, and duration. |
| `npx remotion render <composition-id> out/<file>.mp4` | Renders a composition to video. |
| `npx remotion still <composition-id> out/<file>.png --frame=<n>` | Renders a single frame as a PNG — useful for quickly sanity-checking layout/colour/timing without a full render. |

Composition IDs are defined in [src/Root.tsx](./src/Root.tsx). Example:

```bash
npx remotion render BackgroundTexture out/background.mp4
npx remotion still LowerThird out/frame.png --frame=60
```

`remotion.config.ts` renders stills/video as PNG (not JPEG — per-frame JPEG compression visibly softens and "rings" sharp text, see the comment in that file) and overwrites existing output by default.

## Current compositions

| ID | Source file | What it is |
|---|---|---|
| `BackgroundTexture` | `BackgroundTexture.tsx` | Looping cinematic background plate — dark gradient, diagonal scan sweep, scanlines, film grain, a slow tension pulse, and a vignette. |
| `LowerThird` | `LowerThird.tsx` | Lower-third title card (tag, animated bar, title, subtitle) on a transparent background, intended for export as an alpha video composited over footage. Placeholder copy — swap per use. |
| `WeeklyReport` | `WeeklyReport.tsx` | Generic stock template (intro → stat cards → outro) carried over from project scaffolding. |

All compositions run at **1920×1080**, 24fps (see `src/lib/fps.ts`).

## Project structure

```
src/
  Root.tsx                  — registers every composition (id, duration, fps, resolution)
  index.ts                  — Remotion entry point
  compositions/             — one file per graphic (see table above)
  lib/
    fps.ts                  — single source of truth for FPS (24) + framesAt30fps() helper
    GrainOverlay.tsx, noise.ts — canvas-based film grain effect
public/
  Images/Episode 1 - Zama Zama/   — supplied photo assets, not yet referenced by any composition
.agents/skills/remotion-best-practices/SKILL.md — Remotion coding conventions/skill for use with Claude Code
motion-graphics-claude-remotion-guide.md — general Claude Code + Remotion workflow reference
remotion.config.ts          — render settings (PNG output, overwrite-on-render)
```

## Conventions worth knowing before editing

- **FPS is centralised.** Don't hardcode frame counts assuming a specific fps. Import `FPS` from `src/lib/fps.ts`, and wrap any frame literal that was authored assuming 30fps in `framesAt30fps()` so it scales correctly if the project rate ever changes.
