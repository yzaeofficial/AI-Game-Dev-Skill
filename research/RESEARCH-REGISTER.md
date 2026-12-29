# Game Project Research Register

This register supports the PC and mobile game project. It separates source discovery, technical verification, market/player research, and hands-on experiments. Entries are leads and reference points, not automatic endorsements.

## 1. Research rules

- Prefer official documentation and release notes for APIs, version support, exports, and platform requirements.
- Record the exact version and platform covered by each source.
- Use community feedback to identify recurring friction, not as unquestioned technical fact.
- Distinguish observed facts, interpretation, and unresolved questions.
- Do not copy game content or third-party skill files without checking the applicable license.
- Mark an engine/platform claim **verified** only after checking official documentation and, when practical, running a build on the target.
- Add an access date when a source is actually reviewed. Do not invent review dates or claim a source has been read when it has only been listed.

## 2. Technical sources

### Engine and framework documentation

| Technology | Official source | Research questions |
|---|---|---|
| Godot | https://docs.godotengine.org/en/stable/ | Stable version, Android/iOS export, renderer support, GDExtension, C# platform limitations, profiling, input, save data |
| Unity | https://docs.unity3d.com/Manual/ | Current supported release, PC/mobile build modules, scripting backend, input, UI scaling, profiler, licensing |
| SDL3 | https://wiki.libsdl.org/SDL3/FrontPage | Platform support, CMake setup, input, audio, GPU/renderer options, native packaging |
| Bevy | https://bevy.org/learn/quick-start/introduction/ | Current release, ECS, rendering, asset pipeline, Android/iOS support, plugin maturity |
| Unreal Engine | https://dev.epicgames.com/documentation/en-us/unreal-engine/ | Hardware requirements, mobile renderer, packaging, C++ build pipeline, profiling, project complexity |
| Three.js | https://threejs.org/docs/ | Browser delivery, WebGL/WebGPU compatibility, scene lifecycle, mobile browser performance |
| Babylon.js | https://doc.babylonjs.com/ | Web 3D engine capabilities, platform compatibility, physics, asset pipeline, debugging |
| PlayCanvas | https://developer.playcanvas.com/ | Editor/runtime workflow, browser/mobile compatibility, build and asset pipeline |
| Phaser | https://docs.phaser.io/ | 2D browser/mobile workflow, input, scaling, physics, packaging |
| PixiJS | https://pixijs.com/ | Rendering capabilities and what gameplay systems must be supplied separately |

### General engineering and platform sources

| Topic | Source | What to verify |
|---|---|---|
| Android game development | https://developer.android.com/games | Current Android tooling, device testing, lifecycle, performance, input |
| Android performance | https://developer.android.com/topic/performance | Frame pacing, memory, startup, thermal and battery constraints |
| Apple game development | https://developer.apple.com/games/ | iOS/iPadOS requirements, signing, distribution, device testing |
| C++ language | https://en.cppreference.com/w/ | Language/library semantics; cross-check compiler and standard support |
| CMake | https://cmake.org/cmake/help/latest/ | Project configuration, generators, toolchain files, testing |
| Rust | https://doc.rust-lang.org/book/ | Language fundamentals and ownership model |
| Playwright | https://playwright.dev/docs/intro | Browser-game smoke tests and trace-based debugging |

## 3. Community AI skill research leads

These repositories are useful for discovering specialist workflows. Inspect each repository's current revision, individual skill files, supported versions, and license before importing anything.

| Repository | Potential value | Review checklist |
|---|---|---|
| https://github.com/gamedev-skills/awesome-gamedev-agent-skills | Multi-engine routing and specialist game-development skills | Router behavior, per-engine version coverage, testing skills, license |
| https://github.com/travisjneuman/.claude | Unity, Unreal, and Godot development references | API age, C++ correctness, engine-version assumptions, license |
| https://github.com/thedivergentai/Game-Dev-Agentic-Skills | Godot debugging, profiling, architecture, and testing | Reproduction quality, headless workflow, profiler accuracy, license |
| https://github.com/sickn33/agentic-awesome-skills | Broad agent skills and Unreal workflows | Scope, provenance, version targets, license, overlap with existing skills |
| https://github.com/abagames/agentic-gamedev-skills | General game-development workflow | Concept discovery, design, prototype loop, evidence and tests |
| https://github.com/ndragun92/gamedev-craft | Concept and vertical-slice planning | Practical deliverables, scope control, playtest methods |
| https://github.com/Yuki001/game-dev-skills | Game design and production references | Completeness, actionable steps, versioning, license |

### Reviewed cross-engine AI skill collection

| Source | Reviewed revision | Review scope | Outcome |
|---|---|---|---|
| [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | `2edd54a2af7234030770e862b155057df79988be` | All 16 cross-engine discipline `SKILL.md` files under `skills/disciplines/`: AI/behavior trees, audio, camera, asset creation, dialogue, game feel, UI/UX, visuals, input, level design, performance, physics, procedural generation, saves, shaders. | Useful engineering patterns were synthesized into original local guides. No upstream skill files or code copied. Upstream repository declares Apache-2.0. |
| [hbilal9/godot-ai-skills](https://github.com/hbilal9/godot-ai-skills) | `4770a8baf392bbf0437536e23e3701f66f659d7c` | README, license, tree, and selected Godot director, gameplay systems, UI, debug profiler, QA/release, and multiplayer skill files. | Useful Godot-specific verification and workflow ideas cross-checked; local guides remain engine-neutral. Upstream repository declares MIT. |

### Official documentation cross-checks

- Godot high-level multiplayer and security guidance: https://docs.godotengine.org/en/stable/tutorials/networking/high_level_multiplayer.html
- Unreal networking overview and replication: https://dev.epicgames.com/documentation/en-us/unreal-engine/networking-overview-for-unreal-engine
- Unreal behavior trees: https://dev.epicgames.com/documentation/en-us/unreal-engine/behavior-tree-in-unreal-engine-overview
- Godot fixed-step physics interpolation: https://docs.godotengine.org/en/stable/tutorials/physics/interpolation/physics_interpolation_introduction.html
- Godot CPU profiling and performance: https://docs.godotengine.org/en/latest/tutorials/performance/cpu_optimization.html
- Official engine documentation is authoritative for engine APIs; the local cross-engine guides describe transferable concepts and must be paired with the target engine's current documentation.

## 4. Engine experiment record

Create one copy of this section for each experiment.

### Experiment metadata

- Engine/framework:
- Exact version:
- Language and version:
- OS:
- Target device and OS version:
- Build toolchain:
- Repository commit:
- Date tested:
- Source links:

### Test scope

- [ ] Project created from a clean setup.
- [ ] Player movement works.
- [ ] Input is separated from gameplay rules.
- [ ] One interaction or collectible works.
- [ ] One obstacle or challenge works.
- [ ] Completion and restart work.
- [ ] Desktop build runs.
- [ ] Mobile build installs and runs on a real device.
- [ ] UI handles the target aspect ratio and safe areas.
- [ ] Logs and debugger provide useful evidence.
- [ ] Performance and memory baseline recorded.
- [ ] Clean rebuild succeeds.

### Measurements and observations

| Metric | Desktop | Mobile | Notes |
|---|---:|---:|---|
| Clean build time | | | |
| Build size | | | |
| Typical frame time | | | |
| Worst observed frame time | | | |
| Memory use | | | |
| Startup time | | | |
| Input latency/feel | | | |
| Export or install issues | | | |

### Result

- What worked:
- What failed:
- Root causes of failures:
- Workarounds:
- Unverified items:
- Recommendation:
- Evidence links or test output:

## 5. Player and market research record

Use this template for each comparable game or player-feedback source.

- Game/product:
- Platform:
- Genre/subgenre:
- Source URL:
- Date reviewed:
- Audience signals:
- Repeated positive feedback:
- Repeated complaints:
- Isolated comments (do not overgeneralize):
- Controls and accessibility observations:
- Session length and replay loop:
- Content/production burden:
- Opportunity or unmet need:
- What must not be copied:
- Confidence and open questions:

Look for patterns across multiple independent sources. A small number of reviews is not enough to claim a market-wide trend.

## 6. Original concept brief template

- Working title:
- One-sentence pitch:
- Intended player:
- Player fantasy:
- Core loop:
- Main mechanic or hook:
- Player actions:
- Challenge and failure:
- Progression and replay:
- PC control scheme:
- Mobile touch scheme:
- Visual/audio direction:
- Required content and systems:
- Explicit exclusions:
- Biggest design risk:
- Biggest technical risk:
- Smallest playable test:
- Evidence supporting the concept:
- Open questions:

## 7. Decision log

| Date | Decision | Evidence | Alternatives considered | Revisit trigger |
|---|---|---|---|---|
| | | | | |

## 8. Status definitions

- **Lead:** source or idea identified but not reviewed.
- **Reviewed:** relevant content inspected and summarized.
- **Cross-checked:** important claims checked against an independent or official source.
- **Experimented:** a practical test was run and results recorded.
- **Verified:** acceptance criteria passed in the stated environment.
- **Blocked:** a specific dependency, device, permission, or missing input prevents verification.

Never upgrade a status based only on confidence or familiarity.


## 9. Phone-only device and engine research

**Current project constraint:** development is performed on an Android phone only; Android is the mobile target; 2D/3D is undecided.

### Official sources to review

| Source | What it establishes | Caveat to record |
|---|---|---|
| [Godot Android editor guide](https://docs.godotengine.org/en/stable/tutorials/editor/using_the_android_editor.html) | Android editor can create, develop, and export 2D/3D projects | Early access; phone UX and editor limitations; confirm current stable release |
| [Godot Android build environment announcement](https://godotengine.org/article/gabe-stable-release/) | GABE companion app adds Gradle build support and on-device APK/AAB export | Confirm app availability, compatibility, permissions, and workflow on the actual device |
| [Godot system requirements](https://docs.godotengine.org/en/stable/about/system_requirements.html) | Lists editor requirements and recommended mobile device capabilities | Requirements change; compare against exact phone chipset, GPU, Android version, and RAM |
| [GDevelop Android app](https://play.google.com/store/apps/details?id=io.gdevelop.ide) | Advertises creating games directly on Android with visual events and touch support | Independently test export limits, offline workflow, project portability, and plan restrictions |
| [Unity editor requirements](https://docs.unity.com/en-us/engine/6000.7/manual/get-started/install-and-upgrade/getting-started-installing-unity/system-requirements) | Unity Editor development requirements are desktop OS based | Defer until a desktop or suitable remote environment exists |
| [Termux](https://termux.dev/en/) | Android terminal environment for command-line learning | Verify package availability and toolchain compatibility; not a full game engine |

### Device audit record

- Phone make/model:
- Android version:
- Chipset/SoC:
- GPU:
- Physical RAM:
- Extended/virtual RAM (record separately):
- Free internal storage:
- Screen resolution and refresh rate:
- Bluetooth keyboard/mouse available:
- Godot Android editor version:
- GABE version/status:
- GDevelop app version:

Do not infer hardware capability from a device marketing name alone. Record the exact values visible in Android settings or reliable device information.

### Controlled phone-only comparison

Use the same tiny 2D loop in Godot and GDevelop:
- Move a player object.
- Collect one item.
- Avoid one simple obstacle.
- Show a completion state and restart.
- Provide touch input.
- Export and install an Android package if the workflow supports it.

Record editor stability and responsiveness separately from exported runtime performance. Keep the project small so that storage, heat, and memory pressure remain manageable.

### Test results

| Test | Godot Android | GDevelop Android |
|---|---|---|
| Project created on phone | Not tested | Not tested |
| Editing workflow usable | Not tested | Not tested |
| Basic 2D loop works | Not tested | Not tested |
| Project reopens correctly | Not tested | Not tested |
| Android package exported | Not tested | Not tested |
| Package installs and launches | Not tested | Not tested |
| Touch controls verified | Not tested | Not tested |
| Runtime performance recorded | Not tested | Not tested |
| Project can be version-controlled | Not tested | Not tested |

Do not mark these rows complete until evidence is collected from the actual phone.


## 10. Recorded phone specification (owner-provided screenshot)

| Property | Observed value |
|---|---|
| Device name | Infinix SMART 20 |
| Model | X6840 |
| SoC | MediaTek Helio G81 Ultimate |
| Physical RAM | 4 GB |
| Extended RAM | 4 GB (virtual; do not add to physical RAM) |
| Storage | 64 GB total; 45.76 GB used; approximately 18.24 GB free |
| Android | 16 |
| Screen | 720 × 1576 |
| Battery | 5200 mAh |

Still unknown: GPU model/API support, runtime free RAM, exact Godot editor compatibility, and whether Gradle export completes reliably on this device.

### Initial compatibility assessment

- **Godot exported Android game:** Android version appears above the documented minimum; still verify graphics API support and test an exported APK.
- **Godot Android editor:** the current stable system-requirements page recommends 6 GB physical RAM for the native mobile editor. The device has 4 GB physical RAM, so it is below that recommendation. This is a caution, not proof that it cannot launch.
- **GABE export companion:** official release notes describe on-device Gradle export, but successful export on this specific phone remains untested.
- **Storage:** approximately 18.24 GB was free in the screenshot. Recheck before installing editor/build dependencies; do not fill storage with multiple large toolchains.

Sources:
- https://docs.godotengine.org/en/stable/about/system_requirements.html
- https://docs.godotengine.org/en/stable/tutorials/editor/using_the_android_editor.html
- https://godotengine.org/article/gabe-stable-release/

Do not mark compatibility as verified until the editor starts, a project runs, and an exported APK installs and launches.


## 11. Browser 3D engine and Babylon.js version snapshot (2026-12-27)

### Selected reference path

Babylon.js is the selected first implementation path for browser 3D. The official release page showed 9.40.0 (released 2026-12-14) as the latest stable release observed on this review date. npm metadata showed matching `@babylonjs/core` and `@babylonjs/loaders` packages at 9.40.0 (Apache-2.0). `@babylonjs/havok` is independently versioned; npm metadata showed 1.3.14 (MIT). Pin matching core/loaders versions and the Havok version independently. These are dated observations, not future upgrade guidance.

### Verified official source observations

| Topic | Source | Finding / caveat |
|---|---|---|
| Babylon release | https://github.com/BabylonJS/Babylon.js/releases | 9.40.0 shown as latest; release date 2026-12-14. |
| Core package | https://www.npmjs.com/package/@babylonjs/core | 9.40.0; Apache-2.0. |
| Loader package | https://www.npmjs.com/package/@babylonjs/loaders | 9.40.0; Apache-2.0; glTF loader is registered by importing the loader package. |
| Havok package | https://www.npmjs.com/package/@babylonjs/havok | 1.3.14; MIT; WASM physics package is separately versioned. |
| Physics architecture | https://doc.babylonjs.com/features/featuresDeepDive/physics | Babylon documentation recommends Physics V2 over legacy V1; Havok is the documented built-in modern integration. |
| Character controller | https://doc.babylonjs.com/features/featuresDeepDive/physics/characterController | Documents `PhysicsCharacterController`, `checkSupport`, `setVelocity`, `integrate`, and `getPosition`. |
| Havok browser constraint | https://doc.babylonjs.com/features/featuresDeepDive/physics/havokPlugin/ | WebAssembly SIMD is required; docs state unsupported on iOS earlier than 16.4. Later iOS/browser combinations still require physical validation. |
| WebGPU | https://doc.babylonjs.com/setup/support/webGPU | WebGPU and WebGL are maintained side-by-side; WebGPU initialization is asynchronous and support is device/browser dependent. |
| PBR | https://doc.babylonjs.com/features/featuresDeepDive/materials/using/introToPBR | glTF metallic-roughness convention is recommended. |
| Environment lighting | https://doc.babylonjs.com/features/featuresDeepDive/materials/using/HDREnvironment/ | Prefiltered .env/.dds environment textures are recommended for runtime efficiency. |
| glTF loading | https://doc.babylonjs.com/features/featuresDeepDive/importers/glTF | Use `@babylonjs/loaders`; compression extensions require matching decoder/transcoder setup. |

### Sample implementation status

The repository includes `examples/browser/babylon-vertical-slice` with pinned direct dependencies, a capsule character controller, a simple collectible loop, keyboard/touch input, Node unit tests, and a GitHub Actions build workflow. Source was authored against the official API references above. Until the workflow runs successfully and browser/device tests are performed, this is **NOT VERIFIED** as a runnable browser game. No Android Chrome or iOS Safari hardware benchmark is claimed.

### Browser engine comparison policy

The engine choice is a project decision. Babylon.js is the selected initial path because it provides integrated browser 3D systems. Three.js remains appropriate when a project needs a lower-level rendering foundation; PlayCanvas when editor workflow and collaboration are key; Phaser for 2D. Unity Web and Godot Web require exact-version export and mobile-browser feasibility checks. Do not infer engine performance from marketing material or desktop-only tests.

### Alternative browser engine snapshot (2026-12-27)

- **Three.js:** npm latest tag observed at **0.188.0**, MIT. Its WebGLRenderer uses WebGL 2 (WebGL 1 removed since r163). WebGPURenderer is designed as a universal renderer with WebGL 2 fallback, but renderer/material feature compatibility must be tested for the exact version.
  - https://www.npmjs.com/package/three
  - https://threejs.org/docs/pages/WebGLRenderer
  - https://threejs.org/manual/pages/webgpurenderer
  - https://threejs.org/license/
- **PlayCanvas Engine:** npm latest stable tag observed at **2.25.0**, MIT. Official docs describe WebGL 2 as the default backend and WebGPU as opt-in with WebGL 2 fallback. The published browser matrix is a minimum compatibility statement, not a performance guarantee.
  - https://www.npmjs.com/package/playcanvas
  - https://developer.playcanvas.com/user-manual/engine/versioning/
  - https://developer.playcanvas.com/user-manual/engine/supported-browsers/
  - https://developer.playcanvas.com/user-manual/graphics/

No Three.js or PlayCanvas example is included or marked verified. The selected primary implementation remains Babylon.js; the additional guides are version-aware architecture adapters only.


## 12. Browser E2E and production-entry verification (2026-12-29)

### Playwright version snapshot
- `@playwright/test` pinned at **1.66.1**, Apache-2.0.
- The npm registry showed 1.66.1 as the `latest` tag on 2026-12-29; the official Microsoft Playwright release page records v1.66.1 (2026-12-18).
- Sources:
  - https://www.npmjs.com/package/@playwright/test
  - https://github.com/microsoft/playwright/releases/tag/v1.66.1

### Browser verification achieved
The Babylon vertical slice now has two HTML entry points:
- `index.html`: small landing page; does not import Babylon or Havok.
- `game.html`: loads the Babylon/Havok runtime after explicit Start Game navigation.

GitHub Actions run [#52466741960](https://github.com/yzaeofficial/AI-Game-Dev-Skill/actions/runs/52466741960) passed:
- `npm ci --no-audit --no-fund`
- `npm test` (4 Node tests)
- `npm run build`
- Playwright desktop Chromium and Pixel 7 mobile emulation (2 E2E project tests), served from Vite's production preview.

The E2E assertions cover: no Babylon/game JavaScript asset requests on the landing page; navigation to `game.html`; visible gameplay HUD and jump control; at least one rendered frame; keyboard movement on desktop; joystick movement in Pixel 7 emulation; WebGL2 context not lost; Havok WASM response status 200 with `application/wasm`; and no uncaught page errors. Desktop and mobile-emulated gameplay screenshots are retained as CI artifacts.

### Production build measurement
Observed in the same CI build:
- 50 JavaScript assets: approximately 2.40 MB raw / 592 KB gzip.
- Game entry chunk: approximately 1.61 MB raw / 409 KB gzip.
- Havok WASM: approximately 2.09 MB raw / 664 KB gzip.
- Landing HTML: approximately 1.08 KB raw / 0.58 KB gzip.
- Landing JavaScript entry: approximately 0.20 KB.
- Vite still warns that the game entry chunk exceeds 500 KB. The full game payload and asset request fan-out are not mobile-optimized.

### Babylon modular-import and bundling findings
- Deep imports require explicit Physics V2 scene/node component registration in this sample:
  - `@babylonjs/core/Physics/joinedPhysicsEngineComponent`
  - `@babylonjs/core/Physics/v2/physicsEngineComponent`
- With Vite, import `@babylonjs/havok/lib/esm/HavokPhysics.wasm?url` and pass the URL through the Havok module factory's `locateFile` option. A successful HTTP 200 alone is insufficient; verify the response MIME type is `application/wasm`.
- The engine render loop must explicitly call scene rendering after simulation updates.
- A custom Rollup `manualChunks` function that grouped Babylon's internal modules by folder produced a production-only temporal-dead-zone error (`Cannot access 'mt' before initialization`). Removing the internal grouping restored runtime startup. Keep the app-level multi-page boundary; do not arbitrarily partition Babylon internals without testing the exact production bundle.
- Playwright Pixel 7 is device emulation, not a physical Android device. Physical Android Chrome and iOS Safari tests remain **NOT RUN**.
