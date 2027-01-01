---
name: realistic-browser-rendering
description: Build scalable, physically based browser 3D visuals using glTF, environment lighting, shadows, tone mapping, and measured quality tiers.
status: version-referenced; target-device visual tests pending
engine: Babylon.js 9.40.0 reference
---

# Realistic Browser Rendering

## Visual foundation
Start with correct scale, silhouette, topology, normals, UVs, physically plausible materials, and coherent lighting. Post-processing cannot repair weak source assets or inconsistent material response.

## PBR material workflow
- Prefer glTF 2.0 metallic-roughness materials for interchange.
- Keep base color, metallic, roughness, normal, occlusion, and emissive textures in their correct channels and color spaces.
- Metals should not use arbitrary diffuse response; dielectric materials should not be assigned metallic values to simulate gloss.
- Validate materials under a neutral environment and the intended gameplay environment.
- Avoid excessive unique materials and transparent layers.

Babylon's PBR material documentation:
https://doc.babylonjs.com/features/featuresDeepDive/materials/using/introToPBR

## Image-based lighting
Use a prefiltered `.env` or `.dds` environment texture for predictable runtime cost. HDR sources may be authored and prefiltered during the asset pipeline. Avoid runtime prefiltering on constrained devices unless measured and justified. Set exposure and color management consistently across scenes.

Official guidance:
https://doc.babylonjs.com/features/featuresDeepDive/materials/using/HDREnvironment/

## Direct lighting and shadows
Use a deliberate key light and ambient/IBL fill. Add real-time shadows only for objects whose shadow contributes materially to gameplay or composition. Tune shadow-map resolution, cascades, bias, filtering, caster count, and update frequency against the minimum device. Prefer baked/static solutions where appropriate.

## Quality ladder
Define quality presets by measurable controls:
- render scale / hardware scaling;
- shadow enablement, map resolution and update mode;
- LOD distances;
- texture resolution and mip usage;
- vegetation/instance density;
- post-process selection and resolution;
- particle count and transparency.

Presets must preserve readability and art direction. Measure frame-time percentiles and memory, not only average FPS.

## Browser constraints
Handle context loss, shader compilation stalls, GPU resource disposal, texture decode, mobile thermal throttling, and browser tab suspension. Provide a visible loading state and avoid loading the entire world before first interaction.

## Acceptance
Capture identical camera positions and exposure for before/after comparisons. Record browser, device, GPU, engine version, quality preset, frame-time distribution, draw calls, triangles, texture dimensions, and visual defects. Mark physical-device review BLOCKED when no device evidence exists.
