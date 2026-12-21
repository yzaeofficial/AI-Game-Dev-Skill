---
name: save-systems
description: Design reliable game persistence with explicit save schemas, atomic writes, validation, versioning, migrations, backups, and recovery.
status: research-backed
engines: engine-neutral; platform storage APIs are engine-specific
---

# Save Systems

## Workflow
1. Inventory existing save files and shipped versions before changing the schema.
2. Save plain data and stable IDs, not live engine objects, pointers, scene paths, or transient references.
3. Include a schema version from the first release.
4. Validate values and limits before applying loaded data to the live game.
5. Write atomically using a temporary file and a safe replacement strategy supported by the platform. Keep a recoverable previous copy when appropriate.
6. Migrate one version at a time with small deterministic transformations.
7. Handle missing, corrupt, truncated, too-new, and partially migrated files without silently overwriting recoverable progress.
8. Autosave at safe boundaries and throttle repeated writes.
9. Treat cloud sync as a separate conflict-resolution problem; do not assume last-write-wins is safe.

## Verification
Test round-trip equality, old-version migrations, unknown fields, missing fields, corrupt input, interrupted writes, backup recovery, multiple slots, disk-full errors where testable, and full quit/relaunch. Never test destructive migration against the only copy of a real save.

## References
- https://docs.godotengine.org/en/stable/tutorials/io/saving_games.html
- https://docs.unity3d.com/Manual/class-PlayerPrefs.html
- https://dev.epicgames.com/documentation/en-us/unreal-engine/saving-and-loading-your-game-in-unreal-engine
