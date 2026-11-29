# ANIME VERSE — Random Engine Specification

## 1. Objectives
The character selection engine is strictly server-authoritative and implemented in PostgreSQL stored procedures.

## 2. Invariants
1. **Uniqueness per Round**: In any round $R$, Player 1 and Player 2 cannot be assigned the same character ($C_1 \ne C_2$).
2. **5-Round Cooldown**: For player $P$, character $C$ cannot be assigned if $C \in \text{DrawHistory}(P, [R-5, R-1])$.
3. **Independent Draw Histories**: Player 1's history does not restrict Player 2's pool.
4. **Cryptographic Randomness**: Selection is driven by PostgreSQL's `gen_random_uuid()` / `pgcrypto` cryptographic hash seeds, never client-side or pseudo-random Math.random().
5. **Atomic Assignment**: The selection and insertion into `character_draw_history` and `round_participants` occur within a single ACID transaction (`SERIALIZABLE` or with explicit row locks `FOR UPDATE`).
6. **Concurrency Protection**: Duplicate requests for the same round are rejected via unique constraints `(match_id, round_number)`.

## 3. Cooldown Relaxation Algorithm
If $|\text{EligiblePool}(P)| < 2$:
1. Decrement cooldown window from 5 to 4.
2. If still $< 2$, decrement to 3, 2, 1, and finally 0 (excluding only the other player's current draw).
3. Log relaxation event in `match_events`.
