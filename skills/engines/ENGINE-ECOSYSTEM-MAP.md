# Game Engine and Framework Ecosystem Map

Three.js is one option, not the default for every game. Select the engine from project requirements, target devices, team skill, asset pipeline, rendering needs, and verification capability.

## Browser and web-first engines

| Technology | Language(s) | Strengths / use cases | Important checks |
|---|---|---|---|
| Three.js | JavaScript / TypeScript | Flexible 3D rendering and custom browser experiences | Scene lifecycle, renderer backend, assets, GPU budget, manual gameplay systems |
| Babylon.js | JavaScript / TypeScript | Full-featured 3D engine/tooling for web | Engine version, scene/physics integration, loaders, WebGPU/WebGL compatibility |
| PlayCanvas | JavaScript | Web 3D engine and editor workflow | Runtime/editor version, asset pipeline, scripting model, deployment |
| Phaser | JavaScript / TypeScript | 2D browser games | Phaser major version, scene lifecycle, Arcade/Matter physics, input and scaling |
| PixiJS | JavaScript / TypeScript | 2D rendering foundation | Rendering library vs full game engine distinction; gameplay systems may be separate |

## Native and cross-platform engines

| Technology | Language(s) | Strengths / use cases | Important checks |
|---|---|---|---|
| Unreal Engine | C++, Blueprints | High-end 3D, large worlds, complex rendering and tooling | Engine version, UBT/UHT, UObject lifetime, platform SDK, build time |
| Unity | C# | Broad platform support, mobile/3D/2D, mature ecosystem | Unity version, package versions, scripting backend, lifecycle, allocations |
| Godot | GDScript, C#; C++ via extension/native APIs | Open-source 2D/3D engine, approachable workflows | Godot version, renderer, GDExtension/.NET compatibility, export templates |
| Bevy | Rust | Data-oriented ECS architecture and native Rust workflows | Bevy version, ECS schedule, renderer/asset feature maturity |
| Defold | Lua | Lightweight 2D and cross-platform workflows | Engine version, collection lifecycle, script/component model |
| LÖVE | Lua | Small 2D games and rapid iteration | Lua/LÖVE version, update/draw loop, packaging |
| raylib | C / C++ and bindings | Lightweight native 2D/3D learning and custom engines | API version, platform toolchain, explicit resource lifetime |
| SDL | C (with C++ usage) | Low-level window/input/audio foundation | SDL version, platform backend, separate renderer/physics/game systems |
| SFML | C++ | Native multimedia and 2D game foundation | SFML version, C++ standard, explicit resource ownership |
| Ebitengine | Go | Simple cross-platform 2D games | Go and engine version, update/draw lifecycle |
| Pygame | Python | Learning, prototypes, 2D games | Python version, frame loop, distribution/performance limits |
| Roblox | Luau | Multiplayer/social experiences on Roblox platform | Client/server authority, replication, Studio version, platform APIs |

## Selection principles

- Do not choose an engine only because an AI skill exists for it.
- For browser delivery, compare Three.js, Babylon.js, PlayCanvas, Phaser, and PixiJS based on 2D/3D needs and how much engine infrastructure is desired.
- For native 3D and C++ learning, Unreal is a major option; raylib, SDL, and SFML are useful for lower-level fundamentals.
- For ECS and Rust, evaluate Bevy's current version and project maturity.
- For mobile, measure on actual target devices early.
- For small 2D games, a lightweight engine may be more maintainable than a custom 3D renderer.
- Keep technology-specific APIs in separate skills; never merge incompatible versions into one example.

## Candidate community AI skill collections

- [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) — multi-engine router and specialist skills for Godot, Unity, Unreal, Bevy, Phaser, PixiJS, Three.js, Defold, LÖVE, Pygame, Roblox, and cross-engine disciplines.
- [travisjneuman/.claude](https://github.com/travisjneuman/.claude) — game-development overview with Unity C#, Unreal C++, Godot GDScript, patterns, and performance references.
- [thedivergentai/Game-Dev-Agentic-Skills](https://github.com/thedivergentai/Game-Dev-Agentic-Skills) — Godot-focused agentic skill set, including debugging/profiling, testing, architecture, and performance.
- [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) — broad agent skill collection with game-development and Unreal-specific workflows.

These are discovery references. Inspect current content, version targets, licenses, and upstream revisions before importing.


## Browser-first game engines (2026-12-27 review)

For browser 3D, compare Babylon.js, Three.js, and PlayCanvas with the same representative vertical slice. Babylon.js is the current repository's first reference path, not a universal engine mandate. Use Phaser or another focused 2D engine when the concept does not require 3D. Treat Unity Web and Godot Web as project-specific candidates whose export size, platform support, licensing, and mobile browser constraints must be checked against the exact engine release.

- [Browser Game Skill Router](../../docs/BROWSER-GAME-ROUTER.md)
- [Browser Engine Selection](../browser-engine-selection/SKILL.md)
- [Browser Engine Portfolio](../browser-engine-portfolio/SKILL.md)
- [Three.js Browser Engineering](../browser-threejs/SKILL.md)
- [PlayCanvas Browser Engineering](../browser-playcanvas/SKILL.md)
- [Babylon.js Browser Vertical Slice](../../examples/browser/babylon-vertical-slice/README.md)

The Babylon.js package and API snapshot is recorded in the browser skills and example README. Recheck official release notes and npm metadata before new work or upgrades.