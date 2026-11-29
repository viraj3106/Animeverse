# ANIME VERSE — API Reference

## 1. PostgreSQL RPC Endpoints

### `rpc_create_room(p_game_mode text)`
- **Description**: Creates a new room with a unique 6-character code. Sets caller as Player 1.
- **Returns**: `rooms` record.

### `rpc_join_room(p_room_code text)`
- **Description**: Joins an existing waiting room. Sets caller as Player 2. Fails if room full or expired.
- **Returns**: `rooms` record.

### `rpc_set_player_ready(p_room_id uuid, p_is_ready boolean)`
- **Description**: Updates caller's ready status in room.
- **Returns**: Updated `rooms` record.

### `rpc_start_match(p_room_id uuid)`
- **Description**: Starts match when both players are ready. Initializes match record and triggers round 1.
- **Returns**: `{ match_id, round_number, status }`.

### `rpc_advance_round(p_match_id uuid)`
- **Description**: Evaluates current round if not resolved, or spawns next round with fresh character draws.
- **Returns**: Round state with participant assignments.

### `rpc_resolve_round(p_match_id uuid, p_round_number int)`
- **Description**: Computes deterministic battle score, updates round winner, and updates match scores atomically.
- **Returns**: `{ winner_id, is_draw, p1_score, p2_score }`.

### `rpc_forfeit_match(p_match_id uuid)`
- **Description**: Caller voluntarily leaves; opponent is awarded match victory.
- **Returns**: Updated `matches` record.
