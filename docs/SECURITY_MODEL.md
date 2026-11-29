# ANIME VERSE — Security Model & Row Level Security

## 1. Principles
- **No Service Role on Client**: Frontend bundles only receive the public `anon` key.
- **Row Level Security (RLS)**: Enforced on all PostgreSQL tables.
- **Stored Procedures (RPCs) with `SECURITY DEFINER`**:
  - Encapsulate all mutations (room joining, readiness, round advancement, battle scoring).
  - Explicitly check `auth.uid()`.
  - Validate player membership before executing state transitions.
- **Private Room Protection**:
  - `rooms`, `matches`, and `rounds` are visible only to participants (`player1_id` or `player2_id`).
- **Seed Sealing**:
  - Battle seeds are generated server-side during round creation and only resolved attributes/variances are revealed.
- **Anti-Cheat & Non-Repudiation**:
  - Clients cannot inject scores, manipulate health/power, or change characters.
  - Rate limiting protects room creation and joining.
