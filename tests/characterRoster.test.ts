import { describe, it, expect } from 'vitest';
import { CHARACTERS_ROSTER, validateCharacter } from '@/data/characters';

describe('Character Database & Validation Pipeline', () => {
  it('contains approved canonical combatants from all three target universes', () => {
    expect(CHARACTERS_ROSTER.length).toBeGreaterThanOrEqual(240);

    const mha = CHARACTERS_ROSTER.filter((c) => c.anime_series_id === 'mha');
    const jjk = CHARACTERS_ROSTER.filter((c) => c.anime_series_id === 'jjk');
    const ds = CHARACTERS_ROSTER.filter((c) => c.anime_series_id === 'ds');

    expect(mha.length).toBeGreaterThanOrEqual(100);
    expect(jjk.length).toBeGreaterThanOrEqual(80);
    expect(ds.length).toBeGreaterThanOrEqual(60);
  });

  it('validates every single character adheres strictly to the 1-100 attribute constraints', () => {
    for (const char of CHARACTERS_ROSTER) {
      const { valid, errors } = validateCharacter(char);
      expect(valid, `Validation failed for ${char.name}: ${errors.join(', ')}`).toBe(true);

      expect(char.attack).toBeGreaterThanOrEqual(1);
      expect(char.attack).toBeLessThanOrEqual(100);

      expect(char.defense).toBeGreaterThanOrEqual(1);
      expect(char.defense).toBeLessThanOrEqual(100);

      expect(char.speed).toBeGreaterThanOrEqual(1);
      expect(char.speed).toBeLessThanOrEqual(100);

      expect(char.intelligence).toBeGreaterThanOrEqual(1);
      expect(char.intelligence).toBeLessThanOrEqual(100);

      expect(char.special_ability).toBeGreaterThanOrEqual(1);
      expect(char.special_ability).toBeLessThanOrEqual(100);
    }
  });

  it('guarantees unique slugs and valid reference citations', () => {
    const slugSet = new Set<string>();
    for (const char of CHARACTERS_ROSTER) {
      expect(slugSet.has(char.slug), `Duplicate slug detected: ${char.slug}`).toBe(false);
      slugSet.add(char.slug);

      expect(char.reference_source).toBeDefined();
      expect(char.reference_source.length).toBeGreaterThan(3);
      expect(char.special_ability_name.length).toBeGreaterThan(2);
    }
  });

  it('provides verified fallback SVG silhouettes for every combatant', () => {
    for (const char of CHARACTERS_ROSTER) {
      expect(char.fallback_silhouette_url).toBeDefined();
      expect(char.fallback_silhouette_url).toContain('data:image/svg+xml');
    }
  });
});
