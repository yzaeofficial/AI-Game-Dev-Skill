---
name: browser-engine-portfolio
description: Evaluate browser 2D and web-export game engines beyond Babylon.js, including Three.js, PlayCanvas, Phaser, Unity Web, and Godot Web.
status: research-guidance; no alternate engine sample verified
scope: engine comparison and migration planning
---

# Browser Engine Portfolio

## Comparison snapshot (2026-12-27)

| Engine | Current evidence observed | Strength | Main cost / caveat |
|---|---|---|---|
| Babylon.js | 9.40.0, Apache-2.0 | Integrated browser 3D, loaders, PBR, WebGL/WebGPU, Physics V2/Havok | Havok WASM SIMD compatibility and mobile performance require validation |
| Three.js | 0.188.0, MIT | Flexible rendering foundation and large ecosystem | Project assembles more gameplay/runtime systems itself |
| PlayCanvas | 2.25.0, MIT | Browser 3D engine with Editor and code-first workflows; WebGL 2/WebGPU | Decide Editor vs code ownership; version Editor and npm runtime consistently |
| Phaser | Version not pinned in this guide | Strong browser 2D game framework | Not a general 3D engine |
| Unity Web | Version not pinned in this guide | Useful when an existing Unity project and asset/toolchain investment justify web export | Build size, memory, browser/mobile support and licensing depend on exact Unity version and project settings |
| Godot Web | Version not pinned in this guide | Useful when an existing Godot project benefits from web export | Web export/runtime constraints and mobile browser support must be checked for exact Godot release |

Version/license sources:
- Babylon.js: https://github.com/BabylonJS/Babylon.js/releases and https://www.npmjs.com/package/@babylonjs/core
- Three.js: https://www.npmjs.com/package/three and https://threejs.org/license/
- PlayCanvas: https://www.npmjs.com/package/playcanvas and https://developer.playcanvas.com/user-manual/engine/versioning/

This table is a dated source snapshot, not a performance ranking. Do not infer browser compatibility from engine marketing language.

## Same-slice comparison
When engine choice remains uncertain, prototype the same representative loop in the top candidates:
- scene boot and responsive canvas;
- one representative environment and material;
- one player controller and camera;
- one interaction/objective;
- asset loading and failure state;
- clean production build;
- physical target-device test.

Record time-to-first-interaction, bundle and asset size, frame-time percentiles, memory, draw calls, input behavior, thermal behavior, and implementation complexity. Do not compare dissimilar scenes or desktop-only FPS.

## Migration contract
Before moving engines, inventory:
- gameplay rules and save data that can remain engine-neutral;
- assets and glTF extensions;
- coordinate conventions and physics dimensions;
- animation skeleton and clip contracts;
- input action names;
- UI/audio dependencies;
- backend/network protocol;
- tests and deployment configuration.

Do not rewrite working gameplay rules merely to match an engine tutorial. Build an adapter around the existing contracts where practical.

## Official starting points
- Babylon.js: https://doc.babylonjs.com/
- Three.js: https://threejs.org/docs/
- PlayCanvas: https://developer.playcanvas.com/
- Phaser: https://docs.phaser.io/
- Unity Web: https://docs.unity3d.com/Manual/webgl.html
- Godot Web: https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html

Check the documentation version selector and exact engine release before implementing version-sensitive APIs.
