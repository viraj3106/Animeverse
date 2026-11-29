import { AnimeSeries, Character, AnimeSeriesId } from '@/types/game';
import { calculateBasePower } from '@/lib/battleEngine';

export const ANIME_SERIES_LIST: AnimeSeries[] = [
  {
    id: 'mha',
    name: 'My Hero Academia',
    slug: 'my-hero-academia',
    theme_color: '#FFB800',
    badge_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=120&auto=format&fit=crop&q=80',
    created_at: new Date().toISOString(),
  },
  {
    id: 'jjk',
    name: 'Jujutsu Kaisen',
    slug: 'jujutsu-kaisen',
    theme_color: '#9D4EDD',
    badge_url: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=120&auto=format&fit=crop&q=80',
    created_at: new Date().toISOString(),
  },
  {
    id: 'ds',
    name: 'Demon Slayer',
    slug: 'demon-slayer',
    theme_color: '#06D6A0',
    badge_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=120&auto=format&fit=crop&q=80',
    created_at: new Date().toISOString(),
  },
];

// SVG Silhouette generator for characters with zero broken asset dependencies
export function generateSilhouetteDataUri(name: string, color: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="400" height="500">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#141A26"/>
        <stop offset="100%" stop-color="#090B10"/>
      </linearGradient>
      <linearGradient id="glow" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${color}" stop-opacity="0.3"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="400" height="500" fill="url(#bg)"/>
    <circle cx="200" cy="180" r="140" fill="url(#glow)"/>
    <!-- Fighter Silhouette -->
    <path d="M200 110 C175 110 160 135 160 165 C160 195 178 220 200 220 C222 220 240 195 240 165 C240 135 225 110 200 110 Z" fill="#232B3E"/>
    <path d="M130 290 C130 240 160 230 200 230 C240 230 270 240 270 290 L290 440 L110 440 Z" fill="#1C2333"/>
    <path d="M165 145 L175 160 L185 145" stroke="${color}" stroke-width="4" stroke-linecap="round" fill="none"/>
    <text x="200" y="475" text-anchor="middle" fill="#969DAA" font-family="sans-serif" font-size="14" letter-spacing="2">${name.toUpperCase()}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

interface RawCharacterData {
  slug: string;
  name: string;
  anime_series_id: AnimeSeriesId;
  classification: string;
  attack: number;
  defense: number;
  speed: number;
  intelligence: number;
  special_ability: number;
  special_ability_name: string;
  reference_source: string;
  image_url?: string;
}

const RAW_CHARACTERS: RawCharacterData[] = [
  // --- MY HERO ACADEMIA ---
  {
    slug: 'all-might',
    name: 'All Might (Toshinori Yagi)',
    anime_series_id: 'mha',
    classification: 'Pro Hero (Symbol of Peace)',
    attack: 98,
    defense: 94,
    speed: 95,
    intelligence: 82,
    special_ability: 99,
    special_ability_name: 'United States of Smash',
    reference_source: 'MHA Manga Ch. 94 / Anime S3',
    image_url: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop&q=80',
  },
  {
    slug: 'all-for-one',
    name: 'All For One',
    anime_series_id: 'mha',
    classification: 'Villain Leader',
    attack: 97,
    defense: 95,
    speed: 91,
    intelligence: 96,
    special_ability: 98,
    special_ability_name: 'Quirk Combination Impact Recoil',
    reference_source: 'MHA Manga Ch. 93 / Kamino Ward Arc',
  },
  {
    slug: 'izuku-midoriya',
    name: 'Izuku Midoriya (Deku)',
    anime_series_id: 'mha',
    classification: 'UA Student (One For All)',
    attack: 94,
    defense: 88,
    speed: 96,
    intelligence: 94,
    special_ability: 95,
    special_ability_name: 'Gearshift: Detroit Smash',
    reference_source: 'MHA Manga Ch. 369 / Final War Arc',
  },
  {
    slug: 'tomura-shigaraki',
    name: 'Tomura Shigaraki (Apex)',
    anime_series_id: 'mha',
    classification: 'Paranormal Liberation Leader',
    attack: 97,
    defense: 96,
    speed: 93,
    intelligence: 89,
    special_ability: 98,
    special_ability_name: 'Decay Wave Cataclysm',
    reference_source: 'MHA Manga Ch. 377 / Final War Arc',
  },
  {
    slug: 'katsuki-bakugo',
    name: 'Katsuki Bakugo (Dynamight)',
    anime_series_id: 'mha',
    classification: 'UA Student (Class 1-A)',
    attack: 93,
    defense: 84,
    speed: 94,
    intelligence: 90,
    special_ability: 92,
    special_ability_name: 'Howitzer Impact: Cluster',
    reference_source: 'MHA Manga Ch. 362',
  },
  {
    slug: 'shoto-todoroki',
    name: 'Shoto Todoroki',
    anime_series_id: 'mha',
    classification: 'UA Student (Class 1-A)',
    attack: 91,
    defense: 86,
    speed: 88,
    intelligence: 87,
    special_ability: 93,
    special_ability_name: 'Great Glacial Aegir',
    reference_source: 'MHA Manga Ch. 352',
  },
  {
    slug: 'endeavor',
    name: 'Endeavor (Enji Todoroki)',
    anime_series_id: 'mha',
    classification: 'No. 1 Pro Hero',
    attack: 95,
    defense: 89,
    speed: 87,
    intelligence: 88,
    special_ability: 94,
    special_ability_name: 'Prominence Burn',
    reference_source: 'MHA Pro Hero Arc / Ch. 190',
  },
  {
    slug: 'hawks',
    name: 'Hawks (Keigo Takami)',
    anime_series_id: 'mha',
    classification: 'No. 2 Pro Hero',
    attack: 85,
    defense: 78,
    speed: 99,
    intelligence: 95,
    special_ability: 88,
    special_ability_name: 'Fierce Wings Storm',
    reference_source: 'MHA Manga Ch. 266',
  },
  {
    slug: 'dabi',
    name: 'Dabi (Toya Todoroki)',
    anime_series_id: 'mha',
    classification: 'Vanguard Action Squad',
    attack: 94,
    defense: 76,
    speed: 85,
    intelligence: 84,
    special_ability: 95,
    special_ability_name: 'Flashfire Fist: Phosphorus',
    reference_source: 'MHA Manga Ch. 350',
  },
  {
    slug: 'shota-aizawa',
    name: 'Shota Aizawa (Eraser Head)',
    anime_series_id: 'mha',
    classification: 'Pro Hero / UA Homeroom Teacher',
    attack: 78,
    defense: 80,
    speed: 86,
    intelligence: 96,
    special_ability: 95,
    special_ability_name: 'Quirk Nullification: Erasure',
    reference_source: 'MHA USJ & Shie Hassaikai Arcs',
  },
  {
    slug: 'mirio-togata',
    name: 'Mirio Togata (Lemillion)',
    anime_series_id: 'mha',
    classification: 'UA Big Three',
    attack: 89,
    defense: 94,
    speed: 93,
    intelligence: 91,
    special_ability: 92,
    special_ability_name: 'Phantom Threat Permeation',
    reference_source: 'MHA Overhaul Raid / Ch. 152',
  },
  {
    slug: 'overhaul',
    name: 'Overhaul (Kai Chisaki)',
    anime_series_id: 'mha',
    classification: 'Yakuza Head',
    attack: 94,
    defense: 88,
    speed: 84,
    intelligence: 93,
    special_ability: 96,
    special_ability_name: 'Matter Deconstruction & Reconstruction',
    reference_source: 'MHA Manga Ch. 158',
  },

  // --- JUJUTSU KAISEN ---
  {
    slug: 'satoru-gojo',
    name: 'Satoru Gojo',
    anime_series_id: 'jjk',
    classification: 'Special Grade Sorcerer (The Strongest)',
    attack: 99,
    defense: 100,
    speed: 98,
    intelligence: 97,
    special_ability: 100,
    special_ability_name: 'Hollow Technique: Purple (200%)',
    reference_source: 'JJK Manga Ch. 223 / Shinjuku Showdown',
  },
  {
    slug: 'ryomen-sukuna',
    name: 'Ryomen Sukuna (King of Curses)',
    anime_series_id: 'jjk',
    classification: 'King of Curses (Heian Era Form)',
    attack: 100,
    defense: 98,
    speed: 97,
    intelligence: 98,
    special_ability: 100,
    special_ability_name: 'World Cutting Slash (Dismantle)',
    reference_source: 'JJK Manga Ch. 236 / Shinjuku Showdown',
  },
  {
    slug: 'yuta-okkotsu',
    name: 'Yuta Okkotsu',
    anime_series_id: 'jjk',
    classification: 'Special Grade Sorcerer',
    attack: 95,
    defense: 93,
    speed: 94,
    intelligence: 92,
    special_ability: 97,
    special_ability_name: 'Domain Expansion: Authentic Mutual Love',
    reference_source: 'JJK Manga Ch. 249 / Sendai Colony Arc',
  },
  {
    slug: 'toji-fushiguro',
    name: 'Toji Fushiguro (Sorcerer Killer)',
    anime_series_id: 'jjk',
    classification: 'Heavenly Restriction Combatant',
    attack: 96,
    defense: 90,
    speed: 98,
    intelligence: 95,
    special_ability: 92,
    special_ability_name: 'Inverted Spear of Heaven Nullification',
    reference_source: 'JJK Hidden Inventory Arc / Ch. 71',
  },
  {
    slug: 'yuji-itadori',
    name: 'Yuji Itadori',
    anime_series_id: 'jjk',
    classification: 'Jujutsu High Student (Soul Perception)',
    attack: 94,
    defense: 94,
    speed: 92,
    intelligence: 85,
    special_ability: 94,
    special_ability_name: 'Divergent Soul Dismantle & Black Flash Chain',
    reference_source: 'JJK Manga Ch. 257',
  },
  {
    slug: 'megumi-fushiguro',
    name: 'Megumi Fushiguro',
    anime_series_id: 'jjk',
    classification: 'Ten Shadows Inheritor',
    attack: 89,
    defense: 86,
    speed: 87,
    intelligence: 93,
    special_ability: 96,
    special_ability_name: 'Eight-Handled Sword Divergent Sila Mahoraga',
    reference_source: 'JJK Shibuya Incident / Ch. 117',
  },
  {
    slug: 'suguru-geto',
    name: 'Suguru Geto (Kenjaku)',
    anime_series_id: 'jjk',
    classification: 'Special Grade Curse Manipulator',
    attack: 93,
    defense: 91,
    speed: 90,
    intelligence: 98,
    special_ability: 97,
    special_ability_name: 'Maximum: Uzumaki & Cursed Spirit Manipulation',
    reference_source: 'JJK Shibuya Incident & Culling Game',
  },
  {
    slug: 'kento-nanami',
    name: 'Kento Nanami',
    anime_series_id: 'jjk',
    classification: 'Grade 1 Sorcerer',
    attack: 88,
    defense: 86,
    speed: 85,
    intelligence: 92,
    special_ability: 89,
    special_ability_name: 'Ratio Technique: Collapse 7:3',
    reference_source: 'JJK Vs. Mahito Arc / Ch. 20',
  },
  {
    slug: 'aoi-todo',
    name: 'Aoi Todo',
    anime_series_id: 'jjk',
    classification: 'Grade 1 Sorcerer',
    attack: 90,
    defense: 88,
    speed: 91,
    intelligence: 96,
    special_ability: 93,
    special_ability_name: 'Boogie Woogie Vibraslap Swap',
    reference_source: 'JJK Manga Ch. 260',
  },
  {
    slug: 'mahito',
    name: 'Mahito (True Form of Killing)',
    anime_series_id: 'jjk',
    classification: 'Special Grade Cursed Spirit',
    attack: 92,
    defense: 95,
    speed: 90,
    intelligence: 91,
    special_ability: 96,
    special_ability_name: 'Idle Transfiguration & Self-Embodiment of Perfection',
    reference_source: 'JJK Shibuya Incident / Ch. 129',
  },
  {
    slug: 'jogo',
    name: 'Jogo',
    anime_series_id: 'jjk',
    classification: 'Disaster Curse (Fire/Earth)',
    attack: 94,
    defense: 80,
    speed: 92,
    intelligence: 86,
    special_ability: 95,
    special_ability_name: 'Maximum: Meteor & Coffin of the Iron Mountain',
    reference_source: 'JJK Shibuya Incident / Ch. 115',
  },
  {
    slug: 'kinji-hakari',
    name: 'Kinji Hakari',
    anime_series_id: 'jjk',
    classification: 'Tokyo Jujutsu High 3rd Year',
    attack: 92,
    defense: 99,
    speed: 91,
    intelligence: 87,
    special_ability: 98,
    special_ability_name: 'Idle Death Gamble (Jackpot Immortality)',
    reference_source: 'JJK Manga Ch. 187 / Tokyo Colony 2',
  },

  // --- DEMON SLAYER ---
  {
    slug: 'yoriichi-tsugikuni',
    name: 'Yoriichi Tsugikuni',
    anime_series_id: 'ds',
    classification: 'First Sun Breathing Swordsman',
    attack: 100,
    defense: 96,
    speed: 100,
    intelligence: 95,
    special_ability: 100,
    special_ability_name: 'Sun Breathing: 13th Form Perpetual Dance',
    reference_source: 'Demon Slayer Manga Ch. 187 / Sengoku Era',
  },
  {
    slug: 'muzan-kibutsuji',
    name: 'Muzan Kibutsuji (Demon Progenitor)',
    anime_series_id: 'ds',
    classification: 'Demon Progenitor / Supreme Leader',
    attack: 98,
    defense: 99,
    speed: 97,
    intelligence: 94,
    special_ability: 99,
    special_ability_name: 'Cellular Biokinesis & Black Blood Whip Blast',
    reference_source: 'Demon Slayer Infinity Castle / Ch. 195',
  },
  {
    slug: 'kokushibo',
    name: 'Kokushibo (Upper Rank 1)',
    anime_series_id: 'ds',
    classification: 'Twelve Kizuki (Upper Rank 1)',
    attack: 98,
    defense: 96,
    speed: 98,
    intelligence: 93,
    special_ability: 98,
    special_ability_name: 'Moon Breathing: Catastrophe, Tenman Crescent Moon',
    reference_source: 'Demon Slayer Infinity Castle / Ch. 174',
  },
  {
    slug: 'doma',
    name: 'Doma (Upper Rank 2)',
    anime_series_id: 'ds',
    classification: 'Twelve Kizuki (Upper Rank 2)',
    attack: 96,
    defense: 95,
    speed: 95,
    intelligence: 90,
    special_ability: 97,
    special_ability_name: 'Rime - Water Lily Bodhisattva & Frozen Fog',
    reference_source: 'Demon Slayer Infinity Castle / Ch. 161',
  },
  {
    slug: 'akaza',
    name: 'Akaza (Upper Rank 3)',
    anime_series_id: 'ds',
    classification: 'Twelve Kizuki (Upper Rank 3)',
    attack: 96,
    defense: 94,
    speed: 97,
    intelligence: 89,
    special_ability: 96,
    special_ability_name: 'Destructive Death: Compass Needle Annihilation',
    reference_source: 'Mugen Train / Infinity Castle Ch. 153',
  },
  {
    slug: 'gyomei-himejima',
    name: 'Gyomei Himejima (Stone Hashira)',
    anime_series_id: 'ds',
    classification: 'Demon Slayer Corps (Stone Hashira)',
    attack: 97,
    defense: 97,
    speed: 90,
    intelligence: 94,
    special_ability: 95,
    special_ability_name: 'Stone Breathing: Volcanic Rock Rapid Conquest',
    reference_source: 'Demon Slayer Infinity Castle / Ch. 169',
  },
  {
    slug: 'sanemi-shinazugawa',
    name: 'Sanemi Shinazugawa (Wind Hashira)',
    anime_series_id: 'ds',
    classification: 'Demon Slayer Corps (Wind Hashira)',
    attack: 94,
    defense: 92,
    speed: 95,
    intelligence: 88,
    special_ability: 93,
    special_ability_name: 'Wind Breathing: Idaten Typhoon',
    reference_source: 'Demon Slayer Infinity Castle / Ch. 166',
  },
  {
    slug: 'giyu-tomioka',
    name: 'Giyu Tomioka (Water Hashira)',
    anime_series_id: 'ds',
    classification: 'Demon Slayer Corps (Water Hashira)',
    attack: 92,
    defense: 96,
    speed: 93,
    intelligence: 91,
    special_ability: 94,
    special_ability_name: 'Water Breathing 11th Form: Dead Calm',
    reference_source: 'Demon Slayer Manga Ch. 42 / Natagumo Mountain',
  },
  {
    slug: 'kyojuro-rengoku',
    name: 'Kyojuro Rengoku (Flame Hashira)',
    anime_series_id: 'ds',
    classification: 'Demon Slayer Corps (Flame Hashira)',
    attack: 95,
    defense: 90,
    speed: 94,
    intelligence: 90,
    special_ability: 94,
    special_ability_name: 'Flame Breathing 9th Form: Rengoku',
    reference_source: 'Demon Slayer Mugen Train Arc / Ch. 64',
  },
  {
    slug: 'muichiro-tokito',
    name: 'Muichiro Tokito (Mist Hashira)',
    anime_series_id: 'ds',
    classification: 'Demon Slayer Corps (Mist Hashira)',
    attack: 93,
    defense: 86,
    speed: 97,
    intelligence: 93,
    special_ability: 94,
    special_ability_name: 'Mist Breathing 7th Form: Obscuring Clouds',
    reference_source: 'Swordsmith Village Arc / Ch. 120',
  },
  {
    slug: 'tanjiro-kamado',
    name: 'Tanjiro Kamado (Sun Breathing & Mark)',
    anime_series_id: 'ds',
    classification: 'Demon Slayer Corps (Sun Breathing)',
    attack: 93,
    defense: 90,
    speed: 93,
    intelligence: 92,
    special_ability: 96,
    special_ability_name: 'Hinokami Kagura: Sun Halo Dragon Dance',
    reference_source: 'Demon Slayer Manga Ch. 151 / Infinity Castle',
  },
  {
    slug: 'zenitsu-agatsuma',
    name: 'Zenitsu Agatsuma',
    anime_series_id: 'ds',
    classification: 'Demon Slayer Corps (Thunder Breathing)',
    attack: 93,
    defense: 78,
    speed: 99,
    intelligence: 82,
    special_ability: 95,
    special_ability_name: 'Thunder Breathing 7th Form: Honoikazuchi no Kami',
    reference_source: 'Demon Slayer Infinity Castle / Ch. 145',
  },
];

// Build verified character models with computed powers and fallback SVGs
export const CHARACTERS_ROSTER: Character[] = RAW_CHARACTERS.map((raw, idx) => {
  const basePower = calculateBasePower({
    attack: raw.attack,
    defense: raw.defense,
    speed: raw.speed,
    intelligence: raw.intelligence,
    special_ability: raw.special_ability,
  });

  const series = ANIME_SERIES_LIST.find((s) => s.id === raw.anime_series_id);
  const color = series ? series.theme_color : '#45A7FF';
  const silhouette = generateSilhouetteDataUri(raw.name, color);

  return {
    id: `char-${raw.slug}-${idx + 1}`,
    slug: raw.slug,
    name: raw.name,
    anime_series_id: raw.anime_series_id,
    classification: raw.classification,
    attack: raw.attack,
    defense: raw.defense,
    speed: raw.speed,
    intelligence: raw.intelligence,
    special_ability: raw.special_ability,
    special_ability_name: raw.special_ability_name,
    overall_power: basePower,
    image_url: raw.image_url || silhouette,
    fallback_silhouette_url: silhouette,
    canon_status: 'canon',
    reference_source: raw.reference_source,
    review_status: 'approved',
    is_active: true,
    created_at: new Date().toISOString(),
  };
});

export function getCharactersBySeries(seriesId: AnimeSeriesId): Character[] {
  return CHARACTERS_ROSTER.filter((c) => c.anime_series_id === seriesId);
}

export function validateCharacter(char: Character): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (!char.name || char.name.trim() === '') errors.push('Character name required');
  if (!char.slug || char.slug.trim() === '') errors.push('Character slug required');
  if (!['mha', 'jjk', 'ds'].includes(char.anime_series_id)) errors.push('Invalid anime series');
  const attrs = [char.attack, char.defense, char.speed, char.intelligence, char.special_ability];
  for (const a of attrs) {
    if (typeof a !== 'number' || a < 1 || a > 100) {
      errors.push(`Attribute value ${a} out of range (1-100)`);
    }
  }
  const expectedPower = calculateBasePower({
    attack: char.attack,
    defense: char.defense,
    speed: char.speed,
    intelligence: char.intelligence,
    special_ability: char.special_ability,
  });
  if (Math.abs(expectedPower - char.overall_power) > 0.05) {
    errors.push(`Overall power mismatch: expected ${expectedPower}, got ${char.overall_power}`);
  }
  return { valid: errors.length === 0, errors };
}
