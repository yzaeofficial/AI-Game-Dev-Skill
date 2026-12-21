# C++ Learning Path for Game Development

This path builds practical ability in stages. Reading is not a completion criterion: each stage requires a working program, tests, and a short record of what was learned.

## Toolchain baseline
- Use C++20 for the first exercises unless the target engine requires another standard.
- Record compiler, version, operating system, build generator, and flags.
- Build with CMake and enable useful warnings.
- Keep Debug and Release builds separate.
- Use AddressSanitizer/UndefinedBehaviorSanitizer where supported; do not assume every platform provides them.
- Keep engine-specific code out of the initial language exercises.

## Stage 1 — Core language and value semantics
**Topics:** primitive types, initialization, operators, control flow, functions, scope, const, references, pointers, enum class, structs, classes.
**Practice:** implement a grid-position type, movement rules, and a small state machine.
**Pass criteria:** compile with warnings enabled; explain pointer vs reference; test valid and invalid input.

## Stage 2 — Ownership, lifetime, and standard library
**Topics:** RAII, constructors/destructors, copy/move semantics, std::vector, std::string, std::array, smart pointers, iterators, algorithms, container invalidation.
**Practice:** add an owned collection of game objects and a resource wrapper with deterministic cleanup.
**Pass criteria:** no unexplained raw owning pointers; tests cover object creation, copying/moving where relevant, and boundary conditions.

## Stage 3 — Architecture and testable gameplay
**Topics:** separation of game rules from I/O, state machines, composition, interfaces, dependency boundaries, deterministic random seeds, serialization boundaries.
**Practice:** extend the grid example with levels, collectibles, and restart flow without coupling rules to console input.
**Pass criteria:** game rules can be tested without launching the interactive executable.

## Stage 4 — Build systems and debugging
**Topics:** headers and translation units, ODR, compiler vs linker errors, CMake targets, debugger breakpoints, stack traces, assertions, sanitizers.
**Practice:** reproduce and fix a deliberately introduced defect; record the root cause and add a regression test.
**Pass criteria:** explain the diagnostic, show the minimal fix, and demonstrate the regression test fails before the fix and passes after it.

## Stage 5 — Performance and data-oriented design
**Topics:** algorithmic complexity, allocations, cache locality, profiling, frame-time budgets, data-oriented layouts, concurrency fundamentals.
**Practice:** benchmark a simple lookup against an alternative using representative data.
**Pass criteria:** report a measured baseline and explain whether the change is meaningful. Do not optimize from intuition alone.

## Stage 6 — Engine integration
- **Unreal Engine:** UObjects and garbage collection, reflection, Gameplay Framework, Actor Components, UBT/UHT, modules, Automation Framework, Unreal Insights.
- **raylib / SDL / SFML:** platform lifecycle, input, timing, rendering, resource ownership, and native build configuration.
- **Godot C++ extensions:** GDExtension ABI/version compatibility, object lifetime, registration, and export setup.
**Pass criteria:** build and run a minimal project using the exact installed engine/library version; record target platform and unresolved limitations.

## Review checklist for every exercise
- Does the project build from a clean directory?
- Are warnings understood rather than suppressed?
- Are invalid inputs handled deliberately?
- Are ownership and lifetime clear?
- Are game rules independently testable?
- Are tests repeatable and deterministic?
- Is the actual compiler/engine version recorded?
- Are all claims backed by build/test output?

## First practical exercise
Start with [C++ Game Foundations: Grid Game](../../examples/cpp/grid-game/README.md). It is a dependency-free C++20 exercise with deterministic game logic, a console runner, and tests.