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
}

const RAW_CHARACTERS: RawCharacterData[] = [
  { slug: 'all-might', name: 'All Might (Toshinori Yagi)', anime_series_id: 'mha', classification: 'Pro Hero (Symbol of Peace)', attack: 98, defense: 94, speed: 95, intelligence: 82, special_ability: 99, special_ability_name: 'United States of Smash', reference_source: 'MHA Ch. 94' },
  { slug: 'all-for-one', name: 'All For One', anime_series_id: 'mha', classification: 'Villain Leader', attack: 97, defense: 95, speed: 91, intelligence: 96, special_ability: 98, special_ability_name: 'Quirk Combination Impact Recoil', reference_source: 'MHA Ch. 93' },
  { slug: 'izuku-midoriya', name: 'Izuku Midoriya (Deku)', anime_series_id: 'mha', classification: 'UA Student (One For All)', attack: 94, defense: 88, speed: 96, intelligence: 94, special_ability: 95, special_ability_name: 'Gearshift: Detroit Smash', reference_source: 'MHA Ch. 369' },
  { slug: 'tomura-shigaraki', name: 'Tomura Shigaraki (Apex)', anime_series_id: 'mha', classification: 'Paranormal Liberation Leader', attack: 97, defense: 96, speed: 93, intelligence: 89, special_ability: 98, special_ability_name: 'Decay Wave Cataclysm', reference_source: 'MHA Ch. 377' },
  { slug: 'katsuki-bakugo', name: 'Katsuki Bakugo (Dynamight)', anime_series_id: 'mha', classification: 'UA Student (Class 1-A)', attack: 93, defense: 84, speed: 94, intelligence: 90, special_ability: 92, special_ability_name: 'Howitzer Impact: Cluster', reference_source: 'MHA Ch. 362' },
  { slug: 'shoto-todoroki', name: 'Shoto Todoroki', anime_series_id: 'mha', classification: 'UA Student (Class 1-A)', attack: 91, defense: 86, speed: 88, intelligence: 87, special_ability: 93, special_ability_name: 'Great Glacial Aegir', reference_source: 'MHA Ch. 352' },
  { slug: 'tenya-iida', name: 'Tenya Iida (Ingenium)', anime_series_id: 'mha', classification: 'UA Student (Class 1-A)', attack: 82, defense: 80, speed: 95, intelligence: 87, special_ability: 84, special_ability_name: 'Recipro Turbo Burst', reference_source: 'MHA Ch. 204' },
  { slug: 'ochaco-uraraka', name: 'Ochaco Uraraka (Uravity)', anime_series_id: 'mha', classification: 'UA Student (Class 1-A)', attack: 78, defense: 76, speed: 82, intelligence: 85, special_ability: 89, special_ability_name: 'Zero Gravity: Meteor Fafrotskies', reference_source: 'MHA Ch. 394' },
  { slug: 'tsuyu-asui', name: 'Tsuyu Asui (Froppy)', anime_series_id: 'mha', classification: 'UA Student (Class 1-A)', attack: 75, defense: 77, speed: 84, intelligence: 88, special_ability: 80, special_ability_name: 'Camouflage Frog Strike', reference_source: 'MHA Ch. 197' },
  { slug: 'eijiro-kirishima', name: 'Eijiro Kirishima (Red Riot)', anime_series_id: 'mha', classification: 'UA Student (Class 1-A)', attack: 86, defense: 96, speed: 76, intelligence: 78, special_ability: 88, special_ability_name: 'Red Riot Unbreakable', reference_source: 'MHA Ch. 133' },
  { slug: 'denki-kaminari', name: 'Denki Kaminari (Chargebolt)', anime_series_id: 'mha', classification: 'UA Student (Class 1-A)', attack: 86, defense: 72, speed: 80, intelligence: 74, special_ability: 90, special_ability_name: 'Indiscriminate Shock 1.3M Volts', reference_source: 'MHA Ch. 106' },
  { slug: 'kyoka-jiro', name: 'Kyoka Jiro (Earphone Jack)', anime_series_id: 'mha', classification: 'UA Student (Class 1-A)', attack: 80, defense: 74, speed: 78, intelligence: 85, special_ability: 86, special_ability_name: 'Heartbeat Distortion', reference_source: 'MHA Ch. 355' },
  { slug: 'fumikage-tokoyami', name: 'Fumikage Tokoyami (Tsukuyomi)', anime_series_id: 'mha', classification: 'UA Student (Class 1-A)', attack: 91, defense: 88, speed: 88, intelligence: 84, special_ability: 94, special_ability_name: 'Abyssal Black Abyss: Ragnarok', reference_source: 'MHA Ch. 382' },
  { slug: 'momo-yaoyorozu', name: 'Momo Yaoyorozu (Creati)', anime_series_id: 'mha', classification: 'UA Student (Class 1-A)', attack: 76, defense: 78, speed: 75, intelligence: 98, special_ability: 88, special_ability_name: 'Total Creation Arsenal', reference_source: 'MHA Ch. 200' },
  { slug: 'mina-ashido', name: 'Mina Ashido (Pinky)', anime_series_id: 'mha', classification: 'UA Student (Class 1-A)', attack: 82, defense: 82, speed: 86, intelligence: 76, special_ability: 87, special_ability_name: 'Acidman: Alma Shield', reference_source: 'MHA Ch. 280' },
  { slug: 'hanta-sero', name: 'Hanta Sero (Cellophane)', anime_series_id: 'mha', classification: 'UA Student (Class 1-A)', attack: 76, defense: 75, speed: 86, intelligence: 80, special_ability: 78, special_ability_name: 'Barricade Tape Bind', reference_source: 'MHA Ch. 199' },
  { slug: 'mezo-shoji', name: 'Mezo Shoji (Tentacole)', anime_series_id: 'mha', classification: 'UA Student (Class 1-A)', attack: 84, defense: 86, speed: 80, intelligence: 84, special_ability: 82, special_ability_name: 'Octoblow Multifaceted Bash', reference_source: 'MHA Ch. 371' },
  { slug: 'mashirao-ojiro', name: 'Mashirao Ojiro (Tailman)', anime_series_id: 'mha', classification: 'UA Student (Class 1-A)', attack: 78, defense: 80, speed: 81, intelligence: 80, special_ability: 76, special_ability_name: 'Tail Spin Tornado Strike', reference_source: 'MHA Ch. 198' },
  { slug: 'koji-koda', name: 'Koji Koda (Anima)', anime_series_id: 'mha', classification: 'UA Student (Class 1-A)', attack: 74, defense: 82, speed: 70, intelligence: 80, special_ability: 82, special_ability_name: 'Anivoice Swarm Command', reference_source: 'MHA Ch. 372' },
  { slug: 'rikido-sato', name: 'Rikido Sato (Sugarman)', anime_series_id: 'mha', classification: 'UA Student (Class 1-A)', attack: 84, defense: 82, speed: 75, intelligence: 72, special_ability: 78, special_ability_name: 'Sugar Rush Maximum Punch', reference_source: 'MHA Ch. 199' },
  { slug: 'toru-hagakure', name: 'Toru Hagakure (Invisible Girl)', anime_series_id: 'mha', classification: 'UA Student (Class 1-A)', attack: 72, defense: 70, speed: 82, intelligence: 80, special_ability: 84, special_ability_name: 'Warp Refraction Flash', reference_source: 'MHA Ch. 337' },
  { slug: 'yuga-aoyama', name: 'Yuga Aoyama (Can\'t Stop Twinkling)', anime_series_id: 'mha', classification: 'UA Student (Class 1-A)', attack: 80, defense: 72, speed: 76, intelligence: 76, special_ability: 85, special_ability_name: 'Navel Saber Starlight', reference_source: 'MHA Ch. 343' },
  { slug: 'minoru-mineta', name: 'Minoru Mineta (Grape Juice)', anime_series_id: 'mha', classification: 'UA Student (Class 1-A)', attack: 68, defense: 70, speed: 76, intelligence: 86, special_ability: 82, special_ability_name: 'Grape Rush Infinite Bind', reference_source: 'MHA Ch. 385' },
  { slug: 'mirio-togata', name: 'Mirio Togata (Lemillion)', anime_series_id: 'mha', classification: 'UA Big Three', attack: 89, defense: 94, speed: 93, intelligence: 91, special_ability: 92, special_ability_name: 'Phantom Threat Permeation', reference_source: 'MHA Ch. 152' },
  { slug: 'nejire-hado', name: 'Nejire Hado (Nejire-chan)', anime_series_id: 'mha', classification: 'UA Big Three', attack: 88, defense: 84, speed: 88, intelligence: 85, special_ability: 92, special_ability_name: 'Nejire Wave 100%', reference_source: 'MHA Ch. 294' },
  { slug: 'tamaki-amajiki', name: 'Tamaki Amajiki (Suneater)', anime_series_id: 'mha', classification: 'UA Big Three', attack: 91, defense: 88, speed: 86, intelligence: 92, special_ability: 95, special_ability_name: 'Vast Hybrid: Plasma Cannon', reference_source: 'MHA Ch. 361' },
  { slug: 'neito-monoma', name: 'Neito Monoma (Phantom Thief)', anime_series_id: 'mha', classification: 'UA Student (Class 1-B)', attack: 75, defense: 75, speed: 80, intelligence: 96, special_ability: 94, special_ability_name: 'Copycat Quirk Symphony', reference_source: 'MHA Ch. 344' },
  { slug: 'itsuka-kendo', name: 'Itsuka Kendo (Battle Fist)', anime_series_id: 'mha', classification: 'UA Student (Class 1-B)', attack: 84, defense: 82, speed: 80, intelligence: 90, special_ability: 82, special_ability_name: 'Big Fist Double Cleave', reference_source: 'MHA Ch. 200' },
  { slug: 'tetsutetsu-tetsutetsu', name: 'Tetsutetsu Tetsutetsu (Real Steel)', anime_series_id: 'mha', classification: 'UA Student (Class 1-B)', attack: 86, defense: 94, speed: 76, intelligence: 76, special_ability: 85, special_ability_name: 'Steel Overheat Smash', reference_source: 'MHA Ch. 205' },
  { slug: 'ibara-shiozaki', name: 'Ibara Shiozaki (Vine)', anime_series_id: 'mha', classification: 'UA Student (Class 1-B)', attack: 83, defense: 86, speed: 75, intelligence: 84, special_ability: 88, special_ability_name: 'Via Dolorosa Vine Shield', reference_source: 'MHA Ch. 196' },
  { slug: 'juzo-honenuki', name: 'Juzo Honenuki (Mudman)', anime_series_id: 'mha', classification: 'UA Student (Class 1-B)', attack: 80, defense: 88, speed: 82, intelligence: 91, special_ability: 89, special_ability_name: 'Softening Quicksand Trap', reference_source: 'MHA Ch. 204' },
  { slug: 'shihai-kuroiro', name: 'Shihai Kuroiro (Vantablack)', anime_series_id: 'mha', classification: 'UA Student (Class 1-B)', attack: 78, defense: 76, speed: 88, intelligence: 88, special_ability: 86, special_ability_name: 'Dark Shadow Infiltration', reference_source: 'MHA Ch. 198' },
  { slug: 'kinoko-komori', name: 'Kinoko Komori (Shemage)', anime_series_id: 'mha', classification: 'UA Student (Class 1-B)', attack: 75, defense: 74, speed: 78, intelligence: 84, special_ability: 90, special_ability_name: 'Trachea Spore Choke', reference_source: 'MHA Ch. 199' },
  { slug: 'setsuna-tokage', name: 'Setsuna Tokage (Lizardy)', anime_series_id: 'mha', classification: 'UA Student (Class 1-B)', attack: 78, defense: 80, speed: 85, intelligence: 90, special_ability: 86, special_ability_name: 'Lizard Tail Split Swarm', reference_source: 'MHA Ch. 206' },
  { slug: 'nirengeki-shoda', name: 'Nirengeki Shoda (Mines)', anime_series_id: 'mha', classification: 'UA Student (Class 1-B)', attack: 82, defense: 78, speed: 78, intelligence: 85, special_ability: 85, special_ability_name: 'Twin Impact Heavy Strike', reference_source: 'MHA Ch. 211' },
  { slug: 'kosei-tsuburaba', name: 'Kosei Tsuburaba', anime_series_id: 'mha', classification: 'UA Student (Class 1-B)', attack: 74, defense: 84, speed: 76, intelligence: 80, special_ability: 81, special_ability_name: 'Solid Air Prison Cube', reference_source: 'MHA Ch. 196' },
  { slug: 'sen-kaibara', name: 'Sen Kaibara (Spiral)', anime_series_id: 'mha', classification: 'UA Student (Class 1-B)', attack: 82, defense: 80, speed: 82, intelligence: 80, special_ability: 81, special_ability_name: 'Spiral Gyro Drill', reference_source: 'MHA Ch. 205' },
  { slug: 'manga-fukidashi', name: 'Manga Fukidashi (Comicman)', anime_series_id: 'mha', classification: 'UA Student (Class 1-B)', attack: 82, defense: 82, speed: 75, intelligence: 82, special_ability: 88, special_ability_name: 'Onomatopoeia Solid Wall', reference_source: 'MHA Ch. 200' },
  { slug: 'shota-aizawa', name: 'Shota Aizawa (Eraser Head)', anime_series_id: 'mha', classification: 'Pro Hero / UA Homeroom Teacher', attack: 78, defense: 80, speed: 86, intelligence: 96, special_ability: 95, special_ability_name: 'Quirk Nullification: Erasure', reference_source: 'MHA Ch. 152' },
  { slug: 'hizashi-yamada', name: 'Present Mic (Hizashi Yamada)', anime_series_id: 'mha', classification: 'Pro Hero / UA Teacher', attack: 85, defense: 76, speed: 78, intelligence: 84, special_ability: 89, special_ability_name: 'Sonic Voice Screaming Blast', reference_source: 'MHA Ch. 278' },
  { slug: 'nemuri-kayama', name: 'Midnight (Nemuri Kayama)', anime_series_id: 'mha', classification: 'Pro Hero / UA Teacher', attack: 76, defense: 74, speed: 80, intelligence: 85, special_ability: 88, special_ability_name: 'Somnambulist Sleep Mist', reference_source: 'MHA Ch. 278' },
  { slug: 'kan-sekitou', name: 'Vlad King (Sekijiro Kan)', anime_series_id: 'mha', classification: 'Pro Hero / UA Teacher', attack: 84, defense: 85, speed: 78, intelligence: 82, special_ability: 84, special_ability_name: 'Blood Control Coagulation', reference_source: 'MHA Ch. 81' },
  { slug: 'cementoss', name: 'Cementoss (Ken Ishiyama)', anime_series_id: 'mha', classification: 'Pro Hero / UA Teacher', attack: 86, defense: 94, speed: 70, intelligence: 88, special_ability: 90, special_ability_name: 'Concrete Tsunami Surge', reference_source: 'MHA Ch. 65' },
  { slug: 'gran-torino', name: 'Gran Torino (Sorahiko Torino)', anime_series_id: 'mha', classification: 'Veteran Pro Hero', attack: 84, defense: 82, speed: 97, intelligence: 94, special_ability: 88, special_ability_name: 'Jet Propulsion Velocity Kick', reference_source: 'MHA Ch. 92' },
  { slug: 'nezu', name: 'Principal Nezu', anime_series_id: 'mha', classification: 'UA High Principal', attack: 60, defense: 65, speed: 72, intelligence: 100, special_ability: 85, special_ability_name: 'High Specs Supercognition Trap', reference_source: 'MHA Ch. 65' },
  { slug: 'recovery-girl', name: 'Recovery Girl (Chiyo Shuzenji)', anime_series_id: 'mha', classification: 'UA Nurse', attack: 40, defense: 60, speed: 55, intelligence: 96, special_ability: 92, special_ability_name: 'Supercellular Healing Kiss', reference_source: 'MHA Ch. 12' },
  { slug: 'endeavor', name: 'Endeavor (Enji Todoroki)', anime_series_id: 'mha', classification: 'No. 1 Pro Hero', attack: 95, defense: 89, speed: 87, intelligence: 88, special_ability: 94, special_ability_name: 'Prominence Burn', reference_source: 'MHA Ch. 190' },
  { slug: 'hawks', name: 'Hawks (Keigo Takami)', anime_series_id: 'mha', classification: 'No. 2 Pro Hero', attack: 85, defense: 78, speed: 99, intelligence: 95, special_ability: 88, special_ability_name: 'Fierce Wings Storm', reference_source: 'MHA Ch. 266' },
  { slug: 'best-jeanist', name: 'Best Jeanist (Tsunagu Hakamada)', anime_series_id: 'mha', classification: 'No. 3 Pro Hero', attack: 86, defense: 90, speed: 88, intelligence: 92, special_ability: 93, special_ability_name: 'Fiber Master Steel Wire Bind', reference_source: 'MHA Ch. 293' },
  { slug: 'edgeshot', name: 'Edgeshot (Shinya Kamihara)', anime_series_id: 'mha', classification: 'No. 4 Pro Hero', attack: 88, defense: 85, speed: 97, intelligence: 92, special_ability: 92, special_ability_name: 'Foldabody Thousand-Sheet Pierce', reference_source: 'MHA Ch. 364' },
  { slug: 'mirko', name: 'Mirko (Rumi Usagiyama)', anime_series_id: 'mha', classification: 'No. 5 Pro Hero', attack: 93, defense: 89, speed: 95, intelligence: 84, special_ability: 90, special_ability_name: 'Luna Tijeras Decapitation Kick', reference_source: 'MHA Ch. 268' },
  { slug: 'crust', name: 'Crust', anime_series_id: 'mha', classification: 'No. 6 Pro Hero', attack: 88, defense: 96, speed: 82, intelligence: 84, special_ability: 88, special_ability_name: 'Shield Arm Maximum Defense', reference_source: 'MHA Ch. 272' },
  { slug: 'kamui-woods', name: 'Kamui Woods (Shinji Nishiya)', anime_series_id: 'mha', classification: 'No. 7 Pro Hero', attack: 84, defense: 82, speed: 88, intelligence: 84, special_ability: 87, special_ability_name: 'Lacquered Chain Prison', reference_source: 'MHA Ch. 87' },
  { slug: 'wash', name: 'Wash (Susugu Mitarai)', anime_series_id: 'mha', classification: 'No. 8 Pro Hero', attack: 80, defense: 86, speed: 82, intelligence: 82, special_ability: 86, special_ability_name: 'Clean Bubble Disinfect Cyclone', reference_source: 'MHA Ch. 272' },
  { slug: 'ryukyu', name: 'Ryukyu (Ryuko Tatsuma)', anime_series_id: 'mha', classification: 'No. 10 Pro Hero', attack: 91, defense: 92, speed: 84, intelligence: 86, special_ability: 90, special_ability_name: 'Dragon Form Cataclysmic Tail', reference_source: 'MHA Ch. 275' },
  { slug: 'star-and-stripe', name: 'Star and Stripe (Cathleen Bate)', anime_series_id: 'mha', classification: 'No. 1 USA Hero', attack: 98, defense: 95, speed: 93, intelligence: 92, special_ability: 99, special_ability_name: 'New Order: Reality Rewrite', reference_source: 'MHA Ch. 331' },
  { slug: 'fat-gum', name: 'Fat Gum (Taishiro Toyomitsu)', anime_series_id: 'mha', classification: 'BMI Hero', attack: 90, defense: 98, speed: 74, intelligence: 84, special_ability: 91, special_ability_name: 'Fat Absorption Spear Counter', reference_source: 'MHA Ch. 143' },
  { slug: 'sir-nighteye', name: 'Sir Nighteye (Mirai Sasaki)', anime_series_id: 'mha', classification: 'Pro Hero / Agency Leader', attack: 78, defense: 75, speed: 86, intelligence: 98, special_ability: 94, special_ability_name: 'Foresight Destiny Perception', reference_source: 'MHA Ch. 161' },
  { slug: 'gang-orca', name: 'Gang Orca (Kugo Sakamata)', anime_series_id: 'mha', classification: 'Top Pro Hero', attack: 88, defense: 90, speed: 82, intelligence: 85, special_ability: 88, special_ability_name: 'Hypersonic Paralysis Wave', reference_source: 'MHA Ch. 113' },
  { slug: 'mt-lady', name: 'Mt. Lady (Yu Takeyama)', anime_series_id: 'mha', classification: 'Giant Pro Hero', attack: 90, defense: 88, speed: 78, intelligence: 78, special_ability: 85, special_ability_name: 'Canyon Cannon Giant Kick', reference_source: 'MHA Ch. 278' },
  { slug: 'selkie', name: 'Selkie', anime_series_id: 'mha', classification: 'Sea Rescue Pro Hero', attack: 82, defense: 84, speed: 88, intelligence: 84, special_ability: 80, special_ability_name: 'Sonar Echonavigation Tackle', reference_source: 'MHA Ch. 57' },
  { slug: 'rock-lock', name: 'Rock Lock (Ken Takagi)', anime_series_id: 'mha', classification: 'Pro Hero', attack: 80, defense: 82, speed: 80, intelligence: 86, special_ability: 87, special_ability_name: 'Lock Down Position Freeze', reference_source: 'MHA Ch. 154' },
  { slug: 'inasa-yoarashi', name: 'Inasa Yoarashi (Gale Force)', anime_series_id: 'mha', classification: 'Shiketsu High 1st Year', attack: 90, defense: 85, speed: 91, intelligence: 84, special_ability: 92, special_ability_name: 'Gale Whirlwind Tempest', reference_source: 'MHA Ch. 107' },
  { slug: 'camie-utsushimi', name: 'Camie Utsushimi (Maboromicamie)', anime_series_id: 'mha', classification: 'Shiketsu High 2nd Year', attack: 72, defense: 74, speed: 80, intelligence: 80, special_ability: 90, special_ability_name: 'Glamour Mirage Illusion', reference_source: 'MHA Ch. 165' },
  { slug: 'seiji-shishikura', name: 'Seiji Shishikura (Sisicross)', anime_series_id: 'mha', classification: 'Shiketsu High 2nd Year', attack: 84, defense: 82, speed: 80, intelligence: 88, special_ability: 90, special_ability_name: 'Meatball Body Transmutation', reference_source: 'MHA Ch. 106' },
  { slug: 'nagamasa-mora', name: 'Nagamasa Mora (Chewyee)', anime_series_id: 'mha', classification: 'Shiketsu High 2nd Year', attack: 82, defense: 85, speed: 78, intelligence: 84, special_ability: 85, special_ability_name: 'Extend-O-Hair Restraint', reference_source: 'MHA Ch. 107' },
  { slug: 'hitoshi-shinso', name: 'Hitoshi Shinso', anime_series_id: 'mha', classification: 'UA General Studies / Hero Course', attack: 76, defense: 74, speed: 80, intelligence: 91, special_ability: 93, special_ability_name: 'Brainwashing Command Vocal Cord', reference_source: 'MHA Ch. 195' },
  { slug: 'mei-hatsume', name: 'Mei Hatsume', anime_series_id: 'mha', classification: 'UA Support Course', attack: 62, defense: 68, speed: 74, intelligence: 97, special_ability: 86, special_ability_name: 'Super Support Inventions', reference_source: 'MHA Ch. 340' },
  { slug: 'mandalay', name: 'Mandalay (Shino Sosaki)', anime_series_id: 'mha', classification: 'Wild, Wild Pussycats', attack: 76, defense: 78, speed: 80, intelligence: 88, special_ability: 84, special_ability_name: 'Telepathic Mind Link', reference_source: 'MHA Ch. 73' },
  { slug: 'pixie-bob', name: 'Pixie-bob (Ryuko Tsuchikawa)', anime_series_id: 'mha', classification: 'Wild, Wild Pussycats', attack: 84, defense: 82, speed: 80, intelligence: 82, special_ability: 88, special_ability_name: 'Earth Flow Beast Creation', reference_source: 'MHA Ch. 71' },
  { slug: 'tiger', name: 'Tiger (Yawara Chatora)', anime_series_id: 'mha', classification: 'Wild, Wild Pussycats', attack: 88, defense: 88, speed: 84, intelligence: 80, special_ability: 84, special_ability_name: 'Pliant Muscle Body Smash', reference_source: 'MHA Ch. 75' },
  { slug: 'dabi', name: 'Dabi (Toya Todoroki)', anime_series_id: 'mha', classification: 'Vanguard Action Squad', attack: 94, defense: 76, speed: 85, intelligence: 84, special_ability: 95, special_ability_name: 'Flashfire Fist: Phosphorus', reference_source: 'MHA Ch. 350' },
  { slug: 'himiko-toga', name: 'Himiko Toga', anime_series_id: 'mha', classification: 'Vanguard Action Squad', attack: 84, defense: 78, speed: 92, intelligence: 86, special_ability: 94, special_ability_name: 'Sad Man\'s Death Parade Transmutation', reference_source: 'MHA Ch. 375' },
  { slug: 'twice', name: 'Twice (Jin Bubaigawara)', anime_series_id: 'mha', classification: 'Vanguard Action Squad', attack: 86, defense: 80, speed: 84, intelligence: 82, special_ability: 97, special_ability_name: 'Sad Man\'s Parade Infinite Clones', reference_source: 'MHA Ch. 230' },
  { slug: 'spinner', name: 'Spinner (Shuichi Iguchi)', anime_series_id: 'mha', classification: 'Vanguard Action Squad', attack: 86, defense: 88, speed: 80, intelligence: 76, special_ability: 84, special_ability_name: 'Scale Mail Giant Blade Thrash', reference_source: 'MHA Ch. 370' },
  { slug: 'mr-compress', name: 'Mr. Compress (Atsuhiro Sako)', anime_series_id: 'mha', classification: 'Vanguard Action Squad', attack: 80, defense: 76, speed: 86, intelligence: 90, special_ability: 92, special_ability_name: 'Marble Compression Escape', reference_source: 'MHA Ch. 294' },
  { slug: 'kurogiri', name: 'Kurogiri (Oboro Shirakumo)', anime_series_id: 'mha', classification: 'League of Villains Vanguard', attack: 72, defense: 84, speed: 92, intelligence: 88, special_ability: 96, special_ability_name: 'Warp Gate Portal Relocation', reference_source: 'MHA Ch. 373' },
  { slug: 'gigantomachia', name: 'Gigantomachia', anime_series_id: 'mha', classification: 'All For One Bodyguard Titan', attack: 98, defense: 99, speed: 86, intelligence: 60, special_ability: 94, special_ability_name: 'Seven Quirks Rampage Calamity', reference_source: 'MHA Ch. 278' },
  { slug: 'overhaul', name: 'Overhaul (Kai Chisaki)', anime_series_id: 'mha', classification: 'Yakuza Head', attack: 94, defense: 88, speed: 84, intelligence: 93, special_ability: 96, special_ability_name: 'Matter Deconstruction & Reconstruction', reference_source: 'MHA Ch. 158' },
  { slug: 'muscular', name: 'Muscular (Goto Imasuji)', anime_series_id: 'mha', classification: 'Vanguard Action Squad', attack: 95, defense: 94, speed: 84, intelligence: 68, special_ability: 89, special_ability_name: 'Muscle Augmentation Kinetic Crush', reference_source: 'MHA Ch. 76' },
  { slug: 'stain', name: 'Hero Killer Stain (Chizome Akaguro)', anime_series_id: 'mha', classification: 'Vigilante / Villain', attack: 90, defense: 82, speed: 94, intelligence: 92, special_ability: 93, special_ability_name: 'Bloodcurdle Complete Paralysis', reference_source: 'MHA Ch. 53' },
  { slug: 're-destro', name: 'Re-Destro (Rikiya Yotsubashi)', anime_series_id: 'mha', classification: 'Meta Liberation Supreme Leader', attack: 95, defense: 93, speed: 85, intelligence: 91, special_ability: 94, special_ability_name: 'Stress 100% Claustrophobia', reference_source: 'MHA Ch. 238' },
  { slug: 'geten', name: 'Geten (Iceman)', anime_series_id: 'mha', classification: 'Meta Liberation Lieutenant', attack: 90, defense: 86, speed: 86, intelligence: 84, special_ability: 92, special_ability_name: 'Ice Ply Manipulation Avalanche', reference_source: 'MHA Ch. 230' },
  { slug: 'skeptic', name: 'Skeptic (Tomoyasu Chikazoku)', anime_series_id: 'mha', classification: 'Meta Liberation Lieutenant', attack: 74, defense: 72, speed: 76, intelligence: 95, special_ability: 86, special_ability_name: 'Anthropomorph Puppet Code', reference_source: 'MHA Ch. 231' },
  { slug: 'trumpet', name: 'Trumpet (Koku Hanabata)', anime_series_id: 'mha', classification: 'Meta Liberation Lieutenant', attack: 72, defense: 74, speed: 74, intelligence: 92, special_ability: 88, special_ability_name: 'Incitement Fanatic Stat Buff', reference_source: 'MHA Ch. 232' },
  { slug: 'lady-nagant', name: 'Lady Nagant (Kaina Tsutsumi)', anime_series_id: 'mha', classification: 'Former Pro Hero / Rogue Assassin', attack: 93, defense: 82, speed: 90, intelligence: 92, special_ability: 94, special_ability_name: 'Rifle Arm Air Walk Sniping', reference_source: 'MHA Ch. 314' },
  { slug: 'gentle-criminal', name: 'Gentle Criminal (Danjuro Tobita)', anime_series_id: 'mha', classification: 'Rogue Villain', attack: 84, defense: 88, speed: 88, intelligence: 85, special_ability: 90, special_ability_name: 'Elasticity Bouncy Trampoline Shield', reference_source: 'MHA Ch. 378' },
  { slug: 'la-brava', name: 'La Brava (Manami Aiba)', anime_series_id: 'mha', classification: 'Gentle Criminal Partner', attack: 50, defense: 55, speed: 65, intelligence: 94, special_ability: 95, special_ability_name: 'Lover Mode Supercharged Power Boost', reference_source: 'MHA Ch. 180' },
  { slug: 'high-end-hood', name: 'Hood (High-End Nomu)', anime_series_id: 'mha', classification: 'Bioengineered Super Nomu', attack: 94, defense: 95, speed: 92, intelligence: 78, special_ability: 93, special_ability_name: 'Regeneration & Muscle Expansion Blast', reference_source: 'MHA Ch. 187' },
  { slug: 'usj-nomu', name: 'USJ Nomu', anime_series_id: 'mha', classification: 'Anti-Symbol of Peace Nomu', attack: 95, defense: 96, speed: 90, intelligence: 50, special_ability: 92, special_ability_name: 'Shock Absorption & Super Regeneration', reference_source: 'MHA Ch. 18' },
  { slug: 'kendo-rappa', name: 'Kendo Rappa', anime_series_id: 'mha', classification: 'Eight Bullets (Shie Hassaikai)', attack: 92, defense: 86, speed: 88, intelligence: 72, special_ability: 86, special_ability_name: 'Strongarm Gatling Bullet Punches', reference_source: 'MHA Ch. 143' },
  { slug: 'chronostasis', name: 'Chronostasis (Hari Kurono)', anime_series_id: 'mha', classification: 'Eight Bullets Assistant', attack: 80, defense: 78, speed: 80, intelligence: 88, special_ability: 91, special_ability_name: 'Chronostasis Hair Needle Slowdown', reference_source: 'MHA Ch. 157' },
  { slug: 'mimic', name: 'Mimic (Joi Irinaka)', anime_series_id: 'mha', classification: 'Eight Bullets General Manager', attack: 84, defense: 90, speed: 76, intelligence: 84, special_ability: 89, special_ability_name: 'Mimicry Underground Labyrinth', reference_source: 'MHA Ch. 147' },
  { slug: 'shin-nemoto', name: 'Shin Nemoto', anime_series_id: 'mha', classification: 'Eight Bullets', attack: 72, defense: 74, speed: 75, intelligence: 90, special_ability: 88, special_ability_name: 'Confession Forced Truth', reference_source: 'MHA Ch. 150' },
  { slug: 'deoro-katsukame', name: 'Rikiya Katsukame', anime_series_id: 'mha', classification: 'Eight Bullets', attack: 88, defense: 88, speed: 75, intelligence: 70, special_ability: 84, special_ability_name: 'Vitality Steal Giant Augment', reference_source: 'MHA Ch. 132' },
  { slug: 'moonfish', name: 'Moonfish', anime_series_id: 'mha', classification: 'Vanguard Action Squad', attack: 88, defense: 80, speed: 84, intelligence: 74, special_ability: 88, special_ability_name: 'Blade-Tooth Iron Piercing Trap', reference_source: 'MHA Ch. 78' },
  { slug: 'mustard', name: 'Mustard', anime_series_id: 'mha', classification: 'Vanguard Action Squad', attack: 76, defense: 70, speed: 75, intelligence: 84, special_ability: 88, special_ability_name: 'Lethal Sleep Gas Zone', reference_source: 'MHA Ch. 79' },
  { slug: 'magne', name: 'Magne (Kenji Hikiishi)', anime_series_id: 'mha', classification: 'Vanguard Action Squad', attack: 82, defense: 80, speed: 78, intelligence: 78, special_ability: 85, special_ability_name: 'Magnetism Polarity Attraction', reference_source: 'MHA Ch. 77' },
  { slug: 'nine', name: 'Nine', anime_series_id: 'mha', classification: 'Movie Villain Leader', attack: 96, defense: 93, speed: 92, intelligence: 89, special_ability: 97, special_ability_name: 'Nine Quirks Thunder Hurricane', reference_source: 'MHA Heroes Rising' },
  { slug: 'wolfram', name: 'Wolfram', anime_series_id: 'mha', classification: 'Movie Villain Leader', attack: 91, defense: 92, speed: 82, intelligence: 84, special_ability: 92, special_ability_name: 'Metal Manipulation Giant Armor', reference_source: 'MHA Two Heroes' },
  { slug: 'flect-turn', name: 'Flect Turn', anime_series_id: 'mha', classification: 'Humarise Leader', attack: 92, defense: 97, speed: 84, intelligence: 90, special_ability: 95, special_ability_name: 'Reflect Kinetic Rebound Barrier', reference_source: 'MHA World Heroes Mission' },
  { slug: 'roddy-soul', name: 'Roddy Soul', anime_series_id: 'mha', classification: 'Otheon Ally', attack: 65, defense: 68, speed: 82, intelligence: 88, special_ability: 78, special_ability_name: 'Pino Soul Connection Agility', reference_source: 'MHA World Heroes Mission' },
  { slug: 'eri', name: 'Eri', anime_series_id: 'mha', classification: 'Quirk Inheritor', attack: 30, defense: 45, speed: 50, intelligence: 65, special_ability: 99, special_ability_name: 'Rewind Reality Restoration', reference_source: 'MHA Ch. 156' },
  { slug: 'satoru-gojo', name: 'Satoru Gojo', anime_series_id: 'jjk', classification: 'Special Grade Sorcerer (The Strongest)', attack: 99, defense: 100, speed: 98, intelligence: 97, special_ability: 100, special_ability_name: 'Hollow Technique: Purple (200%)', reference_source: 'JJK Ch. 223' },
  { slug: 'ryomen-sukuna', name: 'Ryomen Sukuna (King of Curses)', anime_series_id: 'jjk', classification: 'King of Curses (Heian Era Form)', attack: 100, defense: 98, speed: 97, intelligence: 98, special_ability: 100, special_ability_name: 'World Cutting Slash (Dismantle)', reference_source: 'JJK Ch. 236' },
  { slug: 'yuta-okkotsu', name: 'Yuta Okkotsu', anime_series_id: 'jjk', classification: 'Special Grade Sorcerer', attack: 95, defense: 93, speed: 94, intelligence: 92, special_ability: 97, special_ability_name: 'Domain Expansion: Authentic Mutual Love', reference_source: 'JJK Ch. 249' },
  { slug: 'suguru-geto', name: 'Suguru Geto (Kenjaku)', anime_series_id: 'jjk', classification: 'Special Grade Curse Manipulator', attack: 93, defense: 91, speed: 90, intelligence: 98, special_ability: 97, special_ability_name: 'Maximum: Uzumaki & Cursed Spirits', reference_source: 'JJK Ch. 134' },
  { slug: 'yuki-tsukumo', name: 'Yuki Tsukumo', anime_series_id: 'jjk', classification: 'Special Grade Sorcerer', attack: 96, defense: 92, speed: 93, intelligence: 95, special_ability: 98, special_ability_name: 'Star Rage: Virtual Mass Black Hole', reference_source: 'JJK Ch. 207' },
  { slug: 'toji-fushiguro', name: 'Toji Fushiguro (Sorcerer Killer)', anime_series_id: 'jjk', classification: 'Heavenly Restriction Combatant', attack: 96, defense: 90, speed: 98, intelligence: 95, special_ability: 92, special_ability_name: 'Inverted Spear of Heaven Nullification', reference_source: 'JJK Ch. 71' },
  { slug: 'kinji-hakari', name: 'Kinji Hakari', anime_series_id: 'jjk', classification: 'Tokyo Jujutsu High 3rd Year', attack: 92, defense: 99, speed: 91, intelligence: 87, special_ability: 98, special_ability_name: 'Idle Death Gamble (Jackpot Immortality)', reference_source: 'JJK Ch. 187' },
  { slug: 'hajime-kashimo', name: 'Hajime Kashimo (God of Lightning)', anime_series_id: 'jjk', classification: 'Ancient Sorcerer', attack: 96, defense: 91, speed: 97, intelligence: 92, special_ability: 97, special_ability_name: 'Mythical Amber Beast Lightning Discharge', reference_source: 'JJK Ch. 237' },
  { slug: 'hiromi-higuruma', name: 'Hiromi Higuruma', anime_series_id: 'jjk', classification: 'Awakened Sorcerer / Defense Attorney', attack: 91, defense: 88, speed: 89, intelligence: 98, special_ability: 96, special_ability_name: 'Deadly Sentencing: Executioner\'s Sword', reference_source: 'JJK Ch. 245' },
  { slug: 'yuji-itadori', name: 'Yuji Itadori', anime_series_id: 'jjk', classification: 'Jujutsu High Student (Soul Perception)', attack: 94, defense: 94, speed: 92, intelligence: 85, special_ability: 94, special_ability_name: 'Divergent Soul Dismantle & Black Flash Chain', reference_source: 'JJK Ch. 257' },
  { slug: 'megumi-fushiguro', name: 'Megumi Fushiguro', anime_series_id: 'jjk', classification: 'Ten Shadows Inheritor', attack: 89, defense: 86, speed: 87, intelligence: 93, special_ability: 96, special_ability_name: 'Eight-Handled Sword Divergent Sila Mahoraga', reference_source: 'JJK Ch. 117' },
  { slug: 'kento-nanami', name: 'Kento Nanami', anime_series_id: 'jjk', classification: 'Grade 1 Sorcerer', attack: 88, defense: 86, speed: 85, intelligence: 92, special_ability: 89, special_ability_name: 'Ratio Technique: Collapse 7:3', reference_source: 'JJK Ch. 20' },
  { slug: 'aoi-todo', name: 'Aoi Todo', anime_series_id: 'jjk', classification: 'Grade 1 Sorcerer', attack: 90, defense: 88, speed: 91, intelligence: 96, special_ability: 93, special_ability_name: 'Boogie Woogie Vibraslap Swap', reference_source: 'JJK Ch. 260' },
  { slug: 'maki-zenin', name: 'Maki Zen\'in (Awakened Demon)', anime_series_id: 'jjk', classification: 'Heavenly Restriction Warrior', attack: 95, defense: 92, speed: 96, intelligence: 89, special_ability: 92, special_ability_name: 'Split Soul Katana Decapitation', reference_source: 'JJK Ch. 198' },
  { slug: 'naobito-zenin', name: 'Naobito Zen\'in (26th Clan Head)', anime_series_id: 'jjk', classification: 'Special Grade 1 Sorcerer', attack: 89, defense: 85, speed: 97, intelligence: 91, special_ability: 90, special_ability_name: 'Projection Sorcery 24 FPS Sprint', reference_source: 'JJK Ch. 106' },
  { slug: 'mahito', name: 'Mahito (True Form of Killing)', anime_series_id: 'jjk', classification: 'Special Grade Cursed Spirit', attack: 92, defense: 95, speed: 90, intelligence: 91, special_ability: 96, special_ability_name: 'Idle Transfiguration & Self-Embodiment of Perfection', reference_source: 'JJK Ch. 129' },
  { slug: 'jogo', name: 'Jogo', anime_series_id: 'jjk', classification: 'Disaster Curse (Fire/Earth)', attack: 94, defense: 80, speed: 92, intelligence: 86, special_ability: 95, special_ability_name: 'Maximum: Meteor & Coffin of the Iron Mountain', reference_source: 'JJK Ch. 115' },
  { slug: 'hanami', name: 'Hanami', anime_series_id: 'jjk', classification: 'Disaster Curse (Forest/Nature)', attack: 89, defense: 96, speed: 88, intelligence: 86, special_ability: 91, special_ability_name: 'Ceremonial Sea of Light & Roots', reference_source: 'JJK Ch. 48' },
  { slug: 'dagon', name: 'Dagon (Awakened)', anime_series_id: 'jjk', classification: 'Disaster Curse (Tide/Ocean)', attack: 88, defense: 92, speed: 85, intelligence: 84, special_ability: 92, special_ability_name: 'Horizon of the Captivating Skandha: Death Swarm', reference_source: 'JJK Ch. 107' },
  { slug: 'choso', name: 'Choso (Blood Manipulation)', anime_series_id: 'jjk', classification: 'Death Painting Womb No. 1', attack: 91, defense: 88, speed: 89, intelligence: 88, special_ability: 93, special_ability_name: 'Supernova Blood Piercing Meteor', reference_source: 'JJK Ch. 204' },
  { slug: 'eso', name: 'Eso', anime_series_id: 'jjk', classification: 'Death Painting Womb No. 2', attack: 82, defense: 80, speed: 83, intelligence: 82, special_ability: 86, special_ability_name: 'Decay Technique: Wing King Corrosion', reference_source: 'JJK Ch. 60' },
  { slug: 'kechizu', name: 'Kechizu', anime_series_id: 'jjk', classification: 'Death Painting Womb No. 3', attack: 78, defense: 78, speed: 80, intelligence: 74, special_ability: 83, special_ability_name: 'Decay Acid Blood Spit', reference_source: 'JJK Ch. 60' },
  { slug: 'smallpox-deity', name: 'Smallpox Deity', anime_series_id: 'jjk', classification: 'Special Grade Disease Curse', attack: 86, defense: 88, speed: 80, intelligence: 78, special_ability: 90, special_ability_name: 'Graveyard Domain: Coffin Tomb Countdown', reference_source: 'JJK Ch. 101' },
  { slug: 'finger-bearer', name: 'Special Grade Finger Bearer', anime_series_id: 'jjk', classification: 'Sukuna Finger Incarnation', attack: 88, defense: 84, speed: 88, intelligence: 65, special_ability: 89, special_ability_name: 'Raw Cursed Energy Hyperbeam Blast', reference_source: 'JJK Ch. 8' },
  { slug: 'kurourushi', name: 'Kurourushi (Cockroach Curse)', anime_series_id: 'jjk', classification: 'Special Grade Parthenogenetic Curse', attack: 88, defense: 86, speed: 88, intelligence: 76, special_ability: 91, special_ability_name: 'Festering Life Blade Egg Swarm', reference_source: 'JJK Ch. 175' },
  { slug: 'tamamo-no-mae', name: 'Incarnated Tamamo-no-Mae', anime_series_id: 'jjk', classification: 'Special Grade Vengeful Cursed Spirit', attack: 90, defense: 88, speed: 88, intelligence: 84, special_ability: 92, special_ability_name: 'Vengeful Fox Fire Phantom Strike', reference_source: 'JJK Vol 0' },
  { slug: 'rika-orimoto', name: 'Rika (Queen of Curses)', anime_series_id: 'jjk', classification: 'Vengeful Cursed Spirit Apparition', attack: 96, defense: 94, speed: 92, intelligence: 75, special_ability: 98, special_ability_name: 'Pure Love Beam Annihilation', reference_source: 'JJK Vol 0' },
  { slug: 'ryu-ishigori', name: 'Ryu Ishigori', anime_series_id: 'jjk', classification: 'Highest Cursed Energy Output Combatant', attack: 95, defense: 92, speed: 88, intelligence: 88, special_ability: 94, special_ability_name: 'Granite Blast Maximum Discharge', reference_source: 'JJK Ch. 177' },
  { slug: 'takako-uro', name: 'Takako Uro', anime_series_id: 'jjk', classification: 'Toh Squad Captain', attack: 90, defense: 91, speed: 92, intelligence: 90, special_ability: 93, special_ability_name: 'Thin Ice Breaker Sky Shatter', reference_source: 'JJK Ch. 178' },
  { slug: 'yorozu', name: 'Yorozu', anime_series_id: 'jjk', classification: 'Heian Era Construction Master', attack: 94, defense: 92, speed: 92, intelligence: 91, special_ability: 97, special_ability_name: 'True Sphere Infinite Pressure & Bug Armor', reference_source: 'JJK Ch. 218' },
  { slug: 'angel-hana', name: 'Angel (Hana Kurusu)', anime_series_id: 'jjk', classification: 'Ancient Sorcerer / Vessel', attack: 88, defense: 85, speed: 90, intelligence: 94, special_ability: 98, special_ability_name: 'Jacob\'s Ladder Cursed Technique Extinction', reference_source: 'JJK Ch. 213' },
  { slug: 'fumihiko-takaba', name: 'Fumihiko Takaba', anime_series_id: 'jjk', classification: 'Awakened Sorcerer (Comedian)', attack: 86, defense: 98, speed: 88, intelligence: 80, special_ability: 99, special_ability_name: 'Comedian: Reality Comedy Rewrite', reference_source: 'JJK Ch. 242' },
  { slug: 'reggie-star', name: 'Reggie Star', anime_series_id: 'jjk', classification: 'Ancient Reincarnated Sorcerer', attack: 86, defense: 84, speed: 86, intelligence: 92, special_ability: 88, special_ability_name: 'Contract Reproduction Tactical Drops', reference_source: 'JJK Ch. 169' },
  { slug: 'iori-hazenoki', name: 'Iori Hazenoki', anime_series_id: 'jjk', classification: 'Ancient Sorcerer', attack: 87, defense: 85, speed: 85, intelligence: 85, special_ability: 88, special_ability_name: 'Flesh Explosion Explosive Detonation', reference_source: 'JJK Ch. 168' },
  { slug: 'charles-bernard', name: 'Charles Bernard', anime_series_id: 'jjk', classification: 'Awakened Manga Sorcerer', attack: 80, defense: 78, speed: 80, intelligence: 86, special_ability: 86, special_ability_name: 'G-Warstaff Future Sight Ink', reference_source: 'JJK Ch. 183' },
  { slug: 'dhruv-lakdawalla', name: 'Dhruv Lakdawalla', anime_series_id: 'jjk', classification: 'Second Reincarnated Sorcerer', attack: 88, defense: 86, speed: 84, intelligence: 90, special_ability: 91, special_ability_name: 'Gigantic Shikigami Orbit Domain', reference_source: 'JJK Ch. 173' },
  { slug: 'daido-hagane', name: 'Hagane Daido (Swordsman Incarnate)', anime_series_id: 'jjk', classification: 'Non-Sorcerer Master Swordsman', attack: 93, defense: 85, speed: 94, intelligence: 86, special_ability: 88, special_ability_name: 'Sword Perception Incorporeal Cleave', reference_source: 'JJK Ch. 196' },
  { slug: 'rokujushi-miyo', name: 'Rokujushi Miyo (Sumo Fanatic)', anime_series_id: 'jjk', classification: 'Awakened Sorcerer', attack: 88, defense: 90, speed: 88, intelligence: 80, special_ability: 89, special_ability_name: 'Simple Domain Sumo Hyperspace Bout', reference_source: 'JJK Ch. 197' },
  { slug: 'uraume', name: 'Uraume (Frozen Star)', anime_series_id: 'jjk', classification: 'Sukuna\'s Chef / Ancient Sorcerer', attack: 93, defense: 89, speed: 90, intelligence: 93, special_ability: 95, special_ability_name: 'Ice Formation: Frost Calm Glacier', reference_source: 'JJK Ch. 215' },
  { slug: 'naoya-zenin-human', name: 'Naoya Zen\'in', anime_series_id: 'jjk', classification: 'Hei Squad Captain', attack: 88, defense: 84, speed: 96, intelligence: 89, special_ability: 89, special_ability_name: 'Projection Sorcery Subsonic Pierce', reference_source: 'JJK Ch. 151' },
  { slug: 'naoya-zenin-curse', name: 'Naoya Zen\'in (Vengeful Cursed Womb)', anime_series_id: 'jjk', classification: 'Vengeful Cursed Spirit Mach 3', attack: 94, defense: 92, speed: 100, intelligence: 85, special_ability: 96, special_ability_name: 'Time Cell Moon Palace Mach 3 Ram', reference_source: 'JJK Ch. 197' },
  { slug: 'kirara-hoshi', name: 'Kirara Hoshi', anime_series_id: 'jjk', classification: 'Tokyo Jujutsu High 3rd Year', attack: 78, defense: 82, speed: 85, intelligence: 92, special_ability: 91, special_ability_name: 'Love Rendezvous Southern Cross Repulsion', reference_source: 'JJK Ch. 156' },
  { slug: 'noritoshi-kamo', name: 'Noritoshi Kamo', anime_series_id: 'jjk', classification: 'Kyoto 3rd Year / Blood Inheritor', attack: 86, defense: 84, speed: 88, intelligence: 90, special_ability: 89, special_ability_name: 'Blood Manipulation: Crimson Binding', reference_source: 'JJK Ch. 44' },
  { slug: 'kokun-mechamaru', name: 'Ultimate Mechamaru (Kokichi Muta)', anime_series_id: 'jjk', classification: 'Heavenly Restriction Puppeteer', attack: 92, defense: 90, speed: 86, intelligence: 94, special_ability: 94, special_ability_name: 'Mode: Albatross Ultra Cannon 5 Years', reference_source: 'JJK Ch. 81' },
  { slug: 'toge-inumaki', name: 'Toge Inumaki', anime_series_id: 'jjk', classification: 'Semi-Grade 1 Sorcerer', attack: 82, defense: 78, speed: 85, intelligence: 88, special_ability: 93, special_ability_name: 'Cursed Speech: "Plummet to Oblivion"', reference_source: 'JJK Ch. 43' },
  { slug: 'panda', name: 'Panda (Mutated Corpse)', anime_series_id: 'jjk', classification: 'Grade 2 Sorcerer', attack: 85, defense: 88, speed: 82, intelligence: 86, special_ability: 88, special_ability_name: 'Gorilla Mode: Unblockable Drumming Beat', reference_source: 'JJK Ch. 39' },
  { slug: 'nobara-kugisaki', name: 'Nobara Kugisaki', anime_series_id: 'jjk', classification: 'Grade 3 Sorcerer', attack: 85, defense: 78, speed: 82, intelligence: 88, special_ability: 92, special_ability_name: 'Straw Doll Technique: Resonance & Hairpin', reference_source: 'JJK Ch. 125' },
  { slug: 'mai-zenin', name: 'Mai Zen\'in', anime_series_id: 'jjk', classification: 'Grade 3 Sorcerer', attack: 78, defense: 72, speed: 78, intelligence: 82, special_ability: 84, special_ability_name: 'Construction: Cursed Lead Bullet Snipe', reference_source: 'JJK Ch. 42' },
  { slug: 'kasumi-miwa', name: 'Kasumi Miwa', anime_series_id: 'jjk', classification: 'Kyoto High Student', attack: 76, defense: 78, speed: 82, intelligence: 82, special_ability: 82, special_ability_name: 'New Shadow Style: Simple Domain Battou', reference_source: 'JJK Ch. 34' },
  { slug: 'momo-nishimiya', name: 'Momo Nishimiya', anime_series_id: 'jjk', classification: 'Kyoto High Student', attack: 74, defense: 74, speed: 88, intelligence: 84, special_ability: 80, special_ability_name: 'Tool Manipulation Wind Scythe Gust', reference_source: 'JJK Ch. 41' },
  { slug: 'arata-nitta', name: 'Arata Nitta', anime_series_id: 'jjk', classification: 'Kyoto High 1st Year', attack: 65, defense: 72, speed: 78, intelligence: 86, special_ability: 85, special_ability_name: 'Pain Halt Hemostasis Technique', reference_source: 'JJK Ch. 126' },
  { slug: 'atsuya-kusakabe', name: 'Atsuya Kusakabe', anime_series_id: 'jjk', classification: 'Grade 1 Sorcerer (New Shadow Master)', attack: 89, defense: 92, speed: 88, intelligence: 96, special_ability: 91, special_ability_name: 'Evening Moon Sword Draw Simple Domain', reference_source: 'JJK Ch. 254' },
  { slug: 'mei-mei', name: 'Mei Mei', anime_series_id: 'jjk', classification: 'Grade 1 Sorcerer', attack: 88, defense: 85, speed: 88, intelligence: 94, special_ability: 94, special_ability_name: 'Bird Strike Crow Kamikaze Suicide Dive', reference_source: 'JJK Ch. 102' },
  { slug: 'ui-ui', name: 'Ui Ui', anime_series_id: 'jjk', classification: 'Support Sorcerer', attack: 70, defense: 78, speed: 88, intelligence: 92, special_ability: 96, special_ability_name: 'Instant Teleportation & Soul Swap Route', reference_source: 'JJK Ch. 245' },
  { slug: 'masamichi-yaga', name: 'Masamichi Yaga', anime_series_id: 'jjk', classification: 'Tokyo Principal / Special Grade Creator', attack: 86, defense: 88, speed: 80, intelligence: 92, special_ability: 92, special_ability_name: 'Self-Sustaining Cursed Corpse Army', reference_source: 'JJK Ch. 147' },
  { slug: 'utahime-iori', name: 'Utahime Iori', anime_series_id: 'jjk', classification: 'Semi-Grade 1 Sorcerer', attack: 72, defense: 75, speed: 78, intelligence: 90, special_ability: 96, special_ability_name: 'Solo Forbidden Area 120% Cursed Boost', reference_source: 'JJK Ch. 223' },
  { slug: 'shoko-ieiri', name: 'Shoko Ieiri', anime_series_id: 'jjk', classification: 'Jujutsu High Doctor', attack: 50, defense: 70, speed: 70, intelligence: 98, special_ability: 96, special_ability_name: 'Reverse Cursed Technique Flesh Healing', reference_source: 'JJK Ch. 12' },
  { slug: 'miguel-orounde', name: 'Miguel O\'Rourke', anime_series_id: 'jjk', classification: 'African Curse User', attack: 91, defense: 92, speed: 94, intelligence: 88, special_ability: 90, special_ability_name: 'Hakuna Laana Rhythmic Body Weave', reference_source: 'JJK Ch. 255' },
  { slug: 'larue', name: 'Larue', anime_series_id: 'jjk', classification: 'Geto Family Ally', attack: 84, defense: 86, speed: 84, intelligence: 86, special_ability: 91, special_ability_name: 'Heart Catch Soul Stare Snatch', reference_source: 'JJK Ch. 256' },
  { slug: 'ogi-zenin', name: 'Ogi Zen\'in', anime_series_id: 'jjk', classification: 'Special Grade 1 Sorcerer', attack: 87, defense: 82, speed: 86, intelligence: 84, special_ability: 88, special_ability_name: 'Blazing Courage Katana Ignition', reference_source: 'JJK Ch. 149' },
  { slug: 'jinichi-zenin', name: 'Jinichi Zen\'in', anime_series_id: 'jjk', classification: 'Special Grade 1 Sorcerer', attack: 88, defense: 86, speed: 82, intelligence: 80, special_ability: 87, special_ability_name: 'Giant Missile Fists Rain', reference_source: 'JJK Ch. 150' },
  { slug: 'choojuro-zenin', name: 'Choojuro Zen\'in', anime_series_id: 'jjk', classification: 'Zen\'in Kukuru Unit Member', attack: 82, defense: 82, speed: 80, intelligence: 78, special_ability: 83, special_ability_name: 'Earthen Hand Grip Surge', reference_source: 'JJK Ch. 150' },
  { slug: 'nobuaki-zenin', name: 'Nobuaki Zen\'in', anime_series_id: 'jjk', classification: 'Zen\'in Kukuru Unit Member', attack: 80, defense: 80, speed: 80, intelligence: 78, special_ability: 82, special_ability_name: 'Blade Thrash Cleave', reference_source: 'JJK Ch. 150' },
  { slug: 'haruta-shigemo', name: 'Haruta Shigemo', anime_series_id: 'jjk', classification: 'Curse User', attack: 78, defense: 76, speed: 86, intelligence: 75, special_ability: 89, special_ability_name: 'Miracles: Fatal Injury Erasure', reference_source: 'JJK Ch. 118' },
  { slug: 'jiro-awasaka', name: 'Jiro Awasaka', anime_series_id: 'jjk', classification: 'Curse User', attack: 82, defense: 96, speed: 76, intelligence: 80, special_ability: 92, special_ability_name: 'Inverse Technique Impact Reversal', reference_source: 'JJK Ch. 97' },
  { slug: 'granny-ogami', name: 'Granny Ogami', anime_series_id: 'jjk', classification: 'Curse User Necromancer', attack: 65, defense: 70, speed: 70, intelligence: 92, special_ability: 95, special_ability_name: 'Seance Technique Body Possession Call', reference_source: 'JJK Ch. 98' },
  { slug: 'juzo-kumiya', name: 'Juzo Kumiya', anime_series_id: 'jjk', classification: 'Curse User Artisan', attack: 84, defense: 82, speed: 82, intelligence: 82, special_ability: 85, special_ability_name: 'Flesh Hanger Bone Cleaver', reference_source: 'JJK Ch. 52' },
  { slug: 'manami-suda', name: 'Manami Suda', anime_series_id: 'jjk', classification: 'Geto Family Commander', attack: 78, defense: 78, speed: 80, intelligence: 86, special_ability: 82, special_ability_name: 'Cursed Talisman Energy Barrier', reference_source: 'JJK Vol 0' },
  { slug: 'toshihisa-negi', name: 'Toshihisa Negi', anime_series_id: 'jjk', classification: 'Geto Family Sorcerer', attack: 76, defense: 76, speed: 80, intelligence: 82, special_ability: 80, special_ability_name: 'Cursed Blade Dagger Thrust', reference_source: 'JJK Vol 0' },
  { slug: 'mimiko-hasaba', name: 'Mimiko Hasaba', anime_series_id: 'jjk', classification: 'Geto Family Sorcerer', attack: 72, defense: 70, speed: 78, intelligence: 80, special_ability: 85, special_ability_name: 'Doll Noose Hanging Strangling Curse', reference_source: 'JJK Ch. 111' },
  { slug: 'nanako-hasaba', name: 'Nanako Hasaba', anime_series_id: 'jjk', classification: 'Geto Family Sorcerer', attack: 72, defense: 70, speed: 78, intelligence: 80, special_ability: 85, special_ability_name: 'Smartphone Camera Spatial Freeze', reference_source: 'JJK Ch. 111' },
  { slug: 'master-tengen', name: 'Master Tengen', anime_series_id: 'jjk', classification: 'Immortal Barrier Deity', attack: 40, defense: 98, speed: 60, intelligence: 100, special_ability: 100, special_ability_name: 'All-Encompassing Jujutsu Barrier', reference_source: 'JJK Ch. 206' },
  { slug: 'riko-amanai', name: 'Riko Amanai', anime_series_id: 'jjk', classification: 'Star Plasma Vessel', attack: 45, defense: 50, speed: 65, intelligence: 78, special_ability: 70, special_ability_name: 'Star Plasma Vessel Reincarnation', reference_source: 'JJK Ch. 65' },
  { slug: 'misato-kuroi', name: 'Misato Kuroi', anime_series_id: 'jjk', classification: 'Vessel Guard Maid', attack: 74, defense: 72, speed: 78, intelligence: 80, special_ability: 72, special_ability_name: 'Martial Arts Halberd Flurry', reference_source: 'JJK Ch. 66' },
  { slug: 'grasshopper-curse', name: 'Grasshopper Curse', anime_series_id: 'jjk', classification: 'Semi-Grade 1 Cursed Spirit', attack: 82, defense: 80, speed: 84, intelligence: 68, special_ability: 80, special_ability_name: 'Four-Armed Insectile Chomp', reference_source: 'JJK Ch. 86' },
  { slug: 'ko-guy', name: 'Ko-Guy', anime_series_id: 'jjk', classification: 'Cursed Spirit', attack: 78, defense: 76, speed: 80, intelligence: 65, special_ability: 76, special_ability_name: 'Locust Spit Acid Cloud', reference_source: 'JJK Ch. 55' },
  { slug: 'kuchisake-onna', name: 'Kuchisake-onna', anime_series_id: 'jjk', classification: 'Imaginary Vengeful Curse', attack: 84, defense: 82, speed: 84, intelligence: 75, special_ability: 88, special_ability_name: 'Innate Domain Giant Scissors Cut', reference_source: 'JJK Ch. 73' },
  { slug: 'rainbow-dragon', name: 'Rainbow Dragon', anime_series_id: 'jjk', classification: 'Geto\'s Hardest Cursed Spirit', attack: 86, defense: 94, speed: 84, intelligence: 60, special_ability: 86, special_ability_name: 'Diamond Scale Colossal Ram', reference_source: 'JJK Ch. 73' },
  { slug: 'remi', name: 'Remi', anime_series_id: 'jjk', classification: 'Awakened Sorcerer', attack: 74, defense: 72, speed: 78, intelligence: 76, special_ability: 80, special_ability_name: 'Scorpion Hair Tail Whip Sting', reference_source: 'JJK Ch. 161' },
  { slug: 'rin-amai', name: 'Rin Amai', anime_series_id: 'jjk', classification: 'Awakened Sorcerer', attack: 68, defense: 70, speed: 72, intelligence: 84, special_ability: 82, special_ability_name: 'Sugar Extraction Energy Rush', reference_source: 'JJK Ch. 219' },
  { slug: 'yoriichi-tsugikuni', name: 'Yoriichi Tsugikuni', anime_series_id: 'ds', classification: 'First Sun Breathing Swordsman', attack: 100, defense: 96, speed: 100, intelligence: 95, special_ability: 100, special_ability_name: 'Sun Breathing: 13th Form Perpetual Dance', reference_source: 'DS Ch. 187' },
  { slug: 'gyomei-himejima', name: 'Gyomei Himejima (Stone Hashira)', anime_series_id: 'ds', classification: 'Stone Hashira', attack: 97, defense: 97, speed: 90, intelligence: 94, special_ability: 95, special_ability_name: 'Stone Breathing: Volcanic Rock Rapid Conquest', reference_source: 'DS Ch. 169' },
  { slug: 'sanemi-shinazugawa', name: 'Sanemi Shinazugawa (Wind Hashira)', anime_series_id: 'ds', classification: 'Wind Hashira', attack: 94, defense: 92, speed: 95, intelligence: 88, special_ability: 93, special_ability_name: 'Wind Breathing: Idaten Typhoon', reference_source: 'DS Ch. 166' },
  { slug: 'giyu-tomioka', name: 'Giyu Tomioka (Water Hashira)', anime_series_id: 'ds', classification: 'Water Hashira', attack: 92, defense: 96, speed: 93, intelligence: 91, special_ability: 94, special_ability_name: 'Water Breathing 11th Form: Dead Calm', reference_source: 'DS Ch. 42' },
  { slug: 'kyojuro-rengoku', name: 'Kyojuro Rengoku (Flame Hashira)', anime_series_id: 'ds', classification: 'Flame Hashira', attack: 95, defense: 90, speed: 94, intelligence: 90, special_ability: 94, special_ability_name: 'Flame Breathing 9th Form: Rengoku', reference_source: 'DS Ch. 64' },
  { slug: 'muichiro-tokito', name: 'Muichiro Tokito (Mist Hashira)', anime_series_id: 'ds', classification: 'Mist Hashira', attack: 93, defense: 86, speed: 97, intelligence: 93, special_ability: 94, special_ability_name: 'Mist Breathing 7th Form: Obscuring Clouds', reference_source: 'DS Ch. 120' },
  { slug: 'obanai-iguro', name: 'Obanai Iguro (Serpent Hashira)', anime_series_id: 'ds', classification: 'Serpent Hashira', attack: 92, defense: 88, speed: 95, intelligence: 93, special_ability: 94, special_ability_name: 'Serpent Breathing 5th Form: Slithering Serpent', reference_source: 'DS Ch. 189' },
  { slug: 'mitsuri-kanroji', name: 'Mitsuri Kanroji (Love Hashira)', anime_series_id: 'ds', classification: 'Love Hashira', attack: 93, defense: 89, speed: 93, intelligence: 84, special_ability: 92, special_ability_name: 'Love Breathing 6th Form: Catlegged Winds of Love', reference_source: 'DS Ch. 123' },
  { slug: 'tengen-uzui', name: 'Tengen Uzui (Sound Hashira)', anime_series_id: 'ds', classification: 'Sound Hashira', attack: 93, defense: 88, speed: 97, intelligence: 91, special_ability: 93, special_ability_name: 'Sound Breathing 5th Form: String Performance Score', reference_source: 'DS Ch. 90' },
  { slug: 'shinobu-kocho', name: 'Shinobu Kocho (Insect Hashira)', anime_series_id: 'ds', classification: 'Insect Hashira', attack: 86, defense: 80, speed: 98, intelligence: 97, special_ability: 95, special_ability_name: 'Insect Breathing: Dance of the Centipede Hundred-Legged Zigzag', reference_source: 'DS Ch. 142' },
  { slug: 'kanae-kocho', name: 'Kanae Kocho (Former Flower Hashira)', anime_series_id: 'ds', classification: 'Former Flower Hashira', attack: 88, defense: 84, speed: 93, intelligence: 91, special_ability: 90, special_ability_name: 'Flower Breathing 5th Form: Peonies of Futility', reference_source: 'DS Ch. 143' },
  { slug: 'shinjuro-rengoku', name: 'Shinjuro Rengoku (Former Flame Hashira)', anime_series_id: 'ds', classification: 'Former Flame Hashira', attack: 91, defense: 88, speed: 88, intelligence: 88, special_ability: 90, special_ability_name: 'Flame Breathing: Rising Scorching Sun', reference_source: 'DS Ch. 68' },
  { slug: 'jigoro-kuwajima', name: 'Jigoro Kuwajima (Former Roaring Hashira)', anime_series_id: 'ds', classification: 'Former Thunder Hashira', attack: 89, defense: 85, speed: 96, intelligence: 90, special_ability: 92, special_ability_name: 'Thunder Breathing 1st Form: Sixfold Godspeed', reference_source: 'DS Ch. 145' },
  { slug: 'sakonji-urokodaki', name: 'Sakonji Urokodaki (Former Water Hashira)', anime_series_id: 'ds', classification: 'Former Water Hashira', attack: 89, defense: 92, speed: 89, intelligence: 92, special_ability: 91, special_ability_name: 'Water Breathing 10th Form: Constant Flux', reference_source: 'DS Ch. 4' },
  { slug: 'tanjiro-kamado', name: 'Tanjiro Kamado (Sun Breathing & Mark)', anime_series_id: 'ds', classification: 'Demon Slayer Corps', attack: 93, defense: 90, speed: 93, intelligence: 92, special_ability: 96, special_ability_name: 'Hinokami Kagura: Sun Halo Dragon Dance', reference_source: 'DS Ch. 151' },
  { slug: 'zenitsu-agatsuma', name: 'Zenitsu Agatsuma', anime_series_id: 'ds', classification: 'Demon Slayer Corps', attack: 93, defense: 78, speed: 99, intelligence: 82, special_ability: 95, special_ability_name: 'Thunder Breathing 7th Form: Honoikazuchi no Kami', reference_source: 'DS Ch. 145' },
  { slug: 'inosuke-hashibira', name: 'Inosuke Hashibira', anime_series_id: 'ds', classification: 'Demon Slayer Corps', attack: 91, defense: 88, speed: 92, intelligence: 80, special_ability: 90, special_ability_name: 'Beast Breathing 8th Fang: Explosive Rush', reference_source: 'DS Ch. 159' },
  { slug: 'kanao-tsuyuri', name: 'Kanao Tsuyuri', anime_series_id: 'ds', classification: 'Tsuguko (Flower Breathing)', attack: 90, defense: 86, speed: 96, intelligence: 91, special_ability: 94, special_ability_name: 'Flower Breathing: Equinoctial Vermilion Eye', reference_source: 'DS Ch. 163' },
  { slug: 'genya-shinazugawa', name: 'Genya Shinazugawa', anime_series_id: 'ds', classification: 'Demon Slayer Corps (Demon Eater)', attack: 88, defense: 92, speed: 84, intelligence: 84, special_ability: 92, special_ability_name: 'Flesh Gun Blood Demon Art Wooden Roots', reference_source: 'DS Ch. 173' },
  { slug: 'nezuko-kamado', name: 'Nezuko Kamado (Awakened Demon Form)', anime_series_id: 'ds', classification: 'Demon Combatant', attack: 92, defense: 94, speed: 93, intelligence: 78, special_ability: 95, special_ability_name: 'Blood Demon Art: Exploding Blood Crimson Pyre', reference_source: 'DS Ch. 84' },
  { slug: 'sabito', name: 'Sabito', anime_series_id: 'ds', classification: 'Former Cultivator Student', attack: 86, defense: 84, speed: 89, intelligence: 86, special_ability: 88, special_ability_name: 'Water Breathing: Striking Tide Flow', reference_source: 'DS Ch. 4' },
  { slug: 'makomo', name: 'Makomo', anime_series_id: 'ds', classification: 'Former Cultivator Student', attack: 82, defense: 78, speed: 91, intelligence: 88, special_ability: 84, special_ability_name: 'Water Breathing: Water Wheel Drop', reference_source: 'DS Ch. 4' },
  { slug: 'murata', name: 'Murata', anime_series_id: 'ds', classification: 'Demon Slayer Corps Senior', attack: 74, defense: 75, speed: 76, intelligence: 80, special_ability: 78, special_ability_name: 'Water Breathing: Clean Slash', reference_source: 'DS Ch. 36' },
  { slug: 'ozaki', name: 'Ozaki', anime_series_id: 'ds', classification: 'Demon Slayer Corps', attack: 70, defense: 72, speed: 74, intelligence: 76, special_ability: 72, special_ability_name: 'Standard Demon Slayer Blade Thrust', reference_source: 'DS Ch. 34' },
  { slug: 'aoi-kanzaki', name: 'Aoi Kanzaki', anime_series_id: 'ds', classification: 'Butterfly Mansion Corps Nurse', attack: 68, defense: 72, speed: 76, intelligence: 88, special_ability: 78, special_ability_name: 'Medicinal Antidote & Blade Deflection', reference_source: 'DS Ch. 53' },
  { slug: 'hotaru-haganezuka', name: 'Hotaru Haganezuka', anime_series_id: 'ds', classification: 'Master Swordsmith', attack: 82, defense: 85, speed: 80, intelligence: 86, special_ability: 88, special_ability_name: 'Dual Cleaver Ferocious Sharpening Cleave', reference_source: 'DS Ch. 120' },
  { slug: 'kozo-kanamori', name: 'Kozo Kanamori', anime_series_id: 'ds', classification: 'Swordsmith', attack: 70, defense: 75, speed: 72, intelligence: 84, special_ability: 78, special_ability_name: 'Nichirin Steel Forging Strike', reference_source: 'DS Ch. 119' },
  { slug: 'kotetsu', name: 'Kotetsu', anime_series_id: 'ds', classification: 'Yoriichi Type Zero Maintainer', attack: 50, defense: 65, speed: 68, intelligence: 88, special_ability: 85, special_ability_name: 'Yoriichi Type Zero Mechanical Onslaught', reference_source: 'DS Ch. 104' },
  { slug: 'yoriichi-type-zero', name: 'Yoriichi Type Zero (Automaton)', anime_series_id: 'ds', classification: 'Combat Training Automaton', attack: 91, defense: 90, speed: 93, intelligence: 70, special_ability: 90, special_ability_name: 'Six-Armed Sword Flurry Simulation', reference_source: 'DS Ch. 104' },
  { slug: 'kagaya-ubuyashiki', name: 'Kagaya Ubuyashiki (Oyakata-sama)', anime_series_id: 'ds', classification: 'Corps 97th Master', attack: 30, defense: 40, speed: 45, intelligence: 100, special_ability: 98, special_ability_name: 'Voice of Soothing 1/f Fluctuation & Dynamite Trap', reference_source: 'DS Ch. 138' },
  { slug: 'muzan-kibutsuji', name: 'Muzan Kibutsuji (Demon Progenitor)', anime_series_id: 'ds', classification: 'Demon Progenitor / Supreme Leader', attack: 98, defense: 99, speed: 97, intelligence: 94, special_ability: 99, special_ability_name: 'Cellular Biokinesis & Black Blood Whip Blast', reference_source: 'DS Ch. 195' },
  { slug: 'kokushibo', name: 'Kokushibo (Upper Rank 1)', anime_series_id: 'ds', classification: 'Twelve Kizuki (Upper Rank 1)', attack: 98, defense: 96, speed: 98, intelligence: 93, special_ability: 98, special_ability_name: 'Moon Breathing: Catastrophe, Tenman Crescent Moon', reference_source: 'DS Ch. 174' },
  { slug: 'doma', name: 'Doma (Upper Rank 2)', anime_series_id: 'ds', classification: 'Twelve Kizuki (Upper Rank 2)', attack: 96, defense: 95, speed: 95, intelligence: 90, special_ability: 97, special_ability_name: 'Rime - Water Lily Bodhisattva & Frozen Fog', reference_source: 'DS Ch. 161' },
  { slug: 'akaza', name: 'Akaza (Upper Rank 3)', anime_series_id: 'ds', classification: 'Twelve Kizuki (Upper Rank 3)', attack: 96, defense: 94, speed: 97, intelligence: 89, special_ability: 96, special_ability_name: 'Destructive Death: Compass Needle Annihilation', reference_source: 'DS Ch. 153' },
  { slug: 'nakime', name: 'Nakime (Upper Rank 4 New)', anime_series_id: 'ds', classification: 'Twelve Kizuki (Upper Rank 4)', attack: 86, defense: 95, speed: 90, intelligence: 94, special_ability: 98, special_ability_name: 'Infinity Castle Biwa Spatial Shift', reference_source: 'DS Ch. 147' },
  { slug: 'hantengu', name: 'Hantengu (Zohakuten Upper Rank 4)', anime_series_id: 'ds', classification: 'Twelve Kizuki (Upper Rank 4)', attack: 95, defense: 93, speed: 93, intelligence: 88, special_ability: 96, special_ability_name: 'Countless Striking Trees Stone Dragon Screech', reference_source: 'DS Ch. 126' },
  { slug: 'gyokko', name: 'Gyokko (Upper Rank 5)', anime_series_id: 'ds', classification: 'Twelve Kizuki (Upper Rank 5)', attack: 92, defense: 91, speed: 93, intelligence: 86, special_ability: 95, special_ability_name: 'Killer Fish Scales Molting Transformation', reference_source: 'DS Ch. 121' },
  { slug: 'gyutaro', name: 'Gyutaro (Upper Rank 6)', anime_series_id: 'ds', classification: 'Twelve Kizuki (Upper Rank 6)', attack: 93, defense: 91, speed: 94, intelligence: 88, special_ability: 95, special_ability_name: 'Blood Demon Art: Blood Scythe Rotating Flying Arcs', reference_source: 'DS Ch. 87' },
  { slug: 'daki', name: 'Daki (Upper Rank 6)', anime_series_id: 'ds', classification: 'Twelve Kizuki (Upper Rank 6)', attack: 90, defense: 89, speed: 91, intelligence: 82, special_ability: 92, special_ability_name: 'Blood Demon Art: Eight-Layered Obi Slash', reference_source: 'DS Ch. 83' },
  { slug: 'kaigaku', name: 'Kaigaku (Upper Rank 6 New)', anime_series_id: 'ds', classification: 'Twelve Kizuki (Upper Rank 6 New)', attack: 92, defense: 86, speed: 96, intelligence: 85, special_ability: 93, special_ability_name: 'Black Thunder Breathing: Distant Thunder Fissure', reference_source: 'DS Ch. 144' },
  { slug: 'enmu', name: 'Enmu (Lower Rank 1)', anime_series_id: 'ds', classification: 'Twelve Kizuki (Lower Rank 1)', attack: 86, defense: 88, speed: 84, intelligence: 89, special_ability: 93, special_ability_name: 'Whispers of Forced Unconscious Hypnosis', reference_source: 'DS Ch. 60' },
  { slug: 'rokuro', name: 'Rokuro (Lower Rank 2)', anime_series_id: 'ds', classification: 'Twelve Kizuki (Lower Rank 2)', attack: 82, defense: 82, speed: 82, intelligence: 78, special_ability: 84, special_ability_name: 'Demon Blood Tendril Thrash', reference_source: 'DS Ch. 51' },
  { slug: 'wakuraba', name: 'Wakuraba (Lower Rank 3)', anime_series_id: 'ds', classification: 'Twelve Kizuki (Lower Rank 3)', attack: 80, defense: 80, speed: 88, intelligence: 78, special_ability: 82, special_ability_name: 'Supervelocity High Speed Sprint', reference_source: 'DS Ch. 51' },
  { slug: 'mukago', name: 'Mukago (Lower Rank 4)', anime_series_id: 'ds', classification: 'Twelve Kizuki (Lower Rank 4)', attack: 78, defense: 78, speed: 82, intelligence: 80, special_ability: 80, special_ability_name: 'Demonic Blood Claws Sweep', reference_source: 'DS Ch. 51' },
  { slug: 'rui', name: 'Rui (Lower Rank 5)', anime_series_id: 'ds', classification: 'Twelve Kizuki (Lower Rank 5)', attack: 88, defense: 88, speed: 88, intelligence: 86, special_ability: 92, special_ability_name: 'Blood Demon Art: Cutting Thread Cage', reference_source: 'DS Ch. 41' },
  { slug: 'kamanue', name: 'Kamanue (Lower Rank 6)', anime_series_id: 'ds', classification: 'Twelve Kizuki (Lower Rank 6)', attack: 76, defense: 76, speed: 80, intelligence: 75, special_ability: 78, special_ability_name: 'Demon Bone Slash', reference_source: 'DS Ch. 51' },
  { slug: 'kyogai', name: 'Kyogai (Tsuzumi Demon)', anime_series_id: 'ds', classification: 'Former Lower Rank 6', attack: 84, defense: 82, speed: 82, intelligence: 84, special_ability: 88, special_ability_name: 'Tsuzumi Drum Room Rotation Claws', reference_source: 'DS Ch. 25' },
  { slug: 'susamaru', name: 'Susamaru (Temari Demon)', anime_series_id: 'ds', classification: 'Twelve Kizuki Hopeful', attack: 84, defense: 84, speed: 85, intelligence: 76, special_ability: 87, special_ability_name: 'Six-Armed Temari Ball Ricochet Barrage', reference_source: 'DS Ch. 18' },
  { slug: 'yahaba', name: 'Yahaba (Arrow Demon)', anime_series_id: 'ds', classification: 'Twelve Kizuki Hopeful', attack: 82, defense: 80, speed: 84, intelligence: 86, special_ability: 89, special_ability_name: 'Koketsu Vector Arrow Kinetic Crash', reference_source: 'DS Ch. 18' },
  { slug: 'hand-demon', name: 'Hand Demon (Final Selection)', anime_series_id: 'ds', classification: 'Mutated Demon', attack: 85, defense: 88, speed: 76, intelligence: 80, special_ability: 84, special_ability_name: 'Multihand Constriction Neck Guard', reference_source: 'DS Ch. 7' },
  { slug: 'temple-demon', name: 'Temple Demon', anime_series_id: 'ds', classification: 'Forest Demon', attack: 72, defense: 72, speed: 75, intelligence: 65, special_ability: 70, special_ability_name: 'Fleshy Neck Tendril Regeneration', reference_source: 'DS Ch. 2' },
  { slug: 'swamp-demon', name: 'Swamp Demon', anime_series_id: 'ds', classification: 'Swamp Blood Demon Art', attack: 80, defense: 80, speed: 82, intelligence: 82, special_ability: 84, special_ability_name: 'Tripartite Swamp Submergence Ambush', reference_source: 'DS Ch. 10' },
  { slug: 'spider-father', name: 'Spider Demon (Father)', anime_series_id: 'ds', classification: 'Natagumo Mountain Spider Family', attack: 88, defense: 94, speed: 80, intelligence: 68, special_ability: 86, special_ability_name: 'Molting Super Armor Bouldercrush', reference_source: 'DS Ch. 38' },
  { slug: 'spider-mother', name: 'Spider Demon (Mother)', anime_series_id: 'ds', classification: 'Natagumo Mountain Spider Family', attack: 80, defense: 78, speed: 82, intelligence: 84, special_ability: 88, special_ability_name: 'Puppet Thread Manipulation Slaughter', reference_source: 'DS Ch. 32' },
  { slug: 'spider-brother', name: 'Spider Demon (Elder Brother)', anime_series_id: 'ds', classification: 'Natagumo Mountain Spider Family', attack: 82, defense: 80, speed: 85, intelligence: 80, special_ability: 86, special_ability_name: 'Acid Poison Web Liquefaction', reference_source: 'DS Ch. 34' },
  { slug: 'spider-daughter', name: 'Spider Demon (Sister)', anime_series_id: 'ds', classification: 'Natagumo Mountain Spider Family', attack: 78, defense: 76, speed: 80, intelligence: 82, special_ability: 84, special_ability_name: 'Acid Silk Cocoon Trap', reference_source: 'DS Ch. 36' },
  { slug: 'tamayo', name: 'Tamayo', anime_series_id: 'ds', classification: 'Reformed Demon Doctor', attack: 74, defense: 82, speed: 82, intelligence: 99, special_ability: 98, special_ability_name: 'Blood Demon Art: Bewitching Aroma & Anti-Muzan Drug', reference_source: 'DS Ch. 138' },
  { slug: 'yushiro', name: 'Yushiro', anime_series_id: 'ds', classification: 'Tamayo\'s Demon Assistant', attack: 82, defense: 82, speed: 86, intelligence: 93, special_ability: 94, special_ability_name: 'Blood Demon Art: Optical Camouflage Paper Blinds', reference_source: 'DS Ch. 185' },
  { slug: 'hinatsuru', name: 'Hinatsuru', anime_series_id: 'ds', classification: 'Tengen\'s Kunoichi Wife', attack: 74, defense: 74, speed: 85, intelligence: 88, special_ability: 84, special_ability_name: 'Wisteria Kunai Crossbow Salvo', reference_source: 'DS Ch. 88' },
  { slug: 'makio', name: 'Makio', anime_series_id: 'ds', classification: 'Tengen\'s Kunoichi Wife', attack: 76, defense: 74, speed: 86, intelligence: 84, special_ability: 82, special_ability_name: 'Dual Kunai Infiltration Flurry', reference_source: 'DS Ch. 87' },
];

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
    image_url: silhouette,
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
