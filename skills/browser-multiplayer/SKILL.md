---
name: browser-multiplayer
description: Design and validate authoritative multiplayer architecture for real-time browser games.
status: original-guidance; no multiplayer sample verified
scope: browser networking
---

# Browser Multiplayer

## Decide whether networking is necessary
Start with the player experience. Multiplayer adds server authority, matchmaking/session lifecycle, latency, security, moderation, operations, and ongoing cost. Do not add it because it is fashionable. Prefer asynchronous/shared-state designs when they satisfy the game.

## Architecture
- Treat clients as untrusted presentation/input endpoints.
- Keep authoritative state transitions and validation on the server.
- Define ownership, tick rate, snapshot schema, entity identifiers, reconnect behavior, and protocol version.
- Use interpolation for remote entities and prediction only for latency-sensitive local control; reconcile against authoritative state.
- Validate every client command, rate-limit requests, and enforce server-side game rules.
- Avoid trusting client timestamps, scores, inventory, physics outcomes, or resource balances.

## Transport
Choose WebSocket, WebRTC, or a managed service based on latency, topology, deployment, browser support, and operational complexity. Verify TLS, proxy/load-balancer timeouts, reconnect behavior, backpressure, packet limits, and mobile network changes.

## Consistency and lifecycle
Specify join/leave, disconnect, reconnect, host/server loss, duplicate messages, out-of-order updates, stale sessions, and version mismatch. Use idempotent commands where practical. Define snapshot recovery and persistence semantics.

## Security and privacy
Collect only necessary data. Do not expose credentials or server secrets in browser bundles. Validate input on the server, protect session endpoints, and define safe chat/UGC moderation before shipping social features.

## Verification
Use deterministic simulated latency/loss, protocol contract tests, adversarial invalid-input tests, reconnect tests, and multi-client end-to-end sessions. Measure server/client tick behavior and bandwidth. A local two-tab test does not prove production-scale capacity.

## Status
This is original architecture guidance. No server, transport implementation, load test, or production multiplayer system is included in the Babylon.js reference slice.
