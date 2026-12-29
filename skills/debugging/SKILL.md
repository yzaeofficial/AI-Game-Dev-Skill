---
name: game-debugging
description: Evidence-driven debugging for game projects, browser games, JavaScript/TypeScript, Three.js, WebGL/WebGPU, engine tooling, tests, and performance defects.
version: 1.0.0
scope: cross-engine; browser and game-runtime focused
---

# Game Debugging

## Mission

Find and verify the root cause of a defect. Do not guess, randomly edit, suppress errors, or declare a fix based only on a plausible explanation.

**Core rule: no fix before investigation.** A successful build alone does not prove a gameplay bug is fixed.

Use this skill for crashes, blank screens, incorrect gameplay, input problems, physics/collision defects, asset failures, visual artifacts, test failures, performance drops, memory growth, build failures, and intermittent behavior.

## Required debugging loop

1. **Capture the symptom.** Record expected vs actual behavior, exact reproduction steps, environment, engine/framework versions, browser/device, logs, and when it started.
2. **Reproduce.** Run the same steps. Prefer an automated test or minimal script that fails on the exact symptom. If it cannot be reproduced, collect telemetry and narrow the conditions; do not invent a root cause.
3. **Preserve evidence.** Read complete errors and stack traces. Record timestamps, console output, network failures, screenshots/video, relevant state, and recent diffs. Do not overwrite useful logs.
4. **Localize.** Identify the first boundary where actual data/state diverges from expected data/state. Trace inputs and state forward and backward across the call chain.
5. **Form falsifiable hypotheses.** List plausible causes, rank by evidence and cheapest discriminating test. For each, state what observation would confirm or reject it.
6. **Run one discriminating test.** Change one variable at a time. Prefer breakpoints, watch expressions, test assertions, traces, and minimal probes over speculative edits.
7. **Fix the root cause.** Make the smallest scoped change at the source of the defect. Do not bundle refactors or unrelated improvements.
8. **Add a regression check.** Convert the reproducer into a test when practical. Ensure the test fails before the fix and passes after it.
9. **Verify broadly enough.** Run the focused test, relevant suite, typecheck/build, and the affected runtime flow. Check for new console errors, asset/network failures, and adjacent regressions.
10. **Report honestly.** State root cause, evidence, change, exact commands/tests and results, environment, and what could not be tested.

## Investigation rules

- Read the whole error message, stack trace, and nearby source before changing code.
- Inspect the working tree and recent changes first. Do not discard user changes.
- Check dependency versions and official documentation for the installed version; do not assume APIs from memory.
- Trace the bad value to its origin. A stack-trace location may be where a defect surfaces, not where it begins.
- Compare broken behavior with the nearest working path.
- Minimize the reproduction one input, step, dependency, or condition at a time.
- For multi-layer systems, inspect each boundary: event/input → state → simulation → collision/rules → presentation → render/audio/UI.
- For nondeterministic bugs, record seeds, timestamps, frame numbers, inputs, device/browser, and build revision. Repeat enough to estimate frequency; isolate timing and shared state.
- If evidence is insufficient, say what is unknown and request the smallest missing artifact (error text, source file, reproduction steps, screenshot, trace, or environment detail).
- Never hide an error by swallowing exceptions, disabling assertions, muting console output, or weakening a test unless that behavior is explicitly intended and separately verified.
- Do not claim "fixed" unless the original failure is reproduced and the regression check passes. If the bug cannot be reproduced, report the result as unverified.

## Hypothesis worksheet

For each issue, maintain a short table:

| Hypothesis | Evidence for | Evidence against | Cheapest test | Result |
|---|---|---|---|---|
| Specific cause, not a vague guess | Observed facts | Contradicting facts | One probe | Confirmed / rejected / unknown |

Avoid listing guesses as facts. Prefer 2–4 useful hypotheses over a long unranked list.

## Runtime-specific playbooks

### Browser / JavaScript / TypeScript

- Start with browser console errors and warnings; preserve the full stack and source-mapped location.
- Use DevTools Sources: breakpoints, conditional breakpoints, pause on exceptions, call stack, scope/watch values, and async stack traces.
- Inspect Network for failed requests, status codes, MIME/CORS errors, cache behavior, and incorrect asset paths.
- Inspect Elements/computed styles for overlays, canvas sizing, pointer-events, and layout issues.
- Check source maps and the exact built bundle when a failure appears only in production.
- Compare clean reload, cache-disabled reload, and production preview when appropriate.
- For async defects, inspect promise rejection paths, event ordering, cancellation, stale closures, and object lifetime.

### Three.js / WebGL / WebGPU

- First classify the failure: no canvas, canvas but blank, scene visible but wrong, frame stalls, or visual artifact.
- Verify renderer initialization, canvas attachment and dimensions, camera aspect/projection, camera transform, scene membership, clipping planes, and render-loop execution.
- Check WebGL context creation/loss and browser GPU/driver errors. For WebGPU, inspect adapter/device acquisition, validation errors, uncaptured errors, and device-loss handling.
- Verify shader compile/link diagnostics, material compatibility with renderer backend, texture color space, UVs, normals, transparency, depth state, and render order.
- Inspect asset load promises and loader errors; verify actual response paths, file formats, CORS, and decoded asset contents.
- Inspect object transforms and coordinate spaces before modifying geometry or camera.
- Use `renderer.info` to inspect draw calls, triangles, geometries, and textures; interpret counters according to the installed Three.js revision and render-pass setup.
- Use browser GPU tooling or a frame capture tool when draw-call/state behavior is unclear. Do not infer GPU bottlenecks from FPS alone.
- Check resource disposal and ownership for geometries, materials, textures, render targets, skeletons, mixers, controls, listeners, and workers.
- Never mix WebGL-only and WebGPU-only APIs. Confirm exact installed Three.js version and consult version-matched docs.

### Babylon.js / WebGL / WebGPU

- Record the exact `@babylonjs/core`, loaders, physics plugin, and WASM package versions.
- Classify startup failures: canvas absent, engine creation failure, adapter/context failure, scene not ready, asset import failure, or render loop not running.
- Inspect Babylon console diagnostics, engine capabilities, active camera, scene readiness, shader compilation, and failed network requests.
- For WebGPU, inspect asynchronous engine initialization, adapter/device acquisition, validation errors, device loss, and fallback behavior. Do not assume an existing scene can switch render backends after resource creation.
- For glTF, verify loader registration, file URL, MIME/CORS, decoder/transcoder configuration, imported root transforms, materials, skeletons, animation groups, and disposal.
- For Physics V2/Havok, record plugin initialization, WASM fetch/compile errors, SIMD availability, body/shape types, collision filters, timestep, and controller support/velocity state.
- If `PhysicsShape` throws `No Physics Engine available` in a deep-import build, verify that `@babylonjs/core/Physics/joinedPhysicsEngineComponent` and `@babylonjs/core/Physics/v2/physicsEngineComponent` are registered before creating bodies.
- If Havok reports an invalid WASM magic word or an HTML MIME type, inspect the `.wasm` network response. A 200 response can still be the SPA HTML fallback. With Vite, import `@babylonjs/havok/lib/esm/HavokPhysics.wasm?url` and pass the resulting URL through Havok's `locateFile` option.
- Keep a minimal scene that separates renderer, asset, physics, and input failures. Do not change several layers at once.

### Game simulation / gameplay

- Record the exact input sequence, frame/tick, state before and after, random seed, and relevant entity transforms.
- Separate device input from gameplay intent; inspect the mapping boundary.
- Check update order: input sampling, simulation, collision/physics, game rules/events, animation, camera, UI/audio, render.
- Check delta-time units, variable vs fixed timestep, accumulator behavior, pause/resume, frame-rate dependence, and large-delta handling.
- Inspect collision layers/masks, collider dimensions, coordinate spaces, tunneling, overlap resolution, and physics/render transform synchronization.
- Check state transitions, stale references, duplicate event subscriptions, race conditions, and entity lifecycle.
- Reproduce softlocks with a deterministic state snapshot and scripted input sequence where possible.

### Assets / loading / audio

- Verify file exists, URL/path casing, response status, content type, decoding, import settings, scale, orientation, and dependencies.
- Distinguish load-start, progress, success, parse failure, and runtime-use errors.
- Check audio gesture restrictions, suspended context state, missing buffers, voice lifecycle, and mute/pause routing.
- Check disposal and duplicate asset ownership before treating memory growth as a leak.

### Performance / memory

- Establish a baseline on the actual target device and representative gameplay state.
- Measure frame time (CPU and GPU where available), not just average FPS. Inspect long frames and percentiles.
- Profile before optimizing. Identify scripting, rendering, physics, asset decode, garbage collection, or network as the bottleneck.
- Compare controlled A/B runs with one change at a time and repeat measurements.
- Inspect draw calls, triangles, shader/material switches, overdraw, texture memory, allocations, garbage collection, and active object counts.
- For leaks, take comparable memory snapshots over repeated create/play/exit cycles; inspect retained objects and ownership paths.
- Do not optimize by lowering quality blindly. Record visual/gameplay tradeoffs and test on target hardware.

### Automated tests / CI / build

- Run the smallest failing test first, then the relevant suite.
- Inspect test logs, artifacts, environment variables, browser version, test retries, and flaky-test history.
- Use traces/screenshots/DOM snapshots for browser tests; use deterministic seeds and controlled clocks for simulation tests.
- Separate test-runner failures from application failures.
- Reproduce CI-only issues in a matching environment before changing application code.
- Validate the clean production build and preview, not only the development server.

## Tools and evidence to prefer

- Repository inspection: file search, diff, recent commits, dependency lockfile, config.
- Runtime: debugger breakpoints, watch expressions, exception pause, structured logs.
- Browser: DevTools Console, Sources, Network, Performance, Memory, Rendering, Application.
- Automated browser: Playwright UI/Inspector and Trace Viewer; retain traces for failures.
- Node.js: inspector/debugger and source maps.
- Three.js: renderer diagnostics, browser WebGL/WebGPU diagnostics, frame capture, target-device profiling.
- Tests: focused unit/integration/E2E regression checks, deterministic fixtures, seeded randomness.
- Build: lint/typecheck/build, clean install, production preview, platform-specific smoke tests.

Tool availability varies by environment. If a tool is unavailable, use the strongest available alternative and clearly state the limitation. Never claim to have used a debugger, browser, profiler, or device that was not actually available.

## Escalation and stop conditions

- If the same defect survives two evidence-based fixes, stop and revisit the hypotheses and reproduction.
- If three distinct fixes fail, or each fix exposes new coupled failures, discuss architectural causes before another attempt.
- If the issue cannot be reproduced, do not make speculative edits merely to appear productive.
- If the needed environment/device/GPU is unavailable, separate static analysis from runtime verification.
- Ask before destructive actions, data resets, broad refactors, dependency upgrades, paid services, or production deployment.

## Definition of done

A bug is verified only when:
- The original symptom has a reliable reproduction or a clearly documented substitute.
- Evidence supports the stated root cause.
- The minimal fix is implemented.
- A regression check catches the original defect.
- Focused tests and relevant build/runtime checks pass.
- No new relevant errors or regressions are observed.
- Unavailable checks and residual risks are explicitly reported.


- If a production-only Babylon build throws `Cannot access '<binding>' before initialization` after adding Rollup `manualChunks`, inspect generated chunk cycles and module evaluation order. Arbitrary folder-based splitting of Babylon internals can create temporal-dead-zone errors; compare with default Rollup chunking and preserve app-level lazy boundaries instead.