---
name: game-character-development
description: Design, create, rig, animate, integrate, and verify game-ready humanoid or creature characters. Use when creating or improving player characters, NPCs, enemies, creatures, character models, skeletons, animation clips, or character runtime integration.
status: reviewed
engines: vendor-agnostic; Babylon.js integration notes included
---

# Game Character Development

## Purpose

Produce characters that communicate identity clearly, deform correctly, animate convincingly, integrate reliably with the selected engine, and stay within the target platform's rendering and memory budgets.

A character is a complete production asset, not just a mesh. The deliverable includes a design brief, model, materials, rig, animation set, export, engine integration, and verification evidence.

For a focused Blender + MPFB 2 + optional MakeHuman workflow, use [Blender + MPFB + MakeHuman Character Pipeline](BLENDER-MPFB-PIPELINE.md).

## 1. Inspect before creating

Before changing or generating an asset:

1. Inspect the game repository, asset directories, character loader, controller, animation state machine, camera distance, coordinate conventions, scale, skeleton conventions, and build pipeline.
2. Identify the exact engine and package versions, supported model format, target device, and current character asset state.
3. Locate existing locomotion, interaction, combat/action, and equipment systems. Do not create a parallel controller or animation system without a demonstrated need.
4. Record current asset sizes, texture dimensions, mesh/vertex counts, bone counts, animation clips, and runtime performance when available.
5. Separate confirmed project requirements from assumptions. Ask for approval before changing the character's identity, gameplay role, or overall art direction.

## 2. Character identity and design brief

Write a concise brief before modeling:

- Role in the game: player, NPC, creature, or enemy.
- Gameplay purpose and expected player interactions.
- Personality, background, motivations, and recognizable behavioral traits.
- Body plan, proportions, age-appropriate presentation, clothing, accessories, and equipment.
- Primary silhouette and distinctive visual features.
- Color/material palette and how the character reads against the environment.
- Required locomotion, interaction, and action animations.
- Camera distance and expected screen size during play.
- Technical constraints: engine, platform, model format, rig type, texture budget, and performance target.

Design for the actual game camera. A detailed face or small accessory is not useful if it cannot be read at normal gameplay distance.

### WILDRUNE art-direction profile

When this skill is used for WILDRUNE, combine these influences into one consistent style:

- **Grounded fantasy realism:** believable anatomy, natural proportions, convincing cloth, leather, wood, stone, and surface response.
- **Stylized realism:** deliberate shape language, readable silhouettes, expressive but restrained features, and artistic control over detail. Avoid toy-like proportions and blocky default primitives.
- **Dark atmospheric fantasy:** restrained color grading, layered forest depth, subtle magical accents, ancient motifs, and mood conveyed through lighting and environment.
- **Cinematic presentation:** clear subject separation, coherent key/fill/rim lighting, controlled contrast, and camera-aware composition.
- **Android-first scalability:** preserve the art direction through efficient geometry, texture reuse, LODs, sensible material counts, and scalable effects rather than relying on expensive rendering features.

This is a combined direction, not three competing presets. Do not imitate a specific game's character designs or use a recognizable third-party character as a template.

## 3. Reference and concept stage

1. Collect references for anatomy, clothing construction, materials, silhouette, and intended mood.
2. Record source and usage rights for every reference and generated asset.
3. Create front, side, and back views or a clear turnaround when the model requires it.
4. Check silhouette at the actual gameplay camera distance and at a small thumbnail size.
5. Confirm the design supports the required poses and movement. Avoid clothing, hair, accessories, or proportions that obstruct joints or clip through the body.
6. Get design approval before expensive modeling, rigging, or paid generation work.

Output: approved character brief, reference sheet, proportion notes, and asset checklist.

## 4. Modeling and materials

1. Choose a modeling route that fits the project: existing licensed asset, manual Blender modeling, procedural modeling, or an approved image-to-3D workflow.
2. Preserve a clean, editable source project. Keep source meshes separate from exported runtime assets.
3. Use sensible topology around shoulders, elbows, wrists, hips, knees, ankles, neck, and face deformation areas.
4. Keep separate objects only when they need independent materials, animation, visibility, or equipment behavior.
5. Apply consistent real-world scale and transforms; document the character's forward axis, up axis, origin, and ground contact.
6. Use physically based material values that suit the material. Avoid making every surface equally glossy, saturated, or rough.
7. Use texture atlases or shared materials where they reduce draw calls without harming quality.
8. Create simplified LODs or reduced variants when profiling shows they are useful.
9. Check normals, UV seams, texture color space, material slots, transparency, and missing textures before export.

Do not claim a model is game-ready because it looks good in a sculpting viewport. Review it under the game's lighting and camera.

## 5. Rigging and deformation

1. Select a skeleton compatible with the project's animation source and runtime.
2. Define a neutral rest pose and document bone names, hierarchy, axes, and scale.
3. Skin the mesh with normalized weights and sensible influence counts for the target runtime.
4. Test deformation at shoulders, elbows, wrists, hips, knees, ankles, neck, and any distinctive body parts.
5. Test extreme but plausible poses, not only the neutral pose.
6. Check for collapsing volume, twisting, candy-wrapper deformation, mesh intersections, detached accessories, and feet passing through the ground.
7. Keep equipment and attachments on explicit sockets or named bones where the engine expects them.
8. Reopen or reimport the exported asset and repeat the deformation checks. Do not rely only on the DCC source scene.

Output: rigged source asset, skeleton contract, deformation test captures, and exported runtime model.

## 6. Animation production

Create only the clips the game needs. Start with a shared neutral pose and a consistent skeleton contract.

Typical baseline clips:

- Idle: breathing, weight shifts, subtle secondary motion.
- Walk and run: clear foot contacts, believable weight transfer, stable body motion.
- Sprint: distinct cadence and posture, not merely a faster walk.
- Start/stop and turn: avoid instant direction changes when the controller requires transitional motion.
- Jump, fall, and land: clear anticipation, airborne pose, and grounded recovery.
- Interaction: reach, touch, gather, inspect, or activate as required by gameplay.
- Hit/reaction or other game-specific actions only when required by the design.

Animation review:

1. Inspect key poses for balance, intent, and readable silhouette.
2. Review motion at normal gameplay speed and camera distance.
3. Check loop closure, foot sliding, foot penetration, floating, root-motion assumptions, and transition pops.
4. Check that clips start from compatible poses or use explicit transition/blending rules.
5. Keep animation naming stable and record duration, loop setting, and root-motion behavior.
6. Use animation retargeting only after checking skeleton compatibility, rest pose, bone mapping, and scale.
7. Prefer engine-supported animation groups/state transitions over ad-hoc per-frame bone manipulation unless procedural animation is justified.

Output: named animation clips, clip manifest, and review captures.

## 7. Export and engine integration

Use a runtime format supported by the project, commonly glTF 2.0/GLB for web 3D. Export a clean asset with only required meshes, materials, skeletons, and clips.

For Babylon.js projects:

1. Confirm the installed Babylon.js and loader package versions from the project lockfile/package manifest.
2. Use the project's existing glTF loader setup; do not add a second loader or pull production packages from an unpinned CDN.
3. Inspect imported mesh names, skeletons, animation groups, materials, transforms, and bounding information after loading.
4. Map imported animation groups to the existing character controller/state machine. Keep movement authority in the existing gameplay controller.
5. Confirm character forward direction, ground offset, collision capsule, root transform, and camera framing.
6. Keep visual animation separate from authoritative gameplay movement unless the project explicitly uses root motion.
7. Verify equipment attachment, interaction points, and character disposal/lifecycle behavior.
8. Re-test a production build, not only the development preview.

Official Babylon.js references:
- glTF 2.0 loader: https://doc.babylonjs.com/features/featuresDeepDive/importers/glTF/
- PBR materials: https://doc.babylonjs.com/features/featuresDeepDive/materials/using/introToPBR
- Mesh LOD: https://doc.babylonjs.com/features/featuresDeepDive/mesh/LOD

These pages describe current documentation, not a guarantee that every API matches the project's installed version. Confirm version-specific APIs before coding.

## 8. Mobile performance and visual quality

Measure on the actual target device. Do not invent universal polygon, texture, or bone limits.

Record at minimum:

- Runtime asset file size and download/decode time.
- Mesh count, vertex/index count, material count, texture dimensions, and texture memory estimate.
- Skeleton bone count and active animation cost.
- Frame time and sustained frame rate during representative gameplay.
- Memory use, load time, and behavior after repeated scene transitions.
- Thermal/performance changes during a sustained session when device testing is available.

Optimization order:

1. Remove unused meshes, materials, textures, and animation data.
2. Reduce unnecessary material changes and duplicate assets.
3. Resize or compress textures based on actual screen coverage and quality.
4. Add LODs or simpler distant variants when measurements justify them.
5. Reduce costly transparency, hair cards, layered clothing, and real-time effects where they dominate cost.
6. Re-test appearance at the real camera distance after every optimization.

Keep a quality ladder (low, balanced, high) only when the project has a real settings system. Make the balanced preset the baseline for the target Android device.

## 9. Acceptance gates

A character is not complete until evidence passes each applicable gate.

| Gate | Required evidence |
|---|---|
| Design | Approved brief, readable silhouette, reference provenance, camera-distance review |
| Model | Clean export, correct scale/orientation, valid materials and textures |
| Rig | Reimported model passes joint and accessory deformation poses |
| Animation | Required clips play, loops close, transitions do not visibly pop, foot contact is acceptable |
| Integration | Existing controller triggers the right clips; collision, camera, interaction, and lifecycle work |
| Performance | Measurements collected on target device; no unacceptable sustained slowdown or memory growth |
| Release | Clean production build loads the final asset with no missing-resource errors |

If a gate cannot be tested, mark it **blocked** or **not tested** and state why. Never mark a gate passed based only on a still image or source-file inspection.

## 10. Debugging workflow

When a character looks wrong or behaves incorrectly:

1. Reproduce the problem in the target scene and record the exact asset, clip, device, and camera state.
2. Inspect import warnings, console output, skeleton hierarchy, animation-group names, transforms, and asset version.
3. Find the first point where the source asset and runtime result diverge.
4. Form one testable hypothesis at a time.
5. Change the smallest responsible part: source mesh, weights, clip, export settings, loader mapping, or controller transition.
6. Reimport from a clean state and rerun the failed gate plus related regression checks.
7. Record the root cause and evidence. Do not hide symptoms with arbitrary scaling, offsets, or per-frame patches.

## 11. Deliverables and handoff

Each completed character should include:

- Character brief and approved references.
- Editable source file(s).
- Runtime export(s).
- Skeleton and coordinate contract.
- Animation clip manifest.
- Import/integration notes.
- Performance measurements where available.
- Gate checklist with evidence links.
- Known limitations and untested items.

Use descriptive, stable filenames and version the asset when its skeleton, material layout, or animation contract changes.

## Research provenance

This is an original, engine-neutral workflow written for this repository. It does not vendor or reproduce third-party skill files.

Reviewed workflow reference:
- [luccacerfz/character-factory-skills](https://github.com/luccacerfz/character-factory-skills), especially its staged character design, rig, animation, review, and engine-integration gates. Upstream license: MIT. Reviewed revision: `948b2c0f5717a0bb1afdc9cabbeeb6a888a13a37` (2026-12-22). No upstream files copied.

Additional discovery lead, not incorporated:
- [MengTo/Skills — game-dev-character-model](https://github.com/MengTo/Skills/tree/main/agent-skills/game-development/game-dev-character-model). Its scope includes realistic character modeling, rigging, GLB output, and visual review. Redistribution license was not established during this review, so no content was copied.

Babylon.js API guidance is linked to official documentation above and must be checked against the project's installed version.
