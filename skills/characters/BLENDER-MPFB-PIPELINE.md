---
name: blender-mpfb-makehuman-character-pipeline
description: Generate, rig, prepare, export, license-check, and validate reusable humanoid game characters with Blender, MPFB, and optional MakeHuman integration.
status: research-backed
engines: engine-neutral; GLB/glTF 2.0; Babylon.js, Three.js, Godot, Unity, and Unreal integration requires target-engine validation
---

# Blender + MPFB + MakeHuman Character Pipeline

## Purpose

Use Blender with MPFB 2 to create editable humanoid characters, rig them for animation, prepare production exports, and validate the resulting GLB in the target game engine.

This is a focused production workflow, not a replacement for the general [Game Character Development](SKILL.md) skill. Use the general skill for character design, animation direction, performance budgets, and game integration; use this guide for the Blender/MPFB/MakeHuman asset pipeline.

## 1. Understand the toolchain

- **Blender** is the authoring and processing environment: mesh inspection, materials, rig review, cleanup, animation preparation, and export.
- **MPFB 2** is a Blender extension that creates and edits human characters, supports parametric body shaping, adds rigs, and manages MakeHuman-compatible assets.
- **MakeHuman** is an optional companion application and asset ecosystem. MPFB 2 can be used without installing the standalone MakeHuman application. Install MakeHuman only when the workflow needs its application-specific features or direct integration.
- **glTF 2.0 / GLB** is the portable runtime handoff format. It does not preserve every Blender-specific shader, modifier, constraint, or procedural feature, so prepare and validate the exported result rather than assuming viewport parity.

Do not treat these tools as one license or one executable. Their code, bundled assets, optional asset packs, and generated outputs have separate license and provenance rules.

## 2. Version and installation gate

Before creating a production asset:

1. Record the exact Blender version, MPFB extension version, MakeHuman version if installed, operating system, and target engine/runtime version.
2. Check the current MPFB installation documentation and Blender Extensions listing. The reviewed MPFB 2 getting-started documentation states Blender 4.2.0 or newer; the Blender Extensions listing reviewed for this guide identifies MPFB 2.0.18 and Blender 4.2 LTS or newer.
3. Install MPFB through Blender's supported Extensions interface where possible. Avoid undocumented manual module copying unless a reproducible installation issue requires it.
4. If using standalone MakeHuman integration, verify the currently supported MakeHuman version and connection settings from the matching official documentation.
5. Save a clean test .blend file, create one basic human, add a rig, and confirm that the extension works before building a large character batch.
6. Pin versions for automated/headless builds. Re-test before upgrading Blender or MPFB because Python APIs, extension packaging, and exporter behavior can change.

**Reference implementation note:** the reviewed CharacterCreator project documents Blender 5.2.2 and MPFB 2.0.17 for its own headless build. That is a project-specific tested combination, not a universal minimum or a guarantee for other versions. Its script/API calls must not be copied into another project without checking the installed MPFB version.

## 3. Create the base character

1. Start from a written character brief: role, silhouette, body proportions, clothing, camera distance, animation needs, and target platform.
2. Create a new human with MPFB. Use its parametric controls to establish broad proportions first; refine details only after checking the silhouette at the intended gameplay camera distance.
3. Choose a neutral, documented base pose and consistent real-world scale.
4. Add required body assets in a controlled order: body, eyes, brows, lashes, teeth, hair, clothing, and accessories.
5. Keep editable source assets and the original .blend scene. Do not make the exported GLB the only copy of the character.
6. Avoid unnecessary geometry, hidden body surfaces, duplicate materials, and assets that cannot be seen at gameplay distance.
7. Record which MPFB/MakeHuman asset packs are used. Do not assume every community pack has the same license as the core system assets.

For a workflow that uses standalone MakeHuman, treat it as a separate upstream authoring step and verify that the character, rig, materials, and assets survive the handoff into Blender. MPFB 2 does not require standalone MakeHuman for its basic character-generation workflow.

## 4. Rig and deformation

1. Select a rig that matches the target engine's skeleton and animation strategy. MPFB offers rigging options; the reviewed reference project uses the `game_engine` rig, but that choice is not automatically correct for every engine.
2. Record bone names, hierarchy, rest pose, forward/up axes, root-bone behavior, and scale.
3. Confirm that the mesh is skinned to the intended armature and that weights are normalized within the target engine's supported influence limits.
4. Test shoulders, elbows, wrists, hips, knees, ankles, neck, hands, and any character-specific deformation areas.
5. Check clothing and hair for clipping, detached accessories, and weight-transfer problems.
6. If the character uses body-shape sliders or morph targets, test extreme combinations. Bone placement may need to follow the same shape changes; do not assume morphing the mesh alone keeps the skeleton aligned.
7. Keep the original editable rig and meshes. Use an export copy or duplicate for destructive export preparation.

## 5. Animation readiness

- Confirm the rig can be animated with the project's intended source clips or animation system.
- Create or retarget only the clips the game requires: idle, walk, run, turn, jump/fall/land, and relevant interactions.
- Check rest-pose compatibility, bone mapping, root motion, loop closure, foot contact, and transition behavior.
- Test clips on the exported GLB, not only inside Blender.
- If morph targets are part of the runtime character customizer, verify that the target engine supports the exported morphs and that any skeleton/joint corrections are represented in a documented, tested runtime contract.

Do not claim that a rig is animation-ready merely because it has bones. At minimum, test a locomotion clip and inspect the resulting deformation in the target engine.

## 6. Prepare and export GLB

Use a non-destructive export workflow:

1. Duplicate the source character or use the MPFB export-copy feature where available.
2. On the export copy, apply or bake only the modifiers, shape keys, helper geometry, and procedural features that the target runtime cannot support.
3. Remove unused objects, hidden helpers, unused materials, and unneeded animation data.
4. Convert Blender-specific materials to portable glTF PBR materials. Bake procedural appearance into textures when necessary.
5. Keep only the required meshes, armature, skin weights, morph targets, materials, and animation clips.
6. Confirm units, character forward direction, up axis, root position, ground contact, and naming conventions.
7. Export GLB with the target engine's supported glTF feature set. Do not enable extensions without confirming target-loader support.
8. Keep source .blend and export settings alongside the GLB so the export can be reproduced.

MPFB's documented export-copy workflow can create a processed duplicate and handle common preparation tasks such as shape-key baking, modifier management, helper-geometry removal, and optional facial animation targets. Check the installed MPFB version's documentation for the exact controls and behavior.

## 7. License and asset provenance gate

Keep separate records for source code and graphical assets.

| Component | Reviewed license position | Required handling |
|---|---|---|
| MPFB 2 extension source code | GPL-3.0-or-later in the reviewed MPFB project | Do not copy or bundle its code casually. Review GPL obligations before redistributing or integrating code. |
| MakeHuman source code | AGPL in the MakeHuman project's published license summary | Treat the application code separately from generated character data. |
| Core MakeHuman/MPFB graphical assets | MakeHuman Community documents core assets such as base meshes, targets, textures, clothes, rigs, poses, and expressions as CC0 1.0 | Preserve source provenance; verify the exact asset belongs to the CC0 core set. |
| Optional/community asset packs | May be CC0, CC-BY, or another license | Check the pack's current license and each asset's metadata/header. Never infer CC0 from the tool name. |
| Project-authored geometry and procedural data | Depends on the project's own rights and source inputs | Record authorship and the chosen license. |
| Generated GLB | Can be CC0 when it contains only CC0 inputs and project-owned data that the project owner releases under CC0 | Do not label a mixed or uncertain export CC0. Retain attribution obligations from any CC-BY or other licensed source. |

Before a build is accepted:

1. Create an asset manifest containing asset name, file path, author/source, license identifier, and the exported files that include it.
2. Verify asset-pack metadata and the individual asset's license marker where the format provides one.
3. Fail the build or quarantine the asset if its license is missing, conflicting, or unknown.
4. Include a license summary in the GLB extras or a sidecar manifest when supported.
5. Re-check the manifest whenever clothing, hair, textures, targets, rigs, or other source assets change.
6. Do not infer that MPFB's GPL code license applies to the exported character data, or that CC0 asset licensing makes MPFB's source code CC0.

**Important:** the CharacterCreator reference repository explicitly declares its own generated output CC0 only where all sources are CC0 or project-authored data. Its license notes also state that third-party CC-BY inputs retain attribution requirements and unknown-license inputs are not released. That is the right type of per-file rule to adopt; its exact output license declaration belongs to that project and must not be copied as a blanket license for another project's exports.

## 8. Validate the exported asset

Run checks on the actual GLB:

- Parse it with a glTF validator and resolve all external or embedded resources.
- Re-import it into Blender and load it in the target engine.
- Confirm the expected meshes, materials, textures, armature, skin weights, morph targets, and animation clips are present.
- Check scale, axes, root orientation, ground contact, bounding volume, and collision alignment.
- Play representative animations and test deformation at major joints.
- Test material appearance under the game's lighting; fix unsupported procedural shaders and alpha behavior.
- Measure file size, mesh/vertex counts, material count, texture dimensions, bone count, morph count, load time, and runtime performance.
- Test on the actual target device when mobile is in scope.

A successful export command is not proof of a valid character. Keep validator output, re-import evidence, and target-engine test results.

## 9. Common failure diagnosis

| Symptom | Inspect first |
|---|---|
| Character is rotated or faces backward | Blender-to-glTF axis conversion, armature/root transforms, target engine forward-axis convention |
| Character floats or sinks | origin, ground contact, root bone, applied transforms, collision capsule |
| Mesh collapses at joints | rest pose, weight painting, bone roll/orientation, influence count |
| Hair or clothing detaches | armature binding, bone names, weight transfer, export selection |
| Materials look different outside Blender | procedural nodes, unsupported shader features, texture baking, color space, alpha mode |
| Morphs deform but skeleton does not follow | morph/joint-offset contract and target-engine support |
| GLB is unexpectedly large | unused assets, texture resolution, duplicate materials, morph data, animation sampling |
| Animation is missing | action/NLA export settings, selected armature, clip naming, loader support |

Reproduce the issue with one character and one failing clip before changing multiple export settings.

## 10. Deliverables and acceptance checklist

- [ ] Version manifest for Blender, MPFB, optional MakeHuman, and target engine.
- [ ] Editable .blend source and original character data.
- [ ] Rig contract: bone hierarchy, rest pose, axes, scale, and root-motion rule.
- [ ] Animation clip manifest and tested clips.
- [ ] GLB export and export settings.
- [ ] Asset-license manifest with source, author, and license for every included third-party asset.
- [ ] glTF validation report.
- [ ] Blender re-import and target-engine verification.
- [ ] Target-device performance measurements where applicable.
- [ ] Known limitations and untested areas recorded.

Mark a check as blocked or not tested when evidence is unavailable. Do not mark it passed based on viewport appearance or a successful file write alone.

## Research provenance

This is an original workflow guide. No third-party skill files or implementation code are copied.

- [MPFB 2 official getting started](https://www.makehumancommunity.org/mpfb/docs/getting_started.html): Blender requirement, extension installation, optional MakeHuman integration, rig and asset workflow.
- [MPFB 2 official export documentation](https://www.makehumancommunity.org/mpfb/docs/exporting.html): export preparation and cross-application considerations.
- [MPFB official license overview](https://www.makehumancommunity.org/about/license.html): distinction between MPFB/MakeHuman source-code licenses and CC0 core graphical assets.
- [MakeHuman LICENSE.md](https://github.com/makehumancommunity/makehuman/blob/master/LICENSE.md): source and asset license explanation, including third-party asset caveat.
- [MakeHuman asset packs](https://www.makehumancommunity.org/assets/assetpacks.html): pack-level CC0 and CC-BY distinctions.
- [kblood/CharacterCreator](https://github.com/kblood/CharacterCreator), reviewed at commit `e41b9b4368fe923ea2d83e4e635b898ce233d815` (2026-12-14): a practical Blender/MPFB/MakeHuman-to-GLB case study with headless build scripts, asset manifests, export tests, and detailed license notes. Its repository code is GPL-3.0-or-later per its license notes; its declared generated outputs are CC0 only where all inputs are CC0 or project-authored. No code or assets were copied from it.

Always re-check upstream documentation and repository licenses before adopting a newer version or external asset.
