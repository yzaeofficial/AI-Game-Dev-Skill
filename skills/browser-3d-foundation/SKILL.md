---
name: browser-3d-foundation
description: Establish a maintainable Babylon.js browser game foundation with a pinned toolchain, scene lifecycle, input abstraction, asset loading, and production build.
status: version-referenced; runtime example not yet verified
engine: Babylon.js 9.40.0 reference
---

# Browser 3D Foundation (Babylon.js)

## Version baseline
Reference implementation pins `@babylonjs/core` to 9.40.0 and `@babylonjs/havok` independently. Babylon.js core is Apache-2.0; Havok is MIT. Add `@babylonjs/loaders` only when importing glTF/GLB. Use ES modules and local npm dependencies; do not use Babylon's learning CDN as a production dependency. Recheck release tags before upgrading.

## Repository setup
1. Inspect the existing app and keep its framework/build system if sound.
2. Pin Node and package manager versions where CI/deployment needs reproducibility.
3. Install only required packages; keep core and loaders on the same Babylon.js release when both are used.
4. Commit the lockfile. Use deterministic install in CI.
5. Keep engine boot, scene creation, input, gameplay state, assets, and UI in separate modules.

## Modular physics registration

When importing Babylon modules by deep path instead of the package root, explicitly register the scene and Physics V2 components before creating physics bodies:

```js
import "@babylonjs/core/Physics/joinedPhysicsEngineComponent";
import "@babylonjs/core/Physics/v2/physicsEngineComponent";
```

For Vite, import the Havok binary as a URL and pass it to the Emscripten module factory so the production build serves the actual binary rather than resolving a relative URL to the SPA HTML fallback:

```js
import HavokPhysics from "@babylonjs/havok";
import havokWasmUrl from "@babylonjs/havok/lib/esm/HavokPhysics.wasm?url";
const havok = await HavokPhysics({ locateFile: () => havokWasmUrl });
```

Keep simulation update and rendering explicit in the frame loop:

```js
engine.runRenderLoop(() => {
  game.update(engine.getDeltaTime());
  scene.render();
});
```

## Runtime lifecycle
- Create the engine only after the canvas exists.
- Create one scene owner and dispose it on teardown.
- Handle resize and device-pixel-ratio changes deliberately; cap render scale on low-end hardware.
- Stop or suspend nonessential simulation when hidden; clear held input on blur, visibility change, and pointer cancellation.
- Catch initialization and asset-load failures and present actionable UI, not a permanently blank canvas.
- Do not create duplicate render loops or event listeners during restart.

## Renderer policy
Use WebGL as the compatibility baseline. Babylon.js supports WebGPU as a separate backend; initialize it asynchronously and only choose it after capability checks and real-device validation. Do not assume a WebGPU device exists because the API name is present. Keep a tested WebGL path where broad browser coverage is required.

Official WebGPU initialization and compatibility guidance:
https://doc.babylonjs.com/setup/support/webGPU
https://doc.babylonjs.com/setup/support/webGL2/

## Asset loading
Use `@babylonjs/loaders` for glTF/GLB and import the glTF loader plugin. Resolve paths from a controlled asset manifest. Validate response status, MIME type, dependencies, transforms, and load errors. Do not rely on cross-origin sample assets in a production build.

## Input abstraction
Map keyboard, mouse, touch, and gamepad events to named gameplay actions. Gameplay code consumes action state, not DOM events. Handle multiple pointers, pointer capture/cancel, focus loss, and orientation/viewport changes. Keep touch controls accessible and prevent UI gestures from leaking into gameplay.

## Architecture
Keep engine-specific objects at the presentation/runtime boundary. Prefer plain data for game state and deterministic update functions for rules. Define ownership for physics, transforms, animation, camera, audio, persistence, and UI. Avoid parallel controllers or duplicate sources of truth.

## Verification
- clean dependency install from lockfile;
- typecheck and production build;
- boot with WebGL on a real supported browser;
- renderer resize and orientation changes;
- input action mapping and pointer cancellation;
- asset load success and intentional failure path;
- repeated start/stop without leaked listeners or render loops;
- production artifact served from its actual deployment path.

## Status
This guidance is reviewed against official Babylon.js documentation. The reference example's unit tests, production build, and desktop/mobile-emulated Chromium smoke tests pass in CI against the production preview. Physical Android Chrome and iOS Safari testing remain **NOT RUN**.
