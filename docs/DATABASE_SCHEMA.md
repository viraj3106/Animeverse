# ANIME VERSE — Database Schema Specification

All timestamps are stored in UTC (`TIMESTAMPTZ`). UUIDs are generated with `gen_random_uuid()`.

## 1. `profiles`
Player profile and account information.
- `id`: `UUID` (Primary Key, references `auth.users(id)` ON DELETE CASCADE)
- `username`: `TEXT` NOT NULL UNIQUE
- `avatar_url`: `TEXT`
- `is_anonymous`: `BOOLEAN` NOT NULL DEFAULT true
- `total_matches`: `INTEGER` NOT NULL DEFAULT 0
- `total_wins`: `INTEGER` NOT NULL DEFAULT 0
- `total_losses`: `INTEGER` NOT NULL DEFAULT 0
- `total_draws`: `INTEGER` NOT NULL DEFAULT 0
- `created_at`: `TIMESTAMPTZ` NOT NULL DEFAULT NOW()
- `updated_at`: `TIMESTAMPTZ` NOT NULL DEFAULT NOW()

## 2. `anime_series`
Canonical universes in the game.
- `id`: `TEXT` PRIMARY KEY (e.g., `'mha'`, `'jjk'`, `'ds'`)
- `name`: `TEXT` NOT NULL
- `slug`: `TEXT` NOT NULL UNIQUE
- `theme_color`: `TEXT` NOT NULL
- `badge_url`: `TEXT`
- `created_at`: `TIMESTAMPTZ` NOT NULL DEFAULT NOW()

## 3. `characters`
Master roster of anime combatants with verified, game-balanced attributes.
- `id`: `UUID` PRIMARY KEY DEFAULT gen_random_uuid()
- `slug`: `TEXT` NOT NULL UNIQUE
- `name`: `TEXT` NOT NULL
- `anime_series_id`: `TEXT` NOT NULL REFERENCES anime_series(id)
- `classification`: `TEXT` NOT NULL (e.g., 'Hero', 'Villain', 'Jujutsu Sorcerer', 'Cursed Spirit', 'Demon Slayer', 'Demon')
- `image_url`: `TEXT` NOT NULL
- `fallback_silhouette_url`: `TEXT` NOT NULL
- `attack`: `INTEGER` NOT NULL CHECK (attack BETWEEN 1 AND 100)
- `defense`: `INTEGER` NOT NULL CHECK (defense BETWEEN 1 AND 100)
- `speed`: `INTEGER` NOT NULL CHECK (speed BETWEEN 1 AND 100)
- `intelligence`: `INTEGER` NOT NULL CHECK (intelligence BETWEEN 1 AND 100)
- `special_ability`: `INTEGER` NOT NULL CHECK (special_ability BETWEEN 1 AND 100)
- `special_ability_name`: `TEXT` NOT NULL
- `overall_power`: `NUMERIC(5,2)` NOT NULL
- `canon_status`: `TEXT` NOT NULL DEFAULT 'canon' CHECK (canon_status IN ('canon', 'movie', 'spinoff'))
- `reference_source`: `TEXT` NOT NULL
- `review_status`: `TEXT` NOT NULL DEFAULT 'approved' CHECK (review_status IN ('draft', 'reviewed', 'approved', 'rejected'))
- `is_active`: `BOOLEAN` NOT NULL DEFAULT true
- `created_at`: `TIMESTAMPTZ` NOT NULL DEFAULT NOW()

## 4. `rooms`
Multiplayer rooms.
- `id`: `UUID` PRIMARY KEY DEFAULT gen_random_uuid()
- `room_code`: `VARCHAR(8)` NOT NULL UNIQUE
- `created_by`: `UUID` NOT NULL REFERENCES profiles(id)
- `game_mode`: `VARCHAR(16)` NOT NULL CHECK (game_mode IN ('endless', 'best_of_10'))
- `status`: `VARCHAR(16)` NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'ready', 'in_progress', 'completed', 'abandoned'))
- `player1_id`: `UUID` NOT NULL REFERENCES profiles(id)
- `player2_id`: `UUID` REFERENCES profiles(id)
- `player1_ready`: `BOOLEAN` NOT NULL DEFAULT false
- `player2_ready`: `BOOLEAN` NOT NULL DEFAULT false
- `current_match_id`: `UUID`
- `expires_at`: `TIMESTAMPTZ` NOT NULL
- `created_at`: `TIMESTAMPTZ` NOT NULL DEFAULT NOW()
- `updated_at`: `TIMESTAMPTZ` NOT NULL DEFAULT NOW()

## 5. `matches`
Authoritative match session.
- `id`: `UUID` PRIMARY KEY DEFAULT gen_random_uuid()
- `room_id`: `UUID` NOT NULL REFERENCES rooms(id)
- `game_mode`: `VARCHAR(16)` NOT NULL CHECK (game_mode IN ('endless', 'best_of_10'))
- `status`: `VARCHAR(16)` NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'forfeited', 'cancelled'))
- `player1_id`: `UUID` NOT NULL REFERENCES profiles(id)
- `player2_id`: `UUID` NOT NULL REFERENCES profiles(id)
- `player1_score`: `INTEGER` NOT NULL DEFAULT 0
- `player2_score`: `INTEGER` NOT NULL DEFAULT 0
- `current_round_number`: `INTEGER` NOT NULL DEFAULT 1
- `winner_id`: `UUID` REFERENCES profiles(id) -- NULL if draw or ongoing
- `is_draw`: `BOOLEAN` NOT NULL DEFAULT false
- `started_at`: `TIMESTAMPTZ` NOT NULL DEFAULT NOW()
- `ended_at`: `TIMESTAMPTZ`

## 6. `rounds`
Individual round combat records.
- `id`: `UUID` PRIMARY KEY DEFAULT gen_random_uuid()
- `match_id`: `UUID` NOT NULL REFERENCES matches(id) ON DELETE CASCADE
- `round_number`: `INTEGER` NOT NULL
- `battle_seed`: `TEXT` NOT NULL
- `status`: `VARCHAR(16)` NOT NULL DEFAULT 'revealing' CHECK (status IN ('revealing', 'battling', 'resolved'))
- `winner_id`: `UUID` REFERENCES profiles(id) -- NULL if round draw
- `is_draw`: `BOOLEAN` NOT NULL DEFAULT false
- `created_at`: `TIMESTAMPTZ` NOT NULL DEFAULT NOW()
- `resolved_at`: `TIMESTAMPTZ`
- UNIQUE(match_id, round_number)

## 7. `round_participants`
Character assignment and calculated scores per player per round.
- `id`: `UUID` PRIMARY KEY DEFAULT gen_random_uuid()
- `round_id`: `UUID` NOT NULL REFERENCES rounds(id) ON DELETE CASCADE
- `player_id`: `UUID` NOT NULL REFERENCES profiles(id)
- `character_id`: `UUID` NOT NULL REFERENCES characters(id)
- `base_power`: `NUMERIC(5,2)` NOT NULL
- `variance`: `NUMERIC(4,2)` NOT NULL
- `battle_score`: `NUMERIC(5,2)` NOT NULL
- `is_winner`: `BOOLEAN` NOT NULL DEFAULT false
- UNIQUE(round_id, player_id)

## 8. `character_draw_history`
History of character assignments to enforce independent 5-round cooldowns.
- `id`: `UUID` PRIMARY KEY DEFAULT gen_random_uuid()
- `match_id`: `UUID` NOT NULL REFERENCES matches(id) ON DELETE CASCADE
- `player_id`: `UUID` NOT NULL REFERENCES profiles(id)
- `character_id`: `UUID` NOT NULL REFERENCES characters(id)
- `round_number`: `INTEGER` NOT NULL
- `drawn_at`: `TIMESTAMPTZ` NOT NULL DEFAULT NOW()
- UNIQUE(match_id, player_id, round_number)

## 9. `match_events`
Audit log of all match transitions.
- `id`: `UUID` PRIMARY KEY DEFAULT gen_random_uuid()
- `match_id`: `UUID` NOT NULL REFERENCES matches(id) ON DELETE CASCADE
- `event_type`: `TEXT` NOT NULL
- `payload`: `JSONB` NOT NULL DEFAULT '{}'
- `created_at`: `TIMESTAMPTZ` NOT NULL DEFAULT NOW()
