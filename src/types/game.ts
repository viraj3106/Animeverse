export type AnimeSeriesId = 'mha' | 'jjk' | 'ds';

export type GameMode = 'endless' | 'best_of_10';

export type RoomStatus = 'waiting' | 'ready' | 'in_progress' | 'completed' | 'abandoned';

export type MatchStatus = 'active' | 'completed' | 'forfeited' | 'cancelled';

export type RoundStatus = 'revealing' | 'battling' | 'resolved';

export interface Profile {
  id: string;
  username: string;
  avatar_url?: string | null;
  is_anonymous: boolean;
  total_matches: number;
  total_wins: number;
  total_losses: number;
  total_draws: number;
  created_at: string;
  updated_at: string;
}

export interface AnimeSeries {
  id: AnimeSeriesId;
  name: string;
  slug: string;
  theme_color: string;
  badge_url?: string;
  created_at: string;
}

export interface CharacterAttributes {
  attack: number;
  defense: number;
  speed: number;
  intelligence: number;
  special_ability: number;
}

export interface Character extends CharacterAttributes {
  id: string;
  slug: string;
  name: string;
  anime_series_id: AnimeSeriesId;
  classification: string;
  image_url: string;
  fallback_silhouette_url: string;
  special_ability_name: string;
  overall_power: number;
  canon_status: 'canon' | 'movie' | 'spinoff';
  reference_source: string;
  review_status: 'draft' | 'reviewed' | 'approved' | 'rejected';
  is_active: boolean;
  created_at: string;
}

export interface Room {
  id: string;
  room_code: string;
  created_by: string;
  game_mode: GameMode;
  status: RoomStatus;
  player1_id: string;
  player2_id: string | null;
  player1_ready: boolean;
  player2_ready: boolean;
  current_match_id?: string | null;
  expires_at: string;
  created_at: string;
  updated_at: string;
}

export interface Match {
  id: string;
  room_id: string;
  game_mode: GameMode;
  status: MatchStatus;
  player1_id: string;
  player2_id: string;
  player1_score: number;
  player2_score: number;
  current_round_number: number;
  winner_id?: string | null;
  is_draw: boolean;
  started_at: string;
  ended_at?: string | null;
}

export interface Round {
  id: string;
  match_id: string;
  round_number: number;
  battle_seed: string;
  status: RoundStatus;
  winner_id?: string | null;
  is_draw: boolean;
  created_at: string;
  resolved_at?: string | null;
}

export interface RoundParticipant {
  id: string;
  round_id: string;
  player_id: string;
  character_id: string;
  base_power: number;
  variance: number;
  battle_score: number;
  is_winner: boolean;
  character?: Character;
}

export interface CharacterDrawRecord {
  id: string;
  match_id: string;
  player_id: string;
  character_id: string;
  round_number: number;
  drawn_at: string;
}

export interface MatchEvent {
  id: string;
  match_id: string;
  event_type: string;
  payload: Record<string, unknown>;
  created_at: string;
}

export type ScreenState = 
  | 'landing' 
  | 'auth' 
  | 'dashboard' 
  | 'create_room' 
  | 'join_room' 
  | 'lobby' 
  | 'reveal' 
  | 'battle' 
  | 'round_result' 
  | 'match_results' 
  | 'profile' 
  | 'history' 
  | 'settings' 
  | 'recovery';
