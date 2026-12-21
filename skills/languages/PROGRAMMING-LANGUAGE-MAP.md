# Programming Language Skill Map for Game Development

This guide defines language coverage for the repository. It is a learning and implementation map, not a claim that every language or engine has been exhaustively mastered.

## Priority languages

| Language | Main game-development use | Core concepts |
|---|---|---|
| C++ | Unreal Engine, native engines, performance-sensitive systems | RAII, ownership, templates, STL, build/link, concurrency, profiling, engine object lifetimes |
| C# | Unity, Godot .NET, tools and editor utilities | .NET runtime, value/reference types, generics, events, async, GC, Unity lifecycle |
| Rust | Bevy and native game systems | ownership, borrowing, lifetimes, traits, enums, ECS, concurrency, Cargo |
| TypeScript | Browser games, Phaser, Three.js, Babylon.js, PlayCanvas | types, modules, async, DOM/canvas, browser lifecycle, bundlers, source maps |
| JavaScript | Browser runtime and web tooling | event loop, promises, modules, memory, browser APIs, performance tools |
| GDScript | Godot | typed GDScript, nodes/scenes, signals, resources, lifecycle, engine debugger |
| Lua / Luau | LÖVE, Defold, Roblox | tables, metatables, coroutines, modules, runtime constraints, client/server boundaries |
| Python | Tools, pipelines, procedural content, automation | scripting, data processing, asset tooling, test orchestration |

## Shared engineering concepts

- Data structures, algorithms, complexity, and memory behavior.
- Entity-component-system (ECS) and object-oriented design tradeoffs.
- State machines, event systems, messaging, and dependency boundaries.
- Game loops, fixed/variable timestep, interpolation, and deterministic simulation.
- Input abstraction, animation state, physics/collision, and navigation.
- Asset loading, caching, ownership, resource disposal, and streaming.
- Save data, serialization, versioning, and migration.
- Networking, authority, prediction, interpolation, and security boundaries.
- Unit, integration, end-to-end, and performance testing.
- Debugging, profiling, crash analysis, build automation, and release validation.

## Language practice tracks

### C++

Start with modern C++ fundamentals before engine macros. Practice RAII, std::vector, std::string, smart pointers, references, move semantics, templates, and const-correctness. Build a small standalone simulation with CMake and tests. Add debugger and sanitizer workflows. Then study Unreal reflection, UObject lifetime, Gameplay Framework, modules, and build/test tools.

### C#

Learn the type system, collections, generics, interfaces, delegates/events, exceptions, and async. Understand garbage collection and allocations. Learn Unity's component model, serialization, lifecycle callbacks, coroutines, input, physics, and ScriptableObjects. Profile allocations and frame time instead of guessing.

### Rust

Learn ownership, borrowing, lifetimes, traits, enums, pattern matching, and error handling. Learn Cargo workspaces and feature flags. Study Bevy's ECS, schedules, resources, systems, assets, states, and change detection. Keep system ordering explicit and test pure gameplay logic.

### TypeScript and JavaScript

Learn module boundaries, event loop, promises, async loading, browser security, and memory. Use strict TypeScript and source maps where appropriate. Study the selected engine's scene, rendering, input, asset, physics, and lifecycle APIs. Use browser DevTools and Playwright for runtime evidence and regression tests.

### GDScript

Learn typed variables, signals, resources, node ownership, scene lifecycle, and script inheritance. Use Godot's debugger, profiler, remote scene tree, and headless test/export workflow. Keep engine calls version-matched.

### Lua and Luau

Learn tables, metatables, closures, coroutines, modules, and memory behavior. For Roblox, understand client/server authority, replication, RemoteEvent validation, and Studio testing. For LÖVE/Defold, learn their specific update, draw, resource, and input lifecycles.

## Study and verification standard

For each language track, create:
1. A concise language fundamentals skill.
2. An engine-specific integration skill.
3. A debugging and profiling reference.
4. A small tested example project.
5. A test checklist and version notes.

Do not claim competence from reading alone. A topic is practiced only after compiling/running a small example, testing expected behavior, and recording the toolchain/version and limitations.
