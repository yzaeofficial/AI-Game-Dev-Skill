# Multi-Engine and Language Research References

Research snapshot: 2026-12-21

This index records source material inspected while expanding the repository beyond Three.js. Search results are discovery leads, not proof of correctness, compatibility, or redistribution rights.

## Community AI-agent skill repositories inspected

| Source | Inspected material | Findings |
|---|---|---|
| [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | router/SKILL.md | Multi-engine routing across Godot, Unity, Unreal, Bevy, Phaser, PixiJS, Three.js, Defold, LÖVE, Pygame, and Roblox. It recommends detecting the actual project engine from files and selecting narrow specialist skills. |
| [travisjneuman/.claude](https://github.com/travisjneuman/.claude) | skills/game-development/SKILL.md and references/unreal-engine-c.md | Overview routes to Unity C#, Unreal C++, and Godot GDScript references. The Unreal reference includes Actor Component and Gameplay Ability System examples. Examples must be checked against the actual engine version. |
| [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | skills/unreal-cpp-gameplay/SKILL.md and skills/unreal-packaging/SKILL.md | The inspected skill metadata targets Unreal Engine 5.8 and declares Apache-2.0 as upstream license. It emphasizes project inspection, UObject lifetime, reflection, Build.cs dependencies, command-line builds, and reading cook logs. |
| [thedivergentai/Game-Dev-Agentic-Skills](https://github.com/thedivergentai/Game-Dev-Agentic-Skills) | skills/godot-debugging-profiling/SKILL.md | Godot-specific diagnostics include orphan/object monitoring, headless QA, profiler caveats, structured logging, and thread-safety checks. Its detailed recommendations must be checked against the installed Godot version and target platform. |

## Official language references

### C++

- [cppreference: C++ language and library](https://en.cppreference.com/w/cpp)
- [C++ Core Guidelines](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)
- [CMake documentation](https://cmake.org/cmake/help/latest/)
- [GoogleTest documentation](https://google.github.io/googletest/)

### C#

- [Microsoft C# documentation](https://learn.microsoft.com/en-us/dotnet/csharp/)
- [C# language reference](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/)
- [Unity Manual and Scripting API](https://docs.unity3d.com/Manual/index.html)

### Rust

- [The Rust Programming Language](https://doc.rust-lang.org/book/)
- [The Rust Reference](https://doc.rust-lang.org/reference/)
- [Cargo Book](https://doc.rust-lang.org/cargo/)
- [Bevy documentation](https://docs.rs/bevy/latest/bevy/)

### JavaScript and TypeScript

- [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)

### GDScript and Godot

- [Godot documentation](https://docs.godotengine.org/en/stable/)
- [GDScript reference](https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html)

### Lua and Luau

- [Lua 5.4 Reference Manual](https://www.lua.org/manual/5.4/)
- [Luau documentation](https://luau.org/)
- [Roblox Creator Documentation](https://create.roblox.com/docs)

### Python

- [Python documentation](https://docs.python.org/3/)

## Official engine references

- [Unreal Engine documentation](https://dev.epicgames.com/documentation/en-us/unreal-engine)
- [Unity documentation](https://docs.unity3d.com/)
- [Godot documentation](https://docs.godotengine.org/en/stable/)
- [Bevy documentation](https://bevyengine.org/learn/)
- [Three.js documentation](https://threejs.org/docs/)
- [Babylon.js documentation](https://doc.babylonjs.com/)
- [PlayCanvas documentation](https://developer.playcanvas.com/)
- [Phaser documentation](https://docs.phaser.io/)
- [PixiJS documentation](https://pixijs.com/8.x/guides)
- [Defold documentation](https://defold.com/learn/)
- [LÖVE documentation](https://love2d.org/wiki/Main_Page)
- [raylib documentation](https://www.raylib.com/cheatsheet/cheatsheet.html)
- [SDL documentation](https://wiki.libsdl.org/SDL3/FrontPage)
- [SFML documentation](https://www.sfml-dev.org/documentation/)
- [Ebitengine documentation](https://ebitengine.org/en/documents/)
- [Pygame documentation](https://www.pygame.org/docs/)
- [Roblox Creator Documentation](https://create.roblox.com/docs)

## Scope and limitations

- GitHub search is relevance-ranked and rate-limited; the repository search is not exhaustive.
- This research did not inspect every skill in every listed collection.
- Third-party content is not copied into this repository unless its license and file-level provenance are checked.
- A listed engine or language is a planned coverage area, not a claim of hands-on mastery.
- Version-sensitive examples must be tested with the actual compiler, engine, framework, and target platform before being used in a game.
