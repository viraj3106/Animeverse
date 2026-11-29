import React from 'react';
import { Character } from '@/types/game';
import { Shield, Zap, Wind, Brain, Sparkles } from 'lucide-react';

interface CharacterCardProps {
  playerNumber: 1 | 2;
  playerName: string;
  isCurrentUser: boolean;
  score: number;
  character: Character;
  isRevealing: boolean;
  battleVariance?: number | null;
  finalBattleScore?: number | null;
  isRoundWinner?: boolean;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({
  playerNumber,
  playerName,
  isCurrentUser,
  score,
  character,
  isRevealing,
  battleVariance,
  finalBattleScore,
  isRoundWinner,
}) => {
  const isP1 = playerNumber === 1;
  const accentColor = isP1 ? '#45A7FF' : '#FF5D63';
  const glowClass = isP1 ? 'border-[#45A7FF]/40 shadow-glow-p1' : 'border-[#FF5D63]/40 shadow-glow-p2';

  const universeBadgeColors: Record<string, string> = {
    mha: 'bg-[#FFB800]/10 text-[#FFB800] border-[#FFB800]/30',
    jjk: 'bg-[#9D4EDD]/10 text-[#9D4EDD] border-[#9D4EDD]/30',
    ds: 'bg-[#06D6A0]/10 text-[#06D6A0] border-[#06D6A0]/30',
  };

  const universeName: Record<string, string> = {
    mha: 'My Hero Academia',
    jjk: 'Jujutsu Kaisen',
    ds: 'Demon Slayer',
  };

  return (
    <div
      className={`relative rounded-3xl overflow-hidden border bg-[#11151E] transition-all duration-500 flex flex-col justify-between ${
        isRoundWinner ? 'ring-2 ring-[#38C98A] shadow-glow-victory' : glowClass
      }`}
    >
      {/* Fighter Header & Player Tag */}
      <div className="p-4 sm:p-5 flex items-center justify-between border-b border-[#232B3E] bg-[#090B10]/60 backdrop-blur-md">
        <div className="flex items-center space-x-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs text-black uppercase font-heading"
            style={{ backgroundColor: accentColor }}
          >
            P{playerNumber}
          </div>
          <div>
            <div className="text-xs font-bold text-white flex items-center space-x-1.5">
              <span>{playerName}</span>
              {isCurrentUser && (
                <span className="text-[10px] text-[#45A7FF] font-normal">(You)</span>
              )}
            </div>
            <div className="text-[10px] text-[#969DAA] uppercase font-semibold">
              Round Score: <span className="font-mono text-white font-bold">{score}</span>
            </div>
          </div>
        </div>

        {/* Overall Power Badge */}
        <div className="text-right">
          <div className="text-[10px] text-[#969DAA] font-bold uppercase tracking-wider">
            Overall Power
          </div>
          <div className="text-2xl font-black font-mono tracking-tight text-white flex items-center justify-end space-x-1">
            <span style={{ color: accentColor }}>{character.overall_power}</span>
          </div>
        </div>
      </div>

      {/* Visual Arena Frame */}
      <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-gradient-to-b from-[#141A26] to-[#090B10] flex items-center justify-center">
        {/* Animated Background Aura */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 40%, ${accentColor} 0%, transparent 70%)`,
          }}
        />

        {/* Character Image / High-contrast Silhouette Fallback */}
        <img
          src={character.image_url || character.fallback_silhouette_url}
          alt={character.name}
          onError={(e) => {
            // Graceful fallback to verified SVG silhouette if external image fails
            (e.target as HTMLImageElement).src = character.fallback_silhouette_url;
          }}
          className={`w-full h-full object-cover object-top transition-transform duration-700 ${
            isRevealing ? 'scale-110 blur-sm' : 'scale-100 blur-0'
          }`}
        />

        {/* Bottom Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#11151E] via-transparent to-transparent opacity-90" />

        {/* Name & Classification overlay */}
        <div className="absolute bottom-3 left-4 right-4">
          <div className="flex items-center space-x-2 mb-1">
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                universeBadgeColors[character.anime_series_id] || 'bg-zinc-800 text-white'
              }`}
            >
              {universeName[character.anime_series_id] || character.anime_series_id}
            </span>
            <span className="text-[11px] text-[#969DAA] truncate">
              {character.classification}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-white font-heading tracking-wide uppercase truncate drop-shadow-md">
            {character.name}
          </h3>
        </div>

        {/* Winner Tag */}
        {isRoundWinner && (
          <div className="absolute top-4 right-4 bg-[#38C98A] text-black font-black text-xs uppercase px-3 py-1 rounded-full shadow-glow-victory flex items-center space-x-1 animate-bounce">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ROUND WINNER (+1)</span>
          </div>
        )}
      </div>

      {/* Special Ability Feature Callout */}
      <div className="px-5 py-2.5 bg-[#181E2B]/50 border-y border-[#232B3E] flex items-center justify-between text-xs">
        <span className="text-[11px] text-[#969DAA] uppercase font-bold tracking-wider flex items-center space-x-1.5">
          <Sparkles className="w-3.5 h-3.5" style={{ color: accentColor }} />
          <span>Special Technique</span>
        </span>
        <span className="font-semibold text-white truncate max-w-[220px]">
          {character.special_ability_name}
        </span>
      </div>

      {/* Five Canonical Power Attributes */}
      <div className="p-5 space-y-2.5 bg-[#11151E]">
        {/* Attack */}
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span className="text-[#969DAA] flex items-center space-x-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Attack (30%)</span>
            </span>
            <span className="font-mono text-white">{character.attack}</span>
          </div>
          <div className="w-full bg-[#181E2B] rounded-full h-1.5 overflow-hidden">
            <div
              className="h-full rounded-full bg-amber-400 stat-bar-fill"
              style={{ width: `${character.attack}%` }}
            />
          </div>
        </div>

        {/* Defense */}
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span className="text-[#969DAA] flex items-center space-x-1.5">
              <Shield className="w-3.5 h-3.5 text-blue-400" />
              <span>Defense (20%)</span>
            </span>
            <span className="font-mono text-white">{character.defense}</span>
          </div>
          <div className="w-full bg-[#181E2B] rounded-full h-1.5 overflow-hidden">
            <div
              className="h-full rounded-full bg-blue-400 stat-bar-fill"
              style={{ width: `${character.defense}%` }}
            />
          </div>
        </div>

        {/* Speed */}
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span className="text-[#969DAA] flex items-center space-x-1.5">
              <Wind className="w-3.5 h-3.5 text-emerald-400" />
              <span>Speed (20%)</span>
            </span>
            <span className="font-mono text-white">{character.speed}</span>
          </div>
          <div className="w-full bg-[#181E2B] rounded-full h-1.5 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-400 stat-bar-fill"
              style={{ width: `${character.speed}%` }}
            />
          </div>
        </div>

        {/* Intelligence */}
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span className="text-[#969DAA] flex items-center space-x-1.5">
              <Brain className="w-3.5 h-3.5 text-purple-400" />
              <span>Intelligence (15%)</span>
            </span>
            <span className="font-mono text-white">{character.intelligence}</span>
          </div>
          <div className="w-full bg-[#181E2B] rounded-full h-1.5 overflow-hidden">
            <div
              className="h-full rounded-full bg-purple-400 stat-bar-fill"
              style={{ width: `${character.intelligence}%` }}
            />
          </div>
        </div>

        {/* Special Ability */}
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span className="text-[#969DAA] flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5 text-rose-400" />
              <span>Special Mastery (15%)</span>
            </span>
            <span className="font-mono text-white">{character.special_ability}</span>
          </div>
          <div className="w-full bg-[#181E2B] rounded-full h-1.5 overflow-hidden">
            <div
              className="h-full rounded-full bg-rose-400 stat-bar-fill"
              style={{ width: `${character.special_ability}%` }}
            />
          </div>
        </div>

        {/* Calculated Final Battle Score (When Round is Resolved) */}
        {finalBattleScore !== null && finalBattleScore !== undefined && (
          <div className="pt-3 mt-3 border-t border-[#232B3E] flex items-center justify-between text-xs">
            <div>
              <div className="text-[10px] text-[#969DAA] uppercase font-bold">
                Clash Score (P + V)
              </div>
              <div className="text-[11px] text-[#969DAA]">
                Variance:{' '}
                <span className={battleVariance && battleVariance >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                  {battleVariance && battleVariance >= 0 ? `+${battleVariance}` : battleVariance}
                </span>
              </div>
            </div>
            <div
              className="text-2xl font-black font-mono"
              style={{ color: isRoundWinner ? '#38C98A' : 'white' }}
            >
              {finalBattleScore.toFixed(2)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
