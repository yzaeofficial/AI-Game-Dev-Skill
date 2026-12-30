---
name: visual-quality-production
description: Plan, build, diagnose, and verify high-quality real-time 3D game visuals across environments, vegetation, characters, animation, lighting, materials, and visual effects without sacrificing target-platform performance.
status: research-backed
engines: engine-neutral; Babylon.js, Three.js, glTF, and mobile-browser notes
---

# Visual Quality and Presentation Production

## Purpose

Use this skill when a game looks generic, unfinished, flat, repetitive, visually unstable, poorly animated, or noticeably below its intended reference quality. It also applies before production begins, so visual quality is designed and measured rather than postponed until the end.

The goal is not maximum polygon count, photorealism, or copying a successful game. The goal is a coherent visual identity with convincing forms, materials, lighting, animation, environmental response, readable gameplay, and stable performance on the weakest supported device.

A technically running game is not automatically a visually finished game. Gameplay completion, visual acceptance, performance acceptance, and release readiness are separate gates.

## 1. Inspect before changing anything

1. Inspect the current repository, branch, working tree, recent diffs, art-direction documents, asset folders, scene construction, render loop, camera, materials, lighting, animation controller, post-processing, and test evidence.
2. Identify the exact engine and installed version from the lockfile/project manifest. Check the target graphics API, browser/device matrix, and actual runtime build.
3. Inventory shipped and placeholder assets. Record source files, runtime formats, dimensions, texture sizes, mesh/vertex counts, materials, skeletons, clips, LODs, and licensing/provenance where available.
4. Capture the current runtime at fixed, documented camera positions and settings. Include close, normal gameplay, and distant views.
5. Separate observed defects from possible causes. Do not call a tree low quality, a shader unstable, or an animation broken without examining the runtime result.
6. Preserve existing gameplay, architecture, thresholds, classifiers, and performance budgets unless the owner explicitly authorizes a change.

**Required baseline:** a reproducible set of screenshots or video, device/build/settings metadata, asset inventory, and a list of visual defects ranked by player impact.

## 2. Establish an art direction that can be built

Write a short art-direction brief before creating a large asset batch:

- Visual target: stylized, stylized-realistic, realistic, low-poly, or another intentional style.
- Shape language: proportions, silhouette complexity, edge treatment, and level of exaggeration.
- Palette: base colors, accent colors, biome roles, and rules for contrast.
- Material language: how wood, stone, soil, foliage, cloth, metal, skin, water, and magic respond to light.
- Lighting language: time of day, key/fill balance, shadow softness, atmospheric depth, and local light behavior.
- Detail density by camera distance and gameplay importance.
- Character proportions, facial style, clothing construction, and animation personality.
- Environmental motion and VFX intensity.
- Platform-specific quality tiers and non-negotiable visual features.

Use reference games to understand design principles, not to copy their characters, assets, maps, effects, or distinctive trade dress. Keep the style internally consistent. A detailed realistic character in a toy-like world, or highly detailed trees beside primitive terrain, can make the entire scene feel incoherent.

### Benchmark lessons from shipped games

These are transferable observations, not a ranking or a claim that every game uses the same technology:

- **Genshin Impact:** establish visual standards across target platforms early. Readable forms, controlled color, lighting, atmosphere, and scalable rendering must work together; mobile is a real design target, not a late downgrade.
- **The Legend of Zelda: Breath of the Wild:** prioritize clear silhouettes, color grouping, landmarks, curiosity, and readable traversal. More detail is not always better if it harms visual separation or navigation.
- **Ghost of Tsushima:** environmental motion feels coherent when wind, foliage, cloth, particles, and weather share a common directional logic instead of behaving as unrelated effects.
- **Tchia:** convincing movement depends on transitions and responsive animation as much as on individual clips. Small teams benefit from a clear visual identity and carefully chosen high-impact effects.
- **Valheim:** a deliberately simple style can still be cohesive and atmospheric. Its low-poly look is an intentional direction, not evidence that generic low-detail assets satisfy a detailed stylized-realistic brief.
- **Enshrouded:** environment quality is iterative. Terrain, tree silhouettes, distant detail, biome lighting, fog, and indirect illumination require repeated runtime review; distant flicker and shadow instability can remain visible even after other improvements.

## 3. Build a visual hierarchy

For each gameplay view, identify:

1. Primary subject: player, creature, interactable, or objective.
2. Secondary subject: nearby terrain, props, vegetation, or supporting characters.
3. Navigation cues: paths, landmarks, contrast, lighting, and silhouette.
4. Atmosphere: depth, fog, weather, particles, and background movement.

The primary subject must remain readable against the environment. Use composition, value contrast, color grouping, scale, and controlled background detail. Do not solve every readability problem with outlines, bloom, saturation, or UI markers.

Review every important asset at:
- Close inspection distance.
- Normal gameplay distance.
- The smallest common on-screen size.
- The intended mobile resolution and aspect ratio.

If the asset only looks good in a DCC viewport or a close-up screenshot, it has not passed gameplay review.

## 4. Environment and terrain quality

Build environments in layers:

### Macro structure
- Distinct terrain masses, slopes, ridgelines, valleys, cliffs, clearings, water bodies, and traversal corridors.
- A readable route with landmarks and intentional sight lines.
- Meaningful foreground, mid-ground, and background separation.
- Biome identity expressed through landform, vegetation, material, lighting, and weather—not only color grading.

### Medium structure
- Rock formations, roots, fallen trunks, ruins, paths, shrubs, ferns, props, and architectural features.
- Natural transitions between terrain materials and between built and natural surfaces.
- Variation in scale, orientation, spacing, and silhouette.

### Fine detail
- Bark breakup, soil/rock variation, leaf litter, moss, small plants, material normal detail, edge wear, and restrained particles.
- Fine detail must support the larger forms; it cannot compensate for weak macro structure.

Avoid flat single-color terrain, repeated prop placement, obvious procedural grids, floating objects, path strips that look detached from the ground, and repeated identical silhouettes. Procedural variation should support authored composition rather than replace it.

## 5. Tree and vegetation production

Trees are major silhouette and lighting elements. A tree should read as a constructed living form, not a trunk with a generic sphere attached.

### Tree design checklist

- **Trunk:** tapered profile, believable base flare or roots where appropriate, non-uniform curvature, and a silhouette that changes with height.
- **Bark:** material and/or geometry variation, readable roughness, restrained color breakup, and scale-appropriate detail.
- **Branches:** visible primary branching structure; secondary branching where the camera can resolve it. Avoid identical radial spokes.
- **Canopy:** layered, asymmetrical masses with varied cluster sizes and gaps. Keep a recognizable species silhouette.
- **Leaves/needles:** use geometry, cards, or clusters appropriate to the camera and device. Ensure normals, alpha mode, two-sided behavior, and lighting are deliberate.
- **Variation:** author several species and meaningful age/size variants. Randomize rotation and scale within plausible ranges; do not rely on random transforms to disguise one weak model.
- **Ground integration:** roots, fallen leaves, moss, surrounding plants, and contact shadows where appropriate.
- **Motion:** wind should move foliage with coherent direction, phase, amplitude, and damping. The trunk should not bend like a flexible tube unless the species and wind strength justify it.

### LOD and distance strategy

Use measured, camera-aware levels of detail:

- **Near:** full trunk/branch/canopy structure and materials; preserve the silhouette and visible surface detail.
- **Mid:** reduce hidden geometry and fine leaf detail while retaining the species silhouette and canopy depth.
- **Far:** use a stable, low-cost representation that preserves the overall tree mass and color grouping. A billboard may be appropriate at genuinely distant ranges, but should not be the normal gameplay representation if it looks flat.
- **Transitions:** use stable distance thresholds, hysteresis or cross-fading where supported and affordable. Avoid visible popping, sudden scale changes, or switching between incompatible silhouettes.

Test against the actual camera path, not only a static distance chart. Check both camera approach and retreat.

### Vegetation performance

Measure draw calls, instances, visible triangles, overdraw, alpha-tested pixels, shadow casters, texture memory, and frame time. Use instancing or thin instances when supported and appropriate. Batch compatible materials, but do not force unlike species into one material if it damages quality or maintainability. Consider excluding distant or low-impact vegetation from expensive shadow passes after visual A/B testing.

## 6. Character quality and integration

A character is a complete production asset: design, model, materials, rig, deformation, animation, export, runtime integration, and evidence.

Review:
- Distinct silhouette and believable proportions for the chosen style.
- Face, eyes, hair volume, hands, feet, and clothing construction at actual gameplay distance.
- Material differentiation: skin, hair, cloth, leather, metal, and accessories should not share one generic response.
- Clean topology and UVs; correct normals and texture color space.
- Joint deformation at shoulders, elbows, wrists, hips, knees, ankles, neck, and face where applicable.
- Stable scale, orientation, root, skeleton hierarchy, attachment sockets, and collision relationship.
- Clothing/hair clipping and accessory detachment during the full animation set.
- Reimported runtime asset, not only the source DCC scene.

Do not accept a character because a single idle pose looks good. Review front, side, back, close-up, gameplay-distance, and moving views. Keep placeholders visibly marked and block them from release if final character assets are required.

For detailed modeling, rigging, retargeting, and character integration, also use [Game Character Development](../characters/SKILL.md).

## 7. Animation quality

Create clips around player actions and transitions, not as an isolated collection of files.

Baseline as required by the game:
- Idle with subtle secondary motion.
- Walk, run, sprint, turn, start, and stop.
- Jump, fall, land, and recovery.
- Gather, interact, inspect, activate, equip, and other game-specific actions.
- Creature locomotion and reactions where relevant.

Review:
1. Weight transfer, balance, anticipation, follow-through, and readable intent.
2. Foot contacts, foot sliding, ground penetration, floating, and root-motion consistency.
3. Transitions between states, including interrupted actions and rapid input changes.
4. Animation behavior at low frame rates and after pause/resume.
5. Camera framing and silhouette through the full motion.
6. Event timing and gameplay synchronization.

Use explicit state transitions and blending. Do not abruptly swap clips when the pose difference is visible. Do not let animation events become the only authority for irreversible gameplay state changes. Keep visual animation separate from gameplay movement unless root motion is an intentional, documented contract.

For state machines, blending, retargeting, root motion, and IK, also use [Runtime Animation Systems](../animation/ANIMATION-SYSTEMS.md).

## 8. Materials, lighting, and atmosphere

### Materials
- Use a consistent physically based material workflow where supported.
- Give each material a plausible roughness/metalness response. Most natural materials are not metallic.
- Check texture color spaces, normal map conventions, UV scale, tiling, mipmaps, anisotropy, and compression.
- Avoid universal high gloss, excessive saturation, flat albedo-only materials, and noisy normal detail.
- Inspect materials under the actual environment lighting, not only a neutral preview sphere.

### Lighting
- Establish the main light direction and time-of-day logic.
- Add ambient/indirect fill so important forms remain readable.
- Use shadows to ground objects and support depth, not as a substitute for contact or geometry.
- Balance exposure across bright sky, foliage, skin, dark surfaces, and emissive effects.
- Use fog and atmospheric perspective to separate distance layers.
- Keep bloom, tone mapping, color grading, volumetrics, and screen-space effects restrained and purposeful.
- Validate day/night or weather transitions if the game supports them.

### Atmosphere
Fog, rain, wind, drifting leaves, dust, water, and ambient sound should reinforce the same environment state. Avoid unrelated particles everywhere. Effects should clarify weather, magic, movement, or interaction.

## 9. Visual effects and ability feedback

Every effect needs a gameplay purpose, visual hierarchy, timing, and performance budget.

Define an effect brief:
- Trigger and owning gameplay event.
- Start delay, duration, peak, fade, and cancellation behavior.
- World/local coordinate space and attachment point.
- Shape, color, motion, scale, and material.
- Audio and camera feedback relationship.
- Quality-tier behavior and reduced-motion/accessibility handling.
- Cleanup and pooling/lifecycle requirements.

Build a consistent effect language for:
- Interaction and gathering feedback.
- Ability charge, activation, sustain, impact, and cooldown.
- Healing, restoration, protection, or elemental effects.
- Footsteps, dust, leaves, splashes, and environmental contact.
- Weather, wind, ambient life, and zone transitions.
- UI-linked feedback and objective confirmation.

Use a readable sequence: anticipation → action → result → fade/recovery. Distinguish friendly, dangerous, interactable, and environmental effects through shape, motion, timing, and color—not color alone. Keep particles and glow from obscuring the player, objective, or terrain.

Avoid effects that are always active without a gameplay reason, excessive bloom, uniform particle sizes, identical looping motion, and effects that continue after their owner is disposed or the action is cancelled.

## 10. Diagnose visual flicker and instability

Never assume all flicker has one cause. Record a minimal reproduction and test these hypotheses separately:

| Symptom | Possible cause | Discriminating checks |
|---|---|---|
| Thin leaves shimmer during camera movement | Temporal/spatial aliasing, alpha-tested foliage, undersampling | Compare opaque and alpha variants; inspect at fixed and moving camera; test supported AA modes |
| Whole object or shadow crawls | Shadow-map resolution/filtering, bias, cascade or light-frustum instability | Temporarily disable shadows; compare object edges with shadow edges; inspect light/camera movement |
| Two surfaces flash where they overlap | Z-fighting / depth precision | Inspect coplanar or near-coplanar surfaces, depth range, and geometry overlap |
| Tree suddenly changes shape | LOD popping, impostor mismatch, culling bounds | Record approach/retreat path and exact switch distance; inspect bounds and transition logic |
| Bright speckles move across a surface | Specular aliasing, normal-map detail, roughness or temporal sampling | Disable normal/specular contribution separately; inspect mipmaps and roughness |
| Entire frame flashes or exposure pulses | Lighting, post-process, shader, resource, or state update | Capture frame timing and render passes; isolate post-processing and dynamic lighting |

### Required diagnostic sequence

1. Capture the same scene and camera pose with the issue present.
2. Record device, browser, engine version, graphics backend, resolution, quality settings, frame rate, and asset identifiers.
3. Separate the affected layer: geometry, foliage alpha, material, shadow, LOD, post-processing, or whole frame.
4. Test one hypothesis at a time. Disable or replace one feature temporarily only in a diagnostic build.
5. Change one responsible variable at a time and compare identical camera paths.
6. Re-test the suspected cause on the weakest target device.
7. Add a regression capture/test or documented manual test.
8. Report confirmed root cause, rejected hypotheses, and remaining uncertainty.

Do not randomly increase shadow resolution, change depth bias, disable all foliage, or switch antialiasing modes and call the result a fix. Do not change test thresholds or classifiers to make a visual test pass. If the issue cannot be reproduced, report it as unverified.

## 11. Platform quality and performance

Visual quality must be planned against the actual target device. Avoid universal triangle, texture, draw-call, or bone limits; derive budgets from profiling and device coverage.

Measure:
- CPU and GPU frame time where available; average FPS alone is insufficient.
- Frame-time percentiles and long-frame frequency.
- Draw calls, visible triangles, material switches, overdraw, shadow casters, and active instances.
- Texture dimensions, formats, decoded/GPU memory estimates, and asset download/decode time.
- Scene load time, memory peaks, garbage collection, and repeated scene lifecycle behavior.
- Sustained performance and thermal behavior on mobile.
- Quality and stability at the real display resolution.

Use quality tiers only if the game has a real settings system. Preserve core silhouette, gameplay readability, and material identity at lower tiers. Scale expensive shadows, foliage density, particle counts, post-processing, and distant detail based on measured cost. Never use a low preset as an excuse for missing or unfinished assets.

Optimization order:
1. Remove unused assets, duplicate work, unnecessary render passes, and invisible objects.
2. Reduce avoidable material changes and excessive transparency/overdraw.
3. Reuse geometry and materials where visually appropriate.
4. Add or tune LODs and culling based on camera evidence.
5. Compress/resize textures and select formats supported by the target devices.
6. Scale shadow and post-process cost after controlled visual comparison.
7. Re-run the same workload and compare multiple captures.

## 12. Babylon.js and browser 3D notes

This section is a workflow, not a substitute for version-matched API documentation.

1. Read exact `@babylonjs/core`, loader, and related package versions from the lockfile.
2. Preserve the project's current engine, scene, asset loader, and render-loop ownership.
3. Confirm glTF/GLB import results: hierarchy, transforms, materials, textures, skeletons, animation groups, and bounds.
4. Inspect engine capabilities and selected WebGL/WebGPU backend on the target browser/device.
5. Review antialiasing and post-processing as a controlled set of alternatives. MSAA, FXAA, and TAA have different costs and artifacts; availability and behavior depend on backend and version.
6. Validate shadow map configuration, filtering, bias, light frustum, and shadow-caster lists. Soft filters can have different performance and stability characteristics.
7. Use instances/thin instances for repeated vegetation only after verifying per-instance variation, bounds, animation, shadow behavior, and disposal.
8. Use animation groups and supported blending for imported character clips; map them into the existing state machine.
9. Check context loss, device resume, resize, orientation, asset disposal, and low-memory behavior.
10. Test a clean production bundle on the actual target device.

Official documentation:
- Babylon.js PBR materials: https://doc.babylonjs.com/features/featuresDeepDive/materials/using/introToPBR
- Babylon.js shadows: https://doc.babylonjs.com/features/featuresDeepDive/lights/shadows
- Babylon.js mesh LOD: https://doc.babylonjs.com/features/featuresDeepDive/mesh/LOD
- Babylon.js instances: https://doc.babylonjs.com/features/featuresDeepDive/mesh/copies/instances
- Babylon.js animation: https://doc.babylonjs.com/features/featuresDeepDive/animation/
- Babylon.js default rendering pipeline: https://doc.babylonjs.com/features/featuresDeepDive/postProcesses/defaultRenderingPipeline
- Babylon.js glTF import: https://doc.babylonjs.com/features/featuresDeepDive/importers/glTF/

Check each API against the installed version. Documentation links may evolve; do not claim an API or rendering feature is verified until it has been checked and tested in the target project.

## 13. Visual acceptance gates

A project should not be called visually finished until each applicable gate has evidence.

| Gate | Pass evidence |
|---|---|
| Art direction | Approved brief; consistent silhouette, palette, material, lighting, and detail rules |
| Environment | Gameplay-camera captures show authored macro/mid/fine structure and readable landmarks |
| Vegetation | Multiple intentional silhouettes; close/mid/far views; no obvious repetition or unstable transitions |
| Character | Reimported model passes material, deformation, clipping, and gameplay-distance review |
| Animation | Required clips and transitions pass normal and low-frame-rate review |
| Materials/lighting | Representative surfaces read correctly under runtime lighting; no distracting instability |
| VFX | Trigger, timing, readability, cleanup, and accessibility behavior verified |
| Stability | Flicker/artifacts reproduced, diagnosed, and regression-checked or explicitly marked unresolved |
| Performance | Measurements from representative scenes on the weakest supported target |
| Integration | Clean production build loads assets without missing-resource or lifecycle errors |
| Provenance | Asset origin, license, creator, modifications, and attribution requirements recorded |

For every gate, use one of: **pass**, **fail**, **blocked**, or **not tested**. A still image cannot prove animation, lifecycle, performance, or stability. CI passing does not prove visual quality unless the CI job actually performs the relevant visual/runtime checks and retains reviewable evidence.

## 14. Required visual review pack

For each milestone, retain:
- Fixed-camera screenshots: close, gameplay, and distant views.
- Short camera-motion capture for foliage, shadows, LOD, and animation.
- Character turntable and representative animation clips.
- Before/after captures with identical camera, resolution, settings, and lighting.
- Device/build/engine/backend metadata.
- Asset manifest and provenance.
- Performance measurements and quality-tier settings.
- Failed cases, known limitations, and untested checks.

Name files consistently, for example:
`zone-01_tree-oak_gameplay_before.png`,
`zone-01_tree-oak_gameplay_after.png`,
`player_walk_side_device-android.mp4`.

Do not select only flattering screenshots. Keep representative failures and edge cases.

## 15. Common production mistakes to prevent

- Treating a playable prototype as a visually finished game.
- Leaving placeholder or primitive assets in a release path.
- Repeating one tree mesh with only random rotation/scale.
- Building a sphere canopy without visible branch structure or species identity.
- Using flat terrain and relying on fog/bloom to create depth.
- Mixing incompatible art styles across characters, props, terrain, and UI.
- Adding high-detail assets without considering the gameplay camera.
- Making characters with a good still pose but weak deformation and transitions.
- Treating a folder of animation clips as a complete animation system.
- Adding particles and glow without gameplay meaning, hierarchy, or cleanup.
- Applying expensive rendering effects before profiling the target device.
- Fixing visual flicker by guessing or changing multiple variables at once.
- Treating LODs, shadows, and transparency as independent from one another.
- Declaring visual acceptance from source inspection, a concept image, or a green CI badge alone.
- Optimizing away the intended art direction without recording the quality tradeoff.
- Copying a reference game's recognizable assets or style too literally.

## 16. Deliverables and reporting

A completed visual-quality milestone should provide:
- Art-direction brief and reference notes.
- Asset inventory and provenance manifest.
- Runtime captures and short motion evidence.
- Before/after comparison using identical settings.
- Performance results from named device/build/settings.
- Acceptance-gate status with evidence links.
- Confirmed root causes and rejected hypotheses for visual defects.
- Remaining limitations and items not tested.

Use precise status language. “Looks better” is feedback, not verification. “Verified on Android” requires an actual Android runtime test. “No flicker” requires a documented camera-motion test over the relevant scene and settings.

## Research and provenance

This is original guidance written for this repository. No third-party skill text or game assets are copied.

Reviewed design/production references:
- HoYoverse/Genshin development and rendering presentation (multi-platform art standards, lighting, shadowing, atmosphere): https://www.hoyolab.com/article/19042179
- Sucker Punch / PlayStation Blog, Ghost of Tsushima visual effects and shared wind system: https://blog.playstation.com/2020/07/17/ghost-of-tsushima-the-visual-effects-of-tsushima/
- Game Informer interview on Breath of the Wild's visual direction and readability: https://www.gameinformer.com/b/features/archive/2017/03/06/the-art-of-the-legend-of-zelda-breath-of-the-wild.aspx
- Unreal Engine interview with the Tchia team on art direction and locomotion: https://www.unrealengine.com/en-US/developer-interviews/how-awaceb-used-unreal-engine-to-bring-the-world-of-tchia-to-life
- Keen Games / Enshrouded official updates on environment, lighting, distant detail, and visual fixes: https://www.enshrouded.com/news
- NVIDIA GDC presentation on hashed alpha testing and temporal artifacts: https://research.nvidia.com/sites/default/files/pubs/2017-07_The-Surprising-Effectiveness/nvstoc.pdf

Research sources support the design observations and investigation leads; they do not prove that a particular project has the same implementation or defect. Verify all technical behavior in the target engine/version.
