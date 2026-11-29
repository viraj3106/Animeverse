export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string;
          avatar_url: string | null;
          is_anonymous: boolean;
          total_matches: number;
          total_wins: number;
          total_losses: number;
          total_draws: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          username: string;
          avatar_url?: string | null;
          is_anonymous?: boolean;
          total_matches?: number;
          total_wins?: number;
          total_losses?: number;
          total_draws?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          username?: string;
          avatar_url?: string | null;
          is_anonymous?: boolean;
          total_matches?: number;
          total_wins?: number;
          total_losses?: number;
          total_draws?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      anime_series: {
        Row: {
          id: string;
          name: string;
          slug: string;
          theme_color: string;
          badge_url: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          name: string;
          slug: string;
          theme_color: string;
          badge_url?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          theme_color?: string;
          badge_url?: string | null;
          created_at?: string;
        };
      };
      characters: {
        Row: {
          id: string;
          slug: string;
          name: string;
          anime_series_id: string;
          classification: string;
          image_url: string;
          fallback_silhouette_url: string;
          attack: number;
          defense: number;
          speed: number;
          intelligence: number;
          special_ability: number;
          special_ability_name: string;
          overall_power: number;
          canon_status: string;
          reference_source: string;
          review_status: string;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
          anime_series_id: string;
          classification: string;
          image_url: string;
          fallback_silhouette_url: string;
          attack: number;
          defense: number;
          speed: number;
          intelligence: number;
          special_ability: number;
          special_ability_name: string;
          overall_power?: number;
          canon_status?: string;
          reference_source: string;
          review_status?: string;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          name?: string;
          anime_series_id?: string;
          classification?: string;
          image_url?: string;
          fallback_silhouette_url?: string;
          attack?: number;
          defense?: number;
          speed?: number;
          intelligence?: number;
          special_ability?: number;
          special_ability_name?: string;
          overall_power?: number;
          canon_status?: string;
          reference_source?: string;
          review_status?: string;
          is_active?: boolean;
          created_at?: string;
        };
      };
      rooms: {
        Row: {
          id: string;
          room_code: string;
          created_by: string;
          game_mode: string;
          status: string;
          player1_id: string;
          player2_id: string | null;
          player1_ready: boolean;
          player2_ready: boolean;
          current_match_id: string | null;
          expires_at: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          room_code: string;
          created_by: string;
          game_mode: string;
          status?: string;
          player1_id: string;
          player2_id?: string | null;
          player1_ready?: boolean;
          player2_ready?: boolean;
          current_match_id?: string | null;
          expires_at?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          room_code?: string;
          created_by?: string;
          game_mode?: string;
          status?: string;
          player1_id?: string;
          player2_id?: string | null;
          player1_ready?: boolean;
          player2_ready?: boolean;
          current_match_id?: string | null;
          expires_at?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      matches: {
        Row: {
          id: string;
          room_id: string;
          game_mode: string;
          status: string;
          player1_id: string;
          player2_id: string;
          player1_score: number;
          player2_score: number;
          current_round_number: number;
          winner_id: string | null;
          is_draw: boolean;
          started_at: string;
          ended_at: string | null;
        };
        Insert: {
          id?: string;
          room_id: string;
          game_mode: string;
          status?: string;
          player1_id: string;
          player2_id: string;
          player1_score?: number;
          player2_score?: number;
          current_round_number?: number;
          winner_id?: string | null;
          is_draw?: boolean;
          started_at?: string;
          ended_at?: string | null;
        };
        Update: {
          id?: string;
          room_id?: string;
          game_mode?: string;
          status?: string;
          player1_id?: string;
          player2_id?: string;
          player1_score?: number;
          player2_score?: number;
          current_round_number?: number;
          winner_id?: string | null;
          is_draw?: boolean;
          started_at?: string;
          ended_at?: string | null;
        };
      };
      rounds: {
        Row: {
          id: string;
          match_id: string;
          round_number: number;
          battle_seed: string;
          status: string;
          winner_id: string | null;
          is_draw: boolean;
          created_at: string;
          resolved_at: string | null;
        };
        Insert: {
          id?: string;
          match_id: string;
          round_number: number;
          battle_seed: string;
          status?: string;
          winner_id?: string | null;
          is_draw?: boolean;
          created_at?: string;
          resolved_at?: string | null;
        };
        Update: {
          id?: string;
          match_id?: string;
          round_number?: number;
          battle_seed?: string;
          status?: string;
          winner_id?: string | null;
          is_draw?: boolean;
          created_at?: string;
          resolved_at?: string | null;
        };
      };
      round_participants: {
        Row: {
          id: string;
          round_id: string;
          player_id: string;
          character_id: string;
          base_power: number;
          variance: number;
          battle_score: number;
          is_winner: boolean;
        };
        Insert: {
          id?: string;
          round_id: string;
          player_id: string;
          character_id: string;
          base_power: number;
          variance?: number;
          battle_score?: number;
          is_winner?: boolean;
        };
        Update: {
          id?: string;
          round_id?: string;
          player_id?: string;
          character_id?: string;
          base_power?: number;
          variance?: number;
          battle_score?: number;
          is_winner?: boolean;
        };
      };
      character_draw_history: {
        Row: {
          id: string;
          match_id: string;
          player_id: string;
          character_id: string;
          round_number: number;
          drawn_at: string;
        };
        Insert: {
          id?: string;
          match_id: string;
          player_id: string;
          character_id: string;
          round_number: number;
          drawn_at?: string;
        };
        Update: {
          id?: string;
          match_id?: string;
          player_id?: string;
          character_id?: string;
          round_number?: number;
          drawn_at?: string;
        };
      };
      match_events: {
        Row: {
          id: string;
          match_id: string;
          event_type: string;
          payload: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          match_id: string;
          event_type: string;
          payload?: Json;
          created_at?: string;
        };
        Update: {
          id?: string;
          match_id?: string;
          event_type?: string;
          payload?: Json;
          created_at?: string;
        };
      };
    };
    Enums: {
      game_mode: 'endless' | 'best_of_10';
      room_status: 'waiting' | 'ready' | 'in_progress' | 'completed' | 'abandoned';
      match_status: 'active' | 'completed' | 'forfeited' | 'cancelled';
      round_status: 'revealing' | 'battling' | 'resolved';
    };
    Functions: {
      rpc_create_room: {
        Args: { p_game_mode: string };
        Returns: Json;
      };
      rpc_join_room: {
        Args: { p_room_code: string };
        Returns: Json;
      };
      rpc_set_player_ready: {
        Args: { p_room_id: string; p_is_ready: boolean };
        Returns: Json;
      };
      rpc_start_match: {
        Args: { p_room_id: string };
        Returns: Json;
      };
      rpc_resolve_round: {
        Args: { p_match_id: string; p_round_number: number };
        Returns: Json;
      };
      rpc_advance_round: {
        Args: { p_match_id: string };
        Returns: Json;
      };
      rpc_forfeit_match: {
        Args: { p_match_id: string };
        Returns: Json;
      };
      rpc_get_match_state: {
        Args: { p_match_id: string };
        Returns: Json;
      };
    };
  };
}
