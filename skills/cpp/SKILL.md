---
name: modern-cpp-game-development
description: Modern C++ foundations and engine-aware game programming, including Unreal Engine, native engines, memory/lifetime, build systems, debugging, performance, and tests.
version: 1.0.0
---

# Modern C++ for Game Development

## Purpose

Use this skill when designing, implementing, reviewing, debugging, or optimizing C++ game code. It covers language fundamentals and engine-aware engineering. It does not replace the selected engine's official API documentation.

## Inspect the project first

Identify the compiler and version, C++ standard, target platform, build configuration, engine and exact version, project/module layout, build system, dependencies, and existing conventions. Never assume compiler flags, standard-library behavior, engine macros, or APIs are identical across versions.

## Language foundations

1. **Types and value semantics:** initialization, const-correctness, references, pointers, enums, structs, classes, constructors, destructors, copy and move semantics.
2. **Lifetime and ownership:** object lifetime, RAII, stack vs heap, smart pointers, dangling references, invalidation, and deterministic cleanup.
3. **Containers and algorithms:** std::array, std::vector, std::string, associative containers, iterators, algorithms, and complexity.
4. **Modern language features:** range-for, lambdas, constexpr, enum class, structured bindings, templates, and concepts where useful.
5. **Error handling:** explicit invariants, return values, exceptions according to project policy, boundary validation, and useful diagnostics.
6. **Build and linkage:** headers, translation units, ODR, libraries, compiler vs linker errors, CMake, and platform toolchains.
7. **Concurrency:** data races, atomics, mutexes, thread ownership, task systems, synchronization, and safe engine API access.
8. **Testing:** pure logic unit tests, integration tests, deterministic fixtures, sanitizers where supported, and reproducible crash cases.

## Game-specific architecture

- Separate deterministic gameplay rules from rendering and platform APIs where practical.
- Define explicit ownership for entities, components, assets, handles, and asynchronous tasks.
- Avoid hidden global mutable state and uncontrolled lifetime coupling.
- Use data-oriented layouts only when profiling or access patterns justify them.
- Prefer fixed-step simulation for physics-sensitive systems, with deliberate render interpolation.
- Make random generation seedable for reproducible bug reports and tests.
- Keep input, simulation, collision, game rules, presentation, audio, and persistence boundaries clear.
- Treat engine object lifetime and garbage collection rules as engine-specific contracts.

## Unreal Engine C++ notes

Inspect the .uproject, EngineAssociation, module Build.cs, target files, and existing source conventions first.

- Follow Unreal reflection naming and macros (UCLASS, USTRUCT, UENUM, UFUNCTION, UPROPERTY) as required by the installed engine version.
- Include the matching generated header as the final include in reflected headers.
- Respect UObject garbage-collection visibility and pointer types; use documented UPROPERTY, TObjectPtr, and weak-reference patterns appropriate to the engine version.
- Put behavior in the correct framework class: GameMode, GameState, PlayerState, PlayerController, Pawn/Character, Actor, or reusable component.
- Add module dependencies in the correct public/private section of Build.cs.
- Do not assume ordinary C++ ownership rules fully describe UObject lifetime.
- Use the project's Unreal Build Tool and Automation Framework; verify with the installed engine and target platform.
- Do not copy examples from a different engine version without checking API changes.

## Native engine and library notes

For SDL, SFML, raylib, bgfx, Vulkan, OpenGL, or other native stacks, confirm library/API versions and target OS. Separate platform/window setup, input, timing, simulation, rendering, and resource management. Define resource ownership and destruction order. Check graphics API validation output and device/driver requirements.

## Debugging playbook

1. Capture the complete compiler, linker, runtime, or sanitizer diagnostic.
2. Classify the failure: compile, link, startup, lifetime, logic, concurrency, rendering, asset, performance, or platform.
3. Reproduce with the smallest case and preserve the exact build configuration.
4. Inspect the first meaningful stack frame and trace the invalid value or lifetime to its origin.
5. Check pointer/reference validity, container invalidation, ownership, initialization order, and thread affinity.
6. Use debugger watches, breakpoints, call stacks, assertions, logs, and sanitizers where supported.
7. Form a falsifiable hypothesis and run one discriminating test.
8. Fix the source of the defect and add a regression test.
9. Rebuild and run the affected gameplay path; a successful compile is not sufficient.

Never silence a warning, remove an assertion, or add a null check merely to hide the symptom without understanding why the state became invalid.

## Performance playbook

Establish a repeatable baseline on representative target hardware. Profile CPU and GPU separately where possible. Inspect frame-time distribution, allocations, cache behavior, synchronization, draw submission, and asset streaming. Optimize only measured hotspots, then re-measure and verify gameplay behavior.

## Code review checklist

- Are ownership and lifetimes obvious?
- Are references and pointers valid for the full use period?
- Are initialization and destruction order correct?
- Are containers used with awareness of invalidation?
- Are thread and engine API constraints respected?
- Are errors observable and actionable?
- Are dependencies and APIs version-correct?
- Are tests deterministic and representative?
- Is complexity justified by measured needs?

## Practical learning sequence

Follow [the staged C++ learning path](LEARNING-PATH.md). Begin with the [C++20 grid-game example](../../examples/cpp/grid-game/README.md), which separates deterministic game rules from console I/O and includes regression tests. Build it from a clean directory before extending it.

## Official references

- C++ language reference: https://en.cppreference.com/w/cpp
- C++ Core Guidelines: https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines
- CMake documentation: https://cmake.org/cmake/help/latest/
- Unreal Engine C++ programming: https://dev.epicgames.com/documentation/en-us/unreal-engine/programming-with-cpp-in-unreal-engine
- Unreal Build Tool: https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-build-tool-in-unreal-engine
- GoogleTest: https://google.github.io/googletest/

Always check compiler, engine, and library versions before applying a reference.
