# Game Development Skill Map

This map defines reusable skill coverage across the development lifecycle, engines, and languages.

## 0. Debugging and verification foundation

- Reproduce the exact symptom before proposing a fix.
- Read complete errors, stack traces, logs, diffs, and version information.
- Trace data and state across system boundaries.
- Form falsifiable hypotheses and test one variable at a time.
- Build regression tests and verify the affected runtime flow.
- Profile before optimizing and report unavailable checks honestly.

See [Evidence-driven Game Debugging](../skills/debugging/SKILL.md).

## 1. Discovery and planning

- Turn a game idea into a concise concept brief.
- Identify target platform, audience, constraints, and success criteria.
- Define game pillars, player fantasy, core loop, and primary risks.
- Keep assumptions explicit; do not invent requirements.

## 2. Game design

- Specify mechanics, rules, feedback, progression, and failure/retry loops.
- Map player actions to game-state changes and feedback.
- Check genre conventions without treating them as mandatory templates.
- Plan playtests with observable questions and measurable outcomes.
- Review game feel: responsiveness, readability, timing, feedback, and consistency.

## 2A. Character and asset development

- Define character identity, gameplay role, silhouette, and camera-distance readability.
- Model and texture with clean topology, scale, material, and export contracts.
- Rig and test deformation at all major joints and attachment points.
- Produce required locomotion and interaction clips; validate loops, foot contact, and transitions.
- Integrate with the existing engine controller and verify on target hardware.

See [Game Character Development](../skills/characters/SKILL.md).

For Blender-based humanoid generation, MPFB/MakeHuman rigging, GLB export, per-asset licensing, and export validation, see [Blender + MPFB + MakeHuman Character Pipeline](../skills/characters/BLENDER-MPFB-PIPELINE.md).

## 2B. Environment art

- Compose terrain, paths, landmarks and negative space from the gameplay camera.
- Create authored vegetation families and ecological placement variation.
- Build material response, lighting, atmosphere and meaningful environment-state changes.
- Measure runtime cost and verify fixed camera views on the target device.

See [Game Environment Art](../skills/environment-art/SKILL.md).

## 2C. Visual quality and presentation

- Set a coherent art direction and visual hierarchy before producing content at scale.
- Build detailed, varied trees and environments with camera-aware LODs.
- Review character models, materials, deformation, animation transitions, and gameplay-distance readability.
- Design lighting, atmosphere, abilities, and VFX as one consistent visual language.
- Diagnose flicker and instability with controlled, single-variable tests.
- Gate visual completion on runtime evidence and target-device performance, not source inspection or a green CI badge.

See [Visual Quality and Presentation Production](../skills/visual-quality/SKILL.md).

## 3. Architecture and foundations

- Choose an engine/framework based on project constraints.
- Separate input, simulation, game state, presentation, and persistence where appropriate.
- Define scene/entity ownership and lifecycle.
- Prefer deterministic, testable gameplay logic when practical.
- Document dependencies, versions, and platform assumptions.

## 3A. Core gameplay systems

- Structure state ownership, simulation, presentation, and lifecycle.
- Build NPC perception, decisions, navigation, and steering as separate layers.
- Use named input actions across keyboard, controller, and touch.
- Tune cameras, physics, and animation with explicit update-order contracts.
- Design responsive UI and accessible feedback.
- Build audio routing and asset pipelines with provenance records.

See the [gameplay architecture](../skills/architecture/GAMEPLAY-ARCHITECTURE.md), [game AI](../skills/ai/GAME-AI.md), [input systems](../skills/input/INPUT-SYSTEMS.md), [camera systems](../skills/camera/CAMERA-SYSTEMS.md), [physics tuning](../skills/physics/PHYSICS-TUNING.md), [animation systems](../skills/animation/ANIMATION-SYSTEMS.md), [game UI/UX](../skills/ui-ux/GAME-UI-UX.md), [game feel](../skills/feel/GAME-FEEL.md), and [game audio design](../skills/audio/GAME-AUDIO-DESIGN.md) guides.

## 3B. Content and persistence

- Build levels from measured player capabilities and validate progression gates.
- Use seeded procedural generation and structural validity checks.
- Persist stable game data with atomic writes and versioned migrations.
- Add branching dialogue only when the game's narrative needs it.
- Track source and license information for every shipped asset.

See [level design](../skills/level-design/LEVEL-DESIGN.md), [procedural generation](../skills/procedural/PROCEDURAL-GENERATION.md), [save systems](../skills/save/SAVE-SYSTEMS.md), [dialogue systems](../skills/narrative/DIALOGUE-SYSTEMS.md), and [game asset production](../skills/assets/GAME-ASSET-PRODUCTION.md).

## 3C. Rendering, networking, and production quality

- Write shaders against the target rendering backend and verify on device.
- Measure CPU, GPU, memory, loading, and frame pacing before optimization.
- Design multiplayer authority and replication before adding network-dependent gameplay.
- Gate releases on automated tests, runtime smoke tests, clean exports, and target-device checks.

See [shader programming](../skills/shaders/SHADER-PROGRAMMING.md), [performance optimization](../skills/performance/PERFORMANCE-OPTIMIZATION.md), [multiplayer networking](../skills/networking/MULTIPLAYER-NETWORKING.md), and [game QA and release](../skills/qa/GAME-QA-AND-RELEASE.md).

## 4. Programming language coverage

See [Programming Language Skill Map](../skills/languages/PROGRAMMING-LANGUAGE-MAP.md).

- C++: Unreal and native engine systems.
- C#: Unity and .NET-based tooling.
- Rust: Bevy and native systems.
- TypeScript/JavaScript: browser engines and web games.
- GDScript: Godot.
- Lua/Luau: LÖVE, Defold, Roblox.
- Python: automation and asset/tool pipelines.

## 5. Engine coverage

See [Engine Ecosystem Map](../skills/engines/ENGINE-ECOSYSTEM-MAP.md).

Keep separate version-aware guidance for Unreal, Unity, Godot, Bevy, Three.js, Babylon.js, PlayCanvas, Phaser, PixiJS, Defold, LÖVE, raylib, SDL, SFML, Ebitengine, Pygame, and Roblox. Do not mix incompatible APIs or versions in one skill.

## 6. Mobile browser runtime

- Handle orientation requests with graceful fallback and rotate-device UI.
- Track pointer ownership, multi-touch, cancellation and lifecycle transitions.
- Verify camera-relative movement, camera drag, safe areas, accessible icon controls and save recovery.
- Measure physical-device frame time, memory and sustained behavior.

See [Mobile Browser Game Development](../skills/mobile-web/SKILL.md).

## 7. Prototype and vertical slice

- Build the smallest playable loop that tests the main design risk.
- Use temporary assets only when clearly marked as placeholders.
- Validate controls, camera, collision, feedback, and restart flow.
- Avoid expanding scope before the core loop is proven.

## 8. Production

- Implement systems incrementally with clear acceptance criteria.
- Keep asset naming, import settings, and folder conventions consistent.
- Include error handling for missing or invalid assets and state.
- Profile before optimizing; measure the actual bottleneck.
- Keep engine-specific guidance isolated from general design guidance.

## 9. Verification and polish

- Test normal, boundary, and failure cases.
- Reproduce bugs with a minimal deterministic test where possible.
- Validate input, UI scaling, accessibility, audio, and performance.
- Run automated or headless checks supported by the selected engine.
- Perform playtests and distinguish observed issues from assumptions.

## 10. Build and release

- Verify platform configuration, version, build settings, and required assets.
- Test a clean build on the intended target.
- Document known issues and release steps.
- Do not publish or deploy without explicit project-owner approval.

## Practical readiness standard

A skill is not considered practically verified because it has been read. Require a runnable example, a successful build or execution, relevant tests, version notes, and a record of what could not be tested.


## 11. Browser game production

- Select the engine from requirements and matched vertical-slice experiments.
- Establish a pinned browser 3D foundation and separate simulation, presentation, input, and lifecycle.
- Build PBR rendering from correct assets, environment lighting, direct lighting, and measured quality tiers.
- Use documented Physics V2 character movement and explicitly handle Havok/WASM SIMD compatibility.
- Validate glTF/GLB provenance, loader extensions, compression decoders, and runtime memory.
- Test touch, viewport changes, tab lifecycle, and performance on real mobile devices.
- Gate release on clean install/build, browser tests, device tests, and production revision verification.

See the [Browser Game Skill Router](BROWSER-GAME-ROUTER.md) and the [Babylon.js Browser Vertical Slice](../examples/browser/babylon-vertical-slice/README.md). These are guidance and a reference implementation; do not mark runtime or device coverage verified until the tests have actually passed.\n### Browser engine adapters\n\nThe primary reference implementation is Babylon.js. Use the [Browser Engine Portfolio](../skills/browser-engine-portfolio/SKILL.md) for comparison and migration decisions, the [Three.js adapter](../skills/browser-threejs/SKILL.md) for renderer-centric projects, and the [PlayCanvas adapter](../skills/browser-playcanvas/SKILL.md) for Editor/code-first workflows. These alternative-engine guides are reviewed guidance, not tested projects.\n