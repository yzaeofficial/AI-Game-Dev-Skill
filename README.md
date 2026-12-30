# AI-Game-Dev-Skill

A curated, version-aware library of skills and references for AI-assisted game development across engines and programming languages.

The goal is to plan, design, build, test, optimize, debug, and ship games with reliable workflows. Individual games should keep their own requirements and architecture.

## Start here

- [PC and mobile game project plan](docs/PROJECT-PLANNING.md) — discovery, engine experiments, concept selection, vertical-slice criteria, and risks.
- [Game project research register](research/RESEARCH-REGISTER.md) — official technical sources, AI-skill research leads, and experiment templates.
- [Game originality and product identity](skills/design/GAME-ORIGINALITY-AND-IDENTITY.md) — distinct concepts, gameplay loops, naming, art direction, UI identity and portfolio similarity audits.
- [Gameplay benchmarking and failure analysis](skills/design/GAMEPLAY-BENCHMARK-AND-FAILURE-ANALYSIS.md) — compare relevant reference games, reverse-engineer observable design, diagnose weak loops and validate fixes.
- [Polarity Lab benchmark evaluation](docs/GAMEPLAY-BENCHMARK-EVALUATION-POLARITY-LAB.md) — evidence-backed diagnosis of the current magnetic puzzle prototype.
- [Visual quality and presentation production](skills/visual-quality/SKILL.md) — art direction, detailed environments/trees/characters, animation, lighting, VFX, flicker diagnosis, mobile performance, and visual acceptance gates.
- [Visual quality gate](docs/VISUAL-QUALITY-GATE.md) — required review evidence, scorecard, blockers and explicit acceptance outcomes.

- [Game character development](skills/characters/SKILL.md) — design, model, rig, animate, integrate, and verify mobile-ready characters.
- [Evidence-driven game debugging](skills/debugging/SKILL.md) — root-cause-first bug investigation and regression prevention.
- [Debugging research references](skills/debugging/REFERENCES.md) — official documentation and reviewed community research.
- [Modern C++ game development](skills/cpp/SKILL.md) — C++ foundations, Unreal-specific practices, native engine work, debugging, and performance.
- [C++ learning path](skills/cpp/LEARNING-PATH.md) — staged exercises with explicit pass criteria.
- [C++ grid-game example](examples/cpp/grid-game/README.md) — a buildable C++20 sample with tests.
- [Programming language map](skills/languages/PROGRAMMING-LANGUAGE-MAP.md) — C++, C#, Rust, TypeScript, JavaScript, GDScript, Lua/Luau, and Python learning tracks.
- [Engine ecosystem map](skills/engines/ENGINE-ECOSYSTEM-MAP.md) — browser, native, and cross-platform game engines.
- [Multi-engine and language research references](skills/engines/RESEARCH-REFERENCES.md) — inspected community AI skills and official language/engine documentation.
- [Skill catalog](CATALOG.md) — curated AI-skill repositories and technical references.
- [Skill map](docs/SKILL-MAP.md) — development lifecycle and planned coverage.
- [Sourcing and quality policy](docs/INTEGRATION-POLICY.md) — licensing, provenance, quality, and maintenance rules.

## Core development skills

- [Game design and playtesting](skills/design/GAME-DESIGN-AND-PLAYTESTING.md)
- [Gameplay architecture](skills/architecture/GAMEPLAY-ARCHITECTURE.md)
- [Game AI](skills/ai/GAME-AI.md) and [behavior trees / utility AI](skills/ai/BEHAVIOR-TREES-UTILITY-AI.md)
- [Input systems](skills/input/INPUT-SYSTEMS.md) and [camera systems](skills/camera/CAMERA-SYSTEMS.md)
- [Physics tuning](skills/physics/PHYSICS-TUNING.md) and [runtime animation](skills/animation/ANIMATION-SYSTEMS.md)
- [Game UI/UX](skills/ui-ux/GAME-UI-UX.md) and [game feel](skills/feel/GAME-FEEL.md)
- [Game audio design](skills/audio/GAME-AUDIO-DESIGN.md)
- [Game asset production](skills/assets/GAME-ASSET-PRODUCTION.md)
- [Game environment art](skills/environment-art/SKILL.md)
- [Level design](skills/level-design/LEVEL-DESIGN.md) and [procedural generation](skills/procedural/PROCEDURAL-GENERATION.md)
- [Save systems](skills/save/SAVE-SYSTEMS.md) and [multiplayer networking](skills/networking/MULTIPLAYER-NETWORKING.md)
- [Shader programming](skills/shaders/SHADER-PROGRAMMING.md) and [performance optimization](skills/performance/PERFORMANCE-OPTIMIZATION.md)
- [Game QA and release](skills/qa/GAME-QA-AND-RELEASE.md)
- [Dialogue systems](skills/narrative/DIALOGUE-SYSTEMS.md) for narrative-driven projects

## Working principles

1. Inspect the existing game project before proposing changes.
2. Identify platform, engine, versions, constraints, and current project state.
3. Reproduce and investigate defects before changing code; verify fixes with regression checks.
4. Plan major work before implementation; get approval for major scope changes.
5. Build the smallest maintainable solution that satisfies the requirement.
6. Verify core flows, edge cases, and target-device behavior.
7. Report tests, limitations, and unfinished work accurately.

## Repository status

The repository contains an original debugging workflow, a modern C++ skill, language and engine maps, and a curated catalog of external AI-skill research. These materials are a foundation, not proof of hands-on mastery across every language or engine. Practical examples and version-specific skills must be built and tested before being marked verified.

Third-party skill files will only be imported when their license permits it. Otherwise, this repository links to the source and provides original guidance.
