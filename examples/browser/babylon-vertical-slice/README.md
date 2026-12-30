# Babylon.js Browser Vertical Slice

A deliberately small, source-only third-person exploration sample. The player collects three luminous fragments in a compact courtyard. It demonstrates a Babylon.js 9.40.0 application shell, Physics V2/Havok capsule movement, PBR materials, a follow/orbit camera, keyboard input, touch joystick, jump action, and a production build.

## Version and license snapshot (reviewed 2026-12-27)

| Package | Version | License |
|---|---:|---|
| `@babylonjs/core` | 9.40.0 | Apache-2.0 |
| `@babylonjs/havok` | 1.3.14 | MIT |
| `vite` | 6.3.6 | MIT |
| `@playwright/test` | 1.66.1 | Apache-2.0 |

Babylon 9.40.0 is the latest stable release observed on the official release page for this review date (released 2026-12-14). Havok is independently versioned. Recheck all package versions before upgrading.

## Run

Requires Node.js 20+ and npm.

```sh
npm ci
npm test
npm run build
npm run report:bundle
npx playwright install chromium
npm run test:e2e
npm run dev
```

Open the Vite URL in a browser. Desktop: WASD/arrow keys to move, Space to jump, drag to orbit. Touch: use the left joystick and the Jump button; drag the scene to orbit.

## Scope and limitations

- Procedural primitive blockout geometry only; no finished realistic character/environment art, third-party art assets, or asset-license assumptions.
- WebGL renderer path only. WebGPU is documented as an optional future experiment, not enabled here.
- Havok WASM requires WebAssembly SIMD. Babylon's documentation states that iOS versions earlier than 16.4 do not support the required SIMD feature; later versions still require actual browser/device validation.
- No save system, audio, networking, combat, or production deployment.
- Playwright E2E tests run in desktop Chromium and Pixel 7 mobile emulation. Emulation is not a physical Android device test and does not validate iOS Safari.
- The exact dependency graph is pinned in `package-lock.json`; CI verifies it with `npm ci`.

## Verification status

- Source/API review against Babylon's official 9.40.0-era documentation: **REVIEWED**.
- `npm ci --no-audit --no-fund`: **PASS** in GitHub Actions.
- `npm test`: **PASS** (4 Node tests) in GitHub Actions.
- `npm run build`: **PASS** in GitHub Actions.
- TypeScript typecheck: **NOT CONFIGURED** (the sample is JavaScript).
- Build output baseline: 50 JavaScript assets totaling approximately **2.40 MB (592 KB gzip)** plus a **2.09 MB (664 KB gzip)** Havok WASM binary. The deferred game entry is about **1.61 MB (409 KB gzip)**; the landing entry is about **0.20 KB** and the landing HTML is about **1.08 KB (0.58 KB gzip)**. Vite still warns that the game entry exceeds 500 KB. These are baseline measurements, not a claim that the sample is mobile-payload optimized.
- `npm run report:bundle`: **NEW** deterministic report of raw, gzip, and Brotli sizes for generated JS, WASM, CSS, and HTML assets, plus the ten largest JavaScript assets. Gzip/Brotli values are offline compression estimates, not measured CDN transfer sizes. CI runs this report after each production build.
- `npm run test:e2e`: **PASS** (2 Playwright tests against the Vite production preview) in [run #52467024435](https://github.com/yzaeofficial/AI-Game-Dev-Skill/actions/runs/52467024435). Desktop Chromium verifies keyboard movement; Pixel 7 mobile emulation verifies joystick movement. Both verify lazy page loading, Havok WASM MIME type, WebGL context, rendered frames, and no uncaught page errors. Screenshots are retained as CI artifacts.
- Physical Android Chrome / iOS Safari: **NOT RUN**.

The sample uses separate landing and game HTML entries. The landing entry does not import Babylon or Havok; clicking Start Game navigates to the game entry, which loads the runtime. Avoid manually partitioning Babylon's internal modules into arbitrary Rollup chunks: cyclic module dependencies can produce temporal-dead-zone initialization errors. CI runs unit tests, builds the production artifact, serves it with `vite preview`, then runs desktop and mobile-emulated Chromium smoke tests and retains gameplay screenshots. Physical-device tests remain outstanding.

## Official references

- https://github.com/BabylonJS/Babylon.js/releases
- https://www.npmjs.com/package/@babylonjs/core
- https://www.npmjs.com/package/@babylonjs/havok
- https://doc.babylonjs.com/features/featuresDeepDive/physics/characterController
- https://doc.babylonjs.com/features/featuresDeepDive/physics/havokPlugin/
- https://github.com/BabylonJS/Babylon-Lite/blob/master/playground/examples/havok-physics.ts
- https://doc.babylonjs.com/features/featuresDeepDive/materials/using/introToPBR
- https://doc.babylonjs.com/features/featuresDeepDive/materials/using/HDREnvironment/
