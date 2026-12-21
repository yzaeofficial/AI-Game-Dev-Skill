---
name: gameplay-architecture
description: Design maintainable game systems, state ownership, scene/entity lifecycles, event flow, and data-driven content across engines.
status: research-backed
engines: engine-neutral; engine APIs belong in engine-specific skills
---

# Gameplay Architecture

## Purpose
Create a small, understandable structure for gameplay code without imposing an unnecessary framework. Keep simulation rules testable and presentation replaceable.

## Workflow
1. Inspect the existing project, engine version, scene/entity model, dependencies, and working conventions. Extend existing patterns unless they are demonstrably causing problems.
2. Draw the core loop as input → rules/simulation → state change → presentation/audio feedback. Identify the owner of each piece of state.
3. Separate responsibilities where they change for different reasons: input mapping, player/NPC control, world simulation, progression, UI, audio, and persistence.
4. Prefer explicit state transitions and narrow interfaces over global mutable state, deep inheritance, or cross-scene object lookups.
5. Choose the engine's built-in scene, component, resource, or ECS model before adding a third-party framework.
6. Make configuration data-driven when designers need to tune values or add content without changing code. Keep runtime state separate from shared definitions.
7. Define lifecycle rules: creation, activation, pause, scene transition, despawn, reset, and shutdown.
8. Add observability at system boundaries: state transition logs, stable entity IDs, and useful error messages.

## Design checks
- Every important value has one authoritative owner.
- UI observes game state; it does not become the source of gameplay truth.
- Systems do not depend on frame update order accidentally.
- Events have clear ownership, lifetime, and unsubscribe rules.
- Save data contains stable identifiers and values, not live engine object references.
- A new feature can be tested without launching the full game where practical.

## Verification
Build a small test around the rule layer. Test normal transitions, invalid transitions, repeated events, pause/resume, scene reload, and object removal. Profile before introducing pooling, ECS, dependency injection, or custom schedulers.

## Common failure modes
- A "manager" becomes a global dumping ground.
- Event buses hide control flow and retain destroyed listeners.
- Data definitions are modified as if they were per-instance runtime state.
- Multiple systems write the same player or world state.
- Architecture is expanded before the core loop needs it.

## References
- https://gameprogrammingpatterns.com/
- https://docs.godotengine.org/en/stable/tutorials/best_practices/
- https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-framework-in-unreal-engine
