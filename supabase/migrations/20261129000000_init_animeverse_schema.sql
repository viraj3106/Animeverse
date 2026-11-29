-- ============================================================================
-- ANIME VERSE: Core Database Schema, Constraints, RLS, and Stored Procedures
-- Migration: 20261129000000_init_animeverse_schema.sql
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. PROFILES TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    username TEXT NOT NULL UNIQUE,
    avatar_url TEXT,
    is_anonymous BOOLEAN NOT NULL DEFAULT true,
    total_matches INTEGER NOT NULL DEFAULT 0,
    total_wins INTEGER NOT NULL DEFAULT 0,
    total_losses INTEGER NOT NULL DEFAULT 0,
    total_draws INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Trigger to create profile when auth.users is created
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, username, is_anonymous)
    VALUES (
        NEW.id,
        COALESCE(
            NEW.raw_user_meta_data->>'username',
            'Fighter_' || SUBSTRING(NEW.id::text, 1, 6)
        ),
        COALESCE(NEW.is_anonymous, true)
    )
    ON CONFLICT (id) DO NOTHING;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ----------------------------------------------------------------------------
-- 2. ANIME SERIES TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.anime_series (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    theme_color TEXT NOT NULL,
    badge_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 3. CHARACTERS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.characters (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    anime_series_id TEXT NOT NULL REFERENCES public.anime_series(id) ON DELETE CASCADE,
    classification TEXT NOT NULL,
    image_url TEXT NOT NULL,
    fallback_silhouette_url TEXT NOT NULL,
    attack INTEGER NOT NULL CHECK (attack BETWEEN 1 AND 100),
    defense INTEGER NOT NULL CHECK (defense BETWEEN 1 AND 100),
    speed INTEGER NOT NULL CHECK (speed BETWEEN 1 AND 100),
    intelligence INTEGER NOT NULL CHECK (intelligence BETWEEN 1 AND 100),
    special_ability INTEGER NOT NULL CHECK (special_ability BETWEEN 1 AND 100),
    special_ability_name TEXT NOT NULL,
    overall_power NUMERIC(5,2) GENERATED ALWAYS AS (
        ROUND(
            (0.30 * attack + 0.20 * defense + 0.20 * speed + 0.15 * intelligence + 0.15 * special_ability)::numeric,
            2
        )
    ) STORED,
    canon_status TEXT NOT NULL DEFAULT 'canon' CHECK (canon_status IN ('canon', 'movie', 'spinoff')),
    reference_source TEXT NOT NULL,
    review_status TEXT NOT NULL DEFAULT 'approved' CHECK (review_status IN ('draft', 'reviewed', 'approved', 'rejected')),
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_characters_active ON public.characters(is_active, review_status);
CREATE INDEX IF NOT EXISTS idx_characters_series ON public.characters(anime_series_id);

-- ----------------------------------------------------------------------------
-- 4. ROOMS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.rooms (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    room_code VARCHAR(8) NOT NULL UNIQUE,
    created_by UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    game_mode VARCHAR(16) NOT NULL CHECK (game_mode IN ('endless', 'best_of_10')),
    status VARCHAR(16) NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'ready', 'in_progress', 'completed', 'abandoned')),
    player1_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    player2_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    player1_ready BOOLEAN NOT NULL DEFAULT false,
    player2_ready BOOLEAN NOT NULL DEFAULT false,
    current_match_id UUID,
    expires_at TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '4 hours'),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_rooms_code ON public.rooms(room_code);
CREATE INDEX IF NOT EXISTS idx_rooms_players ON public.rooms(player1_id, player2_id);

-- ----------------------------------------------------------------------------
-- 5. MATCHES TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.matches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    room_id UUID NOT NULL REFERENCES public.rooms(id) ON DELETE CASCADE,
    game_mode VARCHAR(16) NOT NULL CHECK (game_mode IN ('endless', 'best_of_10')),
    status VARCHAR(16) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'forfeited', 'cancelled')),
    player1_id UUID NOT NULL REFERENCES public.profiles(id),
    player2_id UUID NOT NULL REFERENCES public.profiles(id),
    player1_score INTEGER NOT NULL DEFAULT 0,
    player2_score INTEGER NOT NULL DEFAULT 0,
    current_round_number INTEGER NOT NULL DEFAULT 1,
    winner_id UUID REFERENCES public.profiles(id),
    is_draw BOOLEAN NOT NULL DEFAULT false,
    started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ended_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_matches_room ON public.matches(room_id);
CREATE INDEX IF NOT EXISTS idx_matches_players ON public.matches(player1_id, player2_id);

-- ----------------------------------------------------------------------------
-- 6. ROUNDS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.rounds (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    match_id UUID NOT NULL REFERENCES public.matches(id) ON DELETE CASCADE,
    round_number INTEGER NOT NULL,
    battle_seed TEXT NOT NULL,
    status VARCHAR(16) NOT NULL DEFAULT 'revealing' CHECK (status IN ('revealing', 'battling', 'resolved')),
    winner_id UUID REFERENCES public.profiles(id),
    is_draw BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    resolved_at TIMESTAMPTZ,
    UNIQUE(match_id, round_number)
);

CREATE INDEX IF NOT EXISTS idx_rounds_match_round ON public.rounds(match_id, round_number);

-- ----------------------------------------------------------------------------
-- 7. ROUND PARTICIPANTS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.round_participants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    round_id UUID NOT NULL REFERENCES public.rounds(id) ON DELETE CASCADE,
    player_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    character_id UUID NOT NULL REFERENCES public.characters(id),
    base_power NUMERIC(5,2) NOT NULL,
    variance NUMERIC(4,2) NOT NULL DEFAULT 0.00,
    battle_score NUMERIC(5,2) NOT NULL DEFAULT 0.00,
    is_winner BOOLEAN NOT NULL DEFAULT false,
    UNIQUE(round_id, player_id)
);

CREATE INDEX IF NOT EXISTS idx_round_participants_lookup ON public.round_participants(round_id, player_id);

-- ----------------------------------------------------------------------------
-- 8. CHARACTER DRAW HISTORY (Strict 5-round cooldown per player)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.character_draw_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    match_id UUID NOT NULL REFERENCES public.matches(id) ON DELETE CASCADE,
    player_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    character_id UUID NOT NULL REFERENCES public.characters(id) ON DELETE CASCADE,
    round_number INTEGER NOT NULL,
    drawn_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(match_id, player_id, round_number)
);

CREATE INDEX IF NOT EXISTS idx_draw_history_cooldown ON public.character_draw_history(match_id, player_id, round_number DESC);

-- ----------------------------------------------------------------------------
-- 9. MATCH EVENTS AUDIT LOG
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.match_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    match_id UUID NOT NULL REFERENCES public.matches(id) ON DELETE CASCADE,
    event_type TEXT NOT NULL,
    payload JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.anime_series ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.characters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rounds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.round_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.character_draw_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.match_events ENABLE ROW LEVEL SECURITY;

-- Profiles: Anyone can view profiles, users can update only their own
CREATE POLICY "Public profiles are viewable by everyone" 
    ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" 
    ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Anime series & Characters: Read-only for authenticated and public
CREATE POLICY "Anime series are viewable by everyone" 
    ON public.anime_series FOR SELECT USING (true);

CREATE POLICY "Active approved characters are viewable by everyone" 
    ON public.characters FOR SELECT USING (is_active = true AND review_status = 'approved');

-- Rooms: Visible to participants, or anyone if room is in waiting state (for joining)
CREATE POLICY "Rooms viewable by participants or joiners" 
    ON public.rooms FOR SELECT 
    USING (
        status = 'waiting' 
        OR auth.uid() = player1_id 
        OR auth.uid() = player2_id
    );

-- Matches: Visible strictly to participants
CREATE POLICY "Matches viewable by match players" 
    ON public.matches FOR SELECT 
    USING (auth.uid() = player1_id OR auth.uid() = player2_id);

-- Rounds: Visible strictly to participants of the match
CREATE POLICY "Rounds viewable by match players" 
    ON public.rounds FOR SELECT 
    USING (
        EXISTS (
            SELECT 1 FROM public.matches m 
            WHERE m.id = rounds.match_id 
            AND (m.player1_id = auth.uid() OR m.player2_id = auth.uid())
        )
    );

-- Round participants: Visible to participants of the match
CREATE POLICY "Round participants viewable by match players" 
    ON public.round_participants FOR SELECT 
    USING (
        EXISTS (
            SELECT 1 FROM public.rounds r
            JOIN public.matches m ON m.id = r.match_id
            WHERE r.id = round_participants.round_id
            AND (m.player1_id = auth.uid() OR m.player2_id = auth.uid())
        )
    );

-- Draw history: Viewable by match players
CREATE POLICY "Draw history viewable by match players"
    ON public.character_draw_history FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.matches m
            WHERE m.id = character_draw_history.match_id
            AND (m.player1_id = auth.uid() OR m.player2_id = auth.uid())
        )
    );

-- Match events: Viewable by match players
CREATE POLICY "Match events viewable by match players"
    ON public.match_events FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.matches m
            WHERE m.id = match_events.match_id
            AND (m.player1_id = auth.uid() OR m.player2_id = auth.uid())
        )
    );

-- ============================================================================
-- AUTHORITATIVE TRANSACTIONAL STORED PROCEDURES (RPCs)
-- ============================================================================

-- Function: Generate a unique 6-character room code
CREATE OR REPLACE FUNCTION public.fn_generate_room_code()
RETURNS TEXT AS $$
DECLARE
    v_code TEXT;
    v_exists BOOLEAN;
BEGIN
    LOOP
        v_code := UPPER(SUBSTRING(MD5(gen_random_uuid()::text) FROM 1 FOR 6));
        SELECT EXISTS(SELECT 1 FROM public.rooms WHERE room_code = v_code AND status != 'abandoned') INTO v_exists;
        IF NOT v_exists THEN
            RETURN v_code;
        END IF;
    END LOOP;
END;
$$ LANGUAGE plpgsql VOLATILE;

-- 1. RPC: CREATE ROOM
CREATE OR REPLACE FUNCTION public.rpc_create_room(p_game_mode TEXT)
RETURNS jsonb AS $$
DECLARE
    v_user_id UUID := auth.uid();
    v_room_code TEXT;
    v_room_id UUID;
    v_room_record RECORD;
BEGIN
    IF v_user_id IS NULL THEN
        RAISE EXCEPTION 'Not authenticated';
    END IF;

    IF p_game_mode NOT IN ('endless', 'best_of_10') THEN
        RAISE EXCEPTION 'Invalid game mode. Must be endless or best_of_10';
    END IF;

    v_room_code := public.fn_generate_room_code();

    INSERT INTO public.rooms (
        room_code,
        created_by,
        game_mode,
        status,
        player1_id,
        player2_id,
        player1_ready,
        player2_ready
    ) VALUES (
        v_room_code,
        v_user_id,
        p_game_mode,
        'waiting',
        v_user_id,
        NULL,
        false,
        false
    ) RETURNING * INTO v_room_record;

    RETURN to_jsonb(v_room_record);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 2. RPC: JOIN ROOM
CREATE OR REPLACE FUNCTION public.rpc_join_room(p_room_code TEXT)
RETURNS jsonb AS $$
DECLARE
    v_user_id UUID := auth.uid();
    v_room RECORD;
BEGIN
    IF v_user_id IS NULL THEN
        RAISE EXCEPTION 'Not authenticated';
    END IF;

    SELECT * INTO v_room 
    FROM public.rooms 
    WHERE room_code = UPPER(TRIM(p_room_code))
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Room not found';
    END IF;

    IF v_room.status != 'waiting' AND v_room.player2_id != v_user_id THEN
        RAISE EXCEPTION 'Room is no longer accepting players';
    END IF;

    IF v_room.expires_at < NOW() THEN
        RAISE EXCEPTION 'Room has expired';
    END IF;

    IF v_room.player1_id = v_user_id THEN
        -- Creator rejoining their own room
        RETURN to_jsonb(v_room);
    END IF;

    IF v_room.player2_id IS NOT NULL AND v_room.player2_id != v_user_id THEN
        RAISE EXCEPTION 'Room is full';
    END IF;

    -- Assign Player 2
    UPDATE public.rooms
    SET 
        player2_id = v_user_id,
        updated_at = NOW()
    WHERE id = v_room.id
    RETURNING * INTO v_room;

    RETURN to_jsonb(v_room);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 3. RPC: SET PLAYER READY
CREATE OR REPLACE FUNCTION public.rpc_set_player_ready(p_room_id UUID, p_is_ready BOOLEAN)
RETURNS jsonb AS $$
DECLARE
    v_user_id UUID := auth.uid();
    v_room RECORD;
BEGIN
    IF v_user_id IS NULL THEN
        RAISE EXCEPTION 'Not authenticated';
    END IF;

    SELECT * INTO v_room 
    FROM public.rooms 
    WHERE id = p_room_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Room not found';
    END IF;

    IF v_room.player1_id = v_user_id THEN
        UPDATE public.rooms SET player1_ready = p_is_ready, updated_at = NOW() WHERE id = p_room_id RETURNING * INTO v_room;
    ELSIF v_room.player2_id = v_user_id THEN
        UPDATE public.rooms SET player2_ready = p_is_ready, updated_at = NOW() WHERE id = p_room_id RETURNING * INTO v_room;
    ELSE
        RAISE EXCEPTION 'User is not a member of this room';
    END IF;

    RETURN to_jsonb(v_room);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Helper: Select an eligible character enforcing 5-round cooldown with relaxation
CREATE OR REPLACE FUNCTION public.fn_select_character_for_player(
    p_match_id UUID,
    p_player_id UUID,
    p_round_number INTEGER,
    p_exclude_character_id UUID DEFAULT NULL
)
RETURNS UUID AS $$
DECLARE
    v_character_id UUID;
    v_cooldown_rounds INTEGER := 5;
    v_eligible_count INTEGER;
BEGIN
    LOOP
        -- Check count of eligible characters with current cooldown window
        SELECT COUNT(*) INTO v_eligible_count
        FROM public.characters c
        WHERE c.is_active = true 
          AND c.review_status = 'approved'
          AND (p_exclude_character_id IS NULL OR c.id != p_exclude_character_id)
          AND c.id NOT IN (
              SELECT cdh.character_id 
              FROM public.character_draw_history cdh
              WHERE cdh.match_id = p_match_id 
                AND cdh.player_id = p_player_id
                AND cdh.round_number >= (p_round_number - v_cooldown_rounds)
                AND cdh.round_number < p_round_number
          );

        IF v_eligible_count >= 1 THEN
            -- Select uniformly at random using cryptographic pgcrypto or gen_random_uuid()
            SELECT c.id INTO v_character_id
            FROM public.characters c
            WHERE c.is_active = true 
              AND c.review_status = 'approved'
              AND (p_exclude_character_id IS NULL OR c.id != p_exclude_character_id)
              AND c.id NOT IN (
                  SELECT cdh.character_id 
                  FROM public.character_draw_history cdh
                  WHERE cdh.match_id = p_match_id 
                    AND cdh.player_id = p_player_id
                    AND cdh.round_number >= (p_round_number - v_cooldown_rounds)
                    AND cdh.round_number < p_round_number
              )
            ORDER BY md5(gen_random_uuid()::text || c.id::text)
            LIMIT 1;

            RETURN v_character_id;
        END IF;

        -- Relax cooldown if pool is exhausted
        IF v_cooldown_rounds > 0 THEN
            v_cooldown_rounds := v_cooldown_rounds - 1;
        ELSE
            -- Complete fallback: any active character other than current round opponent
            SELECT c.id INTO v_character_id
            FROM public.characters c
            WHERE c.is_active = true 
              AND c.review_status = 'approved'
              AND (p_exclude_character_id IS NULL OR c.id != p_exclude_character_id)
            ORDER BY md5(gen_random_uuid()::text || c.id::text)
            LIMIT 1;

            RETURN v_character_id;
        END IF;
    END LOOP;
END;
$$ LANGUAGE plpgsql VOLATILE SECURITY DEFINER;

-- 4. RPC: START MATCH
CREATE OR REPLACE FUNCTION public.rpc_start_match(p_room_id UUID)
RETURNS jsonb AS $$
DECLARE
    v_user_id UUID := auth.uid();
    v_room RECORD;
    v_match_id UUID;
    v_round_id UUID;
    v_seed TEXT;
    v_char1_id UUID;
    v_char2_id UUID;
    v_char1 RECORD;
    v_char2 RECORD;
BEGIN
    SELECT * INTO v_room FROM public.rooms WHERE id = p_room_id FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Room not found';
    END IF;

    IF v_room.player1_id != v_user_id AND v_room.player2_id != v_user_id THEN
        RAISE EXCEPTION 'Unauthorized';
    END IF;

    IF v_room.player2_id IS NULL THEN
        RAISE EXCEPTION 'Need 2 players to start match';
    END IF;

    IF NOT (v_room.player1_ready AND v_room.player2_ready) THEN
        RAISE EXCEPTION 'Both players must be ready';
    END IF;

    -- Create Match
    INSERT INTO public.matches (
        room_id,
        game_mode,
        status,
        player1_id,
        player2_id,
        player1_score,
        player2_score,
        current_round_number
    ) VALUES (
        v_room.id,
        v_room.game_mode,
        'active',
        v_room.player1_id,
        v_room.player2_id,
        0,
        0,
        1
    ) RETURNING id INTO v_match_id;

    -- Update Room status
    UPDATE public.rooms
    SET status = 'in_progress', current_match_id = v_match_id, updated_at = NOW()
    WHERE id = v_room.id;

    -- Create Round 1
    v_seed := encode(gen_random_bytes(16), 'hex');
    INSERT INTO public.rounds (
        match_id,
        round_number,
        battle_seed,
        status
    ) VALUES (
        v_match_id,
        1,
        v_seed,
        'revealing'
    ) RETURNING id INTO v_round_id;

    -- Draw Characters Atomically
    v_char1_id := public.fn_select_character_for_player(v_match_id, v_room.player1_id, 1, NULL);
    v_char2_id := public.fn_select_character_for_player(v_match_id, v_room.player2_id, 1, v_char1_id);

    SELECT * INTO v_char1 FROM public.characters WHERE id = v_char1_id;
    SELECT * INTO v_char2 FROM public.characters WHERE id = v_char2_id;

    -- Record character draw history for cooldowns
    INSERT INTO public.character_draw_history (match_id, player_id, character_id, round_number)
    VALUES 
        (v_match_id, v_room.player1_id, v_char1_id, 1),
        (v_match_id, v_room.player2_id, v_char2_id, 1);

    -- Record round participants
    INSERT INTO public.round_participants (round_id, player_id, character_id, base_power)
    VALUES 
        (v_round_id, v_room.player1_id, v_char1_id, v_char1.overall_power),
        (v_round_id, v_room.player2_id, v_char2_id, v_char2.overall_power);

    -- Log Match Event
    INSERT INTO public.match_events (match_id, event_type, payload)
    VALUES (
        v_match_id, 
        'match_started', 
        jsonb_build_object('round', 1, 'player1_id', v_room.player1_id, 'player2_id', v_room.player2_id)
    );

    RETURN jsonb_build_object(
        'match_id', v_match_id,
        'round_id', v_round_id,
        'round_number', 1,
        'status', 'revealing'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 5. RPC: RESOLVE ROUND (Authoritative Battle Resolution Formula)
CREATE OR REPLACE FUNCTION public.rpc_resolve_round(p_match_id UUID, p_round_number INTEGER)
RETURNS jsonb AS $$
DECLARE
    v_match RECORD;
    v_round RECORD;
    v_part1 RECORD;
    v_part2 RECORD;
    v_var1 NUMERIC(4,2);
    v_var2 NUMERIC(4,2);
    v_score1 NUMERIC(5,2);
    v_score2 NUMERIC(5,2);
    v_winner_id UUID := NULL;
    v_is_draw BOOLEAN := false;
    v_p1_points INTEGER := 0;
    v_p2_points INTEGER := 0;
    v_hash1 TEXT;
    v_hash2 TEXT;
    v_val1 BIGINT;
    v_val2 BIGINT;
    v_match_completed BOOLEAN := false;
    v_match_winner UUID := NULL;
    v_match_is_draw BOOLEAN := false;
BEGIN
    SELECT * INTO v_match FROM public.matches WHERE id = p_match_id FOR UPDATE;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Match not found';
    END IF;

    SELECT * INTO v_round FROM public.rounds 
    WHERE match_id = p_match_id AND round_number = p_round_number 
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Round not found';
    END IF;

    -- Idempotency check: if already resolved, return existing result
    IF v_round.status = 'resolved' THEN
        RETURN jsonb_build_object(
            'already_resolved', true,
            'winner_id', v_round.winner_id,
            'is_draw', v_round.is_draw,
            'player1_score', v_match.player1_score,
            'player2_score', v_match.player2_score
        );
    END IF;

    -- Fetch participants
    SELECT * INTO v_part1 FROM public.round_participants 
    WHERE round_id = v_round.id AND player_id = v_match.player1_id;

    SELECT * INTO v_part2 FROM public.round_participants 
    WHERE round_id = v_round.id AND player_id = v_match.player2_id;

    -- Deterministic server-authoritative variance calculation between -5.00 and +5.00
    v_hash1 := md5(v_round.battle_seed || v_match.player1_id::text || p_round_number::text);
    v_hash2 := md5(v_round.battle_seed || v_match.player2_id::text || p_round_number::text);

    v_val1 := ('x' || SUBSTRING(v_hash1, 1, 8))::bit(32)::bigint;
    v_val2 := ('x' || SUBSTRING(v_hash2, 1, 8))::bit(32)::bigint;

    v_var1 := ROUND(((v_val1 % 1001) / 100.0 - 5.0)::numeric, 2);
    v_var2 := ROUND(((v_val2 % 1001) / 100.0 - 5.0)::numeric, 2);

    v_score1 := v_part1.base_power + v_var1;
    v_score2 := v_part2.base_power + v_var2;

    -- Compare battle scores
    IF v_score1 > v_score2 THEN
        v_winner_id := v_match.player1_id;
        v_p1_points := 1;
    ELSIF v_score2 > v_score1 THEN
        v_winner_id := v_match.player2_id;
        v_p2_points := 1;
    ELSE
        v_is_draw := true;
    END IF;

    -- Update round participants
    UPDATE public.round_participants
    SET 
        variance = v_var1,
        battle_score = v_score1,
        is_winner = (v_winner_id = v_match.player1_id)
    WHERE id = v_part1.id;

    UPDATE public.round_participants
    SET 
        variance = v_var2,
        battle_score = v_score2,
        is_winner = (v_winner_id = v_match.player2_id)
    WHERE id = v_part2.id;

    -- Update round
    UPDATE public.rounds
    SET 
        status = 'resolved',
        winner_id = v_winner_id,
        is_draw = v_is_draw,
        resolved_at = NOW()
    WHERE id = v_round.id;

    -- Update match scores atomically
    UPDATE public.matches
    SET 
        player1_score = player1_score + v_p1_points,
        player2_score = player2_score + v_p2_points
    WHERE id = v_match.id
    RETURNING player1_score, player2_score INTO v_match.player1_score, v_match.player2_score;

    -- Check if Best of 10 match is completed
    IF v_match.game_mode = 'best_of_10' AND p_round_number >= 10 THEN
        v_match_completed := true;
        IF v_match.player1_score > v_match.player2_score THEN
            v_match_winner := v_match.player1_id;
        ELSIF v_match.player2_score > v_match.player1_score THEN
            v_match_winner := v_match.player2_id;
        ELSE
            v_match_is_draw := true;
        END IF;

        UPDATE public.matches
        SET 
            status = 'completed',
            winner_id = v_match_winner,
            is_draw = v_match_is_draw,
            ended_at = NOW()
        WHERE id = v_match.id;

        UPDATE public.rooms
        SET status = 'completed', updated_at = NOW()
        WHERE id = v_match.room_id;

        -- Update persistent player profiles statistics
        UPDATE public.profiles
        SET 
            total_matches = total_matches + 1,
            total_wins = total_wins + CASE WHEN id = v_match_winner THEN 1 ELSE 0 END,
            total_losses = total_losses + CASE WHEN v_match_winner IS NOT NULL AND id != v_match_winner THEN 1 ELSE 0 END,
            total_draws = total_draws + CASE WHEN v_match_is_draw THEN 1 ELSE 0 END,
            updated_at = NOW()
        WHERE id IN (v_match.player1_id, v_match.player2_id);
    END IF;

    -- Log event
    INSERT INTO public.match_events (match_id, event_type, payload)
    VALUES (
        v_match.id,
        'battle_resolved',
        jsonb_build_object(
            'round_number', p_round_number,
            'score1', v_score1,
            'score2', v_score2,
            'winner_id', v_winner_id,
            'is_draw', v_is_draw,
            'p1_total', v_match.player1_score,
            'p2_total', v_match.player2_score,
            'match_completed', v_match_completed
        )
    );

    RETURN jsonb_build_object(
        'round_number', p_round_number,
        'score1', v_score1,
        'score2', v_score2,
        'variance1', v_var1,
        'variance2', v_var2,
        'winner_id', v_winner_id,
        'is_draw', v_is_draw,
        'player1_score', v_match.player1_score,
        'player2_score', v_match.player2_score,
        'match_completed', v_match_completed,
        'match_winner', v_match_winner,
        'match_is_draw', v_match_is_draw
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 6. RPC: ADVANCE ROUND (For Endless mode or Best of 10 next round)
CREATE OR REPLACE FUNCTION public.rpc_advance_round(p_match_id UUID)
RETURNS jsonb AS $$
DECLARE
    v_user_id UUID := auth.uid();
    v_match RECORD;
    v_next_round_num INTEGER;
    v_prev_round RECORD;
    v_round_id UUID;
    v_seed TEXT;
    v_char1_id UUID;
    v_char2_id UUID;
    v_char1 RECORD;
    v_char2 RECORD;
BEGIN
    SELECT * INTO v_match FROM public.matches WHERE id = p_match_id FOR UPDATE;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Match not found';
    END IF;

    IF v_match.status != 'active' THEN
        RAISE EXCEPTION 'Match is not active';
    END IF;

    -- Validate previous round was resolved
    SELECT * INTO v_prev_round FROM public.rounds 
    WHERE match_id = p_match_id AND round_number = v_match.current_round_number;

    IF v_prev_round.status != 'resolved' THEN
        -- Auto resolve if needed before advancing
        PERFORM public.rpc_resolve_round(p_match_id, v_match.current_round_number);
    END IF;

    -- Check if Best of 10 limit reached
    IF v_match.game_mode = 'best_of_10' AND v_match.current_round_number >= 10 THEN
        RAISE EXCEPTION 'Best of 10 match already completed';
    END IF;

    v_next_round_num := v_match.current_round_number + 1;

    -- Update match current round
    UPDATE public.matches 
    SET current_round_number = v_next_round_num 
    WHERE id = p_match_id;

    -- Create new round record
    v_seed := encode(gen_random_bytes(16), 'hex');
    INSERT INTO public.rounds (
        match_id,
        round_number,
        battle_seed,
        status
    ) VALUES (
        v_match_id,
        v_next_round_num,
        v_seed,
        'revealing'
    ) RETURNING id INTO v_round_id;

    -- Draw Characters Atomically with 5-round cooldown per player
    v_char1_id := public.fn_select_character_for_player(p_match_id, v_match.player1_id, v_next_round_num, NULL);
    v_char2_id := public.fn_select_character_for_player(p_match_id, v_match.player2_id, v_next_round_num, v_char1_id);

    SELECT * INTO v_char1 FROM public.characters WHERE id = v_char1_id;
    SELECT * INTO v_char2 FROM public.characters WHERE id = v_char2_id;

    -- Insert draw history
    INSERT INTO public.character_draw_history (match_id, player_id, character_id, round_number)
    VALUES 
        (p_match_id, v_match.player1_id, v_char1_id, v_next_round_num),
        (p_match_id, v_match.player2_id, v_char2_id, v_next_round_num);

    -- Insert round participants
    INSERT INTO public.round_participants (round_id, player_id, character_id, base_power)
    VALUES 
        (v_round_id, v_match.player1_id, v_char1_id, v_char1.overall_power),
        (v_round_id, v_match.player2_id, v_char2_id, v_char2.overall_power);

    RETURN jsonb_build_object(
        'match_id', p_match_id,
        'round_id', v_round_id,
        'round_number', v_next_round_num,
        'status', 'revealing'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 7. RPC: FORFEIT MATCH (Voluntary Leave)
CREATE OR REPLACE FUNCTION public.rpc_forfeit_match(p_match_id UUID)
RETURNS jsonb AS $$
DECLARE
    v_user_id UUID := auth.uid();
    v_match RECORD;
    v_winner_id UUID;
BEGIN
    SELECT * INTO v_match FROM public.matches WHERE id = p_match_id FOR UPDATE;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Match not found';
    END IF;

    IF v_match.status != 'active' THEN
        RETURN to_jsonb(v_match);
    END IF;

    IF v_match.player1_id = v_user_id THEN
        v_winner_id := v_match.player2_id;
    ELSIF v_match.player2_id = v_user_id THEN
        v_winner_id := v_match.player1_id;
    ELSE
        RAISE EXCEPTION 'User is not a player in this match';
    END IF;

    UPDATE public.matches
    SET 
        status = 'forfeited',
        winner_id = v_winner_id,
        ended_at = NOW()
    WHERE id = p_match_id
    RETURNING * INTO v_match;

    UPDATE public.rooms
    SET status = 'completed', updated_at = NOW()
    WHERE id = v_match.room_id;

    -- Update statistics
    UPDATE public.profiles
    SET 
        total_matches = total_matches + 1,
        total_wins = total_wins + CASE WHEN id = v_winner_id THEN 1 ELSE 0 END,
        total_losses = total_losses + CASE WHEN id = v_user_id THEN 1 ELSE 0 END,
        updated_at = NOW()
    WHERE id IN (v_match.player1_id, v_match.player2_id);

    RETURN to_jsonb(v_match);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 8. RPC: GET COMPLETE MATCH STATE (For reconnects and zero-latency hydration)
CREATE OR REPLACE FUNCTION public.rpc_get_match_state(p_match_id UUID)
RETURNS jsonb AS $$
DECLARE
    v_match RECORD;
    v_round RECORD;
    v_part1 RECORD;
    v_part2 RECORD;
    v_char1 RECORD;
    v_char2 RECORD;
BEGIN
    SELECT * INTO v_match FROM public.matches WHERE id = p_match_id;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Match not found';
    END IF;

    SELECT * INTO v_round FROM public.rounds 
    WHERE match_id = p_match_id AND round_number = v_match.current_round_number;

    IF FOUND THEN
        SELECT rp.*, c.name as char_name, c.slug as char_slug, c.image_url, c.classification, 
               c.anime_series_id, c.attack, c.defense, c.speed, c.intelligence, c.special_ability, 
               c.special_ability_name, c.overall_power
        INTO v_part1
        FROM public.round_participants rp
        JOIN public.characters c ON c.id = rp.character_id
        WHERE rp.round_id = v_round.id AND rp.player_id = v_match.player1_id;

        SELECT rp.*, c.name as char_name, c.slug as char_slug, c.image_url, c.classification, 
               c.anime_series_id, c.attack, c.defense, c.speed, c.intelligence, c.special_ability, 
               c.special_ability_name, c.overall_power
        INTO v_part2
        FROM public.round_participants rp
        JOIN public.characters c ON c.id = rp.character_id
        WHERE rp.round_id = v_round.id AND rp.player_id = v_match.player2_id;
    END IF;

    RETURN jsonb_build_object(
        'match', to_jsonb(v_match),
        'round', to_jsonb(v_round),
        'participant1', to_jsonb(v_part1),
        'participant2', to_jsonb(v_part2)
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
