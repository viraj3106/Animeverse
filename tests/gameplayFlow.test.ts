import { describe, it, expect } from 'vitest';
import { MatchService } from '@/services/matchService';
import { RoomService } from '@/services/roomService';
import { AuthService } from '@/services/authService';

describe('Gameplay Flow — Multi-Round Match Lifecycles', () => {
  it('initializes a Best of 10 match and tracks 10 distinct rounds', async () => {
    // 1. Create a guest session
    const hostProfile = await AuthService.signInAsGuest('HostPlayer');
    expect(hostProfile.username).toBe('HostPlayer');

    // 2. Create Room
    const room = await RoomService.createRoom('best_of_10');
    expect(room.room_code).toBeDefined();
    expect(room.game_mode).toBe('best_of_10');

    // 3. Start match
    const matchLaunch = await MatchService.startMatch(room.id);
    expect(matchLaunch.match_id).toBeDefined();
    expect(matchLaunch.round_number).toBe(1);

    // 4. Initial state verification
    let state = await MatchService.getMatchState(matchLaunch.match_id);
    expect(state.match.current_round_number).toBe(1);
    expect(state.participant1.character).toBeDefined();
    expect(state.participant2.character).toBeDefined();
    expect(state.participant1.character?.id).not.toBe(state.participant2.character?.id);

    // 5. Execute 10 rounds
    for (let r = 1; r <= 10; r++) {
      const res = await MatchService.resolveRound(matchLaunch.match_id, r);
      expect(res.p1_score).toBeDefined();
      expect(res.p2_score).toBeDefined();

      if (r < 10) {
        expect(res.match_completed).toBe(false);
        state = await MatchService.advanceRound(matchLaunch.match_id);
        expect(state.match.current_round_number).toBe(r + 1);
      } else {
        expect(res.match_completed).toBe(true);
      }
    }

    // 6. Verify final completed match state
    const finalState = await MatchService.getMatchState(matchLaunch.match_id);
    expect(finalState.match.status).toBe('completed');
    expect(finalState.match.player1_score + finalState.match.player2_score).toBeLessThanOrEqual(10);
  });
});
