# ANIME VERSE — Product Specification

## 1. Product Overview
ANIME VERSE is a real-time, online 1v1 anime crossover game featuring characters from three major anime universes:
1. **My Hero Academia** (MHA)
2. **Jujutsu Kaisen** (JJK)
3. **Demon Slayer: Kimetsu no Yaiba** (DS)

Two online players enter a private multiplayer room. Each player receives a randomly selected anime character governed by a server-authoritative character assignment engine. The characters clash in an automatic server-calculated battle round using their canon-balanced attributes and a deterministic seeded variance formula. Both players witness the exact same split-screen arena, dramatic character reveals, attribute comparisons, power ratings, round outcomes, and real-time score updates.

## 2. Core Game Modes

### Mode A: Endless Mode
- **Rounds**: Continuous, unlimited rounds until either player leaves or forfeits.
- **Assignment**: Random character assignment every round with strict 5-round cooldown per player.
- **Scoring**: 1 point for round victory, 0 for loss or draw. Running cumulative score.
- **Persistence**: Match state, character draws, and final score history are permanently recorded in PostgreSQL.

### Mode B: Best of 10
- **Rounds**: Exactly 10 completed rounds.
- **Progression**: Round counter advances from 1 to 10.
- **Victory Condition**: Player with highest score at the conclusion of round 10 wins the match. Equal scores resolve to a formal match draw.
- **Persistence**: Final match statistics, round history, and player records are sealed upon round 10 completion.

## 3. Product Principles
- **Server Authoritative**: All game logic, character draws, power formulas, battle variance, round winners, and scores are computed exclusively in PostgreSQL transactions / Edge Functions.
- **Deterministic & Auditable**: Stored seeds and attribute weights ensure every battle calculation can be verified.
- **Zero Client Trust**: The browser sends only player intentions (create room, join room, toggle ready, acknowledge round). It never calculates winners or emits authoritative scores.
- **Resilience**: Designed to survive browser reloads, momentary network drops, and reconnects seamlessly by rehydrating state from database truth.
- **Cinematic Experience**: Designed as a high-octane anime fighting arena with split-screen dynamics, versus animations, and attribute clash sequences.
