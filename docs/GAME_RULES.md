# ANIME VERSE — Game Rules Specification

## 1. Match Format
- Real-time 1v1 battle between Player 1 (Room Creator) and Player 2 (Challenger).
- Game Modes:
  - **Endless Mode**: Unlimited rounds until a player exits or forfeits.
  - **Best of 10**: Exactly 10 rounds. Final scores determine winner (or draw).

## 2. Character Assignment Rules
1. Only active (`is_active = true`) and approved (`review_status = 'approved'`) characters from the database are eligible.
2. In any round $R$, Player 1 and Player 2 MUST receive different characters.
3. **5-Round Cooldown**: A character assigned to Player $P$ in round $R$ cannot be assigned to Player $P$ again in rounds $R+1, R+2, R+3, R+4, R+5$.
4. **Independent History**: Player 1's history does not restrict Player 2's pool, except for the current round uniqueness constraint.
5. **Cooldown Relaxation**: If the available eligible pool for a player is fewer than 2 characters (e.g. during extreme constraints or small test subsets), the cooldown window is progressively reduced ($5 \to 4 \to 3 \to 2 \to 1 \to 0$) until at least 2 distinct candidates are eligible.

## 3. Power Rating Formula
Each character has 5 canonical combat attributes, rated 1 to 100:
- **A**: Attack (Weight: 30%)
- **D**: Defense (Weight: 20%)
- **S**: Speed (Weight: 20%)
- **I**: Intelligence (Weight: 15%)
- **U**: Ultimate / Special Ability (Weight: 15%)

$$P = 0.30A + 0.20D + 0.20S + 0.15I + 0.15U$$

All calculated power values are rounded to 2 decimal places.

## 4. Battle Score Calculation
$$B = P + V$$
- $B$: Final Battle Score
- $P$: Character Base Power Rating
- $V$: Controlled Variance, where $-5.00 \le V \le +5.00$
- $V$ is computed server-side from a deterministic hash of `(battle_seed, player_id, round_number)`.

## 5. Round Resolution & Scoring
- If $B_1 > B_2$: Player 1 wins round.
  - Player 1 Score: $+1$
  - Player 2 Score: $+0$
- If $B_2 > B_1$: Player 2 wins round.
  - Player 1 Score: $+0$
  - Player 2 Score: $+1$
- If $B_1 == B_2$: Round is a Draw.
  - Player 1 Score: $+0$
  - Player 2 Score: $+0$

## 6. Match Completion
- **Best of 10**:
  - Automatically completes after Round 10 is resolved.
  - Highest score wins. If equal, match resolves as a Draw.
- **Endless**:
  - Continues indefinitely.
  - Completes if a player clicks "Leave Match" or forfeits.
  - All accumulated rounds, statistics, and records are permanently saved.
