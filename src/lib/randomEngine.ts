import { Character, CharacterDrawRecord } from '@/types/game';

export interface CharacterSelectionOptions {
  availablePool: Character[];
  playerId: string;
  matchId: string;
  roundNumber: number;
  drawHistory: CharacterDrawRecord[];
  excludeCharacterId?: string | null;
  initialCooldown?: number;
}

export interface CharacterSelectionResult {
  selectedCharacter: Character;
  relaxedCooldownUsed: number;
  wasRelaxed: boolean;
}

/**
 * Client/Server shared logic for character selection with cooldown relaxation.
 * Note: Authoritative selection in production runs inside PostgreSQL stored procedure
 * fn_select_character_for_player with row locks and pgcrypto randomness.
 */
export function selectCharacterWithCooldown(
  options: CharacterSelectionOptions
): CharacterSelectionResult {
  const {
    availablePool,
    playerId,
    roundNumber,
    drawHistory,
    excludeCharacterId = null,
    initialCooldown = 5,
  } = options;

  if (!availablePool || availablePool.length === 0) {
    throw new Error('Character pool is completely empty');
  }

  // Filter out the other player's current round selection if present
  const basePool = availablePool.filter(
    (c) => c.is_active && c.review_status === 'approved' && (!excludeCharacterId || c.id !== excludeCharacterId)
  );

  if (basePool.length === 0) {
    // If only 1 character exists in entire system and it's assigned to opponent
    throw new Error('Insufficient characters in pool for 2 unique combatants');
  }

  let currentCooldown = initialCooldown;

  while (currentCooldown >= 0) {
    // Get recent character IDs for this player within cooldown window
    const minRound = roundNumber - currentCooldown;
    const recentCharacterIds = new Set(
      drawHistory
        .filter(
          (h) =>
            ((h.player_id && h.player_id === playerId) ||
              ((h as unknown as { playerId?: string }).playerId === playerId)) &&
            h.round_number >= minRound &&
            h.round_number < roundNumber
        )
        .map((h) => h.character_id)
    );

    const eligible = basePool.filter((c) => !recentCharacterIds.has(c.id));

    if (eligible.length > 0) {
      // Pick uniformly
      const randomIndex = Math.floor(Math.random() * eligible.length);
      return {
        selectedCharacter: eligible[randomIndex],
        relaxedCooldownUsed: currentCooldown,
        wasRelaxed: currentCooldown < initialCooldown,
      };
    }

    // Relax cooldown window
    currentCooldown--;
  }

  // Fallback: pick any from base pool
  return {
    selectedCharacter: basePool[0],
    relaxedCooldownUsed: 0,
    wasRelaxed: true,
  };
}
