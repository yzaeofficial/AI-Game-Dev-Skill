# Browser Game Skill Router

Use this router after [Browser Game Director](../skills/browser-game-director/SKILL.md) inspects the project.

| User task / signal | Read these skills |
|---|---|
| Brief is vague; needs scope and milestones | browser-game-director, browser-engine-selection, design, gameplay-architecture |
| New Babylon.js 3D project | browser-3d-foundation, browser-engine-selection, browser-game-director |
| Existing Three.js project or custom renderer | browser-threejs, browser-engine-portfolio, browser-qa-release |
| PlayCanvas Editor or code-first project | browser-playcanvas, browser-engine-portfolio, browser-qa-release |
| Choosing between browser engines / considering 2D | browser-engine-portfolio, browser-engine-selection, browser-game-director |
| Realistic visuals, lighting, PBR, shadows | realistic-browser-rendering, environment-art, shaders, performance-optimization |
| Player movement, gravity, collisions, camera | browser-physics-character, input-systems, camera-systems, physics-tuning |
| GLB, textures, compression, AI-generated assets | browser-asset-pipeline, game-asset-production, characters |
| Android/iPhone browser support | mobile-browser-budget, mobile-web, UI/UX, performance-optimization |
| Debugging a blank canvas or gameplay defect | debugging, browser-qa-release, plus the affected specialist skill |
| Tests, packaging, deployment, release | browser-qa-release, debugging |
| Multiplayer or networked state | browser-multiplayer, networking, save-systems, security review |

## Router rules
1. Inspect project markers and package lockfiles; do not infer the engine from the brief alone.
2. Read the minimum set of skills needed for the task; avoid loading the whole catalog for a small fix.
3. Resolve version-sensitive API questions against the installed version and official docs.
4. Existing project architecture wins over this repository's reference example unless there is evidence it is defective.
5. If a requested engine is not Babylon.js, use the relevant engine-specific documentation rather than forcing the Babylon path.
6. Report which skills were used and which gates were not run.
