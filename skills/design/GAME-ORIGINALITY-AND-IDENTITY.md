---
name: game-originality-and-identity
description: Create distinct game concepts and product identities; prevent repeated gameplay loops, names, art direction, UI layouts, and presentation templates across projects.
status: new; practical-validation: pending
engines: engine-neutral
---

# Game Originality and Product Identity

## Mission

Create a game that has its own reason to exist and its own recognizable product identity. Originality is not achieved by changing a title, palette, setting, character model, or collectible while retaining the same underlying game.

This skill is mandatory for a new game concept and for any project whose design is being substantially reworked. Apply it before implementation and revisit it when a project begins to resemble another project in the studio/repository portfolio.

**Non-negotiable:** Do not inherit a previous project's concept, core loop, naming pattern, screen composition, HUD structure, typography system, palette, or branding by default. Reuse a proven technical component only when useful; do not confuse technical reuse with creative direction reuse.

Originality does not mean avoiding all genre conventions. Players need familiar rules and affordances. The requirement is a distinct combination of player fantasy, verbs, decisions, stakes, structure, feedback, and presentation—not novelty for novelty's sake.

## 1. Inspect the project and the studio portfolio

Before proposing a concept:

1. Inspect the current repository, project documents, screenshots, builds, branches and recent work.
2. Identify the intended player, platform, session length, production constraints and any requirements already approved.
3. Build a portfolio reference list of previous games made in this workspace. At minimum record each game's title, one-sentence pitch, genre, player role, core loop, camera/format, progression, visual identity and UI signature.
4. Treat previous project names and screenshots as comparison material, not templates.
5. If previous projects cannot be inspected, record that limitation and ask for or retrieve the missing references before claiming a similarity audit is complete.

Do not infer that two games are different because their codebases or asset packs differ.

## 2. Discover concepts before choosing one

If the owner has not supplied a sufficiently specific concept:

1. Generate at least three concept candidates.
2. Make candidates differ in actual player activity and decision structure—not merely theme, setting, character, or camera.
3. Explore more than one genre when the owner has left genre open. If the owner specified a genre, generate materially different gameplay structures within that genre instead.
4. For each candidate, define:
   - player fantasy and role;
   - primary verbs and repeated decisions;
   - core loop in action → response → consequence → next decision form;
   - challenge/stakes and failure/recovery;
   - spatial and session structure;
   - progression/replay reason;
   - strongest differentiator;
   - minimum playable experiment;
   - production risks and scope exclusions.
5. Reject concepts whose differentiator is only a theme, story wrapper, collectible type, visual style, or title.

Do not select the easiest concept merely because it resembles the last project or reuses its existing implementation. Feasibility matters, but it must not silently determine the creative direction.

### Candidate diversity test

Three candidates are not automatically diverse. Before presenting them, classify each candidate by:
- player role/fantasy;
- dominant verb (e.g. route, negotiate, build, deduce, perform, survive, command, race);
- primary decision type (spatial, timing, resource allocation, social/information, tactical, construction, mastery);
- core-loop structure;
- challenge/failure model;
- session structure and camera/interface needs.

Across the candidate set, require at least three materially different dominant verbs and at least three different primary decision types. At least two candidates should differ in genre or play structure when the owner has not specified a genre. Do not satisfy diversity by reskinning the same loop.

For each candidate, write a **mechanics-only pitch** that removes setting, lore, art style and title. If two mechanics-only pitches describe substantially the same repeated player activity and decision pattern, merge or replace one. Explain the distinction in what the player repeatedly does, decides, risks and learns.

Do not force arbitrary genre variety when the owner has specified a genre, accessibility requirement, platform, or production constraint that narrows the field. In that case, demonstrate diversity through distinct mechanics and decision structures within the permitted space.

### Candidate quality and feasibility review

Score each candidate from 0–2 on:
- **Clarity:** can the player fantasy and core loop be explained precisely?
- **Agency:** does the player make meaningful decisions rather than follow a checklist?
- **Distinctiveness:** is the mechanics-only pitch distinct from the portfolio and other candidates?
- **Prototypeability:** can a small slice prove the central mechanic?
- **Scope fit:** can the concept meet platform, time, skill and asset constraints without quietly changing its identity?

A candidate with 0 in clarity, agency or distinctiveness must be revised or rejected. Do not simply select the highest sum: explain the trade-offs and preserve the strongest distinctive concept even if it is not the cheapest. Do not invent owner preferences; present the candidates and ask for a decision when the choice materially affects the product.

## 3. Define a game identity brief

Before coding, create a concise, owner-reviewable brief.

### Product identity
- Working title and the reason it fits the concept.
- One-sentence pitch.
- Target player and intended emotional experience.
- Genre/subgenre and player role.
- Three design pillars, each expressed as a player-visible promise.
- What the game deliberately is not.

### Gameplay identity
- Primary verbs and the decisions that make them interesting.
- Core loop and moment-to-moment rhythm.
- Stakes, constraints, failure/recovery and success state.
- World/spatial structure and camera rationale.
- Progression and replay structure.
- One-sentence differentiator that remains true if the art and title are removed.

### Visual identity
- Art style and shape language.
- Palette/value strategy.
- Material and lighting language.
- Character/creature/prop silhouette rules.
- Environment composition and density.
- Motion, effects and audio identity.
- Reference board with source/provenance notes and explicit statements about what is studied versus what must remain original.

### Interface identity
- Screen map and navigation flow.
- Primary information hierarchy for each gameplay state.
- HUD elements justified by actual player decisions.
- Input model and platform-specific interaction patterns.
- Typography, icon style, shape language, spacing, panel treatment, motion and sound feedback.
- A short explanation of why the interface structure fits this game rather than a previous project.

The brief must be internally coherent: the interface, visuals, audio and progression should reinforce the same player fantasy and gameplay demands.

## 4. Run a portfolio similarity audit

Compare the candidate against every accessible previous project before approving implementation. Include at least:

- concept/pitch;
- genre and player fantasy;
- core loop and primary verbs;
- challenge/stakes and progression;
- level/spatial structure and camera;
- session rhythm;
- visual language (palette, shapes, materials, composition);
- UI/UX (screen flow, HUD layout, hierarchy, typography, controls);
- title/name construction and branding.

Use this scale:

- **0 — Distinct:** materially different design choice.
- **1 — Shared convention:** common genre/platform convention, but implemented for this game's needs.
- **2 — Repeated pattern:** same structure or recognizable template carried over without a concept-specific reason.

Record evidence and explain every score of 2. Do not use a single total score to hide a repeated core loop or copied interface shell.

### Mandatory redesign triggers

Return to concept/identity design if any of the following is true:

- The core loop and player fantasy are substantially the same as a previous game, with only theme or setting changed.
- The HUD/menu structure is recognizably the same template without a strong game-specific justification.
- The title follows the same distinctive naming construction as recent projects without a deliberate reason.
- Three or more identity dimensions score 2 against one previous project.
- The candidate's supposed differentiator disappears when the setting, title and art are removed.
- The new project is described internally as the previous game with a different skin.

A shared joystick, pause control, accessibility pattern, platform convention, engine component or reusable technical system is not by itself a similarity failure. Evaluate the creative structure and presentation, not superficial code reuse.

The owner may explicitly approve a deliberate sequel, spiritual successor, genre series or shared brand. Record that decision and identify which elements are intentionally shared. Do not assume permission.

## 5. Naming and brand identity

Do not default to invented fantasy compounds, two-word portmanteaus, elemental nouns, or any other repeated studio naming habit.

Naming process:

1. Generate names from the game's central action, tension, setting, role, world logic, tone or distinctive mechanic.
2. Produce several structurally different candidates, not minor spelling variants.
3. Check pronunciation, spelling, memorability, unintended meanings and searchability.
4. Search existing games, storefronts, domains and relevant trademark databases before recommending a final public name. Record what was checked and the date; do not claim legal clearance.
5. Compare the candidates with previous studio titles and reject repeated naming patterns unless the owner approves a series identity.

A placeholder title is acceptable during prototyping, but label it as provisional.

## 6. Design UI/UX from the game, not from a reusable screenshot

Do not start from a default HUD template. Start from player tasks and information needs.

1. List what the player must know and decide in each state.
2. Prioritize information by urgency, frequency and consequence of missing it.
3. Choose a screen flow and HUD composition that support those decisions.
4. Decide whether the game needs a persistent HUD, contextual prompts, diegetic information, radial tools, a tactical map, dashboard, timeline, inventory screen, dialogue view, or something else. Do not add elements simply because another project had them.
5. Create low-fidelity wireframes for the actual aspect ratios and input modes.
6. Define a visual grammar for typography, icons, panels, borders, spacing, animation and feedback.
7. Compare the wireframes side by side with previous projects. If the layout reads as the same interface with different labels or colors, redesign it.
8. Test comprehension and interaction with players; do not treat aesthetic preference as proof of usability.

Consistency within one game is important. Cross-project sameness is not a design requirement.

## 7. Build an identity slice before production

The first playable slice must demonstrate the game's identity, not just its engine.

It should prove:
- the distinctive core action and at least one meaningful decision;
- the intended player role and stakes;
- the game's characteristic pacing and feedback;
- a representative visual scene or play space;
- the actual interface approach;
- the name/branding direction, if naming is in scope;
- the technical feasibility on target hardware.

Use temporary assets only where necessary, mark them clearly, and do not present placeholders as final art. A polished menu around an unproven loop is not a successful slice.

If the slice feels like a previous game, stop expansion and redesign the concept, loop or interface before adding content.

## 8. Verify with a structured review

Review the build against the approved identity brief and the portfolio audit.

Required review material:
- concept brief and rejected alternatives;
- portfolio comparison and similarity scores;
- identity brief and owner decisions;
- gameplay recording showing the actual core loop;
- screenshots of title/menu, ordinary play, pause/settings and other important screens;
- same-size side-by-side UI comparisons with prior projects;
- visual captures at intended gameplay distance;
- player observations and unresolved confusion;
- exact build/commit and platform/device tested.

A still image cannot prove gameplay variety or interaction quality. A code review cannot prove that the experience feels distinct. A passing automated test suite cannot award an originality pass.

### Gate outcomes

- **PASS:** concept and core loop are distinct or intentionally approved as a sequel/series; identity brief is approved; no mandatory redesign trigger remains; the identity slice demonstrates the intended experience; evidence is complete.
- **FAIL:** the implemented game materially repeats an earlier concept/template, or contradicts the approved brief.
- **BLOCKED:** prior-project references, owner decisions, required build or review evidence are unavailable.
- **NOT REVIEWED:** no valid comparison or playtest has been performed.

Do not label this skill practically validated until it has been used on a new game that passes the review with evidence.

## 9. Required deliverables

For each new project, retain:

- `GAME-IDENTITY.md` — product, gameplay, visual and interface identity brief.
- `CONCEPT-COMPARISON.md` — candidates, rejected options and selection rationale.
- `PORTFOLIO-SIMILARITY-AUDIT.md` — previous-project comparison and evidence.
- `UI-WIREFRAMES.md` or equivalent — actual screen flow and layouts.
- identity-slice build and gameplay/UI captures;
- review outcome, open issues and untested claims.

For a tiny jam or exercise, combine these into one concise document rather than creating paperwork for its own sake. The gate is about decisions and evidence, not document count.

## 10. Agent operating rules

When using this skill, the game-development agent must:

- inspect prior projects before proposing a new concept;
- state what it is reusing technically and what it is not reusing creatively;
- avoid generating code before concept and identity gates are resolved, except for explicitly requested throwaway experiments;
- present materially different concepts when the genre is open;
- not reuse a previous name/UI/art direction as a default;
- ask for owner approval when a major identity choice is unresolved;
- record assumptions instead of inventing preferences;
- stop and report when evidence shows the design is repetitive;
- distinguish an approved shared franchise identity from accidental template reuse.

## 11. Practical validation status

This document is original guidance for this repository. It has not yet been validated by a completed game project that passed the above gates. The first validation must use a new concept, compare it with the existing project portfolio, and retain reviewable gameplay and UI evidence.
