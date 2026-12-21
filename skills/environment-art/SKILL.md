---
name: game-environment-art
description: Create, optimize, integrate and verify cohesive real-time 3D environments, including terrain, vegetation, architecture, materials, lighting and state changes.
status: original-guidance
engines: vendor-agnostic; Babylon.js and glTF notes
---

# Game Environment Art

## Inspect and define
Inspect game design, camera, zone layout, traversal, interaction points, engine/version, coordinate system, asset loader, terrain/collision ownership, target device and performance instrumentation. Inventory existing source/runtime assets and import settings. Write a zone brief with identity, palette, silhouettes, landmarks, traversal, restoration states, asset list and constraints. Mark assumptions explicitly.

## Reference and composition
Collect references for terrain, plant species, bark, stone, weathering, architecture and lighting. Record provenance and usage rights. Analyze shape/material principles without copying recognizable proprietary scenes. Block out from the actual player camera: foreground framing, mid-ground route, distant landmark, negative space, readable objective and safe traversal slopes.

## Terrain
Use authored terrain with deliberate slopes, shelves, depressions and boundaries. Blend soil, grass, moss, rock, roots and leaf litter with vertex colors or supported material masks. Integrate paths into terrain rather than using raised tubes or flat strips. Validate collision against the rendered surface. Build macro forms before medium and fine detail.

## Vegetation
Create authored families: trees with varied trunk taper, branches and canopy profiles; shrubs; ground-cover species; logs, roots, ferns, flowers/mushrooms and debris. Place them using plausible moisture, light, slope and landmark logic. Avoid grids and uniform spacing. Random variation supplements authored silhouettes; it does not replace them.

## Architecture and hero props
Define scale, construction logic, silhouette, wear, damage, moss, interaction zones and sight lines. Keep hero landmarks readable at gameplay distance and clear of foliage.

## Materials and lighting
Use material-specific PBR roughness, normal detail and color variation. Establish key light, ambient fill, shadow direction, atmospheric depth and local gameplay lights in that order. Tune exposure against representative bright/dark materials. Fog, bloom and grading must not conceal weak modeling or materials.

## Environment state changes
Represent restoration/damage as explicit states defining material/vegetation changes, lighting, particle/audio hooks, path/gate availability and save reconstruction. A change must affect the intended area, not only a hero object. Keep gameplay state authoritative in the game core; renderer code presents it.

## Runtime assets and optimization
Prefer glTF 2.0/GLB when supported. Preserve editable source assets and a manifest of filenames, scale, axes, materials, textures, LODs, dependencies, license and provenance. Measure file size, mesh/vertex/material/texture counts, draw calls, frame time, memory and load time. Use instancing, LODs, shared materials, supported texture compression and conservative transparent foliage/shadows based on measurements.

## Babylon.js integration
Confirm installed package version. Use the existing loader path; do not add duplicate loaders or unpinned production CDNs. Validate imported hierarchy, materials, transforms, bounds, animation groups and disposal. Keep visual meshes and collision/navigation representations separate where needed. Re-test a clean production bundle.

Official references:
- https://doc.babylonjs.com/features/featuresDeepDive/importers/glTF/
- https://doc.babylonjs.com/features/featuresDeepDive/materials/using/introToPBR
- https://doc.babylonjs.com/features/featuresDeepDive/mesh/LOD

Verify all APIs against the installed version.

## Visual QA
Capture reproducible runtime views. Classify problems as composition, silhouette repetition, terrain, material, lighting, fog or density. Change one category at a time and compare identical camera/device settings. Record visual and frame-time impact. Do not claim a visual pass from code inspection or CI alone.

## Acceptance checklist
- [ ] Zone identity and camera composition documented.
- [ ] Terrain has authored macro and medium forms.
- [ ] Ground materials blend naturally; paths are integrated.
- [ ] Multiple authored vegetation silhouettes.
- [ ] Prop placement supports ecology and navigation.
- [ ] Hero landmarks are readable and interactable.
- [ ] Materials have distinct physical response.
- [ ] Lighting supports mood and gameplay readability.
- [ ] State changes affect the intended area.
- [ ] Asset provenance/licenses recorded.
- [ ] Runtime import, disposal and clean build pass.
- [ ] Target-device evidence recorded or marked blocked.

This is original guidance and does not copy third-party skill files.
