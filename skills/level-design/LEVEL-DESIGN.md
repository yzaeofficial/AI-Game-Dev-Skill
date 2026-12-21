---
name: level-design
description: Plan readable, navigable game spaces using player metrics, blockouts, pacing, landmarks, progression gates, and playtest evidence.
status: research-backed
engines: engine-neutral
---

# Level Design

## Workflow
1. Define the level's intended experience, player goals, critical path, optional routes, and required mechanics.
2. Measure actual player movement and camera visibility from the running controller. Design jumps, gaps, doors, and corridors from measured capabilities.
3. Build a greybox/blockout at true scale before visual dressing.
4. Represent important spaces and connections as a graph. Mark prerequisites, one-way transitions, rewards, and return paths.
5. Teach mechanics in low-risk situations before testing them under pressure.
6. Use landmarks, lighting, silhouette, path shape, and controlled sightlines to guide players without overloading the HUD.
7. Check pacing and recovery spaces; vary intensity deliberately.
8. Playtest with observable questions. Record where players stop, turn back, miss cues, or fail to understand a goal.
9. Re-run reachability and pacing checks after geometry changes.

## Verification
Check every required route, ability/key gate, spawn, checkpoint, exit, and optional branch. Detect softlocks by searching the state graph, including one-way transitions and consumable prerequisites. Test with the real camera and controller.

## References
- https://www.gamedeveloper.com/
- https://docs.godotengine.org/en/stable/tutorials/3d/using_gridmaps.html
- https://www.gamedeveloper.com/design/the-door-problem-of-game-design
