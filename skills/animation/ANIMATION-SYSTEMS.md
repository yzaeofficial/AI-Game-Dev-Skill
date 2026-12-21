---
name: animation-systems
description: Integrate runtime animation state machines, blend spaces, retargeting, root motion, inverse kinematics, and animation events.
status: research-backed
engines: engine-neutral; runtime APIs are engine-specific
---

# Runtime Animation Systems

## Purpose
Connect authored animation clips to gameplay state without allowing animation graphs to become the source of truth for gameplay rules.

## Workflow
1. Inventory the rig, skeleton hierarchy, rest pose, clip names, frame rate, root-motion convention, and target engine.
2. Choose a clear animation state model: idle, locomotion, airborne, interaction, and other project-defined states.
3. Blend continuous parameters (speed, direction, vertical velocity) with blend spaces or equivalent tools.
4. Use explicit transitions for discrete actions. Define interruption and priority rules rather than relying on accidental graph order.
5. Decide whether movement is code-driven or root-motion-driven per action. Never apply both to the same translation without a deliberate additive contract.
6. Retarget only after checking bone mapping, proportions, rest pose, scale, and foot contact.
7. Use animation events for presentation cues, not irreversible gameplay state changes that can be skipped or duplicated.
8. Keep IK and procedural adjustments layered after the base pose and bounded by a documented purpose.

## Verification
Test blend boundaries, rapid state changes, transitions during movement, clip looping, foot sliding, root-motion extraction, interrupted interactions, retargeted proportions, and low frame rates. Confirm gameplay remains correct if an animation event is delayed or a clip is interrupted.

## References
- https://docs.godotengine.org/en/stable/tutorials/animation/
- https://docs.unity3d.com/Manual/AnimationSection.html
- https://dev.epicgames.com/documentation/en-us/unreal-engine/animation-in-unreal-engine
