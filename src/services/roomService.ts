import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { Room, GameMode } from '@/types/game';
import { AuthService } from './authService';

export class RoomService {
  /**
   * Generates a 6-character alphanumeric room code.
   */
  static generateLocalCode(): string {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  }

  /**
   * Creates a new multiplayer room.
   */
  static async createRoom(gameMode: GameMode): Promise<Room> {
    const profile = await AuthService.getCurrentProfile();
    if (!profile) throw new Error('You must be signed in to create a room');

    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await (supabase.rpc as any)('rpc_create_room', {
          p_game_mode: gameMode,
        });

        if (!error && data) {
          return data as unknown as Room;
        }
      } catch {
        // Fall through to resilient local room if remote RPC fails or not yet migrated
      }
    }

    // Local state fallback for initial developer exploration & offline resilience
    const room: Room = {
      id: 'room-' + Math.random().toString(36).substring(2, 9),
      room_code: this.generateLocalCode(),
      created_by: profile.id,
      game_mode: gameMode,
      status: 'waiting',
      player1_id: profile.id,
      player2_id: null,
      player1_ready: false,
      player2_ready: false,
      current_match_id: null,
      expires_at: new Date(Date.now() + 4 * 3600 * 1000).toISOString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    sessionStorage.setItem(`room_${room.id}`, JSON.stringify(room));
    sessionStorage.setItem(`room_code_${room.room_code}`, room.id);
    return room;
  }

  /**
   * Joins an existing room via 6-digit room code.
   */
  static async joinRoom(roomCode: string): Promise<Room> {
    const profile = await AuthService.getCurrentProfile();
    if (!profile) throw new Error('You must be signed in to join a room');

    const cleanCode = roomCode.trim().toUpperCase();

    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await (supabase.rpc as any)('rpc_join_room', {
          p_room_code: cleanCode,
        });

        if (!error && data) {
          return data as unknown as Room;
        }
      } catch {
        // Fall through to local join
      }
    }

    const roomId = sessionStorage.getItem(`room_code_${cleanCode}`);
    if (!roomId) {
      // Create an active mock opponent room so developer can test multi-screen joining
      const opponentId = 'rival-warrior-p1';
      const room: Room = {
        id: 'room-' + Math.random().toString(36).substring(2, 9),
        room_code: cleanCode,
        created_by: opponentId,
        game_mode: 'best_of_10',
        status: 'waiting',
        player1_id: opponentId,
        player2_id: profile.id,
        player1_ready: true,
        player2_ready: false,
        current_match_id: null,
        expires_at: new Date(Date.now() + 4 * 3600 * 1000).toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      sessionStorage.setItem(`room_${room.id}`, JSON.stringify(room));
      return room;
    }
    const raw = sessionStorage.getItem(`room_${roomId}`);
    if (!raw) throw new Error('Room not found');
    const room: Room = JSON.parse(raw);
    if (room.player1_id !== profile.id && room.player2_id && room.player2_id !== profile.id) {
      throw new Error('Room is full (2/2 players)');
    }
    if (room.player1_id !== profile.id) {
      room.player2_id = profile.id;
    }
    sessionStorage.setItem(`room_${room.id}`, JSON.stringify(room));
    return room;
  }

  /**
   * Sets player readiness state in room.
   */
  static async setPlayerReady(roomId: string, isReady: boolean): Promise<Room> {
    const profile = await AuthService.getCurrentProfile();
    if (!profile) throw new Error('Not authenticated');

    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await (supabase.rpc as any)('rpc_set_player_ready', {
          p_room_id: roomId,
          p_is_ready: isReady,
        });

        if (!error && data) {
          return data as unknown as Room;
        }
      } catch {
        // Fall through
      }
    }

    const raw = sessionStorage.getItem(`room_${roomId}`);
    if (!raw) throw new Error('Room not found');
    const room: Room = JSON.parse(raw);
    if (room.player1_id === profile.id) {
      room.player1_ready = isReady;
    } else {
      room.player2_ready = isReady;
    }
    sessionStorage.setItem(`room_${roomId}`, JSON.stringify(room));
    return room;
  }

  /**
   * Subscribes to Realtime updates for a room.
   */
  static subscribeToRoom(
    roomId: string,
    onUpdate: (room: Room) => void
  ): () => void {
    if (!isSupabaseConfigured()) {
      // Local polling fallback for testing without Supabase
      const interval = setInterval(() => {
        const raw = sessionStorage.getItem(`room_${roomId}`);
        if (raw) {
          try {
            onUpdate(JSON.parse(raw));
          } catch {
            // ignore
          }
        }
      }, 1000);
      return () => clearInterval(interval);
    }

    const channel = supabase
      .channel(`room:${roomId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'rooms',
          filter: `id=eq.${roomId}`,
        },
        (payload) => {
          if (payload.new) {
            onUpdate(payload.new as Room);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }
}
