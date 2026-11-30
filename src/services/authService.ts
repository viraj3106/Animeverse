import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { Profile } from '@/types/game';

const LOCAL_STORAGE_GUEST_KEY = 'animeverse_guest_profile';

export class AuthService {
  /**
   * Retrieves the current authenticated player profile.
   */
  static async getCurrentProfile(): Promise<Profile | null> {
    if (!isSupabaseConfigured()) {
      // Return persistent local profile for configuration mode
      const cached = localStorage.getItem(LOCAL_STORAGE_GUEST_KEY);
      if (cached) {
        try {
          return JSON.parse(cached);
        } catch {
          // ignore corrupted JSON
        }
      }
      const demoGuest: Profile = {
        id: 'guest-' + Math.random().toString(36).substring(2, 9),
        username: 'Fighter_' + Math.floor(1000 + Math.random() * 9000),
        avatar_url: null,
        is_anonymous: true,
        total_matches: 0,
        total_wins: 0,
        total_losses: 0,
        total_draws: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      localStorage.setItem(LOCAL_STORAGE_GUEST_KEY, JSON.stringify(demoGuest));
      return demoGuest;
    }

    try {
      let { data: { user } } = await supabase.auth.getUser();

      // Automatically authenticate anonymously if no existing session
      if (!user) {
        const { data: anonData, error: anonError } = await supabase.auth.signInAnonymously();
        if (!anonError && anonData?.user) {
          user = anonData.user;
        }
      }

      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        if (profile) return profile as Profile;

        const newProfile: Profile = {
          id: user.id,
          username: user.user_metadata?.username || `Fighter_${user.id.substring(0, 6)}`,
          avatar_url: null,
          is_anonymous: user.is_anonymous ?? true,
          total_matches: 0,
          total_wins: 0,
          total_losses: 0,
          total_draws: 0,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        try {
          await (supabase.from('profiles') as any).upsert(newProfile);
        } catch {
          // ignore
        }
        return newProfile;
      }
    } catch {
      // Network unreachable or offline
    }

    const cached = localStorage.getItem(LOCAL_STORAGE_GUEST_KEY);
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch {
        // ignore
      }
    }
    return null;
  }

  /**
   * Signs in anonymously to obtain a persistent player session.
   */
  static async signInAsGuest(customUsername?: string): Promise<Profile> {
    const chosenName = customUsername?.trim() || `Warrior_${Math.floor(1000 + Math.random() * 9000)}`;

    if (!isSupabaseConfigured()) {
      const guest: Profile = {
        id: 'guest-' + Math.random().toString(36).substring(2, 9),
        username: chosenName,
        avatar_url: null,
        is_anonymous: true,
        total_matches: 0,
        total_wins: 0,
        total_losses: 0,
        total_draws: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      localStorage.setItem(LOCAL_STORAGE_GUEST_KEY, JSON.stringify(guest));
      return guest;
    }

    try {
      const { data, error } = await supabase.auth.signInAnonymously({
        options: {
          data: {
            username: chosenName,
          },
        },
      });

      if (!error && data?.user) {
        const user = data.user;
        const profile: Profile = {
          id: user.id,
          username: chosenName,
          avatar_url: null,
          is_anonymous: true,
          total_matches: 0,
          total_wins: 0,
          total_losses: 0,
          total_draws: 0,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        try {
          await (supabase.from('profiles') as any).upsert(profile);
        } catch {
          // table might not be migrated yet
        }
        return profile;
      }
    } catch {
      // Fall through to resilient guest profile if anonymous auth provider disabled or network offline
    }

    const fallbackGuest: Profile = {
      id: 'guest-' + Math.random().toString(36).substring(2, 9),
      username: chosenName,
      avatar_url: null,
      is_anonymous: true,
      total_matches: 0,
      total_wins: 0,
      total_losses: 0,
      total_draws: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    localStorage.setItem(LOCAL_STORAGE_GUEST_KEY, JSON.stringify(fallbackGuest));
    return fallbackGuest;
  }

  /**
   * Updates player username.
   */
  static async updateUsername(userId: string, newUsername: string): Promise<void> {
    const clean = newUsername.trim();
    if (!clean || clean.length < 3) {
      throw new Error('Username must be at least 3 characters');
    }

    if (!isSupabaseConfigured()) {
      const cached = localStorage.getItem(LOCAL_STORAGE_GUEST_KEY);
      if (cached) {
        const p = JSON.parse(cached);
        p.username = clean;
        localStorage.setItem(LOCAL_STORAGE_GUEST_KEY, JSON.stringify(p));
      }
      return;
    }

    const { error } = await (supabase
      .from('profiles') as any)
      .update({ username: clean, updated_at: new Date().toISOString() })
      .eq('id', userId);

    if (error) {
      throw new Error(`Failed to update username: ${error.message}`);
    }
  }

  /**
   * Signs out current player session.
   */
  static async signOut(): Promise<void> {
    if (isSupabaseConfigured()) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem(LOCAL_STORAGE_GUEST_KEY);
  }
}
