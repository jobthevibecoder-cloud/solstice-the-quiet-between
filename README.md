# Solstice: The Quiet Between

A browser-first 3D story/action adventure prototype. Open a URL; no installer or forced login is required for Chapter 01.

## Run locally

```bash
npm install
npm run dev
```

Open the Vite URL (usually `http://localhost:5173`). The PlayCanvas scene, stylesheet, and Blender starter generator are stored in a compressed source bundle split into nine numbered text files under `source-pack/`. `tools/unpack.mjs` validates, reassembles and extracts the bundle before dev, tests and production builds.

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
- Procedural PBR surface maps, device-tiered CameraFrame post-processing and character animation
- Blender Python (`bpy`) for GLB asset production
- Vercel static deployment

See [`project.md`](./project.md) for the story bible, research synthesis, design pillars, technical comparisons, performance budgets, test plan, and roadmap.

[Read the complete 96-source landscape report](https://agent.tinyfish.ai/research/01a2a895-6674-7536-b384-15cf91d9640a).

## Current scope

This is an early playable vertical slice. Mara now uses an articulated procedural character rig with layered clothing, face and hair details; the town is still procedural blockout geometry, not a final photoreal asset pass. Physical-device RAM and cross-browser performance still need validation before claiming the 1 GB ceiling is met everywhere.


## Game-development agent workflow

This repository contains a pinned, project-relevant subset of [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) under `.agents/skills/`. Start every game-development task with [AGENTS.md](./AGENTS.md) and the local router. The selected guides cover custom-engine integration, game-loop iteration, visuals, asset production, performance profiling and browser playtesting.

The upstream skills are pinned to `2edd54a2af7234030770e862b155057df79988be`. Their Apache-2.0 license and notice are preserved in [third_party/gamedev-skills](./third_party/gamedev-skills/).
