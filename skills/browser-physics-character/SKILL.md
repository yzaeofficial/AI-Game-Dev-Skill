---
name: browser-physics-character
description: Implement stable character movement, collision, gravity, camera-relative controls, and physics integration in Babylon.js browser games.
status: version-referenced; runtime validation pending
engine: Babylon.js Physics V2 / Havok reference
---

# Browser Physics and Character Control

## Select the right simulation
Use physics only where the game needs it. Separate authoritative gameplay state from render transforms. Use a fixed or bounded simulation timestep, clamp large frame deltas, and define pause/resume behavior. Never scale physics impulses directly by an unbounded render delta.

## Babylon.js Physics V2
Babylon's current documentation recommends Physics V2 over the legacy V1 architecture. Its documented built-in modern physics integration is Havok. Do not start new code with legacy Cannon/Ammo/Oimo V1 plugin examples unless maintaining a legacy project.

Sources:
- https://doc.babylonjs.com/features/featuresDeepDive/physics
- https://doc.babylonjs.com/features/featuresDeepDive/physics/v2/
- https://doc.babylonjs.com/features/featuresDeepDive/physics/havokPlugin/

## Havok constraints
The web Havok runtime is WASM and is distributed as `@babylonjs/havok` (MIT). The official Babylon documentation states it requires WebAssembly SIMD and is unsupported on iOS versions earlier than 16.4. This is a minimum documented limitation, not a guarantee of performance or support on every later iOS/browser/device combination. Keep a tested fallback or declare those devices unsupported.

## Character controller
Babylon documents `PhysicsCharacterController` for capsule-based character movement. Its documented loop is:
1. query support with `checkSupport(dt, down)`;
2. compute desired velocity from input and movement state;
3. call `setVelocity`;
4. integrate with gravity;
5. read `getPosition()` and synchronize the visual character.
Use the current version's typed API and examples; do not copy legacy impostor-based controller code.

Source: https://doc.babylonjs.com/features/featuresDeepDive/physics/characterController

## Movement rules
- Convert input into camera-relative horizontal forward/right vectors.
- Normalize diagonal movement.
- Separate horizontal intent, vertical velocity, jump state, and grounded state.
- Make jump edge-triggered; prevent repeated jump while held.
- Keep visual facing/animation synchronized without making the mesh the collision authority.
- Handle slopes, steps, moving platforms, triggers, and collision filters explicitly.

## Debugging
Record timestep, support state, desired/current velocity, controller position, collider dimensions, collision groups, and input vector. Reproduce tunneling, jitter, falling-through, sticky walls, and incorrect camera-relative movement with a minimal scene before changing tuning values.

## Acceptance
Test grounded/airborne transitions, jump edges, slopes, walls, moving platforms if present, frame-rate variation, pause/resume, pointer cancel, and low/high load. Record exact browser/device and engine/Havok versions. If not run in a real browser, mark runtime checks NOT RUN.
