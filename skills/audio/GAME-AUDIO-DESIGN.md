---
name: game-audio-design
description: Plan game audio routing, mix controls, adaptive music, spatial audio, sound variation, ducking, and audio QA.
status: research-backed
engines: engine-neutral; use engine audio APIs or middleware separately
---

# Game Audio Design

## Workflow
1. Inventory every audio source and route it to a named group: master, music, effects, ambience, interface, and dialogue/voice where applicable.
2. Make user-facing volume controls operate on groups, not individual clips. Map normalized slider values to a perceptually useful gain curve and provide a true mute state.
3. Establish headroom and prevent clipping. Measure loudness and peaks rather than relying only on subjective editor playback.
4. Use spatial attenuation and occlusion only where they improve useful spatial information.
5. Vary repeated effects through curated sample pools and modest pitch/level variation. Avoid randomization that changes the identity or readability of a cue.
6. Use ducking to preserve important dialogue or gameplay cues without making the mix pump.
7. Build adaptive music from layers or segments with transitions aligned to musical boundaries.
8. Respect user settings, focus loss, mute state, and platform audio interruptions.
9. Test on representative speakers and headphones when available.

## Verification
Check the quietest and busiest gameplay moments, repeated effects, overlapping sounds, pause/resume, mute, scene transitions, device changes, and mobile browser audio activation restrictions. Record any listening tests that could not be performed.

## References
- https://docs.godotengine.org/en/stable/tutorials/audio/
- https://docs.unity3d.com/Manual/Audio.html
- https://www.audiokinetic.com/en/library/edge/
- https://www.fmod.com/docs/2.03/studio/
