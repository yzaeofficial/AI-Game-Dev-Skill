---
name: input-systems
description: Design cross-device game input with named actions, touch and controller support, deadzones, buffering, rebinding, and accessibility.
status: research-backed
engines: engine-neutral; use engine-specific input assets and APIs
---

# Input Systems

## Core rule
Gameplay code should consume named actions such as move, confirm, pause, or interact rather than hard-coded keyboard keys. Bindings are data and can vary by device, player, and accessibility setting.

## Workflow
1. Inventory supported devices: keyboard/mouse, gamepad, touch, and any platform-specific input.
2. Define action names, expected value type (button, axis, 2D/3D vector), and whether the action is edge-triggered or held.
3. Use the engine's input abstraction and device discovery. Avoid a parallel input framework unless a real limitation is demonstrated.
4. Apply radial deadzones to stick vectors, clamp magnitude, and use configurable response curves where appropriate.
5. Separate pressed, just-pressed, released, and repeated states. Buffer short discrete actions only when the game design needs forgiveness.
6. Support rebinding with conflict detection, reset-to-default, persistence, and clear prompts for the active device.
7. For touch, define stable hit areas, pointer ownership, cancellation behavior, safe areas, and multi-touch policy.
8. Make sensitivity, inversion, hold/toggle behavior, and remapping available where they materially improve access.

## Verification
Test simultaneous inputs, device disconnect/reconnect, focus loss, pointer cancellation, touch interruption, stick drift, diagonal movement, conflicting bindings, and switching devices while a menu is open. Confirm that diagonal vectors do not unintentionally exceed the intended speed.

## Failure modes
- Reading raw keys in gameplay logic.
- Treating a held button as a new press every frame.
- Per-axis deadzones that distort diagonals.
- Losing touch ownership when a second finger touches the screen.
- UI prompts that show the wrong active device.

## References
- https://docs.godotengine.org/en/stable/tutorials/inputs/
- https://docs.unity3d.com/Packages/com.unity.inputsystem@latest
- https://dev.epicgames.com/documentation/en-us/unreal-engine/enhanced-input-in-unreal-engine
