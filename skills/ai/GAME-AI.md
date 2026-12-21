---
name: game-ai
description: Build readable NPC decision systems, perception, navigation, steering, and deterministic AI tests across game engines.
status: research-backed
engines: engine-neutral; navigation APIs are engine-specific
---

# Game AI

## Purpose
Build NPC behavior that is understandable, fair, debuggable, and affordable. This guide covers decision architecture and movement intent, not machine-learning model training.

## Choose a decision model
- Finite-state machine: a small number of clear modes and transitions.
- Hierarchical state machine: shared transitions across related states.
- Behavior tree: prioritized, interruptible tasks with explicit Running/Success/Failure outcomes.
- Utility scoring: choose among alternatives using normalized considerations and stable tie-breaking.
- Goal-oriented planning: only when multi-step plans genuinely exceed simpler models.

Start with the simplest model that fits. A common hybrid is a small top-level state machine with a behavior tree or utility selector inside one complex state.

## Layer the agent
1. Perception gathers facts: visibility, distance, last-known location, nearby points of interest, and timers.
2. Decision logic converts facts into an intent.
3. Navigation computes a route using the engine's navigation mesh, grid, or graph.
4. Steering follows waypoints while respecting movement limits.
5. Animation and presentation reflect the resulting movement and state.

Do not raycast, pathfind, animate, and decide inside one monolithic update function.

## Workflow
1. Inspect existing AI and built-in navigation tools before adding a framework.
2. Define the agent's states, transitions, perception rules, and fairness constraints.
3. Update expensive perception and decisions on a measured cadence; stagger large populations.
4. Cache paths and recalculate only when goals or navigation conditions change.
5. Add stuck detection, cooldowns, line-of-sight checks, and clear memory expiry.
6. Expose debug state: current mode, target, path, last transition, and decision scores.
7. Test with fixed scenarios and deterministic inputs.

## Verification
Test lost and reacquired targets, unreachable destinations, blocked paths, rapid state changes, simultaneous events, despawn during a task, and many agents. Verify that an NPC does not gain information the player could not reasonably infer unless the design explicitly allows it.

## References
- https://dev.epicgames.com/documentation/en-us/unreal-engine/artificial-intelligence-in-unreal-engine
- https://dev.epicgames.com/documentation/en-us/unreal-engine/behavior-tree-in-unreal-engine-overview
- https://docs.godotengine.org/en/stable/tutorials/navigation/
