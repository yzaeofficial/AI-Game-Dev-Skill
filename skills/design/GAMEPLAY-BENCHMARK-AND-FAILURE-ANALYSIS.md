---
name: gameplay-benchmark-and-failure-analysis
description: Research comparable games, reverse-engineer observable design systems, diagnose weak player experiences, and validate improvements with evidence.
status: new; practical-validation: pending
engines: engine-neutral
---

# Gameplay Benchmarking and Failure Analysis

## Mission

Find why a game feels weak, repetitive, confusing, unfair, or unmemorable; identify the design and implementation causes; and propose the smallest changes that materially improve the player experience.

Do not equate a working build, a feature list, attractive screenshots, or passing unit tests with a good game. Evaluate the experience produced when a player interacts with the game.

This skill complements:
- [Game Originality and Product Identity](GAME-ORIGINALITY-AND-IDENTITY.md): establish a distinct product before production.
- [Game Design and Playtesting](GAME-DESIGN-AND-PLAYTESTING.md): test the experience with players.
- [Game Feel](../feel/GAME-FEEL.md): inspect responsiveness and sensory feedback.
- [Level Design](../level-design/LEVEL-DESIGN.md): evaluate spatial and challenge progression.

## 1. Establish what is actually wrong

Before proposing fixes, write a neutral problem statement:
- What did the player do?
- What did they expect?
- What happened?
- At what point did engagement, comprehension, control, or progress break down?
- What evidence exists: source code, build, recording, telemetry, player observation, review, or owner feedback?

Separate findings into four labels:

- **CONFIRMED:** directly demonstrated by code, reproducible behavior, a test, or recorded observation.
- **SUPPORTED HYPOTHESIS:** plausible explanation supported by evidence but not yet reproduced.
- **UNKNOWN:** insufficient evidence.
- **OPINION:** a preference or subjective reaction, not yet corroborated.

Never describe a suspected player-experience problem as a confirmed playtest finding if nobody has played and observed the game.

Inspect the current repository, branch, commit, design documents, implementation, test coverage, and available captures before making claims. Do not assume that the newest build is the one represented by old screenshots or reports.

## 2. Select the right reference games

Do not compare only by broad genre label. Select 2–4 references based on overlap with the game's:
1. Core player activity and repeated verbs.
2. Main decision type and challenge.
3. Session structure and pacing.
4. Player promise / intended experience.
5. Platform and input constraints, when relevant.

Use at least:
- **One direct comparator:** closest match in core loop or decision structure.
- **One quality benchmark:** a well-regarded game that solves a shared design problem especially well.
- **One contrast reference:** a game that achieves a similar player emotion through a different system.

Explain why each reference is relevant and where the comparison stops. A reference can be useful without being an exact competitor.

Do not choose references only because they are popular, visually impressive, or use the same camera. Do not assume popularity proves every design choice is good.

## 3. Research and reverse-engineer responsibly

Use public, observable material. Prefer:
1. The game's own official description, manual, patch notes, developer talks, postmortems, and documented design commentary.
2. Direct gameplay observation and repeatable task walkthroughs.
3. Credible reviews and structured player feedback.
4. Community discussions for recurring pain points, cross-checked against other evidence.
5. Academic game-design research and established analytical frameworks.

For each important claim, record source, author/publisher, date, URL, exact claim supported, and confidence. Distinguish developer intent from what the shipped game demonstrably does.

### Observable reverse-engineering protocol

For each reference:
1. Record the version/platform observed and the available evidence (hands-on play, official footage, review footage, documentation, or code where legitimately available).
2. Observe the opening, first successful loop, first meaningful failure/recovery, a mid-game example, and a later progression example where accessible.
3. Map the loop as **player input → system response → feedback → consequence → next decision**.
4. List player verbs, constraints, resources, information, risks, rewards, and state changes.
5. Record how new mechanics are introduced, combined, tested, and revisited.
6. Examine level or encounter structure, pacing, difficulty, checkpoints, undo/retry, hints, and optional challenges.
7. Inspect UI hierarchy, control mapping, onboarding, accessibility, audio/visual feedback, and error communication.
8. Identify what the reference does poorly as well as what it does well; do not turn a benchmark into unquestioned authority.

Reverse-engineering means analyzing observable behavior and documented design. Do not decompile proprietary binaries, bypass protections, extract copyrighted assets, reproduce proprietary source code, or copy distinctive characters, levels, story, branding, art, audio, or exact interface expression. Recreate general design principles in an original implementation.

If hands-on access is unavailable, say so and use official material, gameplay footage, documentation, and reviews as a desk study. Never claim direct play experience that did not happen.

## 4. Build a comparable design model

Use the MDA lens:

- **Mechanics:** rules, player actions, objects, resources, constraints, state transitions.
- **Dynamics:** behaviors that emerge from those mechanics during play: planning, risk, improvisation, repetition, mastery, cooperation, exploration, etc.
- **Aesthetics / experience:** what the player actually feels or values: challenge, discovery, expression, tension, satisfaction, fellowship, sensation, narrative, or relaxation.

Do not stop at listing features. Explain the causal chain:

**Mechanic → player decision → resulting dynamic → intended experience.**

For each core mechanic, ask:
- What decision does it create?
- What information does the player need?
- What meaningful alternatives exist?
- What happens when the player is wrong?
- Does mastery change how the player uses it?
- Can it combine with other mechanics to create new situations?
- Does it create a satisfying response and readable consequence?

A feature that creates no meaningful decision, new dynamic, or stronger experience may be unnecessary.

## 5. Compare the reference with our game

Create a side-by-side matrix. Use the same player task or gameplay moment wherever possible.

| Dimension | Reference evidence | Our game evidence | Gap / player consequence | Confidence |
|---|---|---|---|---|
| Core loop | Observable actions and cadence | Actual implementation | Repetition, confusion, low agency, etc. | High/Medium/Low |
| Decision depth | Meaningful alternatives and trade-offs | Available choices | Whether choices matter | |
| Mechanic progression | How rules combine or evolve | What changes over time | Flat learning curve or novelty | |
| Challenge curve | Introduction, escalation, relief | Actual sequence | Too easy, spiky, or monotonous | |
| Level/encounter design | How spaces create problems | Our layouts | Same solution pattern or weak spatial logic | |
| Feedback and game feel | Response, animation, sound, clarity | Our feedback | Actions feel weak or ambiguous | |
| Recovery | Undo, retry, hints, checkpoints | Our options | Frustration or low experimentation | |
| Progression | New capabilities and mastery | Our unlocks/content | No reason to continue | |
| UX and input | Onboarding and control demands | Our UI/input | Friction and cognitive load | |
| Presentation | Art, audio and effects support play | Our implementation | Weak readability or identity | |

Do not fill the reference column with invented details. Mark inaccessible or unverified areas as UNKNOWN.

## 6. Diagnose boredom and weak engagement

Treat "boring" as a symptom, not a root cause. Investigate at least these failure classes:

### Repetition without development
- The same action sequence solves every level.
- New levels change layout or quantity but not the reasoning required.
- Previously learned strategies remain optimal without adaptation.
- New content is mostly numerical padding.

### Low agency
- Choices have no meaningful consequences.
- One action dominates all alternatives.
- The player follows prompts rather than solving a problem.
- The game hides relevant information or makes outcomes arbitrary.

### Weak challenge design
- No clear learning curve.
- Difficulty rises through obstruction or complexity without teaching.
- Puzzles have obvious or accidental trivial solutions.
- Failure is costly but does not teach.
- There is no useful recovery, undo, retry, checkpoint, or hint path where appropriate.

### Weak feedback and game feel
- Inputs feel delayed or inconsistent.
- Successful actions lack readable confirmation.
- Failed actions do not explain why they failed.
- Motion, animation, sound, impact, and state changes do not reinforce the action.
- Important state is visually ambiguous.

### Weak pacing and progression
- No variation in intensity or mental workload.
- Rewards do not acknowledge meaningful mastery.
- The player gains no new capability, perspective, or challenge.
- The game ends before its central mechanic develops, or continues after its ideas are exhausted.

### UX and accessibility friction
- Controls require too many separate actions for a simple task.
- Onboarding explains controls but not the useful mental model.
- Important information is buried or repeated.
- Touch targets, text, contrast, or layout fail on target devices.
- Restart, undo, pause, and settings are hard to reach.

### Technical or content defects
- Bugs, softlocks, inconsistent rules, broken level data, loading stalls, performance drops, or save failures interrupt the loop.
- Automated tests cover isolated rules but not complete player journeys.
- Levels are unsolvable, have unintended solutions, or do not test the intended lesson.

Do not prescribe extra content, more effects, more systems, or higher difficulty until the root cause is understood.

## 6A. Screen-space and interface clutter diagnosis

Treat reports such as "too much on screen", "overlapping", "annoying HUD", or "I can't see the game" as a first-class defect category, not a cosmetic preference.

Inspect the live game and captures at the actual target viewport. Inventory every persistent and temporary UI element, including HUD labels, objectives, control legends, counters, notifications, touch controls, reticles, panels, tutorials, decorative frames and browser/system overlays.

For each element record:
- Purpose and player decision it supports.
- Whether it is critical now, useful sometimes, or decorative/redundant.
- Persistence: always visible, contextual, temporary, or menu-only.
- Bounding box and safe-area relationship at the target viewport.
- Whether it obscures the playfield, player, target, path, puzzle, or another control.
- Whether the same information is already communicated elsewhere.

Create a screen-space map and classify each element:
- **Essential persistent:** required to make the current decision or operate the game.
- **Contextual:** shown only near relevant objects or in a relevant state.
- **Transient:** appears briefly for feedback, then clears.
- **Menu-only:** moved out of active gameplay.
- **Remove:** duplicate, decorative, stale, or low-value information.

Check both static and dynamic overlap. A HUD can look clean at startup and collide after a quest prompt, notification, damage indicator, dialogue caption, inventory, or orientation change appears. Capture several gameplay states and target viewport sizes. Use bounding-box assertions for critical elements where practical.

Prioritize corrections in this order:
1. Remove redundant or nonessential elements.
2. Consolidate related information.
3. Move secondary systems to dedicated screens.
4. Use contextual/progressive disclosure.
5. Reposition elements around a protected gameplay-safe region.
6. Resize only after the content hierarchy is correct.

Do not make all UI smaller as the default response. Do not hide critical controls or accessibility information to create empty space. Do not stack modal overlays. Do not use icon-only controls without a learned meaning or accessible label.

The detailed implementation and acceptance checklist is in [Game UI/UX — Screen-space budget and anti-clutter rules](../ui-ux/GAME-UI-UX.md).

## 7. Audit level and content progression

For every level/mission/encounter, document:
- Intended new lesson or interaction.
- What the player already knows.
- The decision the player must make.
- Intended solution concept (keep spoilers out of player-facing hints).
- Other valid solutions discovered.
- Estimated complexity and expected time.
- Failure/recovery behavior.
- What makes this content different from the previous item.

A progression sequence should introduce, combine, complicate, and revisit ideas deliberately. New obstacles alone do not guarantee new reasoning.

For puzzle games, test:
- Solvability.
- Accidental trivial solutions.
- Deadlocks and softlocks.
- Whether the intended mechanic is actually necessary.
- Whether alternative solutions are interesting or merely bypass the lesson.
- Whether the level teaches one clear idea or overloads the player.
- Whether undo/restart/hints support experimentation.

Use a solver or exhaustive search where the rules and state space permit it, but treat solver output as a diagnostic—not a substitute for human playtesting or a measure of fun.

## 8. Test the game, not just the code

Use a repeatable review protocol:
1. Record exact build, commit, device, browser/platform, input method, and settings.
2. Capture a clean baseline of the relevant gameplay segment.
3. Give a player the same task without explaining the solution.
4. Observe where they hesitate, repeat actions, misunderstand feedback, fail, recover, or disengage.
5. Ask neutral questions after the task; do not lead the player toward the intended answer.
6. Record task completion, time, retries, hints, repeated actions, control errors, and player explanations where appropriate.
7. Compare with the reference only on equivalent tasks and conditions.
8. Change one major design variable at a time where practical.
9. Repeat the same test after the change and compare evidence.

For small teams, a few observed sessions are diagnostic signals, not statistically representative proof. State sample size and limitations. Reviews and community comments are supporting evidence, not substitutes for observing our own players.

## 9. Prioritize fixes by impact and confidence

Maintain a defect register:

| Field | Required content |
|---|---|
| ID | Stable issue identifier |
| Symptom | Observable player-facing problem |
| Evidence | Code location, reproduction, capture, test, or player observation |
| Root cause | Confirmed cause or explicit hypothesis |
| Player impact | Severity and frequency |
| Confidence | High / Medium / Low |
| Proposed change | Smallest change expected to address cause |
| Risk | Possible regressions or trade-offs |
| Validation | Exact test that would prove/disprove the fix |
| Status | Open / In progress / Fixed / Rejected / Blocked |

Prioritize by player impact, frequency, confidence, and effort. Fix broken rules, confusing input, deadlocks, and repeated-loop problems before cosmetic polish. Do not hide a weak core loop behind content volume or visual effects.

## 10. Convert research into original improvements

For every proposed change:
- State which reference principle inspired the investigation.
- Explain why it applies to our game.
- Specify what must remain original.
- Describe the player-visible change.
- State the hypothesis and success signal.
- Identify scope and implementation cost.
- Define the regression and playtest plan.

Do not copy the reference's distinctive expression. Transfer principles, not protected content. Do not add a feature merely because the reference has it.

A valid fix may be to remove a mechanic, simplify a control scheme, redesign a level, improve feedback, alter pacing, or shorten the game. More features are not inherently better.

## 11. Required deliverables

For a substantial evaluation, create:
- `GAMEPLAY-BENCHMARK.md` — selected references, research sources, observed loops and limitations.
- `GAMEPLAY-COMPARISON.md` — evidence-backed comparison matrix.
- `GAMEPLAY-DEFECTS.md` — prioritized defect register and hypotheses.
- `PLAYTEST-PLAN.md` — tasks, observation method, measures and target devices.
- Before/after captures or recordings for material changes.
- A concise report with exact commit/build, findings, actions, tests, player evidence, and remaining unknowns.

For a small prototype, combine these into one concise evaluation report. Do not create paperwork that adds no decision value.

## 12. Gate outcomes

- **PASS:** relevant references researched; core-loop comparison evidence complete; critical defects addressed or explicitly accepted; post-change validation supports the intended improvement.
- **FAIL:** evidence shows the core loop remains repetitive, confusing, unfair, or otherwise fails the stated player promise.
- **BLOCKED:** required build, reference, device, or player evidence is unavailable.
- **NOT REVIEWED:** no valid comparison or playtest has occurred.

A code review or green CI run cannot award a player-experience PASS. A desk study can pass the research step but cannot claim practical gameplay validation. Keep the overall skill status pending until a game has been tested with players and the results retained.

## 13. Research foundations and reference material

- Hunicke, LeBlanc, Zubek, **MDA: A Formal Approach to Game Design and Game Research** (2004): https://www.cs.northwestern.edu/~hunicke/pubs/MDA.pdf
- Washburn et al., **What Went Right and What Went Wrong: An Analysis of 155 Postmortems from Game Development** (2016): https://thomas-zimmermann.com/publications/files/washburn-icse-2016.pdf
- Arvi Teikari / Hempuli, **Designing Baba Is You's delightfully innovative rule-writing system** (Game Developer, 2019): https://www.gamedeveloper.com/design/designing-i-baba-is-you-i-s-delightfully-innovative-rule-writing-system
- Red Bull Games, **Baba Is You developer interview**: https://www.redbull.com/us-en/baba-is-you-interview

Re-check sources before relying on specific claims. Record access dates in project evaluations. These sources provide analytical foundations and examples, not universal rules or a guarantee of success.
