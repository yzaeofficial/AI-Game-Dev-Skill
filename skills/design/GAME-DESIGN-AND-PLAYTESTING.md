---
name: game-design-and-playtesting
description: Turn a game concept into testable mechanics, a clear core loop, progression, player feedback, and evidence-based playtest iterations.
status: research-backed
engines: engine-neutral
---

# Game Design and Playtesting

## Define the experience
1. State the player fantasy and intended audience in plain language.
2. Define a small number of design pillars that guide trade-offs.
3. Write the core loop as player action → game response → consequence/reward → next decision.
4. Identify the primary verbs, constraints, challenge, failure/recovery, and progression.
5. Separate the central hook from supporting features. A feature that does not strengthen the core loop may be cut.
6. Record assumptions and the riskiest unanswered question.

## Prototype before expanding
1. Choose the smallest playable experiment that tests the largest design risk.
2. Use greybox visuals and temporary audio where needed, clearly marked as placeholders.
3. Define success criteria before building: what observation would support or reject the hypothesis?
4. Implement the shortest complete loop, including feedback, failure/retry, and a restart path.
5. Playtest with a small set of focused questions. Observe behavior before explaining the intended solution.
6. Record where players hesitate, misunderstand, repeat actions, stop, or find an unintended shortcut.
7. Change one major design variable at a time and compare the next test against the baseline.

## Playtest evidence
Separate direct observations, player opinions, and developer interpretation. Do not generalize from a tiny sample. Record participant context only when necessary and with appropriate consent. Avoid collecting sensitive personal information.

## Reference-game benchmarking
For substantial projects or a game that feels repetitive, confusing, or weak, apply [Gameplay Benchmarking and Failure Analysis](GAMEPLAY-BENCHMARK-AND-FAILURE-ANALYSIS.md). Select references by core player activity and decision structure, map their observable loops, compare the same player tasks, and turn findings into testable hypotheses. Do not claim a fix improved fun without post-change playtest evidence.

## Verification
A prototype passes when the core action is understandable, controls are usable, feedback communicates outcomes, the loop can be completed and restarted, and the main design risk has evidence rather than an assumption.

## References
- https://www.gamedeveloper.com/design
- https://www.gamedeveloper.com/design/the-door-problem-of-game-design
- https://github.com/gamedev-skills/awesome-gamedev-agent-skills
