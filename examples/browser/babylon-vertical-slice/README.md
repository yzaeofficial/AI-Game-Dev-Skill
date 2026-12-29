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
npx playwright install chromium
npm run test:e2e
npm run dev
```

Open the Vite URL in a browser. Desktop: WASD/arrow keys to move, Space to jump, drag to orbit. Touch: use the left joystick and the Jump button; drag the scene to orbit.

## Scope and limitations

- Procedural primitive geometry only; no third-party art assets or asset-license assumptions.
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
- Bundle warning: Vite reported a main JavaScript chunk of approximately **1.64 MB (417.42 KB gzip)**. This is a known optimization task; do not treat this sample as mobile-payload optimized.
- Playwright desktop Chromium and Pixel 7 emulation: **PENDING latest CI run**.
- Physical Android Chrome / iOS Safari: **NOT RUN**.

The sample defers Babylon/Havok imports until the user selects Start Game. The Vite build splits Babylon subsystems into cacheable chunks; the initial entry and the full deferred runtime must be measured separately. CI now includes browser automation, but browser tests are only considered verified after the corresponding Actions run passes.

## Official references

- https://github.com/BabylonJS/Babylon.js/releases
- https://www.npmjs.com/package/@babylonjs/core
- https://www.npmjs.com/package/@babylonjs/loaders
- https://www.npmjs.com/package/@babylonjs/havok
- https://doc.babylonjs.com/features/featuresDeepDive/physics/characterController
- https://doc.babylonjs.com/features/featuresDeepDive/physics/havokPlugin/
- https://doc.babylonjs.com/features/featuresDeepDive/materials/using/introToPBR
- https://doc.babylonjs.com/features/featuresDeepDive/materials/using/HDREnvironment/
