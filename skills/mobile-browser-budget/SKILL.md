---
name: mobile-browser-budget
description: Define and measure performance, compatibility, touch, lifecycle, and memory budgets for browser games on real mobile devices.
status: original-guidance; device measurements required per project
scope: Android Chrome, iOS Safari, mobile browsers
---

# Mobile Browser Budget

## Establish the floor
Record exact device model, OS, browser version, viewport, device-pixel ratio, GPU/driver where available, memory class, network, power state, and thermal state. Define the minimum supported device from evidence rather than a guessed polygon count.

## Capability detection
Feature-detect WebGL/WebGPU, pointer events, gamepad, storage, fullscreen, orientation APIs, and audio behavior. Capability presence does not guarantee stable performance. Keep a WebGL fallback when the product requires broad compatibility; treat WebGPU as optional until tested on every target class.

## Frame and memory budgets
Set project-specific targets after measuring a representative scene. Track:
- median, p95 and p99 frame time;
- CPU and GPU time where available;
- draw calls, triangles, material switches, overdraw;
- decoded texture and geometry memory;
- asset transfer/decode time and first-interaction time;
- garbage collection, memory growth, context loss;
- sustained performance and thermal throttling.

Do not publish universal FPS or memory claims from desktop results.

## Touch and viewport
Use Pointer Events with explicit ownership for movement, camera, and actions. Support pointercancel/lost capture, multi-touch, safe areas, dynamic viewport resize, keyboard/mouse fallback, and accessible labels. Do not assume orientation lock succeeds. Clear held input when the page is hidden or interrupted.

## Lifecycle and resilience
Test app switching, tab suspension, reload, low-memory reload, network interruption, unavailable storage, and browser termination. Save important state transactionally and validate schema versions. Recover to a safe state after a failed load.

## Test matrix
At minimum include:
- lowest supported Android Chrome device;
- representative mid-tier Android device;
- current and minimum supported iPhone/iOS Safari devices;
- desktop Chromium and Safari/Firefox if claimed supported.

Use physical devices for acceptance. Emulation is useful for layout and input tests but not a substitute for GPU, memory, thermal, or browser lifecycle validation.

## Release gate
Report the exact tested matrix. Any untested device/browser remains **NOT TESTED**; any missing required hardware is **BLOCKED**. Never extrapolate one phone's results to all Android or iOS devices.
