---
name: browser-playcanvas
description: Build browser games with the PlayCanvas Engine and choose appropriately between its code-first and editor-centered workflows.
status: version-referenced; no local PlayCanvas sample verified
engine: PlayCanvas Engine 2.25.0 reference snapshot
---

# PlayCanvas Browser Game Engineering

## Positioning
PlayCanvas is an open-source browser 3D engine with a code-first npm package and a browser-based Editor workflow. It supports WebGL 2 and WebGPU. It is a strong alternative when its editor, collaboration, asset workflow, and browser-first runtime match the project.

Decide whether the project uses:
- the PlayCanvas Editor and its project/asset pipeline;
- a code-first app built from the npm package;
- a hybrid workflow with a clear source-of-truth policy.

Do not let Editor-managed assets and code-generated entities become competing sources of truth.

## Version snapshot (2026-12-27)
The npm latest tag observed during review is PlayCanvas Engine **2.25.0**, MIT licensed. npm also lists a newer beta line, which is not the stable release. The official versioning guide explains semantic versions and recommends exact pins or lockfiles for reproducibility. Recheck npm and release notes before upgrades.

Sources:
- https://www.npmjs.com/package/playcanvas
- https://github.com/playcanvas/engine
- https://developer.playcanvas.com/user-manual/engine/versioning/
- https://developer.playcanvas.com/user-manual/engine/supported-browsers/
- https://developer.playcanvas.com/user-manual/graphics/

## Renderer and browser support
The official engine guide describes WebGL 2 as the default and WebGPU as an opt-in device type with fallback to WebGL 2. Its published browser matrix is a vendor-maintained minimum compatibility statement, not a performance guarantee. Validate the actual supported-browser table and build target for the exact release at project kickoff.

## Workflow
1. Choose Editor or code-first ownership before creating assets.
2. Pin the Engine version in npm or the Editor project settings.
3. Define entity/component ownership and lifecycle.
4. Keep gameplay state separate from render entities.
5. Use named actions for keyboard, controller, and touch.
6. Validate glTF assets, material pipelines, texture formats, and compression decoders.
7. Profile on the lowest supported phone; record frame-time percentiles, GPU/CPU load, memory, and thermal behavior.
8. Test production publish/build output and asset paths.

## Failure modes
Watch for engine/editor version mismatch, project settings not matching the npm app, WebGPU availability differences, asset URL/CORS failures, entity lifetime leaks, script order assumptions, and touch interactions overlapping camera gestures.

## Status
This is original PlayCanvas adapter guidance. No PlayCanvas project or runtime/device benchmark is included in this repository change.
