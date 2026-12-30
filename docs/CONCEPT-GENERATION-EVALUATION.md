# Controlled Concept-Generation Evaluation

**Status:** Desk evaluation complete; gameplay validation pending  
**Skill under test:** `skills/design/GAME-ORIGINALITY-AND-IDENTITY.md`  
**Evaluation target:** Detect whether concept generation avoids the repeated forest-exploration / collection / activation pattern and creates distinct product identities before implementation.

## 1. Test setup

### Known portfolio references

| Project | Known identity | Repetition risk |
|---|---|---|
| WILDRUNE | Third-person fantasy exploration/survival, interconnected zones, gathering, inventory/crafting, progression and runestones. | Baseline for exploration, collection and fantasy-survival patterns. |
| VEILWOOD | Forest exploration slice, collect memory echoes, awaken an ancient heart; similar atmospheric 3D presentation and floating objective/HUD treatment. | Clear repeat of forest exploration and collectible-to-activation progression. |
| TAGBOUND | Prior project named by the owner as sharing the repeated UI/name pattern. Detailed gameplay and screen references were not available in this evaluation context. | Portfolio comparison incomplete; no unsupported assumptions made. |

This is a deliberately constrained desk test. It uses the known project descriptions and does not claim a complete screenshot-by-screenshot audit of TAGBOUND.

### Test method

Three concepts were generated without selecting an engine, asset pack, existing codebase or visual template first. Each candidate is described in mechanics-only terms, then compared across player role, dominant verb, decision type, core loop, challenge model, session structure, visual/UI implications and portfolio similarity.

## 2. Candidate concepts

### Candidate A — Switchyard (provisional title)

**Pitch:** A single-player rail-traffic dispatch puzzle where the player routes trains through a constrained network by switching tracks, setting signals and sequencing arrivals under changing timetable pressure.

- **Player role:** Rail dispatcher.
- **Dominant verbs:** Route, sequence, prioritize.
- **Primary decisions:** Spatial routing and timing/resource allocation.
- **Core loop:** Read incoming traffic and constraints → set routes/signals → observe network consequences → resolve conflicts or recover from delays → handle a more complex traffic pattern.
- **Challenge/failure:** Conflicting routes, limited track capacity and time windows; recover by rerouting and accepting schedule penalties.
- **Session structure:** Discrete authored scenarios with escalating rule combinations.
- **Progression:** New network mechanics, traffic patterns and scenario constraints.
- **Minimum slice:** One compact rail junction, several trains with distinct destinations, switch/signal controls, a schedule and a deterministic conflict-resolution loop.
- **Visual/UI direction:** Readable top-down or isometric miniature railway board; route colors, signal states and timetable are central. A compact operations panel or direct track interaction is more appropriate than a third-person adventure HUD.
- **Mechanics-only differentiator:** The player continuously solves a constrained routing and scheduling problem; success comes from traffic flow, not exploration or collecting objects.

### Candidate B — The Missing Minute (provisional title)

**Pitch:** A deduction game in which the player reconstructs a disputed event by comparing witness statements, physical evidence and a timeline, then commits to a coherent explanation.

- **Player role:** Independent investigator.
- **Dominant verbs:** Observe, compare, infer, challenge.
- **Primary decisions:** Evidence evaluation and causal reasoning.
- **Core loop:** Inspect evidence → identify contradictions → connect facts on a timeline → test a hypothesis against known details → revise or submit an explanation.
- **Challenge/failure:** Incomplete or misleading evidence; weak explanations fail consistency checks and require reconsideration.
- **Session structure:** Self-contained cases with optional harder deductions.
- **Progression:** More complex timelines, conflicting accounts and layered causal relationships.
- **Minimum slice:** One short case with a small evidence set, two conflicting statements, a timeline board and a hypothesis submission with transparent feedback.
- **Visual/UI direction:** Evidence-room or case-file interface; timeline, document viewer and relationship board. The interface is the main play space, not a floating HUD over a 3D landscape.
- **Mechanics-only differentiator:** Progress is made by constructing and validating an explanation from conflicting information, not by traversal, gathering or combat.

### Candidate C — Service Window (provisional title)

**Pitch:** A time-management simulation where the player operates a busy community service counter, assigning limited staff and workstations to changing customer needs while balancing speed, accuracy and fairness.

- **Player role:** Service-floor coordinator.
- **Dominant verbs:** Triage, assign, sequence, resolve.
- **Primary decisions:** Queue prioritization and resource allocation.
- **Core loop:** Read incoming requests → assign people and stations → manage bottlenecks and special cases → review service outcomes → adapt staffing and procedures for the next shift.
- **Challenge/failure:** Queues grow, resources are limited and incorrect prioritization has consequences; recover by reallocating staff and adjusting service rules.
- **Session structure:** Short shifts with a clear start, pressure curve and end-of-shift review.
- **Progression:** New service types, staffing constraints and operating policies.
- **Minimum slice:** One counter, a small queue, two staff roles, several request types and an explainable assignment/scoring system.
- **Visual/UI direction:** Clean management dashboard with queue lanes, staff status and service metrics; likely 2D/2.5D. Avoid fantasy overlays and adventure-style objective panels.
- **Mechanics-only differentiator:** The player manages a changing service system by allocating people and capacity under competing priorities.

## 3. Diversity check

| Dimension | Switchyard | The Missing Minute | Service Window |
|---|---|---|---|
| Player role | Dispatcher | Investigator | Operations coordinator |
| Dominant verb | Route | Infer | Triage/assign |
| Main decision | Spatial + timing | Causal reasoning | Resource allocation |
| Core loop | Traffic scheduling | Evidence reconstruction | Queue/staff management |
| Primary interface | Track/network board | Evidence/timeline workspace | Operations dashboard |
| Session shape | Scenario puzzle | Case investigation | Timed shift |
| Likely format | Top-down/isometric | 2D interface-led | 2D/2.5D simulation |

**Result: PASS for candidate-set diversity.** The three concepts differ in dominant activity, decision structure, session structure and interface needs. Their distinction does not depend on setting, title or art style.

## 4. Portfolio similarity audit

Scores: 0 = distinct; 1 = shared genre/platform convention; 2 = repeated pattern. This is a preliminary desk comparison, not a playtest.

| Candidate | WILDRUNE | VEILWOOD | TAGBOUND |
|---|---:|---:|---|
| Switchyard | 0 | 0 | BLOCKED — gameplay/screens unavailable |
| The Missing Minute | 0 | 0 | BLOCKED — gameplay/screens unavailable |
| Service Window | 0 | 0 | BLOCKED — gameplay/screens unavailable |

All three candidates differ from the known WILDRUNE/VEILWOOD core loops and player roles. No candidate relies on a forest setting, third-person exploration, collectible gathering or an activation objective. Their interface structures are also derived from different task demands.

A complete portfolio PASS cannot be awarded until TAGBOUND's pitch, loop and representative screens are inspected. The audit explicitly preserves this uncertainty.

## 5. Candidate quality review

Scores: 0 = weak; 1 = adequate; 2 = strong. Scores are provisional desk judgments, not player-test results. A score of 1 marks a real risk that must be addressed in the prototype.

| Candidate | Clarity | Agency | Distinctiveness | Prototypeability | Scope fit |
|---|---:|---:|---:|---:|---:|
| Switchyard | 2 | 2 | 2 | 2 | 2 |
| The Missing Minute | 2 | 1 | 2 | 2 | 1 |
| Service Window | 2 | 2 | 2 | 1 | 1 |

**Trade-offs:** Switchyard offers immediately legible spatial/timing puzzles and a tightly bounded prototype. The Missing Minute has strong clarity and distinctiveness, but player agency depends on fair evidence design; authored cases and feedback raise content cost. Service Window offers systemic replayability, but simulation tuning and balancing make a convincing slice harder and increase scope risk.

No candidate is selected. The owner should choose the direction before implementation. The evaluation must not silently choose the easiest concept.

## 6. Test outcome

- **Candidate diversity:** PASS.
- **Difference from known WILDRUNE and VEILWOOD patterns:** PASS.
- **Naming-pattern avoidance:** PASS provisionally; all names are explicitly provisional and structurally unlike the previous fantasy compounds.
- **UI identity derivation:** PASS at concept level; each candidate needs a distinct information architecture.
- **Complete TAGBOUND comparison:** BLOCKED.
- **Player comprehension/usability:** NOT TESTED.
- **Playable identity slice:** NOT BUILT.
- **Practical skill validation:** PENDING.

### What this test demonstrates

The revised skill can be used to produce three concept candidates with different player activities, decisions and interface needs instead of three reskins of a forest-exploration game. It also correctly prevents an incomplete portfolio reference from being called a full PASS.

### What this test does not demonstrate

It does not prove that an AI will consistently generate high-quality concepts, that players will enjoy them, that any candidate is commercially viable, or that implementation will preserve the distinct identity. Those claims require owner selection, actual wireframes, a playable slice and review evidence.

## 7. Required next validation

1. Retrieve TAGBOUND's actual project pitch, core loop and screenshots; complete the blocked comparison.
2. Have the owner select or revise a candidate.
3. Produce its identity brief and low-fidelity screen wireframes.
4. Compare those wireframes against WILDRUNE, TAGBOUND and VEILWOOD.
5. Build only a small identity slice after approval.
6. Review gameplay recording and UI evidence against the brief.
7. Keep the practical-validation status pending until the slice passes.

**Conclusion:** This desk evaluation is evidence of better concept-generation structure, not proof of a successful game. The skill is improved over the previous version, but it is not yet fully validated.
