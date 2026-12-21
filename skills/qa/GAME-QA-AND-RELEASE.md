---
name: game-qa-release
description: Build repeatable game QA, automated smoke tests, platform export checks, playtest reporting, and release readiness gates.
status: research-backed
engines: engine-neutral; automation and export commands are engine-specific
---

# Game QA and Release

## Test layers
- Pure logic tests: rules, calculations, state transitions, serialization, deterministic generation.
- Integration tests: scenes, assets, input, audio routing, save/load, and system boundaries.
- Runtime smoke tests: launch, start, play the core loop, pause/resume, restart, and exit.
- Platform tests: clean exports, device input, aspect ratios, permissions, storage, and lifecycle.
- Human playtests: comprehension, usability, difficulty, pacing, and game feel.

## Workflow
1. Convert requirements into observable acceptance criteria before implementation.
2. Preserve a known-good build and record engine/tool versions.
3. Automate deterministic tests and headless checks where the engine supports them.
4. Keep test scenes and fixtures isolated from production content.
5. Test clean builds from a fresh checkout or clean workspace, not only an already-imported editor project.
6. Verify critical flows on the actual target platform and device class.
7. Capture logs, screenshots/video when useful, build artifacts, and exact reproduction steps.
8. Classify issues by severity and reproducibility. Do not hide failures behind broad retries or disabled tests.
9. Gate releases on successful builds, core-flow tests, platform checks, asset/license checks, and documented known issues.
10. Keep preview deployments separate from production releases and require explicit approval for production publishing.

## Minimum smoke suite
Launch → reach title/menu → start a session → exercise the primary loop → pause/resume → save/load if supported → restart → exit. Add network, account, or purchase flows only when the game actually includes them.

## Verification report
Record commit, engine version, platform, build configuration, test commands, pass/fail counts, device, and untested areas. A successful compile alone is not release verification.

## References
- https://docs.godotengine.org/en/stable/tutorials/scripting/gdunit4/
- https://docs.unity3d.com/Manual/testing-editortestsrunner.html
- https://dev.epicgames.com/documentation/en-us/unreal-engine/automation-test-framework-in-unreal-engine
