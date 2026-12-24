# Solstice agent instructions

For every game-development task, load `.agents/skills/router/SKILL.md` first and follow the skill it routes to. Use the project-local skill files; do not assume a global skill library is installed.

## Preserve the actual project

- Runtime: PlayCanvas Engine 2.8, TypeScript and Vite.
- WebGL 2 is the compatibility baseline. WebGPU is optional progressive enhancement, never a launch prerequisite.
- Deployment: static Vercel site. Chapter 01 does not require a runtime LLM, API key or backend.
- Do not migrate to Three.js, Babylon.js, Godot, Unity or Unreal just because the skills library contains those engines. For PlayCanvas, use the custom-engine guide and verify every API against the installed PlayCanvas version, source or official documentation.

## Read before changing code

1. Read the local router skill.
2. Read the custom-engine guide for PlayCanvas integration.
3. Read only the relevant specialists: game-loop, game-visuals, create-game-assets, performance-optimization and web-game-playtest.
4. Inspect the current scene and play the existing route before editing. Preserve the story, controls, objectives and progress unless the requested change requires otherwise.

## Critical source-of-truth rule

`tools/unpack.mjs` reconstructs `src/game.ts`, `src/style.css`, `src/playcanvas-scripts.d.ts` and `tools/blender/` from the compressed source archive and numbered files under `source-pack/`. The `predev`, `pretest` and `prebuild` hooks run this unpacker. **Any edit to reconstructed files must be written back into the compressed source pack and its numbered parts.** Otherwise the next npm pre-script can erase the edit. Do not commit unpacked generated files as the only copy of a change.

## Visual quality and asset rules

Target stylized photorealism: plausible human proportions, expressive silhouettes, believable surface response, warm sunlight, coastal haze, colorful architecture, tactile props and dreamlike danger. Evaluate procedural noise, normal mapping, roughness maps, ambient occlusion, soft directional shadows, surface/subsurface scattering, planar reflections, water caustics, Fresnel rim light, volumetric fog, emissive bloom and ACES filmic tone mapping. Tier expensive effects and preserve a cheaper fallback on weaker devices. Keep player readability and frame pacing above ornamental post-processing.

Use an asset manifest and provenance record. Validate topology, scale, pivots, normals, UVs, materials, rig, animation clips, collision proxies and LODs before calling an asset production-ready. Track source and license for every sourced asset.

## Performance and test requirements

- User requirement: less than 1 GB browser memory. Aim below 650 MB, but claim compliance only after measuring browser-process and GPU memory where observable.
- Keep WebGL 2 working; target 30 FPS on low-tier devices and tune higher tiers separately.
- Use before/input/after playtest assertions, one failure path and one restart path. Capture the opening, active gameplay and outcome; inspect console and network errors.
- Touch emulation does not establish real-phone GPU performance. Report device, browser, viewport and what was actually tested.
- Run `npm test` and `npm run build`. Their pre-hooks unpack the source archive.
- Do not claim photorealism, cross-browser readiness, under-1-GB RAM or mobile FPS without the relevant asset/device checks.

## Known baseline (24 December 2026)

- Quest tests: 3 passed.
- Production build: succeeds; Vite warns about a minified chunk larger than 900 kB.
- `npm audit --omit=dev`: no production advisories at the time checked.
- Full dependency tree: 3 advisories (1 moderate, 2 critical), still to triage.
- Physical-device memory, thermal throttling, iOS Safari, Firefox mobile and sustained frame pacing are not yet verified.
