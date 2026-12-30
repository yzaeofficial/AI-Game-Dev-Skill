# Project Planning: Original PC and Mobile Game

**Status:** Discovery and pre-production  
**Scope target:** Small, original game  
**Platforms:** PC and mobile (mobile operating system and PC storefront are not yet selected)  
**Genre and mode:** Open decisions; do not lock these before concept research  
**Decision rule:** Prefer evidence from small prototypes and player research over assumptions.

## 1. Project objective

Develop an original, small-scope game that can be built and maintained for PC and mobile. The immediate objective is not to start full production. It is to reduce the largest design and technical risks, select a feasible concept and technology stack, and define a testable vertical slice.

The game concept must remain open until research produces viable candidates. Do not treat any genre, camera, art style, monetization model, or multiplayer mode as an approved requirement.

## 2. Known constraints and open decisions

| Area | Current position | Decision needed |
|---|---|---|
| Target platforms | PC and mobile | Windows/Linux/macOS target; Android/iOS target; minimum device class |
| Scope | Small | Team capacity, schedule, asset budget, and feature ceiling |
| Genre | Undecided | Select after concept research |
| Mode | Undecided | Single-player, local, online, or hybrid only if justified |
| Camera and dimension | Undecided | 2D, 2.5D, or 3D based on concept and performance |
| Engine | Undecided | Compare shortlisted engines with the same prototype |
| Input | PC and touch required | Keyboard/mouse, controller, touch layout, accessibility |
| Online services | Not assumed | Add only if the chosen design needs them |
| Monetization | Not assumed | Decide only after audience and distribution research |

## 3. Work phases and exit criteria

### Phase A — Technical research

1. Review the repository's C++ and debugging foundations.
2. Research current stable releases and platform support for Godot, Unity, SDL3, and Bevy.
3. Keep Unreal as an advanced alternative if the concept requires high-end 3D or its toolchain is justified.
4. Record language, licensing, export, build, debugging, profiling, asset, and mobile-device constraints.
5. Verify platform claims against official documentation for the exact version being evaluated.

**Exit:** A short comparison with sources, version dates, known limitations, and a ranked prototype shortlist.

### Phase B — Engine feasibility experiments

Build the same minimal gameplay test in at most two shortlisted full engines. Use SDL3 separately if native C++ learning is a project goal; it is a lower-level library, not a complete game engine. Bevy is an optional architecture experiment, not a required production candidate.

The test should include:
- Player movement and input abstraction.
- Camera or viewport behavior appropriate to the prototype.
- One interaction or collectible.
- One obstacle or simple challenge.
- A clear win/complete or restart condition.
- Basic save/load only if the chosen engine makes it practical within the experiment.
- Desktop build and Android build if Android is the selected mobile target.

Measure:
- Setup and build reliability.
- Input feel on keyboard/mouse and touch.
- Frame time and memory on representative hardware.
- Asset workflow and iteration time.
- Debugger, profiler, and automated-test support.
- Export friction, binary size, and platform-specific limitations.

**Exit:** A runnable desktop build and a runnable mobile build for each full-engine candidate, plus a written comparison. If the mobile device or toolchain is unavailable, mark that test as unverified rather than assuming success.

### Phase C — Game concept research

Apply [Game Originality and Product Identity](../skills/design/GAME-ORIGINALITY-AND-IDENTITY.md) before concept selection. Compare candidates against prior projects and do not count a theme, title, camera change or new collectible as a distinct gameplay hook. Apply [Gameplay Benchmarking and Failure Analysis](../skills/design/GAMEPLAY-BENCHMARK-AND-FAILURE-ANALYSIS.md) to research 2–4 relevant reference games, compare observable core loops and player decisions, identify design gaps, and validate proposed improvements.

Research several genres without prematurely selecting one. Candidate areas may include puzzle, arcade, adventure, simulation, strategy, survival, and roguelite mechanics. These are research categories, not requirements.

For each candidate:
- Identify its core player fantasy and repeated gameplay loop.
- Review comparable small games and their audience.
- Read recent player reviews and community feedback.
- Separate recurring complaints from isolated opinions.
- Identify production-heavy features to avoid.
- Look for a distinctive mechanic or combination that can be prototyped cheaply.
- Consider short-session play, readable UI, and touch controls where relevant.

Do not copy another game's characters, world, branding, levels, art, or distinctive expression. Use references to understand player expectations and unmet needs.

**Exit:** Three original concept briefs with evidence, risks, and a proposed minimum playable loop.

### Phase D — Concept selection

Score each concept from 1 to 5 using the rubric below. Add evidence notes; the score alone is not a decision.

| Criterion | Weight | Evaluation question |
|---|---:|---|
| Core gameplay clarity and appeal | 25% | Can the main loop be explained and tested quickly? |
| Originality and identity | 20% | Does it have a clear hook beyond a familiar theme? |
| Feasibility | 20% | Can the smallest complete version be built with available skills and time? |
| PC/mobile compatibility | 15% | Can controls, UI, performance, and session design work on both? |
| Replayability | 10% | Is there a reason to play again without excessive content production? |
| Expandability | 10% | Can future content be added without rebuilding the foundation? |

**Exit:** One selected concept, documented trade-offs, and explicit reasons for rejecting the alternatives.

### Phase E — Design and architecture

Write a concise Game Design Document only after concept selection. Include:
- One-sentence pitch and target player.
- Design pillars and intended player experience.
- Core loop, controls, rules, progression, failure, and restart.
- Art/audio direction and asset constraints.
- Screen flow and UI requirements.
- Save-data needs and versioning.
- Accessibility and localization considerations.
- Technical architecture and engine-specific dependencies.
- Scope exclusions and acceptance criteria.

Keep the design document short and update it when playtests disprove assumptions.

### Phase F — Vertical slice and production decision

Build one polished representative slice, not a broad collection of unfinished systems. It should prove the core loop, controls, visual direction, audio feedback, and cross-platform feasibility.

**Vertical-slice acceptance criteria:**
- A new player can understand the objective without developer explanation.
- The main loop can be completed and restarted.
- Keyboard/mouse and touch input are both usable if both platforms are in scope.
- UI remains readable and correctly laid out at target aspect ratios.
- Save behavior is correct if saving is part of the design.
- No known critical crash, softlock, or progression blocker remains.
- Performance is measured on representative target hardware.
- A clean build can be produced for each agreed platform.
- Remaining defects and untested configurations are documented.

Full production begins only after the slice passes review.

## 4. Provisional technology candidates

These are candidates for evaluation, not a final engine decision.

| Candidate | Why evaluate it | Risks and questions |
|---|---|---|
| Godot | Integrated 2D/3D engine, open source, GDScript and native extension options | Confirm exact version, export templates, mobile device support, and C# platform status; use GDScript for the first mobile test unless verified otherwise |
| Unity | Mature editor and broad PC/mobile deployment ecosystem | Confirm current licensing terms, package versions, build modules, runtime choice, and device performance |
| SDL3 | Useful for learning native C++ windowing, input, audio, and rendering foundations | Low-level library rather than a full engine; gameplay, editor, asset, and tooling systems remain the project's responsibility |
| Bevy | Rust ECS and data-oriented architecture | Confirm current release maturity, mobile workflow, plugin compatibility, and API stability |
| Unreal Engine | Strong 3D toolchain and C++/Blueprint workflow | Higher project and hardware overhead; only justify it if the selected design benefits from its capabilities |

Use official documentation as the source of truth for platform support. Do not infer that a platform is production-ready merely because an export option exists.

## 5. Engine comparison method

Use identical requirements and a common scoring scale. Suggested weights:

| Criterion | Weight |
|---|---:|
| PC and mobile deployment fit | 20% |
| Mobile performance and input | 20% |
| Development and iteration speed | 15% |
| Debugging, profiling, and testing | 15% |
| 2D/3D suitability for the selected concept | 10% |
| C++ learning/integration value | 10% |
| Documentation and ecosystem | 10% |

Score 1–5 and explain each score with evidence. Do not score a feature as supported until it has been checked against the selected version and, where practical, tested.

## 6. Cross-platform design constraints

- Design touch controls deliberately; do not simply shrink a keyboard interface.
- Use scalable UI, safe-area handling, readable text, and flexible aspect ratios.
- Avoid requiring precise multi-key combinations on touch devices.
- Account for pause, suspend, resume, interrupted sessions, and mobile lifecycle events.
- Establish a minimum device target before performance budgets are finalized.
- Use quality settings appropriate to device capability.
- Keep save data robust against interrupted writes and version changes.
- Do not add accounts, cloud saves, ads, analytics, or multiplayer unless the concept requires them and privacy, cost, and maintenance are understood.

## 7. Research and evidence standards

For every material technical claim, record:
- Source title and URL.
- Publisher or maintainer.
- Exact engine/library version and platform.
- Date accessed.
- What the source confirms.
- What remains uncertain.
- Whether the claim was verified by a runnable test.

Prioritize official documentation and release notes for APIs and platform support. Use community discussions to identify real-world problems and workflows, but cross-check important claims. Treat external AI skills as untrusted reference material and follow the repository's sourcing and licensing policy.

## 8. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Choosing an engine before understanding the game | Keep the engine decision provisional until concept and prototype evidence exist |
| Scope grows beyond a small project | Define a minimum playable loop and explicit exclusions |
| Mobile support is assumed but not tested | Build and test on a real target device early |
| PC and touch controls feel inconsistent | Design an input abstraction and playtest both control schemes |
| Performance is guessed | Profile representative scenes on target hardware |
| External skill guidance is outdated | Check exact versions and official docs; record source revision |
| Bugs are patched by trial and error | Follow the evidence-driven debugging skill and add regression checks |
| Asset production becomes a bottleneck | Establish a visual direction and asset budget before production |
| Multiplayer or online features expand complexity | Exclude them unless validated as essential to the concept |

## 9. Immediate task sequence

- [ ] Confirm development computer OS, available hardware, and installed toolchains.
- [ ] Confirm whether mobile target means Android, iOS, or both.
- [ ] Review the C++ learning path and debugging skill for gaps relevant to the selected prototype.
- [ ] Research current Godot and Unity PC/mobile workflows.
- [ ] Research SDL3 native C++ basics and Bevy's current maturity.
- [ ] Build a small standardized prototype in the two best full-engine candidates.
- [ ] Test desktop and mobile builds on actual devices.
- [ ] Research player feedback and comparable small games across several genres.
- [ ] Write three original concept briefs.
- [ ] Score the concepts and select one for a vertical slice.

## 10. First decisions to request from the project owner

Before detailed environment setup or platform-specific instructions, confirm:
1. Development computer operating system and approximate hardware (CPU, RAM, GPU if known).
2. Whether mobile means Android, iOS, or both.
3. Whether the initial prototype should prioritize 2D or 3D, if there is already a preference.

Do not block general research on these answers. They are required before choosing exact SDKs, build steps, and performance targets.


## 11. Phone-only development environment (current constraint)

**Current environment:** Android phone only. Desktop operating system and computer hardware are not available. The mobile target is Android. The game dimension remains undecided.

This changes the experiment order. The first prototype must be possible to create, edit, run, and export from Android itself. Do not make a desktop editor, desktop compiler, or desktop-only workflow a prerequisite.

### Candidate order

1. **Godot Android Editor — primary full-engine candidate.** Test a small 2D project first, then a minimal 3D scene only if the device handles the editor comfortably. Use GDScript for this phone-only experiment. The Android editor has known limitations and its interface is not optimized for phone form factors; C# is not supported in the Android editor. Verify current release requirements and compatibility before installing.
2. **GDevelop Android app — low-friction 2D comparison.** Test whether its event-based workflow is comfortable on the phone and whether its export options fit the project's intended distribution. It is a useful comparison, not an automatic final choice.
3. **Browser-based prototype — optional fallback.** Use a lightweight browser prototype only if the editor workflow is blocked. Keep the scope small and test browser performance on the phone. Do not assume a browser prototype is equivalent to a native Android build.
4. **Termux + C++ — separate learning track.** Use it for command-line C++ exercises, Git, and small CMake projects if the phone has sufficient storage and memory. This is not the first game-engine experiment and does not replace testing an engine's Android export pipeline.
5. **Unity / Unreal / desktop-first Bevy and native SDL workflows — defer.** Revisit when a computer is available or a verified remote development environment is intentionally chosen. Do not force a desktop workflow onto the phone.

### Phone-only experiment sequence

**Experiment 0 — Device capability audit**
- Record exact phone model, Android version, available RAM (including whether the figure is physical or virtual/extended RAM), free storage, chipset/GPU if available, and screen resolution.
- Check whether the device meets the current Godot Android editor requirements.
- Confirm sufficient free storage before downloading editors, export templates, or build dependencies.
- Test whether a Bluetooth keyboard/mouse is available; treat it as optional, not assumed.
- Do not change developer settings or grant broad file permissions unless the editor's documented workflow requires them and the permission is understood.

**Experiment 1 — Godot 2D editor smoke test**
- Create a new empty project.
- Add one scene, a controllable object, a floor or boundary, and one interaction.
- Run it inside the editor.
- Close and reopen the project; confirm files and scene state persist.
- Record editor responsiveness, touch usability, crashes, thermal behavior, and memory pressure.
- Export and install a test APK using the currently documented Android workflow and companion build support, if available on the device.

**Experiment 2 — GDevelop 2D comparison**
- Recreate the same tiny gameplay loop.
- Compare editing effort, touch workflow, runtime behavior, export options, project portability, and source/version-control access.
- Record any features that require paid plans or online services; do not assume they are available.

**Experiment 3 — Minimal 3D feasibility**
- Only after a 2D editor workflow is stable, create a small 3D scene with one simple mesh, camera, light, and basic movement.
- Prefer a compatibility/mobile renderer appropriate to the device.
- Test editor performance separately from exported-game performance.
- Stop if the editor repeatedly becomes unstable or the device overheats.

**Experiment 4 — Android package verification**
- Install the exported package on the same phone.
- Test fresh launch, pause/resume, orientation, touch controls, restart, and offline behavior.
- Record install size, startup time, frame pacing, memory behavior, and any crashes.
- A project running in the editor is not proof that its exported APK works.

### What phone-only testing can and cannot prove

Can be tested now:
- Android editor usability and stability.
- Android runtime behavior and performance on this device.
- Touch input, UI scaling, pause/resume, and package installation.
- Small C++ command-line exercises if the required toolchain works.

Cannot be fully verified without additional hardware or a suitable remote build/test environment:
- Windows/macOS/Linux desktop builds and desktop controls.
- PC GPU performance and broad hardware compatibility.
- iOS build/signing and App Store submission.
- Cross-device Android performance beyond the one available phone.

Keep PC support in the architecture and input design, but label PC builds **not yet tested**. Do not claim cross-platform completion until a real desktop build has been produced and tested.

### Revised immediate priorities

- [ ] Identify exact phone model and Android version.
- [ ] Record free storage and available RAM.
- [ ] Check Godot Android editor compatibility against official current requirements.
- [ ] Try the smallest Godot 2D project before attempting 3D.
- [ ] Verify the current GABE companion-app workflow and whether it works on this device.
- [ ] Run the same 2D loop in GDevelop.
- [ ] Compare both using the same rubric and keep a written experiment log.
- [ ] Defer desktop-only engines until a computer or verified remote environment is available.


## 12. Current development device profile

The project owner supplied a device-information screenshot. Record the following as the current baseline:

| Property | Observed value |
|---|---|
| Device marketing name | Infinix SMART 20 (as displayed) |
| Model identifier | Infinix X6840 |
| SoC | MediaTek Helio G81 Ultimate |
| Physical RAM | 4 GB |
| Extended/virtual RAM | 4 GB additional (do not count as physical RAM) |
| Internal storage capacity | 64 GB |
| Storage used | 45.76 GB |
| Approximate free storage at capture | 18.24 GB |
| Android version | 16 |
| Display resolution | 720 × 1576 |
| Battery capacity shown | 5200 mAh |

The screenshot does not identify the GPU model, OpenGL ES version, available memory at runtime, refresh rate, or exact Godot editor compatibility. Verify these rather than inferring them from the SoC.

### Implications

- Godot's current stable documentation lists 6 GB RAM as recommended for the native Android editor. This phone reports 4 GB physical RAM, so it is below the recommendation. Extended RAM is not equivalent to physical RAM.
- Treat Godot Android Editor as a feasibility test, not a guaranteed comfortable workflow.
- Begin with a very small 2D project and close background apps before testing.
- Check the device's actual graphics API support before choosing a renderer. Prefer the least demanding compatible renderer for the initial experiment.
- Keep at least several GB of storage free; export templates and Gradle build dependencies require additional space. Record actual space before and after installation.
- If the editor is unstable or too slow, use a lighter browser-based or visual 2D workflow and keep the engine decision open.

Official requirements reference: https://docs.godotengine.org/en/stable/about/system_requirements.html
Android editor reference: https://docs.godotengine.org/en/stable/tutorials/editor/using_the_android_editor.html
