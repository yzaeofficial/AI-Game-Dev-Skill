---
name: dialogue-systems
description: Design branching dialogue and narrative state using Ink, Yarn Spinner, or a small validated data graph.
status: research-backed
engines: engine-neutral; runtime integrations are engine-specific
---

# Dialogue Systems

## Choose the authoring model
- Ink: prose-first branching, knots/stitches, variables, and narrative flow.
- Yarn Spinner: node-based dialogue, explicit commands, and line identifiers.
- Custom data graph: only for small requirements where a limited schema is sufficient. Do not invent a general-purpose scripting language.

## Workflow
1. Inspect existing dialogue assets, runtime integrations, localization, and save-state needs.
2. Choose one authoring format and define how it calls game systems.
3. Model dialogue as nodes that yield a line, choices, a command, a jump, or an end state.
4. Keep narrative variables in a shared state store, not inside UI widgets.
5. Give every translatable line a stable ID from the beginning.
6. Put costs and irreversible state changes on the choice transition, not on a revisitable line node.
7. Validate targets, variables, unreachable nodes, missing exits, and invalid command arguments.
8. Keep UI presentation, audio/voice, localization, and quest logic separate from dialogue graph evaluation.

## Verification
Compile authored scripts; traverse all choice branches; test locked and unlocked choices, revisited nodes, interrupted dialogue, save/load in the middle of a conversation, missing localization, and invalid commands. Test keyboard, controller, and touch navigation if supported.

## References
- https://www.inklestudios.com/ink/
- https://docs.yarnspinner.dev/
- https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/disciplines/dialogue-systems
