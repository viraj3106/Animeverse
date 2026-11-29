# ANIME VERSE — System Architecture

```
                                    +-----------------------------+
                                    |       Browser Clients       |
                                    |   (React 18 + Vite + TS)    |
                                    |   Tailwind + Framer Motion  |
                                    +--------------+--------------+
                                                   |
                        +--------------------------+--------------------------+
                        | HTTPS (REST / RPC)                                  | WebSocket (Realtime v2)
                        v                                                     v
+------------------------------------------------+       +------------------------------------+
|               Supabase API Gateway             |       |     Supabase Realtime Channel      |
|  - Anonymous Auth / Email Auth                 |       |  - Presence (Player 1 & 2 online)  |
|  - PostgreSQL RPC Functions                    |       |  - Broadcast (Sync events)         |
|  - Row Level Security (RLS) Filtering          |       |  - Postgres Changes (DB triggers)  |
+-----------------------+------------------------+       +-----------------+------------------+
                        |                                                  |
                        v                                                  |
+--------------------------------------------------------------------------+--+
|                          PostgreSQL 15 Database (ACID Engine)               |
|                                                                             |
|  Tables:                                                                    |
|  - profiles (Player identity, stats, rating, guest status)                  |
|  - anime_series (MHA, JJK, DS metadata)                                     |
|  - characters (Approved roster with attributes A, D, S, I, U, power)        |
|  - character_abilities (Ability descriptions, ratings)                      |
|  - rooms (Code, creator, guest, mode, status, seeds)                        |
|  - room_players (Seat assignments, ready states, connection status)         |
|  - matches (Active/completed matches, scores, current round)                |
|  - match_players (Player match associations, final score, result)           |
|  - rounds (Round number, seed, resolved status, winner)                     |
|  - round_participants (Character assigned, power, battle score, seed)      |
|  - character_draw_history (Audit log of all assignments for cooldowns)      |
|  - match_events (Event sequence log for replay & audit)                     |
|                                                                             |
|  Transactional RPC Functions:                                               |
|  - rpc_create_room(mode)                                                    |
|  - rpc_join_room(room_code)                                                 |
|  - rpc_set_player_ready(room_id, is_ready)                                  |
|  - rpc_start_match(room_id)                                                 |
|  - rpc_resolve_round(match_id, round_number)                                |
|  - rpc_advance_round(match_id)                                              |
|  - rpc_forfeit_match(match_id)                                              |
+-----------------------------------------------------------------------------+
```

## Architectural Layers

### 1. Presentation & State Management Layer (Client)
- **Engine Provider / Game Context**: Maintains local mirror of the server room and match state.
- **Connection Recovery Manager**: Detects online/offline status, reconnects Realtime channel, and re-queries PostgreSQL for ground truth on reconnection.
- **Audio & Visual FX Engine**: Purely client-side reactive presentation driven by authoritative state changes.

### 2. Synchronization Layer
- **Postgres Changes**: Listens to `UPDATE` on `rooms`, `matches`, and `INSERT` on `rounds`.
- **Broadcast Events**: Immediate peer notification for sub-second UI transitions (e.g. ready state animation, countdowns).
- **Presence**: Tracks whether Player 1 and Player 2 are actively connected to the channel.

### 3. Server-Authoritative Logic Layer (PostgreSQL Transactional RPCs)
- **Selection Engine**: Cryptographic random character draw enforcing 5-round cooldowns per player and uniqueness in the current round.
- **Battle Resolution Engine**: Deterministic calculation using character attributes, formula $P = 0.30A + 0.20D + 0.20S + 0.15I + 0.15U$, and controlled variance $V \in [-5, +5]$ derived from server seed.
- **Scoring & Transition Engine**: Atomic score updates, round sealing, and match completion triggers.
