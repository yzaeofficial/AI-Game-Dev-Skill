---
name: browser-game-director
description: Route a short browser-game brief into a scoped, buildable, testable plan and coordinate specialist skills through release.
status: original-guidance
scope: browser 2D/3D; Babylon.js-first reference workflow
---

# Browser Game Director

## Trigger
Use when a user asks to create, extend, debug, or ship a browser game, especially when the brief is incomplete or multiple disciplines are involved.

## Non-negotiable operating loop
1. **Inspect first.** Identify repository, branch, working-tree changes, package manager, lockfile, framework/engine, current versions, assets, tests, deployment target, and existing architecture. Preserve user work.
2. **Extract the brief.** Separate confirmed requirements, constraints, preferences, assumptions, and open decisions. Ask only for decisions that materially affect scope or safety.
3. **Select a feasible slice.** Define one player-facing loop that can be built and verified end-to-end. Prefer a small playable experience over a broad set of disconnected systems.
4. **Route specialist work.** Use engine-selection, foundation, rendering, physics/character, asset-pipeline, mobile-budget, QA/release, and multiplayer skills only when their triggers apply.
5. **Pin the stack.** Record exact runtime, package, browser, and tool versions. Consult version-matched official docs and changelogs before using APIs.
6. **Implement incrementally.** Keep engine integration behind narrow modules. Avoid duplicate systems, unnecessary dependencies, speculative refactors, and unpinned CDNs.
7. **Verify each boundary.** Run unit checks, typecheck, production build, browser smoke tests, gameplay tests, and target-device tests as available. Capture evidence.
8. **Release deliberately.** Build a clean production artifact, inspect deployment output, run production smoke tests, and confirm the served revision. Never equate a successful deploy command with a verified release.

## Brief-to-plan output
Produce:
- one-sentence game pitch and target audience;
- core player loop and win/stop condition;
- target browsers/devices and input modes;
- engine/runtime and version rationale;
- scene/system boundaries and data ownership;
- art/audio/asset requirements with provenance;
- performance budget hypotheses to measure;
- milestones, risks, tests, and acceptance criteria;
- explicit out-of-scope items.

## Babylon.js default
For browser-first 3D when the user has not selected an engine, evaluate Babylon.js first because it provides an integrated scene graph, camera/input systems, glTF pipeline, PBR materials, WebGL/WebGPU backends, and a maintained physics integration. This is a default to validate, not a universal rule. Compare Three.js when custom rendering/composition is the priority, PlayCanvas when its editor/team workflow is valuable, and 2D engines when the concept does not justify 3D.

## Hard boundaries
- Never claim an engine/API/version is current without checking official release sources.
- Never mark an example or skill verified because documentation exists or code looks plausible.
- Do not invent assets, licenses, benchmarks, browser support, or test results.
- Ask before destructive changes, paid services, production deployment, or major scope changes.
- If hardware/browser access is unavailable, mark that gate BLOCKED and state the exact evidence still needed.

## Handoff format
Report changed files, exact commands and results, runtime/device/browser tested, known defects, blocked checks, and next smallest step. Use **PASS**, **FAIL**, **BLOCKED**, or **NOT RUN** for gates.
