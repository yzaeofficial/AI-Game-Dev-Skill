---
name: browser-asset-pipeline
description: Prepare licensed, optimized glTF/GLB assets and textures for reliable Babylon.js browser delivery.
status: original-guidance; toolchain tests pending
scope: glTF 2.0, GLB, PBR textures, web compression
---

# Browser Asset Pipeline

## Provenance first
For every model, texture, animation, sound, font, and generated asset, record creator/source URL, exact asset identifier, license/version, attribution requirements, modification, and intended use. A platform's general terms do not automatically license every asset generated or hosted there. Do not ship an asset with unknown rights.

## Source and runtime formats
Keep editable DCC sources separate from runtime exports. Prefer glTF 2.0 / GLB for browser delivery where the target engine supports the required extensions. Validate transforms, axes, units, hierarchy, materials, skins, animations, and dependencies after export and after runtime import.

## Geometry and texture optimization
- Remove hidden/unreferenced geometry and unused animation tracks.
- Reduce material slots and draw calls where quality permits.
- Use LODs for large scenes and instances for repeated props.
- Use mesh compression only after measuring decode cost and compatibility.
- Use KTX2/Basis Universal for texture delivery when the runtime/transcoder configuration is tested; choose GPU formats through capability detection.
- Keep mipmaps and texture color-space metadata correct.
- Avoid assuming Draco, meshopt, KTX2, ASTC, or a file extension is automatically supported by every loader/browser. Configure the matching decoder/transcoder and test production URLs.

## Babylon.js glTF loader
Install `@babylonjs/loaders` matching `@babylonjs/core`, then register the glTF loader through its documented ES module import (for example `import "@babylonjs/loaders/glTF";`). Keep decoder/transcoder assets local and versioned in production. Check the exact extension requirements in the official loader documentation:
https://doc.babylonjs.com/features/featuresDeepDive/importers/glTF

## Validation manifest
For each runtime asset record:
- path, byte size, content hash;
- license/provenance;
- mesh/vertex/index/material/texture counts;
- texture dimensions, format, mipmaps, color space;
- skeleton/bone/animation details;
- compression extension and decoder version;
- import warnings and visual QA result.

## Acceptance
Reopen the exported asset in a clean viewer and the target engine. Test missing dependencies, incorrect MIME/CORS, decoder failure, mobile decode time, memory, and disposal. Keep source and optimized runtime files traceable.
