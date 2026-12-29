---
name: browser-qa-release
description: Verify, debug, package, deploy, and release browser games with reproducible tests and honest evidence.
status: original-guidance
scope: browser game CI/CD and release
---

# Browser QA and Release

## Test pyramid
1. Pure deterministic gameplay rules and serialization tests.
2. Engine-adapter tests with controlled inputs/time.
3. Browser integration tests for boot, input, resize, assets, and errors.
4. End-to-end player-loop tests.
5. Physical-device compatibility/performance tests.
6. Production smoke test against the exact deployed revision.

## Required gates
- clean install from lockfile;
- lint/typecheck;
- unit/integration tests;
- optimized production build;
- browser smoke test against production output;
- no uncaught exceptions or failed required asset requests;
- keyboard/touch paths and lifecycle interruptions;
- save/load and recovery when persistence exists;
- performance and memory measurements on minimum device;
- deployment revision verification.

## Debugging
Use the repository's [evidence-driven debugging skill](../debugging/SKILL.md). Reproduce first, preserve logs, identify the earliest divergent state, test one hypothesis at a time, implement the smallest root-cause fix, and add a regression test. A build passing is not proof that gameplay works.

## Automation
Use a pinned browser automation version and retain traces, screenshots, console logs, and network failures. Avoid brittle selectors and arbitrary sleeps. Use semantic roles and deterministic fixtures. Test mobile layout and touch separately from desktop mouse emulation. The Babylon reference workflow uses Playwright against the production preview, with desktop keyboard movement and Pixel 7 emulated joystick movement; emulation is not a substitute for physical Android Chrome or iOS Safari testing.

## Release
Build once from a known commit. Deploy that artifact. Verify health, content type, asset paths, caching, runtime boot, core player loop, and the served commit identifier. If deployment cannot expose a revision identifier, record the immutable deployment URL and commit mapping.

## Status vocabulary
- **PASS:** command/test ran and acceptance criteria passed.
- **FAIL:** test ran and failed.
- **BLOCKED:** required environment/permission was unavailable.
- **NOT RUN:** test was not attempted.
- **UNVERIFIED:** evidence is insufficient to support a pass claim.

## Report
List exact commit, changed files, commands, exit codes, test counts, browser/device matrix, artifacts, deployment URL/revision, open defects, and blocked checks. Do not call a project finished while any required release gate is failed or unverified.
