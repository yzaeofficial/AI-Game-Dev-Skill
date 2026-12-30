# Gameplay Benchmark Evaluation — Polarity Lab

**Project:** `yzaeofficial/game-test`  
**Reviewed PR:** [#3](https://github.com/yzaeofficial/game-test/pull/3)  
**Branch:** `feature/polarity-lab-rebuild`  
**Reviewed commit:** `ae128a470b7cbd8e01c7e17c468b36574d7cb409`  
**Evaluation type:** Source inspection + deterministic state-space diagnostic + desk research  
**Hands-on playtest:** Not performed  
**Owner's description:** The game is boring.

## 1. Executive finding

Polarity Lab has a legible magnetic-puzzle premise and a working rule foundation, but its current content demonstrates only a narrow slice of that premise. The main weakness is **insufficient development of the central mechanic into a varied sequence of player decisions**.

The game currently asks players to move an operator, switch PULL/PUSH, pulse a straight line, and place cores on pads. Across four experiments, the layouts add walls, a second core, and a narrow channel, but do not introduce a new rule or a substantially different interaction family. That risks making later stages feel like repetitions of the first puzzle with more obstruction.

This is a source-based diagnosis, not a confirmed player-study result. No manual playthrough or player session was available for this evaluation.

## 2. What was inspected

- PR #3 metadata and patch.
- `src/game.ts`: four authored maps, movement, polarity toggle, line-of-sight pulse, collision, completion and level transition logic.
- `src/main.ts`: onboarding overlay, board rendering, move counter, separate movement and magnet directional pads, undo/reset, level selection and completion overlay.
- `src/style.css`: desktop and narrow-screen layout, board presentation, control layout and reduced-motion preference.
- `tests/game.test.ts`: seven unit tests for movement, blocked movement, pull/push, wall occlusion, occupied destination and completion.
- PR description: CI run #49 reported PASS for dependency installation, Vitest, TypeScript check and Vite production build; Vercel preview reported READY. These do not establish fun or playability.

## 3. Reference research

### Primary design lens: MDA

The MDA framework separates mechanics, dynamics and aesthetics. Polarity Lab's mechanics are understandable, but the intended dynamics—planning, spatial reasoning, experimentation and mastery—need to become more varied across the level sequence. A functioning rule does not automatically create a satisfying player experience.

Source: https://www.cs.northwestern.edu/~hunicke/pubs/MDA.pdf

### Genre benchmark: Baba Is You

Baba Is You is a useful adjacent benchmark because it is a grid-based logic puzzle whose value comes from the way its central rule system creates surprising interactions. It is not a direct mechanical match: Polarity Lab manipulates objects with magnetic forces; Baba Is You manipulates rules.

In the Game Developer interview, creator Arvi Teikari describes designing levels around a new interaction or feature, reverse-engineering levels to require the intended interaction, and removing or revising levels with weak or overly similar alternative solutions. He also discusses how too many active rules can overwhelm players.

Source: https://www.gamedeveloper.com/design/designing-i-baba-is-you-i-s-delightfully-innovative-rule-writing-system

Transferable lesson: each level should test a distinct insight or a meaningful combination of known ideas. A level is not automatically interesting because it is solvable or has more obstacles.

### Research process benchmark: postmortems

A study of 155 game-development postmortems identifies recurring successes and pitfalls in game production. This supports using structured evidence and retrospectives rather than relying on feature counts or intuition alone.

Source: https://thomas-zimmermann.com/publications/files/washburn-icse-2016.pdf

## 4. Confirmed implementation facts

| Area | Observed fact |
|---|---|
| Core action | Move, toggle polarity, send a directional pulse |
| Magnetic rule | First visible core in a row/column is moved one tile toward or away from the operator |
| Occlusion | Walls block the pulse |
| Goal | Every core must occupy a charging pad |
| Content | Four fixed experiments |
| Variation | Level 1 one core; level 2 wall obstruction; level 3 two cores; level 4 channel-like wall layout |
| Progression | Level unlocks and a move counter; no new mechanic introduced by the four map definitions |
| Controls | Desktop keyboard plus two separate directional touch pads: movement and magnet pulse |
| Recovery | Undo and reset |
| Feedback | Move count, polarity text/icon, completion overlay; no implemented audio system or animated magnetic field is visible in inspected source |
| Automated coverage | Seven rule-level tests; no test for full level progression, player comprehension, level variety, or user experience |

## 5. Diagnostic results

### A. Core-loop repetition — HIGH-CONFIDENCE DESIGN RISK

All four levels use the same action vocabulary and the same win condition. Layout and object count change, but the game does not yet show a new magnetic interaction or rule combination.

Player consequence: once the player understands line up → pulse → reposition, later levels may feel like more of the same.

### B. Mechanic progression — HIGH-CONFIDENCE GAP

The sequence introduces obstruction, multiple objects and a channel, but not a new capability, constraint type, or interaction rule. Those are useful variations, but currently too limited to prove a sustained learning curve.

Player consequence: the player may improve at executing the same trick without discovering a deeper system.

### C. Move counter — CONFIRMED UX/DESIGN GAP

The UI says “LOWER IS CLEANER,” but the inspected implementation does not define par values, medals, a ranking threshold, or a comparison target.

Player consequence: the counter implies optimization, but gives no clear standard for what a good result means.

### D. Touch control complexity — CONFIRMED UX RISK

The mobile layout presents separate movement and magnet directional pads, each with four directional buttons. The player must mentally switch between two identical direction grids and a separate polarity toggle.

Player consequence: a small puzzle can impose unnecessary control overhead. This requires device testing before calling it a confirmed usability failure.

### E. Magnetic feedback — SUPPORTED HYPOTHESIS

The inspected source communicates polarity with text and a symbol, but no visible pulse path, target highlight, force animation, or sound feedback is implemented in the reviewed files.

Player consequence: the defining mechanic may feel like a state change rather than a satisfying physical interaction. This must be verified in the running preview.

### F. Content runway — CONFIRMED FACT / DESIGN RISK

There are four authored levels. Four levels can be appropriate for a tiny prototype, but they are insufficient evidence that the central mechanic supports a satisfying progression.

### G. Rule correctness — INITIAL AUTOMATED EVIDENCE ONLY

The seven existing tests cover basic rule behavior. A separate breadth-first state search mirroring the inspected rules found a solution for all four supplied maps. Shortest action counts under that model were 14, 16, 17 and 25 respectively. This checks modeled solvability only; it does not prove intended solutions, balanced difficulty, or player enjoyment.

## 6. Priority recommendations

| Priority | Change | Why | Validation |
|---|---|---|---|
| P0 | Design a mechanic/decision progression before adding many levels | Solve repetition at its source | Every stage introduces or combines a meaningful insight |
| P0 | Create a level-design matrix with intended lesson and alternate-solution review | Prevent layout-only variation | Independent reviewer can state what each level teaches |
| P1 | Test a unified/contextual touch control scheme against the two-pad layout | Reduce control overhead | Observe new players on a phone; record input errors and task time |
| P1 | Give the move counter a defined purpose or remove its optimization claim | Avoid misleading UI | Players understand what the score means without explanation |
| P1 | Add readable pulse/target/block feedback | Strengthen the signature mechanic | Players correctly predict what a pulse will affect |
| P1 | Add optional hints or a clear recovery affordance if testing shows stalls | Support experimentation | Track retries, stuck moments and hint usage |
| P2 | Add sound and animation only after the mechanic/feedback hypothesis is tested | Avoid cosmetic work masking weak decisions | Before/after captures and observed player response |

Potential mechanics to prototype—not automatic additions—include magnetic polarity interactions with different material types, movable field blockers, fixed/rotating field sources, chained object reactions, or limited-energy pulses. Each should be retained only if it creates a distinct decision and can be taught clearly. Avoid feature inflation.

## 7. Proposed level progression experiment

Do not immediately expand to dozens of levels. Prototype a short sequence that tests whether the mechanic has depth:

1. Teach line-of-sight and one simple pull.
2. Require positioning before a pull.
3. Introduce push as a distinct spatial consequence.
4. Make wall occlusion central to the solution.
5. Require planning around two cores.
6. Combine known rules so the player must sequence actions.
7. Introduce one carefully selected new mechanic, if it produces a genuinely different decision.
8. Revisit earlier ideas in a surprising combination.

This is a test sequence, not a final level list. The new mechanic must be chosen after a small paper prototype and solvability review.

## 8. What must happen before claiming the game is no longer boring

- Play the preview on desktop and the target Android phone.
- Record at least three independent first-time player sessions if feasible; state the sample size and limitations.
- Ask players to complete the same opening sequence without verbal help.
- Record where they hesitate, repeat actions, misunderstand a pulse, or fail to understand the next goal.
- Compare the original and revised sequence using the same tasks.
- Check whether each new level requires a different decision, not merely more moves.
- Keep a record of alternate solutions and softlocks.
- Re-run automated tests and a complete progression test after implementation.

## 9. Gate status

- Source inspection: **COMPLETE**
- Reference research desk study: **COMPLETE**
- Confirmed content/mechanic inventory: **COMPLETE**
- Deterministic solvability diagnostic: **COMPLETE, model-only**
- Manual gameplay evaluation: **NOT TESTED**
- Player playtest: **NOT TESTED**
- Root cause of subjective boredom: **SUPPORTED HYPOTHESIS, not conclusively proven**
- Skill practical validation: **PENDING**

**Conclusion:** Polarity Lab is not a failed premise. It is an underdeveloped puzzle sequence. The next useful investment is not more UI decoration or a large content dump; it is a deliberate progression of distinct puzzle insights, followed by observed playtesting.


## 10. Owner feedback: excessive on-screen UI

The owner reports that the in-game interface puts too much information on screen, overlaps, and feels annoying during play. This is direct user feedback about the experience and must be treated as a valid defect report. It is not yet a measured overlap audit because no current target-device capture or runtime bounding-box inspection was supplied in this review.

Source inspection already identifies a plausible contributor: the mobile game presents separate four-direction movement and magnetic-pulse pads, alongside polarity and other HUD information. The exact amount and location of overlap must be confirmed at the target phone viewport and during active gameplay states, not inferred from source alone.

Required follow-up audit:
- Capture the actual game at the target phone's native viewport in landscape and any other supported orientation.
- Inventory every persistent HUD label, control, objective, counter, tutorial, popup, and decoration.
- Record bounding boxes and identify overlap with other UI and the central gameplay-safe region.
- Repeat while moving, selecting polarity, pulsing, completing a level, showing a notification, and opening pause/menu states.
- Remove redundant elements first; consolidate related status; move secondary information to dedicated screens; use contextual prompts and short-lived feedback; reposition remaining controls.
- Preserve readable text and accessible touch targets. Do not fix clutter by shrinking everything.

This owner feedback is added to the defect register as **CONFIRMED USER-REPORTED EXPERIENCE**, while the exact overlap geometry remains **NOT YET MEASURED**.
