# ANIME VERSE — Battle Engine Specification

## 1. Principles
The battle engine is fully automatic and deterministic. No client actions can alter combat math.

## 2. Power Formula
$$P = 0.30 \times \text{attack} + 0.20 \times \text{defense} + 0.20 \times \text{speed} + 0.15 \times \text{intelligence} + 0.15 \times \text{special\_ability}$$

Attributes are normalized between 1 and 100, giving $1 \le P \le 100$.

## 3. Controlled Variance
$$B = P + V$$
- $V \in [-5.00, +5.00]$
- $V$ is computed server-side via a deterministic hash:
$$\text{hash} = \text{MD5}(\text{battle\_seed} \parallel \text{player\_id} \parallel \text{round\_number})$$
$$\text{val} = (\text{hex\_to\_int}(\text{substring}(\text{hash}, 1, 8)) \pmod{1001}) / 100.0 - 5.0$$
- This guarantees:
  1. $V$ is bounded strictly between $-5.00$ and $+5.00$.
  2. The same seed produces identical results upon replay/audit.
  3. No client can predict the seed until the server seals the round.

## 4. Resolution Rules
- $B_1 > B_2 \implies$ Player 1 wins round (+1 pt P1, +0 pt P2).
- $B_2 > B_1 \implies$ Player 2 wins round (+0 pt P1, +1 pt P2).
- $B_1 = B_2 \implies$ Draw (+0 pt P1, +0 pt P2).
- Scores and round resolution are committed atomically in PostgreSQL.
