# Game Development Skill Map

This map defines reusable skill coverage across the development lifecycle, engines, and languages.

## 0. Debugging and verification foundation
- Reproduce the exact symptom before proposing a fix.
- Read complete errors, stack traces, logs, diffs and version information.
- Trace state across system boundaries; test one falsifiable hypothesis at a time.
- Build regression checks and verify the affected runtime flow.
- Profile before optimizing and report unavailable checks honestly.
See [Evidence-driven Game Debugging](../skills/debugging/SKILL.md).

## 1. Discovery and planning
- Define platform, audience, constraints, success criteria and game pillars.
- Specify player fantasy, core loop, major risks and testable assumptions.
- Keep confirmed requirements separate from recommendations.

## 2. Game design
- Specify mechanics, rules, feedback, progression and retry loops.
- Map player actions to state changes and presentation feedback.
- Plan playtests with observable questions and measurable outcomes.

## 3. Character and asset development
- Define identity, gameplay role, silhouette and camera-distance readability.
- Model, texture, rig and test deformation with a documented export contract.
- Produce required locomotion/action clips; validate loops, foot contact and transitions.
- Integrate with the existing controller and verify on target hardware.
See [Game Character Development](../skills/characters/SKILL.md).

## 4. Environment art
- Compose terrain, paths, landmarks and negative space from the gameplay camera.
- Create authored vegetation families and ecological placement variation.
- Build material response, lighting, atmosphere and meaningful environment-state changes.
- Measure runtime cost and verify fixed camera views on the target device.
See [Game Environment Art](../skills/environment-art/SKILL.md).

## 5. Architecture and programming languages
- Choose technology from project constraints, not trend or familiarity.
- Separate input, simulation, game state, presentation and persistence where appropriate.
- Keep version-specific engine guidance isolated.
See [Programming Language Map](../skills/languages/PROGRAMMING-LANGUAGE-MAP.md) and [Engine Ecosystem Map](../skills/engines/ENGINE-ECOSYSTEM-MAP.md).

## 6. Mobile browser runtime
- Handle orientation requests with graceful fallback and rotate-device UI.
- Track pointer ownership, multi-touch, cancellation and lifecycle transitions.
- Verify camera-relative movement, camera drag, safe areas, accessible icon controls and save recovery.
- Measure physical-device frame time, memory and sustained behavior.
See [Mobile Browser Game Development](../skills/mobile-web/SKILL.md).

## 7. Prototype and vertical slice
- Build the smallest playable loop that tests the main design risk.
- Use temporary assets only when explicitly marked as placeholders.
- Validate controls, camera, collision, feedback, save/restart and interruption behavior.

## 8. Production
- Implement incrementally with clear acceptance criteria.
- Maintain asset naming, import settings, provenance, licenses and source files.
- Handle missing/invalid assets and state; profile before optimization.

## 9. Verification and polish
- Test normal, boundary and failure cases.
- Validate input, UI scaling, accessibility, audio, performance and lifecycle.
- Use runtime screenshots/traces and physical-device evidence where relevant.
- Distinguish observed issues from assumptions.

## 10. Build and release
- Verify platform configuration, pinned versions, build settings and required assets.
- Test a clean build on the intended target.
- Document known issues and untested areas.
- Do not publish or deploy without explicit project-owner approval.

## Practical readiness standard
A skill is not practically verified because it has been read. Require a runnable example, successful build/execution, relevant tests, version notes and an explicit record of what could not be tested.
