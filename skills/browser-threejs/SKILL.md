---
name: browser-threejs
description: Build and maintain browser 3D games with Three.js while explicitly owning the application, physics, input, asset, and lifecycle systems around the renderer.
status: version-referenced; no local Three.js sample verified
engine: Three.js 0.188.0 reference snapshot
---

# Three.js Browser Game Engineering

## Positioning
Three.js is a rendering library with broad ecosystem support and high architectural freedom. It is not a complete game-production framework. A project must deliberately choose or implement scene lifecycle, gameplay architecture, physics, character control, input abstraction, UI, asset management, audio, persistence, and debugging.

Choose it when custom rendering or an existing Three.js codebase justifies that assembly work. Do not select it only because it is popular.

## Version snapshot (2026-12-27)
The npm latest tag observed during review is Three.js **0.188.0**, MIT licensed. The package page reports the release as published four days before this review. Pin the exact package version and lockfile; recheck npm and official release notes before new work.

Sources:
- https://www.npmjs.com/package/three
- https://threejs.org/
- https://threejs.org/docs/pages/WebGLRenderer
- https://threejs.org/manual/pages/webgpurenderer

## Renderer policy
- `WebGLRenderer` requires WebGL 2; WebGL 1 support was removed in r163.
- `WebGPURenderer` is the modern renderer and can fall back to a WebGL 2 backend when WebGPU is unavailable, subject to the exact release and feature constraints.
- Select the renderer before building renderer-specific materials and render pipelines.
- Test shader/material compatibility, device loss, fallback behavior, and output color management in the pinned version.

## Minimum project systems
Keep explicit modules for:
- engine/renderer initialization and disposal;
- scene and asset lifecycle;
- input actions and pointer ownership;
- physics and character movement;
- camera behavior;
- gameplay state and deterministic rules;
- UI/audio/persistence;
- profiling and diagnostics.

Use a maintained physics integration appropriate to the project, and verify the exact library/API compatibility with the selected Three.js release. Do not imply Three.js itself supplies a full rigid-body simulation or game controller.

## Assets and rendering
Use glTF 2.0/GLB through the matching loader. Record decoder/transcoder versions for Draco, meshopt, and KTX2. Keep texture color spaces and PBR values correct. Measure draw calls, geometry, texture memory, frame-time percentiles, and load/decode time on the target phone.

## Debugging and verification
Check renderer initialization, context loss, shader compile errors, camera transforms, material/texture color space, asset requests, resource disposal, and render-loop ownership. Run a production build and browser smoke test. Physical mobile tests remain required for GPU, memory, thermal, and lifecycle acceptance.

## Status
This is original engine-adapter guidance cross-checked against official Three.js sources. No Three.js reference game or device benchmark is included in this repository change.
