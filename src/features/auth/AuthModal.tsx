import React, { useState } from 'react';
import { UserCheck, Shield, X, Swords } from 'lucide-react';
import { AuthService } from '@/services/authService';
import { Profile } from '@/types/game';
import { sound } from '@/lib/sound';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (profile: Profile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGuestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      sound.playPowerReveal();
      const profile = await AuthService.signInAsGuest(username);
      onSuccess(profile);
      onClose();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Authentication failed';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md rounded-2xl bg-[#11151E] border border-[#232B3E] p-6 sm:p-8 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 text-[#969DAA] hover:text-white p-1 rounded-lg hover:bg-[#181E2B] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-[#45A7FF]/10 flex items-center justify-center text-[#45A7FF]">
            <Swords className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-white font-heading uppercase">
              Player Identity
            </h3>
            <p className="text-xs text-[#969DAA]">
              Instant Guest Entry with Persistent Identity
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-950/60 border border-red-500/40 text-red-200 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleGuestSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#969DAA] mb-2">
              Choose Fighter Name
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. AllMight_Fan, GojoSatoru"
              maxLength={20}
              className="w-full px-4 py-3 rounded-xl bg-[#181E2B] border border-[#232B3E] text-white placeholder-[#969DAA]/50 focus:outline-none focus:border-[#45A7FF] text-sm transition-colors"
            />
            <p className="text-[11px] text-[#969DAA] mt-1.5">
              Leave blank to auto-generate a warrior codename.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#181E2B]/50 border border-[#232B3E] text-xs text-[#969DAA] space-y-1.5">
            <div className="flex items-center space-x-2 text-white font-semibold">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Supabase Anonymous Authentication</span>
            </div>
            <p className="text-[11px]">
              Creates a secure PostgreSQL identity session. Your match records and stats persist automatically across browser refreshes.
            </p>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#45A7FF] to-[#2563eb] text-black font-extrabold text-sm uppercase tracking-wider hover:opacity-95 transition-opacity disabled:opacity-50 shadow-glow-p1 flex items-center justify-center space-x-2"
          >
            {isLoading ? (
              <span>Forging Identity...</span>
            ) : (
              <>
                <UserCheck className="w-4 h-4 text-black" />
                <span>Enter Arena</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
