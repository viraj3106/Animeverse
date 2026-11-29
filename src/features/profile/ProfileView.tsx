import React, { useState } from 'react';
import { Check, AlertCircle } from 'lucide-react';
import { Profile } from '@/types/game';
import { AuthService } from '@/services/authService';
import { sound } from '@/lib/sound';

interface ProfileViewProps {
  profile: Profile;
  onProfileUpdated: (updated: Profile) => void;
  onBack: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  onProfileUpdated,
  onBack,
}) => {
  const [username, setUsername] = useState(profile.username);
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const winRate =
    profile.total_matches > 0
      ? Math.round((profile.total_wins / profile.total_matches) * 100)
      : 0;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || username.trim().length < 3) {
      setError('Username must be at least 3 characters');
      return;
    }

    setIsSaving(true);
    setError(null);
    try {
      sound.playTick();
      await AuthService.updateUsername(profile.id, username.trim());
      const updated = { ...profile, username: username.trim() };
      onProfileUpdated(updated);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2000);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to update username';
      setError(msg);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex items-center justify-between border-b border-[#232B3E] pb-4">
        <div>
          <h2 className="text-2xl font-black text-white font-heading uppercase">
            Combat Profile & Record
          </h2>
          <p className="text-xs text-[#969DAA] mt-0.5">
            Manage your fighter identity and review your competitive stats
          </p>
        </div>
        <button
          onClick={onBack}
          className="text-xs text-[#969DAA] hover:text-white px-3 py-1.5 rounded-lg border border-[#232B3E] hover:bg-[#181E2B] transition-colors"
        >
          Back to Dashboard
        </button>
      </div>

      {/* Main Identity Card */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#11151E] border border-[#232B3E] space-y-6">
        <form onSubmit={handleSave} className="max-w-md space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#969DAA] mb-2">
              Fighter Codename
            </label>
            <div className="flex items-center space-x-3">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                maxLength={24}
                className="flex-1 px-4 py-3 rounded-xl bg-[#181E2B] border border-[#232B3E] text-white text-sm focus:outline-none focus:border-[#45A7FF] transition-colors"
              />
              <button
                type="submit"
                disabled={isSaving || username === profile.username}
                className="px-5 py-3 rounded-xl bg-[#45A7FF] hover:bg-[#3b82f6] text-black font-black text-xs uppercase tracking-wider transition-colors disabled:opacity-40"
              >
                {isSaving ? 'Saving...' : savedSuccess ? 'Saved!' : 'Update'}
              </button>
            </div>
            {savedSuccess && (
              <p className="text-xs text-emerald-400 mt-1.5 flex items-center space-x-1">
                <Check className="w-3.5 h-3.5" />
                <span>Codename updated successfully.</span>
              </p>
            )}
            {error && (
              <p className="text-xs text-red-400 mt-1.5 flex items-center space-x-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{error}</span>
              </p>
            )}
          </div>
        </form>

        {/* Career Statistics */}
        <div className="pt-6 border-t border-[#232B3E]">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#45A7FF] mb-4">
            Authoritative Career Statistics
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[#181E2B]/80 border border-[#232B3E]">
              <div className="text-[10px] text-[#969DAA] uppercase font-bold">Total Matches</div>
              <div className="text-2xl font-black text-white mt-1">{profile.total_matches}</div>
            </div>
            <div className="p-4 rounded-xl bg-[#181E2B]/80 border border-[#232B3E]">
              <div className="text-[10px] text-[#38C98A] uppercase font-bold">Total Wins</div>
              <div className="text-2xl font-black text-[#38C98A] mt-1">{profile.total_wins}</div>
            </div>
            <div className="p-4 rounded-xl bg-[#181E2B]/80 border border-[#232B3E]">
              <div className="text-[10px] text-[#FF5D63] uppercase font-bold">Total Losses</div>
              <div className="text-2xl font-black text-[#FF5D63] mt-1">{profile.total_losses}</div>
            </div>
            <div className="p-4 rounded-xl bg-[#181E2B]/80 border border-[#232B3E]">
              <div className="text-[10px] text-[#45A7FF] uppercase font-bold">Win Rate</div>
              <div className="text-2xl font-black text-[#45A7FF] mt-1">{winRate}%</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
