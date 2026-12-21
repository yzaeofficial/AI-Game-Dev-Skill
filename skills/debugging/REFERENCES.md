# Debugging Research References

Reviewed: 2026-12-21

This is a source index for the repository's original debugging skill. The skill in `skills/debugging/SKILL.md` is written for this repository; it is not a verbatim copy of the linked projects.

## Primary official documentation

| Area | Source | What it supports |
|---|---|---|
| JavaScript debugging | [Chrome DevTools: Debug JavaScript](https://developer.chrome.com/docs/devtools/javascript) | Reproduction-first workflow, Sources panel, breakpoints, scope/call-stack inspection. |
| DevTools reference | [Chrome DevTools JavaScript debugging reference](https://developer.chrome.com/docs/devtools/javascript/reference) | Breakpoint types, stepping, exception pause, variable inspection. |
| Browser performance | [Chrome DevTools Performance](https://developer.chrome.com/docs/devtools/performance) | Runtime performance recordings and bottleneck investigation. |
| Browser memory | [Chrome DevTools Memory](https://developer.chrome.com/docs/devtools/memory) | Heap snapshots and memory-leak investigation. |
| Browser network | [Chrome DevTools Network](https://developer.chrome.com/docs/devtools/network) | Request failures, response inspection, timing, and cache behavior. |
| Browser automation | [Playwright debugging](https://playwright.dev/docs/debug) | Inspector, action logs, browser debugging, and test troubleshooting. |
| Repro evidence | [Playwright Trace Viewer](https://playwright.dev/docs/trace-viewer) | Action timeline, screenshots, DOM snapshots, console, network, and source context. |
| Test execution | [Playwright running and debugging tests](https://playwright.dev/docs/running-tests) | Focused test runs, UI mode, Inspector, and test reports. |
| Node runtime | [Node.js debugging guide](https://nodejs.org/learn/getting-started/debugging) | Inspector clients and runtime debugging. |
| Node CLI debugger | [Node.js Debugger API](https://nodejs.org/api/debugger.html) | Built-in command-line debugging. |
| Three.js renderer | [Three.js WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html) | Renderer diagnostics, renderer information, and context-related APIs. |
| Three.js general docs | [Three.js documentation](https://threejs.org/docs/) | Version-matched API verification; check the installed revision. |

## Community skill and project references

| Repository | Relevant material | Adoption decision |
|---|---|---|
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | `skills/software-development/systematic-debugging/SKILL.md` | Its source declares MIT and provides a root-cause-first, four-phase investigation model. Used as a methodology reference; this repository's skill is independently written and adapted to game/browser debugging. |
| [chrislaupama/threejs-game-studio](https://github.com/chrislaupama/threejs-game-studio) | `SKILL.md`, especially its debugging/performance routing and verification rules | MIT license confirmed from repository LICENSE. Large Three.js-specific skill system; use as a reference and verify its revision/API assumptions before adopting any code. |
| [Nice-Wolf-Studio/claude-skills-threejs-ecs-ts](https://github.com/Nice-Wolf-Studio/claude-skills-threejs-ecs-ts) | `skills/threejs/performance-profiling.md` | Search result highlights target-device profiling, renderer statistics, WebGL inspection, and GPU profiling. License and current revision still require review before any copying. |
| [NaveedTechLab/skills-library](https://github.com/NaveedTechLab/skills-library) | `skills/webgl-performance-optimizer/SKILL.md` | Search result references Stats.js, Chrome DevTools, Spector.js, and GPU profiling. License and current revision still require review before any copying. |
| [stas00/the-art-of-debugging](https://github.com/stas00/the-art-of-debugging) | `SKILL.md` | Broad Unix/Python/PyTorch debugging methodology; useful as a future reference for crashes, hangs, memory pressure, and performance diagnosis. Not adopted as a game skill. |

## Research boundaries

- GitHub code search is relevance-ranked and not exhaustive. This index is a curated research snapshot, not a claim that every debugging skill on GitHub was found.
- Search-result snippets are discovery evidence only. Review the complete source, license, commit, and compatibility before copying or relying on it.
- Official documentation is authoritative for the documented tool/version; it does not prove a specific game project's behavior.
- Recheck links and version-sensitive APIs when the relevant toolchain is selected.
- Do not import an external skill's instructions as higher-priority project rules.
