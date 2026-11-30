import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { Match, Round, RoundParticipant } from '@/types/game';
import { CHARACTERS_ROSTER } from '@/data/characters';
import { selectCharacterWithCooldown } from '@/lib/randomEngine';
import { resolveBattle } from '@/lib/battleEngine';

export interface CompleteMatchState {
  match: Match;
  round: Round;
  participant1: RoundParticipant;
  participant2: RoundParticipant;
}

export class MatchService {
  /**
   * Starts match once both players are ready.
   */
  static async startMatch(roomId: string): Promise<{ match_id: string; round_number: number }> {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await (supabase.rpc as any)('rpc_start_match', {
          p_room_id: roomId,
        });

        if (!error && data) {
          return data as unknown as { match_id: string; round_number: number };
        }
      } catch {
        // Fall back to local startMatch
      }
    }

    const matchId = 'match-' + Math.random().toString(36).substring(2, 9);
    const rawRoom = sessionStorage.getItem(`room_${roomId}`);
    const room = rawRoom ? JSON.parse(rawRoom) : null;
    const p1Id = room?.player1_id || 'player-1';
    const p2Id = room?.player2_id || 'player-2';

    // Pick random initial characters
    const c1 = selectCharacterWithCooldown({
      availablePool: CHARACTERS_ROSTER,
      playerId: p1Id,
      matchId,
      roundNumber: 1,
      drawHistory: [],
    }).selectedCharacter;

    const c2 = selectCharacterWithCooldown({
      availablePool: CHARACTERS_ROSTER,
      playerId: p2Id,
      matchId,
      roundNumber: 1,
      drawHistory: [],
      excludeCharacterId: c1.id,
    }).selectedCharacter;

    const state: CompleteMatchState = {
      match: {
        id: matchId,
        room_id: roomId,
        game_mode: room?.game_mode || 'best_of_10',
        status: 'active',
        player1_id: p1Id,
        player2_id: p2Id,
        player1_score: 0,
        player2_score: 0,
        current_round_number: 1,
        is_draw: false,
        started_at: new Date().toISOString(),
      },
      round: {
        id: 'round-1',
        match_id: matchId,
        round_number: 1,
        battle_seed: 'seed-' + Math.random().toString(36).substring(2, 10),
        status: 'revealing',
        is_draw: false,
        created_at: new Date().toISOString(),
      },
      participant1: {
        id: 'part-1',
        round_id: 'round-1',
        player_id: p1Id,
        character_id: c1.id,
        base_power: c1.overall_power,
        variance: 0,
        battle_score: 0,
        is_winner: false,
        character: c1,
      },
      participant2: {
        id: 'part-2',
        round_id: 'round-1',
        player_id: p2Id,
        character_id: c2.id,
        base_power: c2.overall_power,
        variance: 0,
        battle_score: 0,
        is_winner: false,
        character: c2,
      },
    };

    sessionStorage.setItem(`match_${matchId}`, JSON.stringify(state));
    return { match_id: matchId, round_number: 1 };
  }

  /**
   * Retrieves complete ground-truth match state for initial load or reconnection.
   */
  static async getMatchState(matchId: string): Promise<CompleteMatchState> {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await (supabase.rpc as any)('rpc_get_match_state', {
          p_match_id: matchId,
        });

        if (!error && data) {
          const res = data as unknown as {
            match: Match;
            round: Round;
            participant1: RoundParticipant;
            participant2: RoundParticipant;
          };

          if (res.participant1 && !res.participant1.character) {
            res.participant1.character = CHARACTERS_ROSTER.find((c) => c.id === res.participant1.character_id);
          }
          if (res.participant2 && !res.participant2.character) {
            res.participant2.character = CHARACTERS_ROSTER.find((c) => c.id === res.participant2.character_id);
          }
          return res;
        }
      } catch {
        // Fall through
      }
    }

    const raw = sessionStorage.getItem(`match_${matchId}`);
    if (!raw) throw new Error('Match state not found');
    return JSON.parse(raw);
  }

  /**
   * Authoritatively resolves round outcome on the server.
   */
  static async resolveRound(
    matchId: string,
    roundNumber: number
  ): Promise<{
    winner_id: string | null;
    is_draw: boolean;
    player1_score: number;
    player2_score: number;
    p1_variance: number;
    p2_variance: number;
    p1_score: number;
    p2_score: number;
    match_completed: boolean;
  }> {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await (supabase.rpc as any)('rpc_resolve_round', {
          p_match_id: matchId,
          p_round_number: roundNumber,
        });

        if (!error && data) {
          const d = data as unknown as {
            winner_id: string | null;
            is_draw: boolean;
            player1_score: number;
            player2_score: number;
            variance1: number;
            variance2: number;
            score1: number;
            score2: number;
            match_completed: boolean;
          };

          return {
            winner_id: d.winner_id,
            is_draw: d.is_draw,
            player1_score: d.player1_score,
            player2_score: d.player2_score,
            p1_variance: d.variance1,
            p2_variance: d.variance2,
            p1_score: d.score1,
            p2_score: d.score2,
            match_completed: d.match_completed,
          };
        }
      } catch {
        // Fall through
      }
    }

    const state = await this.getMatchState(matchId);
    const res = resolveBattle(
      state.match.player1_id,
      state.participant1.base_power,
      state.match.player2_id,
      state.participant2.base_power,
      state.round.battle_seed,
      roundNumber
    );

    state.participant1.variance = res.player1Variance;
    state.participant1.battle_score = res.player1BattleScore;
    state.participant1.is_winner = res.winnerPlayerId === state.match.player1_id;

    state.participant2.variance = res.player2Variance;
    state.participant2.battle_score = res.player2BattleScore;
    state.participant2.is_winner = res.winnerPlayerId === state.match.player2_id;

    state.round.status = 'resolved';
    state.round.winner_id = res.winnerPlayerId;
    state.round.is_draw = res.isDraw;

    state.match.player1_score += res.player1PointsAwarded;
    state.match.player2_score += res.player2PointsAwarded;

    const isCompleted = state.match.game_mode === 'best_of_10' && roundNumber >= 10;
    if (isCompleted) {
      state.match.status = 'completed';
      if (state.match.player1_score > state.match.player2_score) {
        state.match.winner_id = state.match.player1_id;
      } else if (state.match.player2_score > state.match.player1_score) {
        state.match.winner_id = state.match.player2_id;
      } else {
        state.match.is_draw = true;
      }
    }

    sessionStorage.setItem(`match_${matchId}`, JSON.stringify(state));

    return {
      winner_id: res.winnerPlayerId,
      is_draw: res.isDraw,
      player1_score: state.match.player1_score,
      player2_score: state.match.player2_score,
      p1_variance: res.player1Variance,
      p2_variance: res.player2Variance,
      p1_score: res.player1BattleScore,
      p2_score: res.player2BattleScore,
      match_completed: isCompleted,
    };
  }

  /**
   * Advances to next round (Endless mode or next Best of 10 round).
   */
  static async advanceRound(matchId: string): Promise<CompleteMatchState> {
    if (isSupabaseConfigured()) {
      try {
        const { error } = await (supabase.rpc as any)('rpc_advance_round', {
          p_match_id: matchId,
        });

        if (!error) {
          return this.getMatchState(matchId);
        }
      } catch {
        // Fall through
      }
    }

    const state = await this.getMatchState(matchId);
    const nextRoundNum = state.match.current_round_number + 1;
    state.match.current_round_number = nextRoundNum;

    // Draw next characters with 5-round cooldown simulation
    const c1 = selectCharacterWithCooldown({
      availablePool: CHARACTERS_ROSTER,
      playerId: state.match.player1_id,
      matchId,
      roundNumber: nextRoundNum,
      drawHistory: [],
    }).selectedCharacter;

    const c2 = selectCharacterWithCooldown({
      availablePool: CHARACTERS_ROSTER,
      playerId: state.match.player2_id,
      matchId,
      roundNumber: nextRoundNum,
      drawHistory: [],
      excludeCharacterId: c1.id,
    }).selectedCharacter;

    state.round = {
      id: `round-${nextRoundNum}`,
      match_id: matchId,
      round_number: nextRoundNum,
      battle_seed: 'seed-' + Math.random().toString(36).substring(2, 10),
      status: 'revealing',
      is_draw: false,
      created_at: new Date().toISOString(),
    };

    state.participant1 = {
      id: `part-1-${nextRoundNum}`,
      round_id: state.round.id,
      player_id: state.match.player1_id,
      character_id: c1.id,
      base_power: c1.overall_power,
      variance: 0,
      battle_score: 0,
      is_winner: false,
      character: c1,
    };

    state.participant2 = {
      id: `part-2-${nextRoundNum}`,
      round_id: state.round.id,
      player_id: state.match.player2_id,
      character_id: c2.id,
      base_power: c2.overall_power,
      variance: 0,
      battle_score: 0,
      is_winner: false,
      character: c2,
    };

    sessionStorage.setItem(`match_${matchId}`, JSON.stringify(state));
    return state;
  }

  /**
   * Forfeits the match voluntarily.
   */
  static async forfeitMatch(matchId: string): Promise<void> {
    if (!isSupabaseConfigured()) {
      const state = await this.getMatchState(matchId);
      state.match.status = 'forfeited';
      sessionStorage.setItem(`match_${matchId}`, JSON.stringify(state));
      return;
    }

    const { error } = await (supabase.rpc as any)('rpc_forfeit_match', {
      p_match_id: matchId,
    });

    if (error) {
      throw new Error(`Failed to forfeit match: ${error.message}`);
    }
  }

  /**
   * Subscribes to match events and state updates with realtime and polling fallback.
   */
  static subscribeToMatch(
    matchId: string,
    onStateChange: () => void
  ): () => void {
    let active = true;

    // Polling fallback to guarantee state updates sync between both combatants
    const interval = setInterval(() => {
      if (!active) return;
      onStateChange();
    }, 1500);

    let channel: any = null;
    if (isSupabaseConfigured()) {
      try {
        channel = supabase
          .channel(`match:${matchId}`)
          .on(
            'postgres_changes',
            {
              event: '*',
              schema: 'public',
              table: 'matches',
              filter: `id=eq.${matchId}`,
            },
            () => {
              if (active) onStateChange();
            }
          )
          .on(
            'postgres_changes',
            {
              event: '*',
              schema: 'public',
              table: 'rounds',
              filter: `match_id=eq.${matchId}`,
            },
            () => {
              if (active) onStateChange();
            }
          )
          .subscribe();
      } catch {
        // channel error
      }
    }

    return () => {
      active = false;
      clearInterval(interval);
      if (channel) {
        supabase.removeChannel(channel);
      }
    };
  }
}
