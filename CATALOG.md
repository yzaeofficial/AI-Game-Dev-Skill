# Game Development Skill Catalog

This catalog tracks reusable AI-agent skills, workflows, and technical references. It is curated, not exhaustive.

## Project planning and research

| Document | Purpose |
|---|---|
| [PC and mobile game project plan](docs/PROJECT-PLANNING.md) | Project phases, engine evaluation, concept selection, cross-platform constraints, risks, and acceptance criteria. |
| [Game project research register](research/RESEARCH-REGISTER.md) | Source register, engine experiment template, player research template, concept brief, and decision log. |

## Skills maintained in this repository

| Skill / guide | Purpose |
|---|---|
| [Game character development](skills/characters/SKILL.md) | Character identity, modeling, rigging, animation, engine integration, and mobile verification. |
| [Game environment art](skills/environment-art/SKILL.md) | Terrain, vegetation, composition, materials, lighting, environment-state changes, and visual QA. |
| [Mobile browser game development](skills/mobile-web/SKILL.md) | Touch input, orientation, camera controls, HUD, lifecycle, persistence, and physical-device verification. |
| [Evidence-driven game debugging](skills/debugging/SKILL.md) | Root-cause investigation across browser, rendering, gameplay, assets, performance, tests, and builds. |
| [Debugging research references](skills/debugging/REFERENCES.md) | Official documentation and reviewed community research. |
| [Modern C++ game development](skills/cpp/SKILL.md) | C++ language foundations, Unreal-specific practices, native engine work, debugging, and performance. |
| [Programming language map](skills/languages/PROGRAMMING-LANGUAGE-MAP.md) | C++, C#, Rust, TypeScript, JavaScript, GDScript, Lua/Luau, and Python. |
| [Engine ecosystem map](skills/engines/ENGINE-ECOSYSTEM-MAP.md) | Alternative engines and selection guidance. |

## Multi-engine AI skill collections

| Repository | Coverage | Notes |
|---|---|---|
| [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | Godot, Unity, Unreal, Bevy, Phaser, PixiJS, Three.js, Defold, LÖVE, Pygame, Roblox, and cross-engine disciplines | Inspected its router. Strong candidate for further skill-by-skill research. |
| [travisjneuman/.claude](https://github.com/travisjneuman/.claude) | Unity C#, Unreal C++, Godot GDScript, patterns, performance | Verify snippets against selected engine version before use. |
| [thedivergentai/Game-Dev-Agentic-Skills](https://github.com/thedivergentai/Game-Dev-Agentic-Skills) | Godot-focused agentic skills | Research lead for debugging/profiling practices. |
| [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | Broad agent skill collection and Unreal | Research lead; verify upstream revision and license before adoption. |

## General game-development research

| Repository | Focus | Notes |
|---|---|---|
| [abagames/agentic-gamedev-skills](https://github.com/abagames/agentic-gamedev-skills) | Agentic game-development workflows | Concept and small-game workflow lead. |
| [ndragun92/gamedev-craft](https://github.com/ndragun92/gamedev-craft) | Concept and vertical-slice workflows | Concept definition, game pillars, vertical-slice planning and deterministic foundations. |
| [Yuki001/game-dev-skills](https://github.com/Yuki001/game-dev-skills) | Design and production workflow | Candidate reference for design review and asset workflows. |
| [setcodes/gamedev-skills](https://github.com/setcodes/gamedev-skills) | Game design | Candidate reference for mechanics, progression and playtests. |

## Debugging and QA research

| Repository | Focus | Notes |
|---|---|---|
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | Systematic debugging | Root-cause-first methodology; reference only. |
| [chrislaupama/threejs-game-studio](https://github.com/chrislaupama/threejs-game-studio) | Three.js game production and verification | MIT license checked in earlier research; verify current revision before adopting code. |
| [Nice-Wolf-Studio/claude-skills-threejs-ecs-ts](https://github.com/Nice-Wolf-Studio/claude-skills-threejs-ecs-ts) | Three.js profiling | License review required before copying. |
| [NaveedTechLab/skills-library](https://github.com/NaveedTechLab/skills-library) | WebGL performance | License review required before copying. |
| [stas00/the-art-of-debugging](https://github.com/stas00/the-art-of-debugging) | General systems debugging | Crashes, hangs, memory pressure and performance diagnosis. |

## Engine-specific research references

| Repository | Technology | Notes |
|---|---|---|
| [lumen160/threejs-gamedev-kit](https://github.com/lumen160/threejs-gamedev-kit) | Three.js | Game-development toolkit/reference. |
| [DragonKingIO/ai-game-dev-assistant](https://github.com/DragonKingIO/ai-game-dev-assistant) | Three.js, Babylon.js, Phaser | Candidate assistant/tooling reference. |
| [Yakoub-ai/phaser4-gamedev](https://github.com/Yakoub-ai/phaser4-gamedev) | Phaser, TypeScript | Browser-game development reference; verify current version. |
| [vl4dt/godot-skills](https://github.com/vl4dt/godot-skills) | Godot, GDScript | Listed for ecosystem awareness only; not a WILDRUNE candidate. |
| [devdavv/unity-ai-workflow](https://github.com/devdavv/unity-ai-workflow) | Unity | Unity-oriented AI workflow reference. |
| [indiesoftby/defold-agent-config](https://github.com/indiesoftby/defold-agent-config) | Defold | Agent configuration reference. |
| [excaldev/ro-engineer](https://github.com/excaldev/ro-engineer) | Roblox, Luau | Listed for ecosystem awareness only; not a WILDRUNE art target. |
| [WebRPG-org/mulosbron-game-dev-skills](https://github.com/WebRPG-org/mulosbron-game-dev-skills) | Web games | Candidate browser/WebGL game-development skills. |

## Adoption and licensing

Public visibility does not grant redistribution rights. Before importing any skill, record the exact source path, revision, license, date reviewed and local modifications. Prefer original project-specific guidance when licensing is absent or unclear. Reading a skill does not establish practical mastery; require runnable examples and verification evidence.
