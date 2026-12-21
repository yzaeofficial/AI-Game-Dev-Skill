---
name: game-feel
description: Improve game responsiveness and feedback through timing, easing, animation, camera response, particles, and audio while preserving accessibility.
status: research-backed
engines: engine-neutral; effects APIs are engine-specific
---

# Game Feel

## Principle
Feedback should make a successful player action legible. Add effects only after the underlying action works reliably.

## Workflow
1. Identify the exact action and the information the player needs: accepted input, contact, success, failure, or state change.
2. Capture a baseline with feedback disabled.
3. Add feedback in layers: timing, motion, visual response, audio, particles, and UI.
4. Keep presentation effects separate from collision and simulation transforms.
5. Use easing and bounded impulses rather than arbitrary repeated transforms.
6. Use screen shake, flashes, and hit-stop sparingly. Provide reduced-motion options and avoid effects that obscure essential information.
7. Ensure overlapping events compose predictably and clean up when an entity is removed.
8. Tune feedback in the actual gameplay camera and at the target device's frame rate.

## Verification
Test rapid repeated events, overlapping effects, pause/slow motion, reduced-motion settings, low frame rates, and accessibility readability. Check that effects do not change collision outcomes or hide important state.

## References
- https://gameprogrammingpatterns.com/
- https://gameaccessibilityguidelines.com/
