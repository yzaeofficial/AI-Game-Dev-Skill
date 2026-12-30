---
name: visual-quality-production
description: Enforce a reference-led production workflow for coherent, polished real-time game visuals; build and verify art, assets, animation, lighting, and target-device quality instead of treating visual features or green CI as proof.
status: revised; practical-validation: pending
engines: engine-neutral; Babylon.js and glTF implementation notes; adapt to inspected engine/version
---

# Visual Quality Production System

## Mission and non-negotiable rule

Use this skill whenever a game is planned, built, reviewed or repaired and visual quality matters.

**The objective is a coherent, intentional, polished game presentation at the player's actual camera distance and on the weakest supported target device.** It is not maximum polygon count, a pile of effects, imitation of a famous game, or completion of a checklist.

A game is not visually accepted because it builds, deploys, starts, is playable, contains trees/particles/shadows/fog/PBR materials, uses assets labelled "AAA" or "game-ready", passes CI, or looks good only in a DCC viewport or isolated close-up.

**Visual acceptance requires inspection of the integrated runtime against an approved visual target, fixed review views and target-device evidence.** Missing evidence means BLOCKED or NOT VERIFIED, never PASS.

This workflow cannot guarantee professional art by itself. It reduces avoidable failure by forcing concrete targets, suitable assets, iteration, evidence and rejection of weak results.

## 0. Route to specialist skills

Before establishing art direction for a new game, apply [Game Originality and Product Identity](../design/GAME-ORIGINALITY-AND-IDENTITY.md). It is the upstream gate for concept, naming, visual identity and UI differentiation; visual polish is not a substitute for a distinct game.

Apply relevant companion skills rather than duplicating their technical procedures:
- Character design, rigging, deformation and integration: [Game Character Development](../characters/SKILL.md).
- Terrain, vegetation, zone composition and environment states: [Game Environment Art](../environment-art/SKILL.md).
- Asset provenance, formats and import validation: [Game Asset Production](../assets/GAME-ASSET-PRODUCTION.md).
- Runtime animation architecture: [Animation Systems](../animation/ANIMATION-SYSTEMS.md).
- Rendering budgets and profiling: [Performance Optimization](../performance/PERFORMANCE-OPTIMIZATION.md).
- Automated/platform QA: [Game QA and Release](../qa/GAME-QA-AND-RELEASE.md).
- Browser touch/orientation: [Mobile Browser Game Development](../mobile-web/SKILL.md).

Inspect the repository and verify versions before relying on any companion guidance.

## 1. Inspect the actual project first

1. Identify repository, branch, commit, working-tree state, build system, lockfile, engine and exact installed version.
2. Inspect art direction, camera, player scale, level dimensions, asset folders, import settings, scene graph, materials, lights, shadows, animation controller, post-processing and quality settings.
3. Identify target hardware, browser/runtime, orientation, resolution, graphics backend and lowest supported quality tier. Treat the weakest supported device as a design constraint from the start.
4. Inventory high-impact visible assets: source, runtime file, creator, license, texture resolution, mesh/material count, skeleton/clips, LODs, file size, import settings and known defects.
5. Identify placeholders, primitive stand-ins, missing assets, duplicated silhouettes, inconsistent styles and unverified third-party files. A filename or marketplace label proves neither quality nor licensing.
6. Capture a baseline from the running game at repeatable camera positions. If it cannot run, record that limitation; do not invent visual findings.
7. Preserve gameplay behavior, architecture, approved art direction, performance budgets, thresholds and classifiers unless explicitly authorized to change them.

Deliver before implementation: current-state summary with commit/versions; asset inventory and provenance gaps; baseline screenshots/video with camera/device/settings; ranked visual defects with evidence; unknowns and blocked checks.

Separate **observed facts**, **hypotheses** and **proposed changes**. Never present a suspected rendering cause as confirmed before a controlled test.

## 2. Establish a buildable visual target

Do not begin large-scale asset creation from vague adjectives such as "beautiful", "realistic", "AAA", "Genshin-like" or "detailed".

Create an Art Direction & Visual Target Brief containing:

### Identity
- One-sentence visual identity and emotional tone.
- Chosen style (stylized realism, painterly fantasy, grounded realism, deliberate low-poly, etc.) and what it is not.
- Shape language: proportions, silhouette complexity, edge treatment and exaggeration.
- Palette: dominant/supporting/accent colors, value contrast and biome rules.
- Material language for skin, hair, cloth, leather, metal, wood, bark, foliage, soil, stone, water and magic.
- Lighting language: time of day, key/fill/rim logic, shadow character, exposure and atmospheric depth.
- Environmental motion: wind, foliage, cloth, particles, water and weather.
- UI presentation rules where the interface affects composition.

### Reference board
Use a curated board (normally 6–12 images) grouped by what each teaches: environment composition, vegetation, character, material, lighting, animation, effects and UI. Record source, creator, license/usage restrictions and the specific feature studied.

References are analysis aids, not permission to copy copyrighted assets, characters, maps, signature designs or distinctive compositions. Translate each reference into original project-specific rules.

For every target, record what is being matched, what must remain original, the gameplay camera distance where it must hold, and an observable acceptance statement.

### In-engine target frames
Define at least:
- normal gameplay with player and objective;
- environment establishing view;
- hero asset close view;
- movement/interaction frame or short clip;
- distant view testing LOD and composition.

Specify reproducible camera position/markers, FOV, resolution, render scale, quality tier, time/weather state and capture method. A reference board without in-engine target frames is incomplete.

### Approval gate
Do not scale production until brief, references, target frames, device tier and acceptance statements agree. Ask the owner to approve major identity/style changes. If approval is unavailable, make only a clearly labelled exploratory slice, not irreversible mass production.

## 3. Prove the direction with a vertical slice

Build one representative playable slice before expanding content. It must include the player/primary character, representative terrain and traversal, important vegetation/architecture/props, final-intent materials and lighting, one meaningful interaction/effect, actual camera/movement and target-platform quality settings.

This is not a graybox with post-processing. It is a small piece of near-final quality.

Compare it against approved target frames. If it fails, stop content expansion and fix the art direction, assets or rendering foundation first. Do not multiply weak assets across the game.

## 4. Asset strategy: select, inspect, integrate, multiply

### Choose the right production method
Use the smallest method that can meet the approved target: licensed inspected production assets, original authored assets, a consistent asset pack with targeted edits, procedural generation where it achieves the required quality, or a hybrid.

**Procedural is a method, not a quality level.** It can ship only when geometry, silhouettes, materials, composition and motion pass the same review as authored assets. Do not use primitive shapes as an unlabelled substitute for required final art.

Do not assume a model is high quality because it is rigged, PBR, high-poly, downloadable or labelled game-ready. Inspect it in the actual camera and lighting.

### Asset admission gate
Before an asset becomes a production dependency, record exact source URL/creator, license and allowed use, source/runtime files, scale/axes/origin/hierarchy, mesh/vertex/index counts, material slots and texture dimensions, skeleton/bones/weights/clips, LOD/collision if needed, visual inspection at close/gameplay/far views, integration result and limitations.

Reject or quarantine assets with unclear rights, missing dependencies, broken normals/UVs, poor deformation, severe clipping, inconsistent style, unusable textures, broken exports or unverified provenance. Never silently substitute an unlicensed asset.

### Prioritize by player attention
1. Hero assets: player, key creatures, focal landmarks, central interactables.
2. Framing assets: foreground trees/rocks/buildings and props shaping the view.
3. Navigation assets: paths, landmarks, gates and objective cues.
4. Supporting assets: mid/far vegetation, clutter and background structures.
5. Ambient detail: small plants, debris, particles and distant decoration.

A weak hero asset cannot be hidden by adding ambient detail. Prioritize screen-space visibility and player attention.

## 5. Environment production order

Build in this order; do not decorate a weak foundation:
1. Composition and macro forms: terrain masses, slopes, paths, sight lines, negative space, focal point and foreground/midground/background.
2. Medium forms: authored tree/rock/architecture silhouettes, roots, cliffs, ruins, shrubs and major props.
3. Materials and lighting: terrain blending, bark/stone/foliage response, key/fill balance, shadow direction, exposure and atmosphere.
4. Fine detail: moss, leaf litter, bark breakup, small plants, decals and restrained particles.
5. Motion and state: wind, weather, water, restoration/damage states and interactions.
6. Distance treatment: LODs, impostors where appropriate, fog and background composition.

### Trees and vegetation
A tree is a major silhouette and lighting object, not a trunk with a generic ball canopy. Review trunk taper/base flare/roots/curvature/bark scale; visible primary branching; layered asymmetrical canopy masses and species identity; leaf representation for camera/device; normals/material/alpha behavior; ground integration; coherent wind response; and several genuinely distinct species silhouettes.

Procedural placement should create plausible ecological groupings, negative space and traversal clearance. Randomness must not create floating props, uniform grids, repeated clusters or blocked routes.

### Terrain and architecture
Terrain needs intentional macro relief and integrated material transitions. Paths should sit in the ground and align with collision. Hero landmarks need construction logic, readable silhouettes and clear sight lines. Reject flat single-color surfaces, detached path strips, repeated placement and props without ground contact.

### Distance quality
Review major assets close, at gameplay distance and far away. LOD must preserve silhouette, scale, color grouping and stable motion. Test camera approach and retreat for popping, shimmer, alpha noise and shadow transitions.

## 6. Character and animation production rules

Apply the full character-development and animation specialist skills. Review front/side/back/three-quarter views; face, hair, hands, feet and clothing; material separation; gameplay-distance readability; silhouette against the actual environment; deformation at shoulders/elbows/wrists/hips/knees/ankles/neck; clipping and attachment stability; required idle/locomotion/jump/land/interaction clips; foot contact, weight, balance, anticipation, follow-through and blending; interrupted actions, low frame rate, pause/resume and input changes; and the runtime-loaded asset/controller.

A list of animation clip names is not evidence of good animation. Inspect moving footage. One attractive idle pose does not constitute a finished character.

## 7. Materials, lighting, atmosphere and effects

Treat these as one art-directed system, not independent feature checkboxes.

### Materials
Define response by physical category. Verify color spaces, normal orientation, UV scale, tiling and mip behavior. Use the installed engine's PBR workflow intentionally; PBR alone does not create good art. Reject plastic foliage, uniform roughness, noisy normal detail, excessive metallic values and uncontrolled specular highlights. Inspect bright, dark and grazing-light conditions.

### Lighting and atmosphere
Establish key light, ambient/environment fill and local lights deliberately. Preserve readable values; avoid crushed shadows or washed-out scenes. Fog supports depth, not concealment of missing geometry or weak composition. Bloom, grading, AO and volumetrics must solve a defined problem and fit the mobile budget. Check shadow acne, peter-panning, coverage changes, unstable bias and temporal shimmer in motion.

### Effects and environmental motion
Effects communicate a gameplay event or reinforce identity. Define scale, duration, timing, color, direction, density, audio relationship and cleanup. Keep particles, wind, cloth, foliage and weather coherent. Do not add glow, sparks, fog or shake merely to make the scene look elaborate. Effects must not obscure player, objective, UI or navigation.

### Required rendering and weather capability evaluation

For projects whose approved art direction calls for a rich, cinematic real-time presentation, explicitly evaluate this rendering stack. These are **candidate capabilities to implement and art-direct**, not a checkbox list that must all be enabled at once. Each must earn its cost through a visible improvement in the fixed target frames and on the weakest supported device.

1. **Detailed geometry**
   - Build hero and framing assets with intentional primary, secondary and tertiary forms; use silhouette and screen-space importance to allocate detail.
   - Geometry must have correct scale, grounding, normals, UVs, topology and deformation. Detail should remain readable at gameplay distance rather than becoming visual noise.
   - Use LODs that preserve silhouette and material grouping. Do not inflate triangle counts where normal maps, material breakup or authored silhouettes solve the problem more efficiently.

2. **PBR textures and material authoring**
   - Use a consistent metallic-roughness workflow where supported by the chosen engine and asset pipeline.
   - Validate base-color, tangent-space normal, metallic/roughness and ambient-occlusion inputs, channel packing, color spaces, UV scale, mipmaps and texture compression.
   - Author material variation by surface type: bark, stone, soil, foliage, skin, cloth, leather, metal and wet surfaces must not share one generic response.
   - Inspect under the actual lighting and at multiple distances. High-resolution maps are not automatically better; avoid noisy detail, tiling repetition and memory waste.

3. **Planar reflections**
   - Use planar reflections selectively for surfaces where a clear reflected image materially improves the scene: calm water, polished floors or other deliberate mirror-like surfaces.
   - Define reflection plane, clip plane, render list, update cadence, roughness/blur treatment and fallback behavior. Prevent self-reflection artifacts, clipping errors and reflected objects that should not appear.
   - Planar reflection often requires an additional scene render and can be expensive on mobile. Restrict resolution, update frequency and reflected object set; compare measured GPU/frame-time cost against the visible gain.
   - Do not enable planar reflections globally. If the target device cannot sustain them, use an art-directed lower-cost approximation such as environment probes/cubemaps or authored reflection cues.

4. **Emissive materials and bloom**
   - Use emissive surfaces for actual light-emitting objects and readable focal accents, with controlled intensity and color.
   - Bloom must be thresholded/controlled so only intended highlights contribute. Prevent broad halos, washed-out colors, UI contamination and loss of material contrast.
   - Evaluate bloom enabled/disabled in identical captures. Keep it only when it improves focal hierarchy and remains stable at the target render scale.
   - Where supported, prefer a selective emissive pipeline or layer/mask strategy over making every bright surface bloom.

5. **Volumetric fog**
   - Use volumetric fog only when it adds directional light scattering, depth separation or a clear atmospheric effect that simpler fog cannot achieve.
   - Control density, height, anisotropy/scattering, light interaction and temporal stability. Preserve navigation, landmarks, character readability and color hierarchy.
   - Volumetric methods can be fill-rate and bandwidth intensive. Profile them on the weakest target; provide a quality-tier fallback using height/distance fog, layered cards or authored atmospheric gradients.
   - Never use fog to hide missing geometry, poor terrain composition or insufficient distant assets.

6. **Color grading and rain**
   - Color grading is the final coherent transform for the approved palette and exposure, not a filter used to conceal weak materials or lighting. Preserve highlight detail, shadow readability, skin/material separation and accessibility contrast.
   - Rain must have world-consistent scale, gravity, wind direction, density, depth and camera response. Avoid uniform screen-space streaks that look detached from the environment.
   - Tie rain to world response where appropriate: wet-surface roughness/specular changes, puddles or ripples, splash particles, foliage/cloth motion, mist and audio cues. Add only the elements that support the scene and fit the budget.
   - Validate transitions into/out of rain, interior shelter behavior if present, performance, particle overdraw and visual readability. Rain must not obscure objectives or make the camera view noisy.


7. **Production-quality 3D models**
   - Use actual authored or properly licensed production models for hero characters, creatures, environment assets and focal props. Verify source provenance, license, topology, normals, UVs, scale, rigging/deformation and runtime import.
   - Judge models in the intended camera, lighting and gameplay distance. Inspect silhouette, proportions, surface detail, grounding, material separation and animation—not just a turntable or marketplace thumbnail.
   - Primitive or procedural stand-ins may support blockout and iteration, but must be explicitly labelled and cannot satisfy a final-asset requirement. Procedural models are acceptable only when they meet the same visual and technical bar as authored models.

8. **Procedural noise and natural variation**
   - Use coherent, scale-aware noise for terrain elevation, material breakup, color variation, roughness variation, foliage distribution and other natural patterns.
   - Choose noise type, frequency, amplitude, layering and domain based on the physical scale and material. Combine deterministic seeds with authored masks and constraints so results are reproducible and art-directed.
   - Avoid high-frequency noise that reads as dirt or static, obvious tiled repetition, uniform random scatter, and noise that damages traversal, silhouettes or material readability.
   - Validate noise at close, gameplay and distant views; use controlled A/B captures rather than adding noise to conceal weak geometry or textures.

9. **Roughness authoring**
   - Treat roughness as a primary material-design control, not a default scalar. Define plausible roughness ranges and variation for each material category and weather/state.
   - Verify roughness map channel, color-space handling, UV scale, mip behavior and compression in the actual runtime. Keep metallic and roughness semantics distinct and confirm packed-channel conventions.
   - Inspect broad highlights, grazing angles, wet/dry transitions and motion for specular aliasing, plastic appearance, excessive gloss and unstable sparkle. Use filtering or reduced high-frequency map detail where needed.

10. **Ambient occlusion (AO)**
   - Use AO to reinforce local contact and crevice relationships such as feet-to-ground, object-to-ground, foliage overlap and architectural recesses.
   - Tune radius, intensity, bias and distance to the actual world scale. Avoid dirty halos, black creases, excessive darkening, detached contact shadows and double-darkening when baked AO and runtime AO overlap.
   - Confirm whether AO is baked, screen-space or another method, and verify its effect on dynamic objects, moving cameras and target hardware. Provide a lower-cost fallback when needed.

11. **HDRI sky and environment lighting**
   - Select or author an HDR environment that supports the approved palette, time of day and material response. Verify horizon, sun direction, cloud/sky appearance, exposure and reflected environment agree with the visible scene.
   - Separate sky appearance from environment-lighting intensity where the engine supports it. Check tone mapping, rotation, intensity, color-space/format, mip levels and reflection behavior.
   - Avoid a bright or dramatic sky that produces mismatched ground lighting, clipped highlights or incorrect reflections. Provide a compatible lower-resolution or simpler sky/environment fallback for mobile tiers.

12. **Soft shadows**
   - Choose shadow softness according to light size, world scale and art direction; do not blur every shadow equally.
   - Validate contact, penumbra, direction, bias, resolution, cascade/coverage transitions and temporal stability. Avoid detached shadows, acne, peter-panning, excessive blur and shimmering during camera movement.
   - Measure shadow-map resolution, filtering and caster count on the weakest target. Use selective shadow casters, distance limits and quality-tier fallbacks rather than globally expensive settings.

13. **Particle systems**
   - Give each system a defined gameplay or atmospheric purpose, with authored shape, scale, spawn distribution, velocity, acceleration, lifetime, color, opacity, lighting and motion.
   - Control particle count, overdraw, transparency sorting, update cost and cleanup. Avoid constant confetti-like emission, identical sprites, screen-filling noise and effects that obscure characters, objectives or UI.
   - Inspect at the real camera distance and during motion. Measure worst-case simultaneous systems and provide scalable density/quality tiers.

14. **Subsurface scattering (SSS)**
   - Evaluate SSS selectively for materials where light transport beneath the surface is visible and appropriate, such as skin, leaves, wax or other translucent materials.
   - Use physically and stylistically plausible scattering color, scale, thickness and lighting response. Ensure thickness data and mesh scale are valid where required by the implementation.
   - Avoid waxy skin, glowing foliage, color bleeding and excessive blur. Compare against a well-authored non-SSS material; keep SSS only when the improvement is clear in the actual runtime and affordable on target hardware.

15. **Volumetric light and light shafts**
   - Use volumetric lighting to establish a specific directional-light or atmospheric moment, with believable source direction, occlusion, scattering, density and falloff.
   - Prevent shafts from appearing detached from their light source, passing through opaque geometry incorrectly, flickering with camera motion or washing out scene contrast.
   - Profile fill rate, resolution, temporal accumulation and overdraw. Restrict volumes/lights and provide non-volumetric alternatives such as authored light cards or simpler atmospheric cues on weaker devices.

### Rendering-stack integration gate

Before shipping any of these effects, record for each feature:
- visual purpose and which target frame it improves;
- engine/API and exact version verified;
- implementation scope and quality-tier fallback;
- GPU/frame-time and memory measurements before/after on target hardware;
- temporal artifacts, clipping, aliasing and readability checks;
- evidence that the visual gain is worth the performance cost.

The complete stack is not a universal preset. Build a balanced scene with the few capabilities that serve its art direction; never sacrifice stable frame pacing, gameplay readability or core asset quality to keep an expensive effect enabled.

## 8. Babylon.js and browser 3D notes

These are patterns, not permission to ignore the project's installed version or architecture:
- Prefer a maintained glTF 2.0/GLB pipeline for meshes, PBR materials, skeletons, morph targets and animations where suitable. Verify the exported runtime file, not only the DCC scene.
- Confirm loader registration/import path and dependency version from the lockfile. Avoid duplicate loaders and unpinned production CDNs.
- Inspect imported hierarchy, transforms, coordinate system, scale, bounds, material slots, texture paths, skeleton, animation groups and disposal.
- Use PBR intentionally; metallic-roughness values and texture channels must match the asset pipeline.
- Use instances/thin instances, LOD, shared materials, frozen static transforms/materials, frustum/occlusion techniques and shadow filtering only when supported and measured.
- Avoid uncontrolled transparent foliage overdraw. Compare alpha-test, alpha-blend and opaque-card strategies in the target camera; inspect shimmer and edges in motion.
- Profile CPU/GPU separately: draw calls, visible triangles, shader/material count, texture memory, overdraw, shadow cost, frame-time percentiles, load time and device memory.
- Consider code splitting for large optional systems/assets when it improves first load without destabilizing startup.
- Handle WebGL context loss/browser lifecycle when required by the product.
- Do not add a renderer, post-process pipeline, loader or asset format just because an example uses it. Prove the existing approach is insufficient first.

Official Babylon.js references (verify against installed version):
- glTF preparation/export: https://doc.babylonjs.com/preparingArtForBabylon/dccToGltf
- glTF import: https://doc.babylonjs.com/features/featuresDeepDive/importers/glTF/
- PBR: https://doc.babylonjs.com/features/featuresDeepDive/materials/using/introToPBR
- Scene optimization: https://doc.babylonjs.com/features/featuresDeepDive/scene/optimize_your_scene/
- Shadows/troubleshooting: https://doc.babylonjs.com/features/featuresDeepDive/lights/shadows

## 9. Diagnose visual defects with controlled tests

For flicker, shimmer, popping, z-fighting, shadow instability, clipping, banding, aliasing or material noise:
1. Capture a reproducible clip and note camera path, device, browser, backend, quality tier and scene state.
2. Classify when/where it appears: static vs moving camera, near vs far, bright vs dark, one material vs all, one device vs all.
3. List competing hypotheses; do not prematurely choose a cause.
4. Design the smallest A/B test isolating one variable.
5. Change one variable only; preserve thresholds/classifiers unless explicitly authorized.
6. Compare identical camera, exposure, resolution, scene state and device.
7. Record result, regression risk and whether the hypothesis was supported.

Possible causes include depth precision/z-fighting, alpha coverage/overdraw, shadow precision/bias, LOD transitions, mip filtering, specular aliasing, geometry overlap, skinning and device GPU behavior. They remain hypotheses until tested.

## 10. Fixed visual review protocol

Every meaningful visual milestone produces a review pack:
- approved target board and art-direction brief revision;
- exact commit/build, engine version and asset-manifest revision;
- device/browser/GPU/backend, resolution, orientation and quality settings;
- fixed camera identifiers and matching screenshots;
- short video for animation, camera movement, LOD and environmental motion;
- asset inventory/provenance and placeholder list;
- performance measurements with methodology;
- scorecard and defect IDs.

Required views:
1. Normal gameplay with player, route and objective.
2. Environment establishing view.
3. Hero character close and gameplay-distance views.
4. Hero prop/interactable close and gameplay-distance views.
5. Movement/interaction clip.
6. Distant composition and LOD approach/retreat clip.
7. Worst-case representative scene with effects/vegetation/lighting.

Compare side by side against approved targets. Missing views are NOT REVIEWED; success cannot be inferred from another angle.

## 11. Visual acceptance scorecard

Score each applicable category 0–4:
- **0 Missing/broken:** absent, unusable, visibly broken or contradicts brief.
- **1 Placeholder/weak:** generic, unfinished, incoherent or below target.
- **2 Prototype:** readable and functional but not at approved production target.
- **3 Meets target:** coherent and polished at gameplay distance, no major visible defects.
- **4 Strong:** distinctive and refined across required views and motion.

Categories:
1. Art-direction coherence.
2. Composition and visual hierarchy.
3. Terrain/environment forms.
4. Vegetation/architecture silhouette variety.
5. Hero character/creature.
6. Hero props/interactables.
7. Materials/textures.
8. Lighting/shadows/atmosphere.
9. Animation/deformation.
10. VFX/environmental motion.
11. Distance/LOD stability.
12. UI/readability where applicable.
13. Target-device visual stability/performance.

**Pass criteria:** every applicable category is at least 3; no critical blocker remains; no required final asset is a placeholder; target frames are reviewed at gameplay distance; target-device evidence exists for the supported tier; measured performance meets project budget without visually destructive downgrades; and the owner/reviewer accepts the review pack.

A category may be N/A only with a written reason. Missing device/capture is BLOCKED, not N/A. A 2 is not a production pass. Do not average away a failing category.

Outcomes:
- **PASS:** all applicable criteria met with evidence.
- **FAIL:** evidence shows one or more unmet criteria or blockers.
- **BLOCKED:** required evidence/device/asset/license/approval unavailable.
- **NOT REVIEWED:** no valid review performed.

Automation can validate deterministic facts (asset presence, manifest fields, dimensions, mesh/material/texture budgets, naming, capture generation and artifact upload). It cannot determine beauty, cohesion, expression, composition or animation quality. Human visual review is mandatory.

## 12. Production loop and stop rules

For each major visual system:
1. State the player-visible defect or target gap.
2. Identify affected assets/views and competing causes.
3. Choose the smallest high-impact change.
4. Implement without unrelated changes.
5. Capture the same fixed views and device measurements.
6. Compare baseline and approved target.
7. Update scorecard and defect list.
8. Keep, revise or revert based on evidence.

Stop expansion if the vertical slice fails, hero assets remain placeholders, style consistency breaks, the target device cannot sustain the presentation, provenance is unknown, or review evidence is missing. Do not compensate for weak foundations with more content, particles, bloom, saturation or geometry.

## 13. Required deliverables and reporting

Produce an approved ART-DIRECTION brief, reference board with source/license notes, asset manifest, fixed camera/capture definitions, before/after screenshots/video, scorecard, defect list, target-device performance record, known limitations and blocked checks.

The final report states exact commit/build reviewed, implementation, evidence inspected, category scores and gate outcome, automated checks and limits, device/browser tests actually performed, remaining placeholders/license questions/visual defects, and what remains unverified.

Never claim "AAA", "production quality", "polished", "mobile optimized", "visually verified" or "skill validated" without the required evidence.

## 14. Benchmark principles

Use these games as studies of transferable principles, not promises that a small team can reproduce their production budgets:
- Genshin Impact: scalable identity, controlled color, readable forms, lighting and atmosphere across platforms.
- The Legend of Zelda: Breath of the Wild: silhouette clarity, landmarks, color grouping, traversal readability and restraint.
- Ghost of Tsushima: coherent wind and environmental motion across foliage, cloth and effects.
- Tchia: animation transitions, responsiveness and a coherent small-team identity.
- Valheim: intentional low-poly style can be cohesive; accidental low detail is not art direction.
- Enshrouded: terrain, vegetation, distance detail, biome lighting and iterative runtime review; visible instability must be diagnosed.

## 15. Source references

Official technical documentation:
- Babylon.js glTF preparation/export: https://doc.babylonjs.com/preparingArtForBabylon/dccToGltf
- Babylon.js glTF importer: https://doc.babylonjs.com/features/featuresDeepDive/importers/glTF/
- Babylon.js PBR: https://doc.babylonjs.com/features/featuresDeepDive/materials/using/introToPBR
- Babylon.js scene optimization: https://doc.babylonjs.com/features/featuresDeepDive/scene/optimize_your_scene/
- Babylon.js shadows: https://doc.babylonjs.com/features/featuresDeepDive/lights/shadows

Research background: Genshin Impact visual/platform discussions; Nintendo developer interviews on Breath of the Wild; PlayStation developer material on Ghost of Tsushima environmental effects; Tchia developer interviews; Enshrouded official development updates; Valheim developer/art-direction discussions. Re-check primary sources before making specific technical claims. Do not treat benchmark observations as implementation specifications. Verify APIs against the exact project version.
