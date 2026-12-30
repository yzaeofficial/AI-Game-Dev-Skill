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

## Screen-space budget and anti-clutter rules

Treat the playable viewport as a scarce resource. Every persistent element must justify the space it occupies.

### Establish the hierarchy before implementation
1. Identify the single most important in-game objective or state the player needs at this moment.
2. Identify critical controls and immediate hazards.
3. Keep secondary information available but visually quiet or on demand.
4. Move rarely used information into pause, inventory, journal, map, settings, or a contextual panel rather than keeping it permanently on the HUD.
5. Do not display the same information in multiple places unless redundancy is required for accessibility or urgent feedback.

### Screen-space budget
- Define a gameplay-safe region that must remain unobstructed by HUD, touch controls, popups, captions, and decorative frames.
- Keep the central play/read area clear. Do not place permanent panels over the player, target, puzzle board, aiming area, path, or interaction focus.
- Reserve corners/edges for compact status and controls; avoid filling all four corners with unrelated widgets.
- Prefer one compact grouped status cluster over several disconnected labels and boxes.
- Use icon-only controls only when their meaning is already learned or an accessible label/tooltip is available. Do not replace clarity with unexplained icons.
- Do not shrink text or hit targets below legible/accessibility requirements to fit an overloaded layout. Remove, consolidate, relocate, or reveal information contextually instead.
- Touch controls must remain reachable without covering the most important gameplay area. Test actual thumb reach and both landscape orientations where supported.
- Account for notches, system UI, camera cutouts, aspect-ratio changes, localization expansion, and safe areas.

### Progressive disclosure
- Show only information needed for the current decision.
- Reveal contextual prompts when the player approaches or focuses an interactable; dismiss them when irrelevant.
- Show temporary feedback near the affected object or action, then fade it after a short readable interval.
- Keep tutorials short and staged. Do not leave full instruction paragraphs on screen after the player has learned the action.
- Menus, inventory, maps, journals, and settings should not remain layered over active gameplay unless the game explicitly pauses and the composition is intentional.
- Never stack multiple modal dialogs. A new modal must replace or explicitly transition from the previous one.
- Do not show redundant tutorial text, objective text, control legends, counters, and status banners simultaneously when they communicate overlapping information.

### Collision and overlap audit
For every target viewport and gameplay state, inspect:
- HUD-to-HUD overlap.
- HUD-to-player/target/important-world-object overlap.
- Touch-control-to-gameplay overlap.
- Text wrapping, clipping, truncation, and scaling.
- Popups colliding with controls or other popups.
- Safe-area and browser/system chrome collisions.
- Landscape/portrait and short/wide viewport behavior.
- Accessibility text scaling and localization expansion.

Use a layout collision test where possible. Define explicit non-overlap constraints for critical elements and assert their bounding boxes do not intersect the reserved gameplay-safe region or each other. Dynamic layouts must be tested at runtime; a static screenshot of the initial state is not sufficient.

### Required viewport review
Capture at minimum:
- Initial gameplay with HUD.
- Gameplay while moving/aiming/solving.
- An active contextual prompt.
- A notification or reward state.
- Pause/menu overlay.
- Inventory/map/journal if present.
- Smallest supported viewport and the target phone viewport.

Review captures at native display scale, not only zoomed desktop previews. Record viewport dimensions, device pixel ratio, orientation, and safe-area insets.

### UI acceptance criteria
A gameplay UI is not accepted when:
- Any critical control, objective, target, or important world cue is obscured.
- Persistent UI competes with the primary player task.
- Two or more unrelated elements overlap or collide.
- Text is clipped, illegible, or forces the player to stop and decode the HUD.
- The player must keep reading a tutorial that should have become contextual.
- Touch controls cover the play area or are awkward to reach.
- The layout only works at the developer's desktop viewport.

When the screen is crowded, the default fix order is: **remove redundant elements → consolidate related information → move secondary information to a dedicated screen → reveal contextually → reposition → resize only if still necessary**.

Do not solve clutter by making every element smaller, hiding essential information, or adding another settings toggle.

## Verification
Test small and large viewports, ultrawide and portrait layouts where supported, safe areas, controller-only navigation, keyboard-only navigation, touch input, focus restoration, localization expansion, pause overlays, and screen-reader/platform accessibility where available.

## References
- https://gameaccessibilityguidelines.com/
- https://docs.godotengine.org/en/stable/tutorials/ui/
- https://docs.unity3d.com/Manual/UIToolkits.html
- https://dev.epicgames.com/documentation/en-us/unreal-engine/umg-ui-designer-in-unreal-engine
