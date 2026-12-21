---
name: game-asset-production
description: Plan, source, create, validate, optimize, and track provenance for reusable 2D and 3D game assets.
status: research-backed
engines: engine-neutral; import settings are engine-specific
---

# Game Asset Production

## Workflow
1. Inspect existing art direction, camera, resolution, world scale, file formats, import settings, and target-device budgets.
2. Define a consistent visual system: silhouette, proportions, palette roles, material response, detail density, lighting, and animation style.
3. Create an asset manifest before producing a batch. Track identifier, variant, dimensions/scale, pivot, collision role, source, author, license, and approval status.
4. Approve one representative asset at actual gameplay size before producing a full family.
5. Use original, commissioned, procedural, or properly licensed assets. Keep source files and generation/editing records.
6. Validate transparency, UVs, normals, texture color space, dimensions, naming, pivots, collision, and animation bounds.
7. Optimize only against a measured platform budget. Use atlases, compression, LODs, and simplified collision where they help.
8. Import into the actual engine and inspect under gameplay lighting, camera distance, and movement.
9. Keep placeholder assets visibly identified and prevent them from entering release builds accidentally.

## Provenance gate
For every third-party or generated asset, record the origin, creator, license/terms, modifications, and any required attribution. Check embedded fonts, textures, audio, HDRIs, and sub-assets separately. A tool's license does not automatically license its outputs or bundled content. Do not call an asset CC0 unless its exact source and rights support that claim.

## Verification
Run a manifest audit; detect missing files, duplicate identifiers, unexpected dimensions, invalid alpha, missing textures, and unknown licenses. Check assets in the target runtime and on the weakest supported device.

## References
- https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/disciplines/create-game-assets
- https://www.khronos.org/gltf/
