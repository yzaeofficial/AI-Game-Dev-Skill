---
name: browser-engine-selection
description: Select a browser game engine using project requirements, reproducible prototypes, platform support, licensing, and maintenance evidence.
status: original-guidance
scope: browser 2D/3D engines
---

# Browser Engine Selection

## Decision inputs
Record game dimension, visual style, gameplay complexity, physics needs, multiplayer model, editor needs, target browsers/devices, team experience, language constraints, deployment, licensing, and expected maintenance.

## Candidate set
- **Babylon.js:** integrated browser 3D engine; TypeScript/JavaScript; scene, materials, loaders, WebGL/WebGPU and physics integrations.
- **Three.js:** rendering library with broad ecosystem and high architectural freedom; expect to assemble more gameplay/editor/physics systems.
- **PlayCanvas:** browser 3D engine with editor-centric workflow; evaluate collaboration and asset pipeline needs.
- **Phaser:** strong 2D browser-game option; do not choose 3D merely because it is available.
- **Unity Web / Godot Web:** consider when existing project investment or editor workflow outweighs web payload, browser integration, and mobile-browser constraints. Verify current export support and licensing for the exact release.

## Scoring
Score each viable candidate from 1–5 against weighted project criteria. Suggested weights: platform reliability 25%, implementation fit 20%, mobile performance 20%, workflow/team fit 15%, ecosystem/debugging 10%, licensing/operations 10%. Explain every score with evidence; do not treat the score as a benchmark.

## Prototype rule
Before committing, implement the same thin slice in the top two candidates when uncertainty is material:
- scene boot and resize;
- representative asset/material;
- camera and input;
- one gameplay interaction;
- physics/collision if required;
- production build and target-device smoke test.

Measure cold load, decoded asset memory, frame-time distribution, draw calls, GPU/CPU bottlenecks, and thermal behavior on the actual minimum device. Do not extrapolate desktop FPS to mobile.

## Babylon.js version policy (reviewed 2026-12-27)
The official Babylon.js release page lists **9.40.0** as the latest stable release observed on this review date (released 2026-12-14). The matching `@babylonjs/core` and `@babylonjs/loaders` packages report 9.40.0 and Apache-2.0. Pin matching package versions and commit the lockfile. Havok is separately versioned: `@babylonjs/havok` 1.3.14, MIT, was the npm latest tag observed in this review. Recheck before starting a new project; these values are a dated snapshot, not a permanent recommendation.

Official sources:
- https://github.com/BabylonJS/Babylon.js/releases
- https://www.npmjs.com/package/@babylonjs/core
- https://www.npmjs.com/package/@babylonjs/loaders
- https://www.npmjs.com/package/@babylonjs/havok
- https://doc.babylonjs.com/setup/frameworkPackages/frameworkVers/

## Decision record
Write the chosen engine, version, rejected alternatives, evidence, assumptions, known risks, and a revisit trigger. Revisit only when requirements or measured evidence change.
