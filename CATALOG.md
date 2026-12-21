# Game Development Skill Catalog

This catalog tracks reusable AI-agent skills, workflows, and technical references for game development. It is a curated starting point, not an exhaustive list of GitHub projects.

## Core skills in this repository

| Skill | Purpose |
|---|---|
| [Evidence-driven game debugging](skills/debugging/SKILL.md) | Root-cause investigation across browser, JavaScript/TypeScript, Three.js, gameplay simulation, assets, performance, tests, and builds. |
| [Debugging research references](skills/debugging/REFERENCES.md) | Official documentation and community research reviewed for the debugging workflow. |

## General game development

| Repository | Focus | Notes |
|---|---|---|
| [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | Broad game-development agent skills | Includes discipline- and genre-oriented skill examples such as game feel and platformers. |
| [abagames/agentic-gamedev-skills](https://github.com/abagames/agentic-gamedev-skills) | Agentic game-development workflows | Useful lead for concept exploration and small-game workflows. |
| [ndragun92/gamedev-craft](https://github.com/ndragun92/gamedev-craft) | Concept and vertical-slice workflows | Covers concept definition, game pillars, vertical-slice planning, and deterministic foundations. |
| [Yuki001/game-dev-skills](https://github.com/Yuki001/game-dev-skills) | Design and production workflow | Candidate reference for design review, architecture, asset workflows, and milestones. |
| [setcodes/gamedev-skills](https://github.com/setcodes/gamedev-skills) | Game design | Candidate reference for mechanics, progression, design artifacts, and playtest planning. |

## Debugging and QA research

| Repository | Focus | Notes |
|---|---|---|
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | Systematic debugging | MIT-licensed source declares a root-cause-first debugging workflow; used as a methodology reference, not copied verbatim. |
| [chrislaupama/threejs-game-studio](https://github.com/chrislaupama/threejs-game-studio) | Three.js game production and verification | MIT license checked; useful reference for runtime diagnostics, game-specific verification, and version-aware Three.js workflows. |
| [Nice-Wolf-Studio/claude-skills-threejs-ecs-ts](https://github.com/Nice-Wolf-Studio/claude-skills-threejs-ecs-ts) | Three.js profiling | Search surfaced target-device profiling, renderer statistics, WebGL inspection, and GPU profiling. License review still required before copying. |
| [NaveedTechLab/skills-library](https://github.com/NaveedTechLab/skills-library) | WebGL performance | Search surfaced browser profiling and WebGL debugging tool references. License review still required before copying. |
| [stas00/the-art-of-debugging](https://github.com/stas00/the-art-of-debugging) | General systems debugging | Broad reference for crashes, hangs, memory pressure, and performance diagnosis; not adopted as a game skill. |

See [debugging references](skills/debugging/REFERENCES.md) for official browser, Playwright, Node.js, and Three.js documentation.

## Engine and framework references

| Repository | Technology | Notes |
|---|---|---|
| [lumen160/threejs-gamedev-kit](https://github.com/lumen160/threejs-gamedev-kit) | Three.js | Game-development toolkit/reference; inspect its current structure before adopting components. |
| [DragonKingIO/ai-game-dev-assistant](https://github.com/DragonKingIO/ai-game-dev-assistant) | Three.js, Babylon.js, Phaser | Candidate assistant/tooling reference. |
| [Yakoub-ai/phaser4-gamedev](https://github.com/Yakoub-ai/phaser4-gamedev) | Phaser 4, TypeScript | Browser-game development reference. Verify current Phaser version and APIs before use. |
| [vl4dt/godot-skills](https://github.com/vl4dt/godot-skills) | Godot 4, GDScript | Includes a headless workflow reference for validation and testing. |
| [devdavv/unity-ai-workflow](https://github.com/devdavv/unity-ai-workflow) | Unity | Unity-oriented AI workflow reference. |
| [indiesoftby/defold-agent-config](https://github.com/indiesoftby/defold-agent-config) | Defold | Agent configuration reference. |
| [excaldev/ro-engineer](https://github.com/excaldev/ro-engineer) | Roblox, Luau | Roblox engineering workflow reference. |
| [WebRPG-org/mulosbron-game-dev-skills](https://github.com/WebRPG-org/mulosbron-game-dev-skills) | Web games | Candidate browser/WebGL game-development skills. |

## Skill areas to build and maintain

- Game concept, pillars, mechanics, player goals, and core loop
- Genre conventions and game-feel review
- Technical architecture and project structure
- Scene, entity, input, state, and save systems
- Asset import, animation, audio, and UI pipelines
- Physics, collision, navigation, and camera systems
- Performance profiling and optimization
- Automated tests, deterministic reproduction, and headless validation
- Accessibility, usability, and playtesting
- Build, release, and platform-specific checks

## Adoption status

The repositories above are discovery leads and references. Listing a repository does not mean its files have been copied or that its license permits redistribution. Before importing any skill, record its exact source path, revision, license, and local changes in the project manifest. Prefer original, project-specific skills when upstream licensing is absent or unclear.
