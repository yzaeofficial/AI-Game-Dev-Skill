# Visual Quality Gate — Review Template

Companion to [Visual Quality Production System](../skills/visual-quality/SKILL.md). Use for the vertical slice and every major visual milestone.

## Review identity
- Project:
- Branch / commit:
- Build URL or artifact:
- Engine and exact version:
- Device / OS / browser:
- GPU / graphics backend, if known:
- Resolution / orientation / render scale:
- Quality preset:
- Art-direction brief revision:
- Asset-manifest revision:
- Reviewer / date:

## Required evidence
- [ ] Approved reference board with provenance notes.
- [ ] Normal gameplay frame (player, route, objective).
- [ ] Environment establishing frame.
- [ ] Hero character: close, three-quarter and gameplay distance.
- [ ] Hero prop/interactable: close and gameplay distance.
- [ ] Movement/interaction video.
- [ ] Distant view and LOD approach/retreat video.
- [ ] Worst-case representative scene.
- [ ] Target-device evidence for weakest supported tier.
- [ ] Performance measurements and method.
- [ ] Asset provenance manifest and placeholder inventory.

- [ ] Rendering and asset-quality evaluation for applicable capabilities: production-quality models; detailed geometry; procedural noise; PBR textures and surface-specific roughness; ambient occlusion; HDRI sky/environment lighting; soft shadows; planar reflections; emissive/bloom; particles; subsurface scattering; volumetric fog and volumetric light; color grading and rain/weather.
- [ ] Before/after visual and performance evidence for each expensive or high-impact capability enabled in the build, plus documented fallbacks for weaker device tiers.

Missing required evidence is BLOCKED or NOT REVIEWED, never an assumed pass.

## Scorecard
Score each applicable category 0–4 using the definitions in the skill. Attach evidence IDs and concrete defects; do not score from source code or asset-store descriptions.

| Category | Score (0–4) | Evidence ID | Defects / notes |
|---|---:|---|---|
| Art-direction coherence | | | |
| Composition / hierarchy | | | |
| Terrain / environment forms | | | |
| Vegetation / architecture silhouettes | | | |
| Hero character / creature | | | |
| Hero props / interactables | | | |
| Materials / textures | | | |
| Lighting / shadows / atmosphere | | | |
| Animation / deformation | | | |
| VFX / environmental motion | | | |
| Distance / LOD stability | | | |
| UI / readability, if applicable | | | |
| Target-device stability / performance | | | |

## Blockers
For each blocker record ID, category, reproduction camera/device, observed behavior, expected target, evidence, severity (critical/major/minor), smallest proposed fix, regression risk and status.

Any unresolved critical blocker fails the gate. Any applicable score below 3 fails. Missing target-device evidence blocks the gate.

## Outcome
Choose exactly one:
- [ ] PASS — all applicable categories >= 3, evidence present, no critical blocker, target-device budget met, reviewer accepted.
- [ ] FAIL — evidence demonstrates unmet criteria.
- [ ] BLOCKED — required device, approval, asset, license or evidence unavailable.
- [ ] NOT REVIEWED — no valid review performed.

## Why automation cannot award a visual pass
CI can validate deterministic facts such as asset presence, manifest completeness, file sizes, dimensions, mesh/material counts, naming, screenshot generation and artifact upload. It cannot reliably judge art direction, composition, beauty, character appeal, animation quality or visual coherence. Automation supports the reviewer; it does not replace the reviewer.

## Before/after comparison
Use identical camera/player position, FOV, device/browser/backend, quality settings, lighting/weather/time and gameplay state. Record before/after evidence and intended improvement. Change one visual variable or tightly scoped group at a time. If one view improves while another degrades, record both.

## Final reviewer statement
- Gate outcome:
- Categories below 3:
- Critical/major blockers:
- Device tests actually performed:
- Checks not performed:
- Remaining placeholders:
- Remaining provenance/license uncertainty:
- Reviewer rationale:
