import React from 'react';
import { Swords, Users, Trophy, Flame } from 'lucide-react';
import { Profile, GameMode } from '@/types/game';
import { CHARACTERS_ROSTER } from '@/data/characters';
import { sound } from '@/lib/sound';

interface DashboardProps {
  profile: Profile;
  onCreateRoom: (mode: GameMode) => void;
  onJoinRoom: () => void;
  onViewHistory?: () => void;
  onViewProfile?: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  profile,
  onCreateRoom,
  onJoinRoom,
}) => {
  const winRate =
    profile.total_matches > 0
      ? Math.round((profile.total_wins / profile.total_matches) * 100)
      : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Player Profile Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#11151E] via-[#141A26] to-[#11151E] border border-[#232B3E] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#45A7FF] to-[#9D4EDD] p-[2px] shadow-glow-p1">
            <div className="w-full h-full bg-[#090B10] rounded-[14px] flex items-center justify-center font-black text-2xl text-white font-heading">
              {profile.username.charAt(0).toUpperCase()}
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-2xl font-black text-white font-heading tracking-wide">
                {profile.username}
              </h2>
              {profile.is_anonymous && (
                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#181E2B] text-[#969DAA] border border-[#232B3E]">
                  Guest Session
                </span>
              )}
            </div>
            <p className="text-xs text-[#969DAA] mt-0.5">
              Persistent Combat Record • Ready for Multiplayer
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-3 sm:gap-4 w-full md:w-auto">
          <div className="px-4 py-2.5 rounded-xl bg-[#181E2B]/80 border border-[#232B3E] text-center">
            <div className="text-[10px] text-[#969DAA] uppercase font-bold tracking-wider">Matches</div>
            <div className="text-xl font-black text-white">{profile.total_matches}</div>
          </div>
          <div className="px-4 py-2.5 rounded-xl bg-[#181E2B]/80 border border-[#232B3E] text-center">
            <div className="text-[10px] text-[#38C98A] uppercase font-bold tracking-wider">Wins</div>
            <div className="text-xl font-black text-[#38C98A]">{profile.total_wins}</div>
          </div>
          <div className="px-4 py-2.5 rounded-xl bg-[#181E2B]/80 border border-[#232B3E] text-center">
            <div className="text-[10px] text-[#FF5D63] uppercase font-bold tracking-wider">Losses</div>
            <div className="text-xl font-black text-[#FF5D63]">{profile.total_losses}</div>
          </div>
          <div className="px-4 py-2.5 rounded-xl bg-[#181E2B]/80 border border-[#232B3E] text-center">
            <div className="text-[10px] text-[#45A7FF] uppercase font-bold tracking-wider">Win Rate</div>
            <div className="text-xl font-black text-[#45A7FF]">{winRate}%</div>
          </div>
        </div>
      </div>

      {/* Battle Creation Actions */}
      <div>
        <h3 className="text-xs font-bold text-[#45A7FF] uppercase tracking-widest mb-4">
          Launch Real-Time 1v1 Room
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {/* Card 1: Endless Mode */}
          <div className="rounded-2xl bg-[#11151E] border border-[#232B3E] hover:border-[#45A7FF]/50 p-6 transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#45A7FF]/10 text-[#45A7FF] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Flame className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-[#181E2B] text-[#45A7FF] border border-[#45A7FF]/20">
                  Continuous
                </span>
              </div>
              <h4 className="text-xl font-extrabold text-white uppercase font-heading">
                Create Endless Room
              </h4>
              <p className="text-xs text-[#969DAA] mt-2 mb-6">
                Unlimited rounds without a fixed limit. Random assignment with strict 5-round cooldowns. Leave anytime.
              </p>
            </div>
            <button
              onClick={() => {
                sound.playClash();
                onCreateRoom('endless');
              }}
              className="w-full py-3 rounded-xl bg-[#45A7FF] hover:bg-[#3b82f6] text-black font-extrabold text-xs uppercase tracking-wider transition-colors shadow-glow-p1 flex items-center justify-center space-x-2"
            >
              <Swords className="w-4 h-4 text-black" />
              <span>Launch Endless</span>
            </button>
          </div>

          {/* Card 2: Best of 10 Mode */}
          <div className="rounded-2xl bg-[#11151E] border border-[#232B3E] hover:border-[#FF5D63]/50 p-6 transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#FF5D63]/10 text-[#FF5D63] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Trophy className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-[#181E2B] text-[#FF5D63] border border-[#FF5D63]/20">
                  Tournament
                </span>
              </div>
              <h4 className="text-xl font-extrabold text-white uppercase font-heading">
                Create Best of 10
              </h4>
              <p className="text-xs text-[#969DAA] mt-2 mb-6">
                Exactly 10 rounds of anime combat. 1 point per round win. Highest score takes match glory.
              </p>
            </div>
            <button
              onClick={() => {
                sound.playClash();
                onCreateRoom('best_of_10');
              }}
              className="w-full py-3 rounded-xl bg-[#FF5D63] hover:bg-red-500 text-white font-extrabold text-xs uppercase tracking-wider transition-colors shadow-glow-p2 flex items-center justify-center space-x-2"
            >
              <Swords className="w-4 h-4 text-white" />
              <span>Launch Best of 10</span>
            </button>
          </div>

          {/* Card 3: Join Room */}
          <div className="rounded-2xl bg-[#11151E] border border-[#232B3E] hover:border-[#38C98A]/50 p-6 transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#38C98A]/10 text-[#38C98A] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Users className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-[#181E2B] text-[#38C98A] border border-[#38C98A]/20">
                  Challenger
                </span>
              </div>
              <h4 className="text-xl font-extrabold text-white uppercase font-heading">
                Join Rival Room
              </h4>
              <p className="text-xs text-[#969DAA] mt-2 mb-6">
                Enter your opponent&apos;s 6-character room code or join via an invitation link to take Player 2 seat.
              </p>
            </div>
            <button
              onClick={() => {
                sound.playTick();
                onJoinRoom();
              }}
              className="w-full py-3 rounded-xl bg-[#181E2B] hover:bg-[#232B3E] border border-[#38C98A]/40 text-[#38C98A] font-extrabold text-xs uppercase tracking-wider transition-colors flex items-center justify-center space-x-2"
            >
              <Users className="w-4 h-4" />
              <span>Enter Room Code</span>
            </button>
          </div>
        </div>
      </div>

      {/* Roster Showcase Section */}
      <div className="rounded-2xl bg-[#11151E] border border-[#232B3E] p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="text-lg font-black text-white uppercase font-heading">
              Available Active Combatants ({CHARACTERS_ROSTER.length})
            </h4>
            <p className="text-xs text-[#969DAA]">
              Canonical combatants eligible for authoritative server assignment.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 pt-2">
          {CHARACTERS_ROSTER.slice(0, 12).map((char) => (
            <div
              key={char.id}
              className="p-3 rounded-xl bg-[#181E2B]/60 border border-[#232B3E] hover:border-[#45A7FF]/40 transition-colors"
            >
              <div className="text-[10px] font-bold text-[#45A7FF] uppercase tracking-wider">
                {char.anime_series_id}
              </div>
              <div className="font-bold text-xs text-white truncate mt-0.5">
                {char.name}
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#969DAA] mt-2 pt-2 border-t border-[#232B3E]">
                <span>PWR</span>
                <span className="font-mono font-bold text-white">{char.overall_power}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
