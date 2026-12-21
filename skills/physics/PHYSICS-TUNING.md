---
name: physics-tuning
description: Tune game physics, fixed-step simulation, interpolation, collision layers, continuous collision detection, and stable constraints.
status: research-backed
engines: engine-neutral; engine physics APIs are separate
---

# Physics Tuning

## Workflow
1. Record the physics tick rate, maximum substeps, solver settings, interpolation settings, and collision matrix before changing anything.
2. Run forces and collision-dependent movement in the engine's fixed simulation step. Keep rendering and non-physical presentation in the render step.
3. Enable built-in interpolation before writing custom interpolation.
4. Prevent tunnelling with suitable collision thickness, continuous collision detection, or swept ray/shape queries for fast objects.
5. Use simple collision geometry rather than detailed render meshes when possible.
6. Tune mass, damping, friction, restitution, gravity, solver iterations, and sleeping one variable at a time.
7. Document collision layers as a matrix of what each group collides with and queries.
8. Keep visual squash or animation offsets on a child/presentation transform, not the physics body.

## Verification
Test frame-rate variation, thin obstacles, high speeds, stacked bodies, joints, slopes, moving platforms, teleport/respawn, and pause/resume. Compare physical state with rendered transforms. Re-measure performance after changing tick rate or solver settings.

## Warnings
Lowering the physics tick rate can reduce CPU cost but may increase input latency and visible jitter. Do not change it as a first-line optimization. Physics interpolation can also need special handling for teleports and network snapshots.

## References
- https://docs.godotengine.org/en/stable/tutorials/physics/interpolation/
- https://docs.unity3d.com/Manual/physics-optimization.html
- https://dev.epicgames.com/documentation/en-us/unreal-engine/physics-in-unreal-engine
