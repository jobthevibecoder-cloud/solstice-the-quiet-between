# Solstice: The Quiet Between

A browser-first 3D story/action adventure prototype. Open a URL; no installer or forced login is required for Chapter 01.

## Run locally

```bash
npm install
npm run dev
```

Open the Vite URL (usually `http://localhost:5173`). The authored scene, stylesheet, and Blender starter generator are stored in `source-pack.tar.br`; scripts unpack them before dev, tests, and builds.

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
- PlayCanvas Engine (WebGL 2 baseline; optional WebGPU via `?renderer=webgpu`)
- Blender Python (`bpy`) for GLB asset production
- Vercel static deployment

See [`project.md`](./project.md) for the story bible, research synthesis, design pillars, technical comparisons, performance budgets, test plan, and roadmap.

[Read the complete 96-source landscape report](https://agent.tinyfish.ai/research/01a2a895-6674-7536-b384-15cf91d9640a).

## Current scope

This is an early playable vertical slice using procedural blockout geometry. It is not the final photoreal asset pass. Physical-device RAM and cross-browser performance still need validation before claiming the 1 GB ceiling is met everywhere.
