import { CharacterAttributes } from '@/types/game';

/**
 * Calculates a character's base power rating using the canonical ANIME VERSE formula:
 * P = 0.30A + 0.20D + 0.20S + 0.15I + 0.15U
 * All attributes are expected to be between 1 and 100.
 */
export function calculateBasePower(attrs: CharacterAttributes): number {
  const { attack, defense, speed, intelligence, special_ability } = attrs;
  const rawPower =
    0.30 * attack +
    0.20 * defense +
    0.20 * speed +
    0.15 * intelligence +
    0.15 * special_ability;
  return Number(rawPower.toFixed(2));
}

/**
 * Generates a deterministic pseudorandom variance V between -5.00 and +5.00
 * based on the server-provided battle seed, player identity, and round number.
 */
export function calculateDeterministicVariance(
  seed: string,
  playerId: string,
  roundNumber: number
): number {
  const combined = `${seed}:${playerId}:${roundNumber}`;
  let hash = 0;
  for (let i = 0; i < combined.length; i++) {
    const char = combined.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32bit integer
  }
  // Map hash to [0, 1000]
  const positiveHash = Math.abs(hash);
  const normalized = (positiveHash % 1001) / 1000; // 0.0 to 1.0
  const variance = normalized * 10 - 5; // -5.0 to +5.0
  return Number(variance.toFixed(2));
}

export interface BattleResolutionResult {
  player1BattleScore: number;
  player2BattleScore: number;
  player1Variance: number;
  player2Variance: number;
  winnerPlayerId: string | null;
  isDraw: boolean;
  player1PointsAwarded: number;
  player2PointsAwarded: number;
}

/**
 * Resolves a battle clash deterministically between two combatants.
 */
export function resolveBattle(
  player1Id: string,
  player1Power: number,
  player2Id: string,
  player2Power: number,
  battleSeed: string,
  roundNumber: number
): BattleResolutionResult {
  const p1Var = calculateDeterministicVariance(battleSeed, player1Id, roundNumber);
  const p2Var = calculateDeterministicVariance(battleSeed, player2Id, roundNumber);

  const p1Score = Number((player1Power + p1Var).toFixed(2));
  const p2Score = Number((player2Power + p2Var).toFixed(2));

  let winnerPlayerId: string | null = null;
  let isDraw = false;
  let p1Points = 0;
  let p2Points = 0;

  if (p1Score > p2Score) {
    winnerPlayerId = player1Id;
    p1Points = 1;
  } else if (p2Score > p1Score) {
    winnerPlayerId = player2Id;
    p2Points = 1;
  } else {
    isDraw = true;
  }

  return {
    player1BattleScore: p1Score,
    player2BattleScore: p2Score,
    player1Variance: p1Var,
    player2Variance: p2Var,
    winnerPlayerId,
    isDraw,
    player1PointsAwarded: p1Points,
    player2PointsAwarded: p2Points,
  };
}
