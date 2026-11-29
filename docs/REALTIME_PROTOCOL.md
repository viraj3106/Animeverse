# ANIME VERSE — Realtime Protocol Specification

## 1. Protocol Overview
ANIME VERSE uses authenticated Supabase Realtime channels (`room:<room_id>`) combining:
1. **Presence**: Online heartbeat tracking.
2. **Broadcast**: Low-latency presentation triggers.
3. **Postgres Changes**: Authoritative state notifications directly from PostgreSQL WAL replication.

## 2. Channel Lifecycle
- **Subscribe**: Both players connect to `room:<room_id>`.
- **Presence Track**: Each client broadcasts `{ player_id, role, online: true }`.
- **Recovery**: If connection drops, the client reconnects and immediately calls `rpc_get_match_state(match_id)` to rehydrate.

## 3. Event Catalog
- `player_joined`: Emitted when Player 2 joins room.
- `player_left`: Emitted on intentional leave or presence disconnect.
- `player_ready`: Emitted when player toggles ready state.
- `match_started`: Emitted when both players are ready and match initializes.
- `round_started`: Emitted when new round starts with character assignments.
- `battle_resolved`: Emitted when battle score is computed and winner declared.
- `score_updated`: Emitted with current authoritative match score.
- `match_completed`: Emitted on Best of 10 round 10 completion or endless exit.
- `match_cancelled`: Emitted if room creator abandons or error occurs.
