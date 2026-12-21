---
name: mobile-browser-game-development
description: Build and verify touch-first mobile browser games, including orientation, pointer input, camera controls, HUD, lifecycle, persistence and device performance.
status: original-guidance
engines: browser engines; Babylon.js notes
---

# Mobile Browser Game Development

## Platform discovery
Record phone model, Android/browser versions, viewport, device pixel ratio, WebGL version, GPU/driver and supported APIs. Separate browser-reported capability from measured behavior.

## Orientation and viewport
Design gameplay for the approved orientation. Request fullscreen/orientation lock only from a user gesture and when supported. Treat lock as a request, not a guarantee; browser/PWA behavior varies. Provide a rotate-device overlay when portrait is unusable and pause gameplay. Recalculate canvas size, camera aspect, pointer regions, safe areas and HUD after viewport/orientation changes. CSS alone does not lock physical orientation.

## Touch ownership
Use Pointer Events and explicit pointer ownership:
- joystick pointer owns movement;
- camera pointer owns orbit drag;
- action pointer owns its action.

Prevent a joystick pointer from also rotating the camera. Support simultaneous joystick plus camera drag where multi-touch is available. Always clear state on pointerup, pointercancel, lost capture, pause, page hide and orientation transition.

## Camera and movement
Separate camera orbit from movement. Camera-relative movement uses horizontal camera forward/right vectors. Define drag direction and verify against a fixed landmark: a rightward drag must produce the intended visible rotation. Clamp pitch, smooth follow, avoid clipping through terrain and keep the player visible. Tune sensitivity and damping on the physical device.

## HUD and actions
Icon-only gameplay buttons must still have accessible aria-labels, semantic button behavior and focus states. Keep touch targets large and spaced. Show contextual interaction only near a valid target. Keep controls clear of the player/objective. Menus and puzzles must remain usable in landscape and smaller viewports.

## Lifecycle and persistence
On visibilitychange, pagehide, pause and orientation changes: clear continuous input, persist dirty state safely and suspend expensive updates. Resume explicitly; never resume with stuck joystick/sprint state. Version saves, validate fields/ranges, handle storage errors and preserve the last valid save when a write fails. Test reload, app switching, browser termination and unavailable storage.

## Performance
Measure actual device frame-time distribution, long frames, draw calls, triangles, material switches, overdraw, shadows, asset decode/load, memory and sustained/thermal behavior. Use resolution scaling, LOD, instancing, material reuse and effect scaling only after profiling. Preserve the intended art direction at the balanced preset.

## Verification matrix
Test portrait/landscape transitions; orientation-lock success/failure; joystick-only, camera-only and simultaneous two-thumb input; cancel/lifecycle/pause paths; touch and mouse fallback; safe areas; save/load and malformed saves; production build; sustained play on target hardware. Capture device/browser/version, settings, reproduction steps, screenshots and logs. Desktop emulation does not replace phone testing.

## Acceptance
A feature is complete only when pointer ownership, cancel paths, lifecycle, accessibility labels, viewport handling and device evidence are documented. If the physical device is unavailable, mark device validation BLOCKED.

## References
- https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events
- https://developer.mozilla.org/en-US/docs/Web/API/Screen_Orientation_API
- https://developer.mozilla.org/en-US/docs/Web/API/Fullscreen_API
- https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API

Check support on the exact target browser before relying on any API.
