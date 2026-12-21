---
name: procedural-generation
description: Create deterministic procedural levels, terrain, content placement, and reward distributions with seeded randomness and automated validity checks.
status: research-backed
engines: engine-neutral; rendering and import APIs are engine-specific
---

# Procedural Generation

## Core rule
A seed should reproduce the same generated result under a documented generator version. Determinism makes debugging, sharing, replay, and regression testing practical.

## Workflow
1. Define the content constraints and what makes a result valid before choosing an algorithm.
2. Use a dedicated seeded random generator. Avoid global random state shared by unrelated systems.
3. Derive independent sub-seeds for layout, decoration, encounters, and other systems so one new random draw does not reshuffle the whole world.
4. Generate plain data first; render or instantiate it afterward.
5. Choose algorithms appropriate to the content: noise for continuous variation, graph/room placement for connected layouts, cellular automata for cave-like spaces, constraint propagation for adjacency rules, and weighted tables for distributions.
6. Validate spawn safety, reachability, progression gates, bounds, spacing, and required content.
7. Repair or reject invalid results deterministically and record the generator version.
8. Sweep many seeds and report success rate, distribution, generation time, and outliers.

## Verification
Test known seeds, repeat generation across process restarts, run broad seed sweeps, and assert structural properties rather than exact visual output alone. Keep a small set of regression seeds for previously discovered failures.

## References
- https://www.redblobgames.com/
- https://docs.godotengine.org/en/stable/tutorials/math/random_number_generation.html
- https://docs.unity3d.com/Packages/com.unity.mathematics@latest
