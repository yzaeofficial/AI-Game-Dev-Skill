# Game Development Skill Catalog

This catalog tracks reusable AI-agent skills, workflows, and technical references. It is curated, not exhaustive.

## Project planning and research

| Document | Purpose |
|---|---|
| [PC and mobile game project plan](docs/PROJECT-PLANNING.md) | Project phases, engine evaluation, concept selection, cross-platform constraints, risks, and acceptance criteria. |
| [Game project research register](research/RESEARCH-REGISTER.md) | Source register, engine experiment template, player research template, concept brief, and decision log. |

## Browser game workflow and reference implementation

| Skill / guide | Purpose |
|---|---|
| [Browser Game Director](skills/browser-game-director/SKILL.md) | Brief intake, scope, specialist routing, implementation gates, and release reporting. |
| [Browser Engine Selection](skills/browser-engine-selection/SKILL.md) | Evidence-based selection of browser engines. |
| [Browser Engine Portfolio](skills/browser-engine-portfolio/SKILL.md) | Cross-engine comparison and migration planning for Babylon.js, Three.js, PlayCanvas, Phaser, Unity Web, and Godot Web. |
| [Three.js Browser Engineering](skills/browser-threejs/SKILL.md) | Three.js rendering foundation, renderer backends, and required game-system ownership. |
| [PlayCanvas Browser Engineering](skills/browser-playcanvas/SKILL.md) | Editor/code-first workflow, renderer backends, browser constraints, and lifecycle. |
| [Browser 3D Foundation](skills/browser-3d-foundation/SKILL.md) | Babylon.js app structure, lifecycle, renderer selection, input, and asset loading. |
| [Realistic Browser Rendering](skills/realistic-browser-rendering/SKILL.md) | PBR, IBL, lighting, shadows, quality tiers, and visual acceptance. |
| [Browser Physics and Character Control](skills/browser-physics-character/SKILL.md) | Physics V2/Havok, capsule controller, camera-relative movement, and collision verification. |
| [Browser Asset Pipeline](skills/browser-asset-pipeline/SKILL.md) | Licensed glTF/GLB, texture/geometry compression, and validation manifests. |
| [Mobile Browser Budget](skills/mobile-browser-budget/SKILL.md) | Real-device compatibility, touch, lifecycle, performance, and memory measurement. |
| [Browser QA and Release](skills/browser-qa-release/SKILL.md) | Test pyramid, browser smoke tests, deployment verification, and release evidence. |
| [Browser Multiplayer](skills/browser-multiplayer/SKILL.md) | Authoritative multiplayer architecture, transport, resilience, and security. |
| [Browser Game Skill Router](docs/BROWSER-GAME-ROUTER.md) | Routes tasks to the smallest useful set of skills. |
| [Babylon.js Browser Vertical Slice](examples/browser/babylon-vertical-slice/README.md) | Small playable sample with pinned dependencies and a CI workflow; runtime verification pending. |

## Skills maintained in this repository

| Skill / guide | Purpose |
|---|---|
| [Visual quality and presentation production](skills/visual-quality/SKILL.md) | Art direction, environment and tree detail, character quality, animation, materials, lighting, VFX, flicker diagnosis, mobile performance, and visual acceptance. |
| [Game character development](skills/characters/SKILL.md) | Character identity and design, modeling, rigging, animation, engine integration, and mobile verification. |
| [Blender + MPFB + MakeHuman character pipeline](skills/characters/BLENDER-MPFB-PIPELINE.md) | Human generation, rigging, GLB export, asset provenance, licensing, and validation. |
| [Game environment art](skills/environment-art/SKILL.md) | Terrain, vegetation, composition, materials, lighting, environment-state changes, and visual QA. |
| [Mobile browser game development](skills/mobile-web/SKILL.md) | Touch input, orientation, camera controls, HUD, lifecycle, persistence, and physical-device verification. |
| [Evidence-driven game debugging](skills/debugging/SKILL.md) | Root-cause investigation across browser, Three.js, gameplay, assets, performance, tests, and builds. |
| [Debugging research references](skills/debugging/REFERENCES.md) | Official documentation and community research. |
| [Modern C++ game development](skills/cpp/SKILL.md) | C++ language foundations, Unreal-specific rules, native engine work, debugging, and profiling. |
| [Programming language map](skills/languages/PROGRAMMING-LANGUAGE-MAP.md) | C++, C#, Rust, TypeScript/JavaScript, GDScript, Lua/Luau, and Python. |
| [Engine ecosystem map](skills/engines/ENGINE-ECOSYSTEM-MAP.md) | Alternative engines and selection guidance. |

### Gameplay, systems, and production skills

| Skill / guide | Purpose |
|---|---|
| [Game design and playtesting](skills/design/GAME-DESIGN-AND-PLAYTESTING.md) | Core loop, mechanics, prototype hypotheses, and evidence-based playtests. |
| [Gameplay architecture](skills/architecture/GAMEPLAY-ARCHITECTURE.md) | State ownership, system boundaries, lifecycle, and maintainable gameplay structure. |
| [Game AI](skills/ai/GAME-AI.md) | NPC perception, decision models, navigation, steering, and fairness checks. |
| [Behavior trees and utility AI](skills/ai/BEHAVIOR-TREES-UTILITY-AI.md) | Node lifecycle, reactive behavior, utility scoring, and deterministic tests. |
| [Input systems](skills/input/INPUT-SYSTEMS.md) | Named actions, device abstraction, touch, deadzones, buffering, and rebinding. |
| [Camera systems](skills/camera/CAMERA-SYSTEMS.md) | Follow, orbit, first-person, collision, bounds, and frame-rate-independent smoothing. |
| [Physics tuning](skills/physics/PHYSICS-TUNING.md) | Fixed-step simulation, interpolation, collision stability, and CCD. |
| [Runtime animation systems](skills/animation/ANIMATION-SYSTEMS.md) | State machines, blending, retargeting, root motion, and IK. |
| [Game UI/UX](skills/ui-ux/GAME-UI-UX.md) | Responsive HUD, menus, safe areas, focus navigation, and accessibility. |
| [Game feel](skills/feel/GAME-FEEL.md) | Responsive feedback, easing, camera effects, motion settings, and event composition. |
| [Game audio design](skills/audio/GAME-AUDIO-DESIGN.md) | Audio routing, mix controls, adaptive music, spatial audio, and QA. |
| [Game asset production](skills/assets/GAME-ASSET-PRODUCTION.md) | Art consistency, asset manifests, technical QA, optimization, and provenance. |
| [Level design](skills/level-design/LEVEL-DESIGN.md) | Blockouts, player metrics, pacing, navigation, and soft-lock prevention. |
| [Procedural generation](skills/procedural/PROCEDURAL-GENERATION.md) | Seeded randomness, content algorithms, deterministic replay, and validity checks. |
| [Save systems](skills/save/SAVE-SYSTEMS.md) | Atomic persistence, schema versions, migrations, backups, and recovery. |
| [Multiplayer networking](skills/networking/MULTIPLAYER-NETWORKING.md) | Authority, replication, prediction, latency, validation, and network testing. |
| [Shader programming](skills/shaders/SHADER-PROGRAMMING.md) | Portable shader concepts, coordinate spaces, precision, and GPU cost. |
| [Performance optimization](skills/performance/PERFORMANCE-OPTIMIZATION.md) | CPU/GPU/memory profiling, frame pacing, budgets, and target-device measurement. |
| [Game QA and release](skills/qa/GAME-QA-AND-RELEASE.md) | Automated tests, runtime smoke tests, platform exports, and release gates. |
| [Dialogue systems](skills/narrative/DIALOGUE-SYSTEMS.md) | Branching dialogue, narrative variables, localization IDs, and graph validation. |

## Multi-engine AI skill collections

| Repository | Coverage | Notes |
|---|---|---|
| [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | Godot, Unity, Unreal, Bevy, Phaser, PixiJS, Three.js, Defold, LÖVE, Pygame, Roblox, and cross-engine disciplines | Inspected its router. It detects project engine from project files and routes to specialist skills. Strong candidate for further skill-by-skill research. |
| [travisjneuman/.claude](https://github.com/travisjneuman/.claude) | Unity C#, Unreal C++, Godot GDScript, patterns, performance | Inspected game-development overview and Unreal C++ reference. Verify all snippets against the selected engine version before use. |
| [thedivergentai/Game-Dev-Agentic-Skills](https://github.com/thedivergentai/Game-Dev-Agentic-Skills) | Godot-focused agentic skills | Inspected Godot debugging/profiling skill; covers remote debugging, memory/orphan monitoring, headless QA, and profiling caveats. |
| [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | Broad agent skill collection and Unreal | Inspected Unreal C++ gameplay and packaging skills; their metadata targets UE 5.8 and declares Apache-2.0 upstream source. |

## General game-development research

| Repository | Focus | Notes |
|---|---|---|
| [abagames/agentic-gamedev-skills](https://github.com/abagames/agentic-gamedev-skills) | Agentic game-development workflows | Useful lead for concept exploration and small-game workflows. |
| [ndragun92/gamedev-craft](https://github.com/ndragun92/gamedev-craft) | Concept and vertical-slice workflows | Covers concept definition, game pillars, vertical-slice planning, and deterministic foundations. |
| [Yuki001/game-dev-skills](https://github.com/Yuki001/game-dev-skills) | Design and production workflow | Candidate reference for design review, architecture, asset workflows, and milestones. |
| [setcodes/gamedev-skills](https://github.com/setcodes/gamedev-skills) | Game design | Candidate reference for mechanics, progression, design artifacts, and playtest planning. |

## Debugging and QA research

| Repository | Focus | Notes |
|---|---|---|
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | Systematic debugging | Root-cause-first debugging methodology; used as a reference, not copied verbatim. |
| [chrislaupama/threejs-game-studio](https://github.com/chrislaupama/threejs-game-studio) | Three.js game production and verification | MIT license checked in earlier research; verify current revision and API assumptions before adopting code. |
| [Nice-Wolf-Studio/claude-skills-threejs-ecs-ts](https://github.com/Nice-Wolf-Studio/claude-skills-threejs-ecs-ts) | Three.js profiling | Search surfaced target-device profiling, renderer statistics, WebGL inspection, and GPU profiling. License review still required before copying. |
| [NaveedTechLab/skills-library](https://github.com/NaveedTechLab/skills-library) | WebGL performance | Search surfaced browser profiling and WebGL debugging tool references. License review still required before copying. |
| [stas00/the-art-of-debugging](https://github.com/stas00/the-art-of-debugging) | General systems debugging | Broad reference for crashes, hangs, memory pressure, and performance. |

## Engine-specific research references

| Repository | Technology | Notes |
|---|---|---|
| [lumen160/threejs-gamedev-kit](https://github.com/lumen160/threejs-gamedev-kit) | Three.js | Game-development toolkit/reference. |
| [DragonKingIO/ai-game-dev-assistant](https://github.com/DragonKingIO/ai-game-dev-assistant) | Three.js, Babylon.js, Phaser | Candidate assistant/tooling reference. |
| [Yakoub-ai/phaser4-gamedev](https://github.com/Yakoub-ai/phaser4-gamedev) | Phaser, TypeScript | Browser-game development reference; verify current version. |
| [vl4dt/godot-skills](https://github.com/vl4dt/godot-skills) | Godot, GDScript | Includes headless workflow reference. |
| [devdavv/unity-ai-workflow](https://github.com/devdavv/unity-ai-workflow) | Unity | Unity-oriented AI workflow reference. |
| [indiesoftby/defold-agent-config](https://github.com/indiesoftby/defold-agent-config) | Defold | Agent configuration reference. |
| [excaldev/ro-engineer](https://github.com/excaldev/ro-engineer) | Roblox, Luau | Roblox engineering workflow reference. |
| [WebRPG-org/mulosbron-game-dev-skills](https://github.com/WebRPG-org/mulosbron-game-dev-skills) | Web games | Candidate browser/WebGL game-development skills. |

## Adoption and licensing

Listing a repository does not mean its files have been copied or that its license permits redistribution. Before importing any skill, record the exact source path, revision, license, and local changes in the project manifest. Prefer original project-specific guidance when licensing is absent or unclear.
