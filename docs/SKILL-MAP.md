# Game Development Skill Map

This map defines the reusable skill coverage expected in this repository. It is organized by the game-development lifecycle rather than by a single engine.

## 0. Debugging and verification foundation

The debugging workflow is a prerequisite for implementation work, not a final-stage activity.

- Reproduce the exact symptom before proposing a fix.
- Read complete errors, stack traces, logs, diffs, and version information.
- Trace data and state across system boundaries.
- Form falsifiable hypotheses and test one variable at a time.
- Build regression tests and verify the affected runtime flow.
- Profile before optimizing and report unavailable checks honestly.

See [Evidence-driven Game Debugging](../skills/debugging/SKILL.md) and its [research references](../skills/debugging/REFERENCES.md).

## 1. Discovery and planning

- Turn a game idea into a concise concept brief.
- Identify the target platform, audience, constraints, and success criteria.
- Define game pillars, player fantasy, core loop, and primary risks.
- Keep assumptions explicit; do not invent requirements.

## 2. Game design

- Specify mechanics, rules, feedback, progression, and failure/retry loops.
- Map player actions to game-state changes and feedback.
- Check genre conventions without treating them as mandatory templates.
- Plan playtests with observable questions and measurable outcomes.
- Review game feel: responsiveness, readability, timing, feedback, and consistency.

## 3. Architecture and foundations

- Choose an engine/framework based on project constraints.
- Separate input, simulation, game state, presentation, and persistence where appropriate.
- Define scene/entity ownership and lifecycle.
- Prefer deterministic, testable gameplay logic when practical.
- Document dependencies, versions, and platform assumptions.

## 4. Prototype and vertical slice

- Build the smallest playable loop that tests the main design risk.
- Use temporary assets only when clearly marked as placeholders.
- Validate controls, camera, collision, feedback, and restart flow.
- Avoid expanding scope before the core loop is proven.

## 5. Production

- Implement systems incrementally with clear acceptance criteria.
- Keep asset naming, import settings, and folder conventions consistent.
- Include error handling for missing or invalid assets and state.
- Profile before optimizing; measure the actual bottleneck.
- Keep engine-specific guidance isolated from general design guidance.

## 6. Verification and polish

- Test normal, boundary, and failure cases.
- Reproduce bugs with a minimal deterministic test where possible.
- Validate input, UI scaling, accessibility, audio, and performance.
- Run automated or headless checks supported by the selected engine.
- Perform playtests and distinguish observed issues from assumptions.

## 7. Build and release

- Verify platform configuration, version, build settings, and required assets.
- Test a clean build on the intended target.
- Document known issues and release steps.
- Do not publish or deploy without explicit project-owner approval.

## Three.js and browser 3D coverage

Create dedicated skills or reference notes for:

1. **Project setup** — module structure, dependency versions, renderer and canvas lifecycle.
2. **Scene and camera** — scene graph, coordinate conventions, camera controls, resize handling.
3. **Rendering** — renderer configuration, color management, shadows, tone mapping, render loop.
4. **Asset pipeline** — GLTF/GLB loading, texture handling, compression, disposal, loading states.
5. **Gameplay architecture** — input mapping, update loop, state transitions, entity/component patterns.
6. **Physics and collision** — fixed-step simulation, collision layers, synchronization with rendering.
7. **Animation** — mixers, clips, blending, state-driven animation, cleanup.
8. **Lighting and materials** — physically based materials, light budgets, environment maps.
9. **Shaders and effects** — shader lifecycle, uniforms, post-processing, graceful fallbacks.
10. **Audio** — browser audio policies, spatial audio, mixing, user-controlled settings.
11. **Performance** — draw calls, instancing, batching, LOD, memory, profiling, mobile constraints.
12. **Testing** — unit tests for pure logic, browser smoke tests, deterministic gameplay checks.
13. **Accessibility and UX** — keyboard/gamepad support, readable UI, reduced motion options, pause behavior.
14. **Deployment** — static hosting, asset paths, caching, build validation, browser compatibility.

## Other engine/framework coverage

Keep separate technology-specific guidance for Babylon.js, PlayCanvas, Phaser, Godot, Unity, Bevy, Defold, and Roblox. Do not mix incompatible APIs or versions in a single skill. Every engine-specific skill must state the version it targets and link to official documentation.
