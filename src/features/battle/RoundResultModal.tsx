import React, { useEffect } from 'react';
import { Trophy, ArrowRight, Scale } from 'lucide-react';
import { sound } from '@/lib/sound';

interface RoundResultModalProps {
  roundNumber: number;
  winnerPlayerId: string | null;
  isDraw: boolean;
  player1Name: string;
  player2Name: string;
  player1Score: number;
  player2Score: number;
  p1ClashScore: number;
  p2ClashScore: number;
  p1Variance: number;
  p2Variance: number;
  onAdvanceRound: () => void;
  isAdvancing: boolean;
  currentUserId: string;
}

export const RoundResultModal: React.FC<RoundResultModalProps> = ({
  roundNumber,
  winnerPlayerId,
  isDraw,
  player1Name,
  player2Name,
  player1Score,
  player2Score,
  p1ClashScore,
  p2ClashScore,
  p1Variance,
  p2Variance,
  onAdvanceRound,
  isAdvancing,
  currentUserId,
}) => {
  useEffect(() => {
    if (isDraw) {
      sound.playClash();
    } else {
      sound.playVictory();
    }
  }, [isDraw]);

  const winnerName = isDraw ? 'DRAW' : winnerPlayerId === currentUserId ? 'YOU WON THE ROUND!' : 'OPPONENT WON';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md rounded-3xl bg-[#11151E] border border-[#232B3E] p-6 sm:p-8 text-center shadow-2xl overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#38C98A]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="text-[11px] font-bold text-[#969DAA] uppercase tracking-widest mb-1">
          Round {roundNumber} Resolved
        </div>

        <div className="flex items-center justify-center mb-4">
          <div className="w-16 h-16 rounded-2xl bg-[#38C98A]/10 border border-[#38C98A]/30 flex items-center justify-center text-[#38C98A]">
            {isDraw ? <Scale className="w-8 h-8" /> : <Trophy className="w-8 h-8" />}
          </div>
        </div>

        <h3 className="text-2xl sm:text-3xl font-black text-white font-heading uppercase tracking-wide mb-2">
          {winnerName}
        </h3>

        <p className="text-xs text-[#969DAA] mb-6">
          {isDraw
            ? 'Both battle scores were identical! Zero points awarded.'
            : 'Authoritative server battle calculation concluded.'}
        </p>

        {/* Combat Score Clash Comparison */}
        <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-[#181E2B]/80 border border-[#232B3E] mb-6">
          <div>
            <div className="text-[10px] text-[#45A7FF] font-bold uppercase truncate">
              {player1Name}
            </div>
            <div className="text-2xl font-black font-mono text-white mt-0.5">
              {p1ClashScore.toFixed(2)}
            </div>
            <div className="text-[10px] text-[#969DAA]">
              Var: {p1Variance >= 0 ? `+${p1Variance}` : p1Variance}
            </div>
          </div>

          <div>
            <div className="text-[10px] text-[#FF5D63] font-bold uppercase truncate">
              {player2Name}
            </div>
            <div className="text-2xl font-black font-mono text-white mt-0.5">
              {p2ClashScore.toFixed(2)}
            </div>
            <div className="text-[10px] text-[#969DAA]">
              Var: {p2Variance >= 0 ? `+${p2Variance}` : p2Variance}
            </div>
          </div>
        </div>

        {/* Current Match Scoreboard */}
        <div className="flex items-center justify-between text-xs py-2.5 px-4 rounded-xl bg-[#090B10] border border-[#232B3E] mb-6">
          <span className="text-[#969DAA] font-semibold">Total Match Points</span>
          <div className="font-mono font-bold text-white space-x-3">
            <span className="text-[#45A7FF]">{player1Score}</span>
            <span className="text-[#969DAA]">-</span>
            <span className="text-[#FF5D63]">{player2Score}</span>
          </div>
        </div>

        <button
          onClick={onAdvanceRound}
          disabled={isAdvancing}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-[#45A7FF] to-[#38C98A] text-black font-black text-sm uppercase tracking-wider hover:opacity-95 transition-all shadow-glow-victory flex items-center justify-center space-x-2"
        >
          {isAdvancing ? (
            <span>Drawing Next Round Fighters...</span>
          ) : (
            <>
              <span>Next Round</span>
              <ArrowRight className="w-4 h-4 text-black" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
