import React from 'react';
import { Swords, Volume2, VolumeX, User, History, Settings as SettingsIcon } from 'lucide-react';
import { Profile, ScreenState } from '@/types/game';
import { sound } from '@/lib/sound';

interface HeaderProps {
  currentScreen: ScreenState;
  onNavigate: (screen: ScreenState) => void;
  profile: Profile | null;
  onOpenSettings: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentScreen,
  onNavigate,
  profile,
  onOpenSettings,
}) => {
  const [isMuted, setIsMuted] = React.useState(sound.getMuted());

  const toggleSound = () => {
    const next = !isMuted;
    sound.setMuted(next);
    setIsMuted(next);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#090B10]/90 backdrop-blur-md border-b border-[#232B3E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <button
          onClick={() => onNavigate(profile ? 'dashboard' : 'landing')}
          className="flex items-center space-x-3 group text-left focus:outline-none"
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#45A7FF] via-[#9D4EDD] to-[#FF5D63] p-[2px] transition-transform group-hover:scale-105">
            <div className="w-full h-full bg-[#090B10] rounded-[6px] flex items-center justify-center">
              <Swords className="w-5 h-5 text-[#45A7FF]" />
            </div>
          </div>
          <div>
            <div className="font-extrabold tracking-widest text-lg font-heading text-white flex items-center space-x-1">
              <span>ANIME</span>
              <span className="text-[#FF5D63]">VERSE</span>
            </div>
            <div className="text-[10px] text-[#969DAA] tracking-wider uppercase font-semibold">
              Server-Authoritative 1v1
            </div>
          </div>
        </button>

        {/* Navigation items */}
        <div className="flex items-center space-x-3">
          {profile && currentScreen !== 'battle' && currentScreen !== 'lobby' && (
            <>
              <button
                onClick={() => onNavigate('dashboard')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold tracking-wider uppercase transition-colors ${
                  currentScreen === 'dashboard'
                    ? 'bg-[#181E2B] text-[#45A7FF] border border-[#45A7FF]/30'
                    : 'text-[#969DAA] hover:text-white'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => onNavigate('history')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold tracking-wider uppercase transition-colors flex items-center space-x-1.5 ${
                  currentScreen === 'history'
                    ? 'bg-[#181E2B] text-[#45A7FF] border border-[#45A7FF]/30'
                    : 'text-[#969DAA] hover:text-white'
                }`}
              >
                <History className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">History</span>
              </button>
              <button
                onClick={() => onNavigate('profile')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold tracking-wider uppercase transition-colors flex items-center space-x-1.5 ${
                  currentScreen === 'profile'
                    ? 'bg-[#181E2B] text-[#45A7FF] border border-[#45A7FF]/30'
                    : 'text-[#969DAA] hover:text-white'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{profile.username}</span>
              </button>
            </>
          )}

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            className="p-2 rounded-lg bg-[#181E2B] border border-[#232B3E] text-[#969DAA] hover:text-white transition-colors"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-[#38C98A]" />}
          </button>

          {/* Settings */}
          <button
            onClick={onOpenSettings}
            aria-label="Settings"
            className="p-2 rounded-lg bg-[#181E2B] border border-[#232B3E] text-[#969DAA] hover:text-white transition-colors"
          >
            <SettingsIcon className="w-4 h-4" />
          </button>

          {/* Auth Button if not signed in */}
          {!profile && currentScreen === 'landing' && (
            <button
              onClick={() => onNavigate('auth')}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#45A7FF] to-[#3b82f6] text-black font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity shadow-glow-p1"
            >
              Sign In / Guest
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
