---
name: camera-systems
description: Build stable 2D and 3D game cameras with follow, orbit, first-person, collision, framing, bounds, and frame-rate-independent smoothing.
status: research-backed
engines: engine-neutral; prefer built-in camera rigs
---

# Camera Systems

## Workflow
1. Define what the camera must communicate: navigation, spatial awareness, character expression, aiming-free interaction, or cinematic framing.
2. Inspect built-in camera components and plugins first.
3. Separate target tracking, look direction, collision/occlusion, bounds, and presentation offsets.
4. Use frame-rate-independent smoothing (exponential smoothing or a critically damped spring), not a fixed interpolation fraction per rendered frame.
5. For 2D, account for zoom and viewport dimensions when clamping the camera to level bounds.
6. For third-person orbit, separate yaw and pitch pivots, clamp pitch, and use a spring arm or collision query to prevent wall clipping.
7. For first-person, decouple body yaw from camera pitch where the controller design requires it.
8. Compose shake and temporary effects as additive offsets so they do not corrupt the base follow transform.
9. Update camera tracking after the target's authoritative movement update and account for physics interpolation.

## Verification
Test at multiple frame rates, level edges, tight corridors, moving platforms, camera collision, rapid direction changes, respawn, scene transitions, and device aspect ratios. Compare identical input paths at different frame rates and verify similar screen-space behavior.

## Common defects
- Fixed lerp factors create different camera feel at different FPS.
- Camera bounds ignore zoom and reveal outside the level.
- Camera and physics body update in inconsistent time domains.
- Collision correction snaps when the camera enters or leaves an obstacle.
- Shake is applied to the tracked target rather than a presentation-only pivot.

## References
- https://docs.godotengine.org/en/stable/classes/class_camera3d.html
- https://docs.unity3d.com/Packages/com.unity.cinemachine@latest
- https://dev.epicgames.com/documentation/en-us/unreal-engine/cameras-in-unreal-engine
