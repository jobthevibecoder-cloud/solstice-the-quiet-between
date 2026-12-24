# SOLSTICE: THE QUIET BETWEEN

**Type:** Browser-first 3D story/action adventure  
**Status:** Chapter 01 vertical slice / prototype  
**Planning baseline:** 24 December 2026  
**Repository:** https://github.com/jobthevibecoder-cloud/solstice-the-quiet-between

## 1. Creative vision

Build a colorful, sun-warmed coastal town that feels remembered. Pair the freedom and curiosity of an open-world sandbox with the emotional intimacy and dreamlike thresholds of an anime character drama. The ambition is not console-scale acreage or photoreal console rendering. It is a world with a soul: recognizable residents, places that reward attention, optional stories that feel authored, and systems that react to the player.

**Creative thesis:** A place becomes an open world when the player has reasons to care about its corners.

### Experience pillars

1. **Sun-warmed presence:** golden light, sea-glass color, textured plaster and wood, soft haze, moving foliage, gentle ambience.
2. **Story that trusts the player:** an emotionally clear opening; later meaning comes from conversations, objects, architecture, and consequences rather than repeated exposition.
3. **Freedom without filler:** walk, sprint, talk, ride, investigate, help, collect, and encounter trouble. Each activity should reveal character, change a place, or teach a system.
4. **Expressive action:** resonance is the first defensive/action mechanic. Future parkour, stealth, melee, driving and systemic interactions must stay readable on touch devices.
5. **Browser-first access:** URL only; no installer, forced login, account, or large first download.

## 2. Research synthesis

This is a focused initial scan of public community discussions, design talks and technical documentation, not an exhaustive scrape of the internet. Forum posts are self-selected anecdotes, not population-wide evidence.

### Recurring player wants

- **A world that feels alive without the player.** Players describe routines continuing off-screen, small recurring encounters, and places worth lingering in. [Living-world discussion](https://www.reddit.com/r/gaming/comments/1d5ekzn/what_games_actually_do_the_living_breathing_open/)
- **Meaningful affordances.** Usable shops, doors, props and NPC reactions can make a place feel tangible; visual detail alone is not interaction. [Immersion discussion](https://www.reddit.com/r/gamingsuggestions/comments/1e8mua9/the_most_immersive_open_world_games/)
- **Distinct side stories.** Recurring strangers, clues, investigation, memorable dialogue and choices can make optional content feel personal. [Side-quest discussion](https://www.reddit.com/r/gamingsuggestions/comments/1q1zwy7/)
- **Freedom with purpose.** Players value alternative approaches and activities that belong in the world, not just a bigger map. [Player freedom discussion](https://www.reddit.com/r/gaming/comments/1czqug7/)

### Recurring frustrations

- **Map size used as a substitute for density.** Open-world fatigue discussions criticize repeated icons, filler and chores that do not justify the space. Prefer a smaller district with stronger encounters. [Open-world fatigue](https://www.reddit.com/r/gaming/comments/1jy0f9s/)
- **NPCs who disappear after their line.** Characters should recognize the player later and visibly continue their routines.
- **Inert detail.** A compact set of meaningful objects is better than hundreds of decorative objects pretending to be interactive.

### Story-craft implications

GDC's environmental-narrative talks argue that players spend much more time in spaces than in cutscenes; composition, lighting, props and world reactions can carry plot. [Environmental Narrative](https://www.gdcvault.com/play/1012712/Environmental-Narrative-Your-World-is) · [What Happened Here?](https://www.gdcvault.com/play/1012647/contactus)

The first scene establishes the emotional question, then releases control. The player finds evidence rather than receiving a lore lecture: an advancing station clock, a photograph, a shell that hums, and a radio that only answers after the town has been heard.

### Reference mood, not borrowed IP

*Wonder Egg Priority* is a broad tonal reference only: fragile friendship, dreamlike liminality, vivid daylight contrasted with uncanny danger, and emotional ambiguity. No characters, plot, scenes, creature designs, iconography, dialogue, or music are reused. The setting, cast, mystery and mechanics here are original.

GTA VI is a market reference for open-world ambition, not a feasible browser parity target. It launched on PlayStation 5 and Xbox Series X|S on 19 November 2026. This project targets a much smaller, faster-loading experience.

## 3. Original story bible

### Logline

On the morning a cassette appears beneath her door, sound archivist **Mara Vale** returns to Serein Bay, the island town where her sister **Elia** vanished six summers earlier. The tape says: *“Meet me where the day first touches water.”* To wake the abandoned lighthouse radio, Mara must recover three echoes hidden in ordinary places. Each object and resident remembers Elia differently.

### Mystery and themes

The ocean is not literally storing ghosts. The island's old emergency transmitter has been catching and replaying fragments of human memory through an unusual tidal resonance. The signal is real; what it means remains uncertain. Themes include memory versus ownership, grief without melodrama, home as a changing place, friendship made through small acts, and allowing the past to change.

### Cast

- **Mara Vale:** 19, observant sound archivist, playable lead; returns to investigate the tape.
- **Elia Vale:** absent older sister reconstructed through conflicting memories, not reduced to a single explanation.
- **Hana:** Lantern Cafe owner; remembers Elia's kindness and her temper.
- **Jun:** mechanic and transmitter caretaker; knows the machine, doubts the supernatural.
- **Theo:** photographer who preserves ordinary moments; holds a contradictory detail.
- **Station Keeper:** maintains an obsolete platform clock and a recurring story about time.

### Chapter 01 — The First Signal

1. **The cassette:** 60–90-second opening vignette: six summers ago the sea returned the boat, but not Elia. The tape has appeared beneath Mara's door.
2. **A place to breathe:** control opens in Serein Bay. Walk, sprint, look around, talk, inspect the square and ride the moped.
3. **Three echoes:** collect the station timetable, the humming tide-pool shell and the cinema photograph in any order.
4. **The hush:** three drifting wisps disturb the low-tide path. Use a resonance pulse at close range to quiet them.
5. **The beacon:** return to the transmitter. Elia's voice answers; a second light appears beyond the breakwater.

The chapter should end with a new question, not a full explanation. The wider island, more characters and deeper action systems belong to future chapters.

## 4. Playable systems

### Current slice

- Third-person movement, camera orbit, sprint, basic collision and moped toggle.
- Four residents with authored dialogue.
- Three collectible memory echoes; collection is idempotent.
- Three simple hush enemies and a radius-based resonance pulse.
- Daylight/time tint, district labels, objective, health/energy readouts, dialogue and ending beat.
- Keyboard/mouse and touch joystick/action buttons.

### Planned systemic expansion

NPC schedules and recognition flags; enterable interiors; branching side stories; choices that change relationships or locations; photo/audio journal; moped driving physics; low ledge climbing; weather and tide cycles; more varied action encounters; optional accessibility and assist settings. Every new feature must have a strong player-facing purpose and fit mobile memory budgets.

## 5. Engineering choices

### Runtime

**TypeScript + Vite + PlayCanvas Engine.** PlayCanvas is browser-focused and documents WebGL 2 and WebGPU rendering, glTF workflows and asset optimization. Prefer WebGPU when supported, retain WebGL 2 as a compatibility path, and adapt settings to device capability. [PlayCanvas Engine manual](https://developer.playcanvas.com/user-manual/engine/) · [Engine features](https://playcanvas.com/products/engine) · [Optimization guidelines](https://developer.playcanvas.com/user-manual/optimization/guidelines/)

### 3D authoring

**Blender 4.x+ with Python (`bpy`)**, export glTF 2.0 / GLB. Use shared PBR material families and real-world scale. Generate LODs for hero props and characters. Use Meshopt for animated models and/or Draco for static geometry; use KTX2/Basis for GPU-friendly textures. Maintain asset provenance and license records. Target *stylized photorealism*: grounded proportions and plausible surfaces, with softened color grading and readable silhouettes.

A starter Blender Python generator is included in `tools/blender/generate_starter_assets.py`. Mara's current runtime model is an articulated procedural PlayCanvas rig, not an imported GLB; the town buildings, trees and major props remain procedural blockout meshes. The final photoreal GLB character, facial rig, animation clips and environment art pass remain production tasks.

### Rendering stack and visual targets

The Chapter 01 renderer uses the requested visual techniques with quality-tier fallbacks:

| Technique | Implementation | Low-tier fallback |
|---|---|---|
| Procedural noise | Seamless tiled canvas-generated material grain | Smaller shared texture |
| Normal mapping | Tangent-space normal texture shared by material families | Reduced bumpiness |
| Roughness map | Grayscale surface map used through PlayCanvas gloss inversion | Lower-resolution texture |
| Ambient occlusion | Material AO map plus CameraFrame SSAO on mid/high tiers | Material AO only |
| Soft directional shadows | Warm directional sun with PCF soft filtering | 512px shadow map, fewer cascades |
| Surface scattering | Diffuse transmission for foliage and subtle skin response | Reduced transmission |
| Planar reflection | Secondary reflection camera and water-only layer, updated at a capped rate | Fresnel/specular water |
| Water caustics | Animated additive caustic patches | Fewer, dimmer patches |
| Fresnel rim light | Cool rim light and clear-coat response | Reduced rim intensity |
| Volumetric fog | CameraFrame height fog lit by directional sunlight on high tier | Linear distance fog |
| Emissive bloom | CameraFrame bloom on mid/high tiers | Emissive materials without bloom |
| ACES filmic tone mapping | CameraFrame rendering tone mapping set to ACES | Camera tone mapping fallback |

This stack is deliberately tiered. Planar reflection and ray-marched volumetrics are disabled on low-tier devices; texture sizes, samples and pixel ratio are capped to protect mobile GPU memory and thermals. These settings are initial engineering defaults, not proof that all devices meet the 1 GB browser-memory requirement.

### Mara's current model

Mara is currently an articulated procedural PlayCanvas rig with layered terracotta clothing, lapels, hair and ponytail, face and eye details, articulated limbs, boots, a cross-body satchel and a handheld recorder. Idle breathing, head movement and walking arm/leg cycles make the silhouette read as a character rather than a stick placeholder. It remains stylized procedural geometry; the final Blender-authored, textured, skinned GLB character is still planned.

### Alternatives considered

| Engine | Strength | Trade-off for this project | Decision |
|---|---|---|---|
| PlayCanvas | Web-first, WebGL2/WebGPU, compact runtime, glTF and compression | Smaller general ecosystem than Unity/Unreal | **Selected** |
| Babylon.js | Full web engine, PBR, GUI and physics | More engine surface than the first slice needs | Strong alternative |
| Three.js | Flexible renderer and large community | Gameplay/editor systems need more assembly | Best for bespoke rendering tools |
| Godot Web | Integrated editor and scene workflow | Export size and browser resource use need careful profiling | Revisit for editor-led production |
| Unity WebGL | Mature tooling and assets | Runtime/memory budget risk on low-end mobile | Not selected |
| Unreal Pixel Streaming | High-end remote rendering | Server GPU, latency, bandwidth and operating cost | Not suitable for URL-only lightweight play |

**Why no in-game LLM in Chapter 01:** GPT-6 is used as the design/coding assistant, not bundled as a game dependency. Dialogue is authored and local. This keeps play available without API keys, token costs, request latency or sending player data to a model. Later AI dialogue would need opt-in, moderation, privacy design and a hard memory/network budget.

### Hosting

Vite produces a static build for Vercel. Chapter 01 needs no backend. Cloud saves, analytics and leaderboards, if ever added, must be optional and keep secrets server-side. [Vercel Vite guide](https://vercel.com/docs/frameworks/frontend/vite) · [Vite static deploy](https://vite.dev/guide/static-deploy.html)

## 6. Performance budget

**User requirement:** below 1 GB RAM in a browser. Treat it as a hard acceptance ceiling but do not claim it is achieved until profiled on real devices. Browser process memory also includes tabs, GPU drivers, browser overhead and operating-system pressure.

| Metric | Design target |
|---|---:|
| First interactive payload | ≤ 8 MB compressed |
| Chapter assets | ≤ 40 MB streamed by zone |
| JS + engine | ≤ 3 MB compressed after tree-shaking |
| Texture working set | ≤ 96 MB GPU |
| Geometry working set | ≤ 48 MB GPU |
| Draw calls | 100–160 low-tier target |
| Near-player active NPCs | 8–12 |
| Render scale | Adaptive 0.65–1.0; cap device pixel ratio |
| Frame rate | 30 fps low tier; 45–60 capable devices |
| Memory | Aim ≤ 650 MB; absolute measured ceiling 1 GB |

Techniques: WebGL2 fallback; adapt resolution; frustum/distance culling; district streaming; reuse geometry/materials; instance foliage; merge static meshes; LOD; KTX2/Basis textures; Meshopt/Draco; limited shadow casters; one directional light; baked static lighting; pooled effects; avoid per-frame allocations; pause simulation in hidden tabs; load audio after a user gesture; respect reduced-motion preference.

### Required device matrix

| Tier | Test class | Expected profile |
|---|---|---|
| Low mobile | Android, 3–4 GB RAM, integrated GPU | 30 fps target, reduced shadows, touch controls |
| Mid mobile | Current mid-range Android/iPhone | 30–45 fps target |
| Integrated laptop | Older Intel/AMD GPU | WebGL2 fallback, low shadows, stable 30 fps |
| Discrete laptop | Current gaming laptop | WebGPU preferred, higher render scale |
| Tablet | iPadOS / Android tablet | Touch UI, responsive orientation |

**Not yet verified:** physical-device memory, iOS Safari, Firefox Android, old GPU fallback, thermal throttling and sustained frame pacing. No universal browser compatibility or <1 GB claim should be made before those tests.

## 7. UX, controls and accessibility

- **Desktop:** WASD/arrows move; drag rotates; Shift sprints; E interacts; F/Space emits pulse; Esc closes dialogue.
- **Touch:** left joystick moves; drag on world rotates; E interacts; ◎ pulses; RUN sprints.
- Minimum 44 CSS-pixel touch targets; no hover-only information; readable contrast; reduced-motion option; preserve input after dialogue; don't steal browser scroll outside the game canvas.

## 8. Acceptance criteria

- URL opens without installation, account or forced login.
- Opening gives the emotional premise without a lore dump.
- Move, orbit, sprint, moped, four residents, three echoes and resonance encounter work.
- Echo progress cannot duplicate; encounter starts only after all echoes; transmitter locks until wisps are cleared.
- Keyboard and touch controls work; dialogue can always close.
- `npm test` and `npm run build` pass in CI.
- No API secrets or paid endpoints are required to play.
- Profile RAM and frame time on real devices before asserting performance compliance.

## 9. Roadmap

**P0 — Browser playable slice:** finish core loop, responsive UI, keyboard/touch, CI, deploy and smoke test.  
**P1 — Feel:** camera polish, character animation, better water/foliage, ambient audio, feedback and save state.  
**P2 — Art pipeline:** Blender hero character and town kit, GLB export, LOD/meshopt/KTX2, facial expressions and animation.  
**P3 — World life:** schedules, enterable interiors, recurring side quests, weather/tides and moped physics.  
**P4 — Quality:** accessibility, mobile controls refinement, low-memory profiling, real-device matrix, security and content review.  
**P5 — Chapters:** expand the island in streamed districts only after P0–P4 are stable.

## 10. Research source shelf

- [PlayCanvas Engine documentation](https://developer.playcanvas.com/user-manual/engine/)
- [PlayCanvas Engine features](https://playcanvas.com/products/engine)
- [PlayCanvas performance guidelines](https://developer.playcanvas.com/user-manual/optimization/guidelines/)
- [Khronos glTF 2.0](https://www.khronos.org/gltf/)
- [meshoptimizer](https://github.com/zeux/meshoptimizer)
- [Khronos KTX / Basis Universal](https://www.khronos.org/ktx/)
- [Blender Python API](https://docs.blender.org/api/current/)
- [GDC: Environmental Narrative](https://www.gdcvault.com/play/1012712/Environmental-Narrative-Your-World-is)
- [GDC: What Happened Here?](https://www.gdcvault.com/play/1012647/contactus)
- [Player thread: open-world fatigue](https://www.reddit.com/r/gaming/comments/1jy0f9s/)
- [Player thread: living worlds](https://www.reddit.com/r/gaming/comments/1d5ekzn/what_games_actually_do_the_living_breathing_open/)
- [Player thread: world affordances](https://www.reddit.com/r/gamingsuggestions/comments/1e8mua9/the_most_immersive_open_world_games/)
- [Player thread: side stories](https://www.reddit.com/r/gamingsuggestions/comments/1q1zwy7/)
- [Vercel Vite framework docs](https://vercel.com/docs/frameworks/frontend/vite)
- [Vite deployment guide](https://vite.dev/guide/static-deploy.html)
- [Grand Theft Auto VI official site](https://www.rockstargames.com/VI)

**Product truth:** This is the first original browser-playable chapter, not a GTA replacement and not a finished photorealistic open world. The first slice proves the story tone, interaction loop and delivery architecture; visual fidelity, simulation breadth and device performance must be earned in measured milestones.

## Expanded research companion

A companion landscape study retrieved and synthesised **96 public sources on December 24, 2026** across player/community reactions, recent open-world reviews, GDC craft talks, narrative design, and browser 3D engine/performance documentation. It is a substantive multi-source synthesis, **not an exhaustive scrape of every post or media outlet**. Treat individual forum comments as qualitative anecdotes rather than representative survey data.

[Open the complete 96-source research report](https://agent.tinyfish.ai/research/01a2a895-6674-7536-b384-15cf91d9640a).

The report recommends a WebGL 2 baseline with WebGPU as progressive enhancement and argues for a dense, hand-authored district, character-led side stories, clear exploration entry points, and purposeful player agency over a giant map full of filler. This project currently uses PlayCanvas; the engine choice can be revisited after the first playable slice is validated on target devices.


## 11. Game-development skill system

On 24 December 2026, this project adopted a pinned, project-relevant subset of [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills), upstream commit `2edd54a2af7234030770e862b155057df79988be`. The upstream repository provides a router and 82 game-development skills. We selected the guides needed for this browser game rather than carrying unrelated engine workflows into the runtime.

### Local guides

- `.agents/skills/router/SKILL.md` — route each task to the right specialist.
- `.agents/skills/router/references/custom-engines.md` — preserve PlayCanvas and map engine-neutral concepts to verified APIs.
- `.agents/skills/game-loop/SKILL.md` — iterate through a playable loop, newcomer playtests, comparisons and handover.
- `.agents/skills/game-visuals/SKILL.md` — connect visual direction to a measurable in-motion result.
- `.agents/skills/create-game-assets/SKILL.md` — approve a representative hero asset, produce coherent families, validate 3D assets and preserve provenance.
- `.agents/skills/performance-optimization/SKILL.md` — measure baseline, isolate CPU/GPU costs, change one bottleneck and remeasure.
- `.agents/skills/web-game-playtest/SKILL.md` — replay real browser inputs and inspect opening, active play, outcome, errors and screenshots.

### Art and rendering rules

Target stylized photorealism: plausible proportions, expressive silhouettes, believable PBR surfaces, warm sunlight, atmospheric depth, colorful architecture and a dreamlike shift between ordinary life and uncanny danger. Evaluate procedural noise, normal maps, roughness maps, ambient occlusion, soft directional shadows, surface/subsurface scattering, planar reflections, water caustics, Fresnel rim light, volumetric fog, emissive bloom and ACES filmic tone mapping. Every expensive effect requires a quality tier and cheaper fallback; never stack effects merely to advertise them.

### Project-specific workflow

1. Preserve PlayCanvas and its pinned API version unless a measured project-level decision justifies a migration.
2. Inspect and play the existing route before changing it.
3. For assets, define a style guide and manifest first. Distinguish placeholders from approved production assets and record source and license.
4. Validate GLB scale, node hierarchy, pivots, UVs, normals, materials, rig, animation clips, collision proxies and LODs in the actual game.
5. Profile the weakest available device; WebGL 2 remains the baseline. WebGPU is progressive enhancement.
6. Test before/input/after, a failure path, chapter completion and restart. A canvas element or successful build alone does not prove the world rendered.
7. Record what was actually tested. Do not claim the 1 GB memory ceiling or mobile performance without measurements.

### Source-pack maintenance

The current repository reconstructs `src/game.ts`, `src/style.css`, `src/playcanvas-scripts.d.ts` and `tools/blender/` from the compressed source archive via `tools/unpack.mjs`. Predev, pretest and prebuild run this unpacker. Changes to reconstructed files must be synchronized back into the archive and numbered source-pack parts or they will be overwritten.

### Verification baseline recorded during skill adoption

A clean Vercel sandbox checkout on 24 December 2026 ran `npm install`, `npm test` and `npm run build`. The existing quest suite passed (3 tests) and the Vite production build completed. Vite warned that at least one minified chunk exceeded 900 kB. `npm audit --omit=dev` reported no production dependency advisories; the complete dependency tree reported three advisories (one moderate, two critical), which remain to be triaged. No physical-phone GPU, browser-process RAM or sustained frame-time measurement was performed in that sandbox.
