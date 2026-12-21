---
name: behavior-trees-utility-ai
description: Implement reusable behavior-tree and utility-scoring systems for complex NPC decisions, with explicit execution lifecycle and deterministic tests.
status: research-backed
engines: engine-neutral concepts; runtime code depends on language and engine
---

# Behavior Trees and Utility AI

## When to use
Use a behavior tree when an NPC has many prioritized, interruptible tasks. Use utility scoring when it must compare several valid choices. A practical hybrid uses a behavior tree for broad modes and utility scoring to choose within one mode. Do not add a custom runtime if the engine or project already has a suitable maintained plugin.

## Behavior-tree contract
- Every node returns Success, Failure, or Running.
- Composites define exactly how child results affect traversal.
- Reset is idempotent and clears only execution-local state.
- A parent resets a child when it finishes or abandons a running child.
- Reactive composites re-check priority/guard conditions while a child is running; memory composites deliberately resume.
- Cooldowns and persistent facts must not be erased by an unrelated branch reset.

## Utility scoring
1. Define choices and considerations explicitly.
2. Normalize each consideration into a documented range.
3. Use response curves for distance, urgency, resources, and context.
4. Combine scores with a deliberate rule; a multiplicative score allows a zero-valued consideration to veto an option.
5. Add hysteresis or a minimum commitment window to prevent rapid choice-flipping.
6. Expose scores and the winning choice in a debug view.

## Workflow
1. Inspect existing AI plugins and update cadence.
2. Define Blackboard data before writing behavior nodes.
3. Separate world facts, decision logic, and movement execution.
4. Keep the tree small and reusable; avoid nodes with hidden cross-references.
5. Tick decisions on a measured cadence and stagger large NPC populations.
6. Write headless lifecycle tests for success, failure, running, preemption, and reset behavior.

## Verification
Test that priority changes preempt correctly, guards are re-evaluated, abandoned actions stop, cooldowns persist, repeated resets are safe, and utility choices remain stable near score ties.

## References
- https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/disciplines/ai-behavior-trees-utility-ai
- https://dev.epicgames.com/documentation/en-us/unreal-engine/behavior-tree-in-unreal-engine-overview
