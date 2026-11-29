# ANIME VERSE — Character Data Specification

## 1. Scope & Universes
The game features combatants from three initial anime universes:
- **My Hero Academia** (`mha`)
- **Jujutsu Kaisen** (`jjk`)
- **Demon Slayer: Kimetsu no Yaiba** (`ds`)

## 2. Character Schema Attributes
Each character must satisfy:
1. `name`: Official English translated name.
2. `slug`: Lowercase kebab-case unique identifier.
3. `anime_series_id`: One of `'mha'`, `'jjk'`, `'ds'`.
4. `classification`: Lore-accurate classification:
   - MHA: Pro Hero, UA Student, Villain, Vigilante.
   - JJK: Special Grade Sorcerer, Grade 1 Sorcerer, Jujutsu Student, Special Grade Cursed Spirit, Curse User.
   - Demon Slayer: Hashira, Demon Slayer Corps, Twelve Kizuki (Upper Rank / Lower Rank), Demon.
5. Combat attributes (1 to 100):
   - `attack`: Raw physical or destructive offensive output.
   - `defense`: Durability, defensive techniques, regeneration, fortitude.
   - `speed`: Movement velocity, reaction time, combat agility.
   - `intelligence`: Battle IQ, tactical planning, versatility.
   - `special_ability`: Ultimate technique, Quirk mastery, Domain Expansion, Blood Demon Art.
6. `overall_power`: Computed as $0.30A + 0.20D + 0.20S + 0.15I + 0.15U$.
7. Artwork:
   - High-fidelity visual asset path.
   - High-contrast SVG silhouette fallback generated for characters lacking approved artwork.
8. Provenance:
   - `canon_status`: `'canon'`
   - `reference_source`: Official manga chapter, anime season, or fan-book reference.
   - `review_status`: `'approved'`

## 3. Roster Target & Quality Rules
- No placeholder or invented characters.
- Realistic internal power scaling reflecting canon feats while preserving competitive battle variance within reasonable tiers.
- Deduplication verified against unique slugs and lowercase normalized names.
