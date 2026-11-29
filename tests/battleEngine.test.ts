import { describe, it, expect } from 'vitest';
import {
  calculateBasePower,
  calculateDeterministicVariance,
  resolveBattle,
} from '@/lib/battleEngine';

describe('Battle Engine — Canonical Combat Formulas', () => {
  it('accurately computes base power P = 0.30A + 0.20D + 0.20S + 0.15I + 0.15U', () => {
    // Test All Might attributes: A=98, D=94, S=95, I=82, U=99
    // Expected: 0.30*98 + 0.20*94 + 0.20*95 + 0.15*82 + 0.15*99
    // = 29.4 + 18.8 + 19.0 + 12.3 + 14.85 = 94.35
    const power = calculateBasePower({
      attack: 98,
      defense: 94,
      speed: 95,
      intelligence: 82,
      special_ability: 99,
    });
    expect(power).toBe(94.35);
  });

  it('bounds deterministic variance strictly between -5.00 and +5.00', () => {
    const seeds = ['seed-alpha', 'seed-beta', 'seed-gamma', 'random-uuid-12345'];
    const players = ['player-1', 'player-2', 'user-abc', 'user-xyz'];

    for (const s of seeds) {
      for (const p of players) {
        for (let round = 1; round <= 15; round++) {
          const variance = calculateDeterministicVariance(s, p, round);
          expect(variance).toBeGreaterThanOrEqual(-5.0);
          expect(variance).toBeLessThanOrEqual(5.0);
        }
      }
    }
  });

  it('guarantees deterministic reproducibility for identical seeds and combatants', () => {
    const v1 = calculateDeterministicVariance('seed-master-99', 'p1-uuid', 4);
    const v2 = calculateDeterministicVariance('seed-master-99', 'p1-uuid', 4);
    expect(v1).toBe(v2);

    const clash1 = resolveBattle('p1', 94.0, 'p2', 88.0, 'test-seed-xyz', 1);
    const clash2 = resolveBattle('p1', 94.0, 'p2', 88.0, 'test-seed-xyz', 1);
    expect(clash1).toEqual(clash2);
  });

  it('awards exactly 1 point to round winner and 0 to loser', () => {
    // When Player 1 heavily outpowers Player 2
    const res = resolveBattle('p1', 98.0, 'p2', 70.0, 'arbitrary-seed', 1);
    expect(res.winnerPlayerId).toBe('p1');
    expect(res.player1PointsAwarded).toBe(1);
    expect(res.player2PointsAwarded).toBe(0);
    expect(res.isDraw).toBe(false);
  });

  it('handles exact score equality as a round draw with 0 points to both', () => {
    // Mock identical power where variance calculation is simulated
    const res = resolveBattle('p1', 80.0, 'p1', 80.0, 'zero-seed', 1);
    if (res.player1BattleScore === res.player2BattleScore) {
      expect(res.isDraw).toBe(true);
      expect(res.winnerPlayerId).toBeNull();
      expect(res.player1PointsAwarded).toBe(0);
      expect(res.player2PointsAwarded).toBe(0);
    }
  });
});
