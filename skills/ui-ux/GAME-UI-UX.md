---
name: game-ui-ux
description: Design responsive game HUDs, menus, settings, inventory, navigation, accessibility, and UI state flow across screen sizes and input devices.
status: research-backed
engines: engine-neutral; widget APIs are engine-specific
---

# Game UI/UX

## Product identity and anti-template rule

Derive each game's screen flow, HUD, information hierarchy, typography, iconography, panel treatment and interaction patterns from its actual player tasks and design pillars. Do not carry a previous project's interface forward as a default. Shared accessibility conventions and platform controls are acceptable; repeated screen composition and hierarchy require an explicit product-specific reason. For new games, complete the [Game Originality and Product Identity](../design/GAME-ORIGINALITY-AND-IDENTITY.md) portfolio audit before finalizing wireframes.

## Workflow
1. Inventory target resolutions, aspect ratios, safe areas, supported input devices, localization needs, and existing UI conventions.
2. Define screen flow and state transitions before building individual widgets. Use a screen stack or explicit navigation model for menus, pause, dialogs, and overlays.
3. Use anchors, constraints, and layout containers instead of hard-coded pixel positions.
4. Keep HUD elements readable at actual gameplay scale. Test contrast, text size, icon meaning, and information hierarchy.
5. Keep game state outside the UI. UI observes state changes and sends player intent through defined actions.
6. Support keyboard/controller focus order, visible focus, predictable back/escape behavior, and touch targets sized for the platform.
7. Respect notches, system bars, safe areas, and platform gestures.
8. Provide accessibility settings where relevant: remapping, subtitles, text scaling, contrast, reduced motion, and adjustable camera sensitivity.
9. Localize through stable text IDs and allow for text expansion. Avoid baking essential text into images.
10. Avoid per-frame polling when state-change events are sufficient.

## Verification
Test small and large viewports, ultrawide and portrait layouts where supported, safe areas, controller-only navigation, keyboard-only navigation, touch input, focus restoration, localization expansion, pause overlays, and screen-reader/platform accessibility where available.

## References
- https://gameaccessibilityguidelines.com/
- https://docs.godotengine.org/en/stable/tutorials/ui/
- https://docs.unity3d.com/Manual/UIToolkits.html
- https://dev.epicgames.com/documentation/en-us/unreal-engine/umg-ui-designer-in-unreal-engine
