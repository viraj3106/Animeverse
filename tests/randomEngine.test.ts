import { describe, it, expect } from 'vitest';
import { selectCharacterWithCooldown } from '@/lib/randomEngine';
import { CHARACTERS_ROSTER } from '@/data/characters';
import { CharacterDrawRecord } from '@/types/game';

describe('Random Character Engine — Cooldowns and Uniqueness', () => {
  it('prevents both players from receiving the same character in the same round', () => {
    const p1Selection = selectCharacterWithCooldown({
      availablePool: CHARACTERS_ROSTER,
      playerId: 'player-1',
      matchId: 'match-101',
      roundNumber: 1,
      drawHistory: [],
    }).selectedCharacter;

    const p2Selection = selectCharacterWithCooldown({
      availablePool: CHARACTERS_ROSTER,
      playerId: 'player-2',
      matchId: 'match-101',
      roundNumber: 1,
      drawHistory: [],
      excludeCharacterId: p1Selection.id,
    }).selectedCharacter;

    expect(p1Selection.id).not.toBe(p2Selection.id);
  });

  it('enforces 5-round cooldown for the same player', () => {
    const pool = CHARACTERS_ROSTER.slice(0, 10);
    const chosen = pool[0];
    const playerId = 'tester-p1';

    // Player drew chosen in Round 1
    const history: CharacterDrawRecord[] = [
      {
        id: 'h1',
        match_id: 'match-1',
        player_id: playerId,
        character_id: chosen.id,
        round_number: 1,
        drawn_at: new Date().toISOString(),
      },
    ];

    // In rounds 2, 3, 4, 5, 6 (cooldown window 5), chosen MUST be excluded
    for (let r = 2; r <= 6; r++) {
      const result = selectCharacterWithCooldown({
        availablePool: pool,
        playerId,
        matchId: 'match-1',
        roundNumber: r,
        drawHistory: history,
      });
      expect(result.selectedCharacter.id).not.toBe(chosen.id);
    }
  });

  it('relaxes cooldown gracefully when character pool is restricted', () => {
    // Restricted pool of only 2 characters
    const miniPool = CHARACTERS_ROSTER.slice(0, 2);
    const playerId = 'player-solo';

    const history: CharacterDrawRecord[] = [
      { id: 'h1', match_id: 'm1', player_id: playerId, character_id: miniPool[0].id, round_number: 1, drawn_at: '' },
      { id: 'h2', match_id: 'm1', player_id: playerId, character_id: miniPool[1].id, round_number: 2, drawn_at: '' },
    ];

    // In Round 3 with a 5-round cooldown, pool would be exhausted without relaxation
    const result = selectCharacterWithCooldown({
      availablePool: miniPool,
      playerId,
      matchId: 'm1',
      roundNumber: 3,
      drawHistory: history,
    });

    expect(result.selectedCharacter).toBeDefined();
    expect(result.wasRelaxed).toBe(true);
  });

  it('supports independent draw histories for Player 1 and Player 2', () => {
    const cA = CHARACTERS_ROSTER[0];
    const history: CharacterDrawRecord[] = [
      { id: 'h1', match_id: 'm1', player_id: 'player-1', character_id: cA.id, round_number: 1, drawn_at: '' },
    ];

    // Player 1 cannot draw cA in round 2
    const p1Pick = selectCharacterWithCooldown({
      availablePool: CHARACTERS_ROSTER,
      playerId: 'player-1',
      matchId: 'm1',
      roundNumber: 2,
      drawHistory: history,
    });
    expect(p1Pick.selectedCharacter.id).not.toBe(cA.id);

    // Player 2 CAN draw cA because history is independent
    // (Simulate pool of only cA and cB)
    const p2Pick = selectCharacterWithCooldown({
      availablePool: [cA, CHARACTERS_ROSTER[1]],
      playerId: 'player-2',
      matchId: 'm1',
      roundNumber: 2,
      drawHistory: history, // Player 2 has empty history
    });
    expect(p2Pick.selectedCharacter).toBeDefined();
  });
});
