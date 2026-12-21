---
name: performance-optimization
description: Profile game CPU, GPU, memory, loading, and frame pacing on target hardware before selecting optimizations.
status: research-backed
engines: engine-neutral; profiler tools are engine-specific
---

# Performance Optimization

## Workflow
1. Translate the complaint into a measurable target: frame time, memory, load time, hitch frequency, draw calls, or package size.
2. Create a repeatable worst-case scene, route, input recording, or fixed random seed.
3. Capture a baseline on target hardware and a release-like build. Record CPU, GPU, memory, frame-time percentiles, and relevant counters.
4. Identify whether the bottleneck is CPU, GPU, memory, I/O, synchronization, or platform overhead.
5. Change one likely bottleneck at a time. Prefer reducing unnecessary work over micro-optimizing code without evidence.
6. Re-run the same workload on the same device and compare several runs. Treat differences smaller than measurement noise as inconclusive.
7. Check visual and gameplay regressions, not only the performance number.
8. Set budgets for assets, textures, memory, frame time, and load time that match the weakest supported target.

## Verification
Measure sustained play, scene transitions, first-use hitches, dense scenes, background/resume, and thermal behavior on mobile where relevant. Test both average and worst-frame behavior. Report device, build type, settings, and sample count.

## References
- https://docs.godotengine.org/en/stable/tutorials/performance/
- https://docs.unity3d.com/Manual/Profiler.html
- https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-insights-in-unreal-engine
