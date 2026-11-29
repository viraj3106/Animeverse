-- ============================================================================
-- ANIME VERSE: Seed Anime Series and Canonical Characters
-- Migration: 20261129000001_seed_characters.sql
-- ============================================================================

-- 1. Seed Anime Series
INSERT INTO public.anime_series (id, name, slug, theme_color, badge_url)
VALUES 
    ('mha', 'My Hero Academia', 'my-hero-academia', '#FFB800', 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=120&auto=format&fit=crop&q=80'),
    ('jjk', 'Jujutsu Kaisen', 'jujutsu-kaisen', '#9D4EDD', 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=120&auto=format&fit=crop&q=80'),
    ('ds', 'Demon Slayer', 'demon-slayer', '#06D6A0', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=120&auto=format&fit=crop&q=80')
ON CONFLICT (id) DO UPDATE 
SET name = EXCLUDED.name, theme_color = EXCLUDED.theme_color;

-- 2. Seed Master Roster of Verified Anime Combatants
INSERT INTO public.characters (
    slug, name, anime_series_id, classification, image_url, fallback_silhouette_url,
    attack, defense, speed, intelligence, special_ability, special_ability_name,
    canon_status, reference_source, review_status, is_active
) VALUES
-- MY HERO ACADEMIA
('all-might', 'All Might (Toshinori Yagi)', 'mha', 'Pro Hero (Symbol of Peace)', 'https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop&q=80', '', 98, 94, 95, 82, 99, 'United States of Smash', 'canon', 'MHA Manga Ch. 94 / Anime S3', 'approved', true),
('all-for-one', 'All For One', 'mha', 'Villain Leader', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80', '', 97, 95, 91, 96, 98, 'Quirk Combination Impact Recoil', 'canon', 'MHA Manga Ch. 93 / Kamino Ward Arc', 'approved', true),
('izuku-midoriya', 'Izuku Midoriya (Deku)', 'mha', 'UA Student (One For All)', 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80', '', 94, 88, 96, 94, 95, 'Gearshift: Detroit Smash', 'canon', 'MHA Manga Ch. 369 / Final War Arc', 'approved', true),
('tomura-shigaraki', 'Tomura Shigaraki (Apex)', 'mha', 'Paranormal Liberation Leader', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80', '', 97, 96, 93, 89, 98, 'Decay Wave Cataclysm', 'canon', 'MHA Manga Ch. 377 / Final War Arc', 'approved', true),
('katsuki-bakugo', 'Katsuki Bakugo (Dynamight)', 'mha', 'UA Student (Class 1-A)', 'https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop&q=80', '', 93, 84, 94, 90, 92, 'Howitzer Impact: Cluster', 'canon', 'MHA Manga Ch. 362', 'approved', true),
('shoto-todoroki', 'Shoto Todoroki', 'mha', 'UA Student (Class 1-A)', 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80', '', 91, 86, 88, 87, 93, 'Great Glacial Aegir', 'canon', 'MHA Manga Ch. 352', 'approved', true),
('endeavor', 'Endeavor (Enji Todoroki)', 'mha', 'No. 1 Pro Hero', 'https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop&q=80', '', 95, 89, 87, 88, 94, 'Prominence Burn', 'canon', 'MHA Pro Hero Arc / Ch. 190', 'approved', true),
('hawks', 'Hawks (Keigo Takami)', 'mha', 'No. 2 Pro Hero', 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80', '', 85, 78, 99, 95, 88, 'Fierce Wings Storm', 'canon', 'MHA Manga Ch. 266', 'approved', true),
('dabi', 'Dabi (Toya Todoroki)', 'mha', 'Vanguard Action Squad', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80', '', 94, 76, 85, 84, 95, 'Flashfire Fist: Phosphorus', 'canon', 'MHA Manga Ch. 350', 'approved', true),
('shota-aizawa', 'Shota Aizawa (Eraser Head)', 'mha', 'Pro Hero / UA Homeroom Teacher', 'https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop&q=80', '', 78, 80, 86, 96, 95, 'Quirk Nullification: Erasure', 'canon', 'MHA USJ & Shie Hassaikai Arcs', 'approved', true),
('mirio-togata', 'Mirio Togata (Lemillion)', 'mha', 'UA Big Three', 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80', '', 89, 94, 93, 91, 92, 'Phantom Threat Permeation', 'canon', 'MHA Overhaul Raid / Ch. 152', 'approved', true),
('overhaul', 'Overhaul (Kai Chisaki)', 'mha', 'Yakuza Head', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80', '', 94, 88, 84, 93, 96, 'Matter Deconstruction & Reconstruction', 'canon', 'MHA Manga Ch. 158', 'approved', true),

-- JUJUTSU KAISEN
('satoru-gojo', 'Satoru Gojo', 'jjk', 'Special Grade Sorcerer (The Strongest)', 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80', '', 99, 100, 98, 97, 100, 'Hollow Technique: Purple (200%)', 'canon', 'JJK Manga Ch. 223 / Shinjuku Showdown', 'approved', true),
('ryomen-sukuna', 'Ryomen Sukuna (King of Curses)', 'jjk', 'King of Curses (Heian Era Form)', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80', '', 100, 98, 97, 98, 100, 'World Cutting Slash (Dismantle)', 'canon', 'JJK Manga Ch. 236 / Shinjuku Showdown', 'approved', true),
('yuta-okkotsu', 'Yuta Okkotsu', 'jjk', 'Special Grade Sorcerer', 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80', '', 95, 93, 94, 92, 97, 'Domain Expansion: Authentic Mutual Love', 'canon', 'JJK Manga Ch. 249 / Sendai Colony Arc', 'approved', true),
('toji-fushiguro', 'Toji Fushiguro (Sorcerer Killer)', 'jjk', 'Heavenly Restriction Combatant', 'https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop&q=80', '', 96, 90, 98, 95, 92, 'Inverted Spear of Heaven Nullification', 'canon', 'JJK Hidden Inventory Arc / Ch. 71', 'approved', true),
('yuji-itadori', 'Yuji Itadori', 'jjk', 'Jujutsu High Student (Soul Perception)', 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80', '', 94, 94, 92, 85, 94, 'Divergent Soul Dismantle & Black Flash Chain', 'canon', 'JJK Manga Ch. 257', 'approved', true),
('megumi-fushiguro', 'Megumi Fushiguro', 'jjk', 'Ten Shadows Inheritor', 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80', '', 89, 86, 87, 93, 96, 'Eight-Handled Sword Divergent Sila Mahoraga', 'canon', 'JJK Shibuya Incident / Ch. 117', 'approved', true),
('suguru-geto', 'Suguru Geto (Kenjaku)', 'jjk', 'Special Grade Curse Manipulator', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80', '', 93, 91, 90, 98, 97, 'Maximum: Uzumaki & Cursed Spirit Manipulation', 'canon', 'JJK Shibuya Incident & Culling Game', 'approved', true),
('kento-nanami', 'Kento Nanami', 'jjk', 'Grade 1 Sorcerer', 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80', '', 88, 86, 85, 92, 89, 'Ratio Technique: Collapse 7:3', 'canon', 'JJK Vs. Mahito Arc / Ch. 20', 'approved', true),
('aoi-todo', 'Aoi Todo', 'jjk', 'Grade 1 Sorcerer', 'https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop&q=80', '', 90, 88, 91, 96, 93, 'Boogie Woogie Vibraslap Swap', 'canon', 'JJK Manga Ch. 260', 'approved', true),
('mahito', 'Mahito (True Form of Killing)', 'jjk', 'Special Grade Cursed Spirit', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80', '', 92, 95, 90, 91, 96, 'Idle Transfiguration & Self-Embodiment of Perfection', 'canon', 'JJK Shibuya Incident / Ch. 129', 'approved', true),
('jogo', 'Jogo', 'jjk', 'Disaster Curse (Fire/Earth)', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80', '', 94, 80, 92, 86, 95, 'Maximum: Meteor & Coffin of the Iron Mountain', 'canon', 'JJK Shibuya Incident / Ch. 115', 'approved', true),
('kinji-hakari', 'Kinji Hakari', 'jjk', 'Tokyo Jujutsu High 3rd Year', 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80', '', 92, 99, 91, 87, 98, 'Idle Death Gamble (Jackpot Immortality)', 'canon', 'JJK Manga Ch. 187 / Tokyo Colony 2', 'approved', true),

-- DEMON SLAYER
('yoriichi-tsugikuni', 'Yoriichi Tsugikuni', 'ds', 'First Sun Breathing Swordsman', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80', '', 100, 96, 100, 95, 100, 'Sun Breathing: 13th Form Perpetual Dance', 'canon', 'Demon Slayer Manga Ch. 187 / Sengoku Era', 'approved', true),
('muzan-kibutsuji', 'Muzan Kibutsuji (Demon Progenitor)', 'ds', 'Demon Progenitor / Supreme Leader', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80', '', 98, 99, 97, 94, 99, 'Cellular Biokinesis & Black Blood Whip Blast', 'canon', 'Demon Slayer Infinity Castle / Ch. 195', 'approved', true),
('kokushibo', 'Kokushibo (Upper Rank 1)', 'ds', 'Twelve Kizuki (Upper Rank 1)', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80', '', 98, 96, 98, 93, 98, 'Moon Breathing: Catastrophe, Tenman Crescent Moon', 'canon', 'Demon Slayer Infinity Castle / Ch. 174', 'approved', true),
('doma', 'Doma (Upper Rank 2)', 'ds', 'Twelve Kizuki (Upper Rank 2)', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80', '', 96, 95, 95, 90, 97, 'Rime - Water Lily Bodhisattva & Frozen Fog', 'canon', 'Demon Slayer Infinity Castle / Ch. 161', 'approved', true),
('akaza', 'Akaza (Upper Rank 3)', 'ds', 'Twelve Kizuki (Upper Rank 3)', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80', '', 96, 94, 97, 89, 96, 'Destructive Death: Compass Needle Annihilation', 'canon', 'Mugen Train / Infinity Castle Ch. 153', 'approved', true),
('gyomei-himejima', 'Gyomei Himejima (Stone Hashira)', 'ds', 'Demon Slayer Corps (Stone Hashira)', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80', '', 97, 97, 90, 94, 95, 'Stone Breathing: Volcanic Rock Rapid Conquest', 'canon', 'Demon Slayer Infinity Castle / Ch. 169', 'approved', true),
('sanemi-shinazugawa', 'Sanemi Shinazugawa (Wind Hashira)', 'ds', 'Demon Slayer Corps (Wind Hashira)', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80', '', 94, 92, 95, 88, 93, 'Wind Breathing: Idaten Typhoon', 'canon', 'Demon Slayer Infinity Castle / Ch. 166', 'approved', true),
('giyu-tomioka', 'Giyu Tomioka (Water Hashira)', 'ds', 'Demon Slayer Corps (Water Hashira)', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80', '', 92, 96, 93, 91, 94, 'Water Breathing 11th Form: Dead Calm', 'canon', 'Demon Slayer Manga Ch. 42 / Natagumo Mountain', 'approved', true),
('kyojuro-rengoku', 'Kyojuro Rengoku (Flame Hashira)', 'ds', 'Demon Slayer Corps (Flame Hashira)', 'https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop&q=80', '', 95, 90, 94, 90, 94, 'Flame Breathing 9th Form: Rengoku', 'canon', 'Demon Slayer Mugen Train Arc / Ch. 64', 'approved', true),
('muichiro-tokito', 'Muichiro Tokito (Mist Hashira)', 'ds', 'Demon Slayer Corps (Mist Hashira)', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80', '', 93, 86, 97, 93, 94, 'Mist Breathing 7th Form: Obscuring Clouds', 'canon', 'Swordsmith Village Arc / Ch. 120', 'approved', true),
('tanjiro-kamado', 'Tanjiro Kamado (Sun Breathing & Mark)', 'ds', 'Demon Slayer Corps (Sun Breathing)', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80', '', 93, 90, 93, 92, 96, 'Hinokami Kagura: Sun Halo Dragon Dance', 'canon', 'Demon Slayer Manga Ch. 151 / Infinity Castle', 'approved', true),
('zenitsu-agatsuma', 'Zenitsu Agatsuma', 'ds', 'Demon Slayer Corps (Thunder Breathing)', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80', '', 93, 78, 99, 82, 95, 'Thunder Breathing 7th Form: Honoikazuchi no Kami', 'canon', 'Demon Slayer Infinity Castle / Ch. 145', 'approved', true)
ON CONFLICT (slug) DO UPDATE 
SET 
    attack = EXCLUDED.attack,
    defense = EXCLUDED.defense,
    speed = EXCLUDED.speed,
    intelligence = EXCLUDED.intelligence,
    special_ability = EXCLUDED.special_ability,
    special_ability_name = EXCLUDED.special_ability_name,
    reference_source = EXCLUDED.reference_source;
