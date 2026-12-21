---
name: multiplayer-networking
description: Architect multiplayer game state, authority, replication, prediction, latency handling, matchmaking boundaries, and network testing.
status: research-backed
engines: engine-neutral; transport and replication APIs are engine-specific
---

# Multiplayer Networking

## Decide whether networking is required
Do not add multiplayer pre-emptively to a single-player prototype. If multiplayer is a real requirement, identify session size, host model, persistence, latency tolerance, reconnect behavior, and platform constraints before selecting a transport.

## Architecture
1. Choose a model: dedicated authoritative server, listen server/host, peer-to-peer, or a managed relay/service. Record cost, trust, operational, and platform trade-offs.
2. Keep important game state authoritative on the server or designated host. Treat client messages as requests, not proof.
3. Define a versioned message/RPC contract with bounded payloads and explicit validation.
4. Separate reliable events (session changes, inventory-like state transitions) from frequent transient snapshots where the transport supports it.
5. Replicate only the state clients need. Use interest management and update rates appropriate to the game.
6. For responsive movement, consider client prediction, server reconciliation, and interpolation only after the authoritative model works.
7. Handle late join, disconnect, reconnect, timeout, ownership transfer, and host migration if required.
8. Add rate limits and validate permissions for every state-changing remote action. Never trust client-reported scores, cooldowns, resource totals, or final positions without validation.
9. Keep persistence and authentication as separate explicit systems; transport connectivity is not identity or authorization.

## Verification
Run multiple local peers, then test realistic latency, jitter, packet loss, disconnects, late join, malformed messages, duplicate requests, and version mismatch. Compare server and client state and log desynchronization. Never claim online readiness from a localhost-only test.

## References
- https://docs.godotengine.org/en/stable/tutorials/networking/
- https://dev.epicgames.com/documentation/en-us/unreal-engine/networking-and-multiplayer-in-unreal-engine
- https://docs.unity3d.com/Packages/com.unity.netcode.gameobjects@latest
