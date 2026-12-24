# Solstice: The Quiet Between

A browser-first 3D story/action adventure prototype. No installer, account, or backend is required for Chapter 01.

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

## Build and test

```bash
npm test
npm run build
npm run preview
```

## Controls

- `WASD` / arrow keys: move
- Drag: rotate camera
- `Shift`: sprint / faster moped travel
- `E`: interact
- `F` or `Space`: resonance pulse
- `Esc`: close dialogue

Touch devices use the on-screen joystick and action buttons.

## Tech stack

- TypeScript + Vite
- PlayCanvas Engine (WebGPU preferred; WebGL 2 compatibility path)
- Blender Python (`bpy`) for future GLB asset production
- Vercel static deployment

See [`project.md`](./project.md) for the story bible, research synthesis, design pillars, system plan, technical comparisons, performance budgets, test plan, and roadmap.

## Current scope

This is an early playable vertical slice using procedural blockout geometry. It is not the final photoreal asset pass. Physical-device RAM and cross-browser performance still need validation before claiming the 1 GB ceiling is met everywhere.
