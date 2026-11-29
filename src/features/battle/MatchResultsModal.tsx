import React, { useEffect } from 'react';
import { Trophy, RefreshCw, Home, Scale } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Match } from '@/types/game';
import { sound } from '@/lib/sound';

interface MatchResultsModalProps {
  match: Match;
  player1Name: string;
  player2Name: string;
  currentUserId: string;
  onRematch: () => void;
  onReturnToDashboard: () => void;
}

export const MatchResultsModal: React.FC<MatchResultsModalProps> = ({
  match,
  player1Name,
  player2Name,
  currentUserId,
  onRematch,
  onReturnToDashboard,
}) => {
  const isWinner = match.winner_id === currentUserId;
  const isDraw = match.is_draw;

  useEffect(() => {
    sound.playVictory();
    if (isWinner) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  }, [isWinner]);

  let outcomeTitle = 'MATCH DRAW';
  if (match.winner_id) {
    if (match.winner_id === match.player1_id) {
      outcomeTitle = `${player1Name.toUpperCase()} VICTORIOUS!`;
    } else {
      outcomeTitle = `${player2Name.toUpperCase()} VICTORIOUS!`;
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg rounded-3xl bg-[#11151E] border border-[#232B3E] p-8 text-center shadow-2xl overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="text-xs font-bold text-[#FF5D63] uppercase tracking-widest mb-2">
          {match.game_mode === 'best_of_10' ? 'Best of 10 Concluded' : 'Match Finalized'}
        </div>

        <div className="flex items-center justify-center mb-4">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 p-[2px] shadow-glow-victory">
            <div className="w-full h-full bg-[#090B10] rounded-[14px] flex items-center justify-center text-amber-400">
              {isDraw ? <Scale className="w-10 h-10" /> : <Trophy className="w-10 h-10" />}
            </div>
          </div>
        </div>

        <h2 className="text-3xl sm:text-4xl font-black text-white font-heading uppercase tracking-wide mb-2">
          {outcomeTitle}
        </h2>

        <p className="text-xs text-[#969DAA] mb-8">
          All 10 rounds completed. Official scores sealed into PostgreSQL match records.
        </p>

        {/* Final Score Clash Display */}
        <div className="grid grid-cols-2 gap-4 p-6 rounded-2xl bg-[#181E2B] border border-[#232B3E] mb-8">
          <div className="text-left">
            <div className="text-xs font-bold text-[#45A7FF] uppercase truncate">
              {player1Name} (P1)
            </div>
            <div className="text-4xl font-black font-mono text-white mt-1">
              {match.player1_score}
            </div>
            <div className="text-[10px] text-[#969DAA] mt-1 font-semibold">
              {match.winner_id === match.player1_id ? '🏆 WINNER' : 'FINAL SCORE'}
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs font-bold text-[#FF5D63] uppercase truncate">
              {player2Name} (P2)
            </div>
            <div className="text-4xl font-black font-mono text-white mt-1">
              {match.player2_score}
            </div>
            <div className="text-[10px] text-[#969DAA] mt-1 font-semibold">
              {match.winner_id === match.player2_id ? '🏆 WINNER' : 'FINAL SCORE'}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onRematch}
            className="w-full sm:w-auto flex-1 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#45A7FF] to-[#2563eb] text-black font-black text-xs uppercase tracking-wider hover:opacity-95 transition-opacity shadow-glow-p1 flex items-center justify-center space-x-2"
          >
            <RefreshCw className="w-4 h-4 text-black" />
            <span>Rematch</span>
          </button>

          <button
            onClick={onReturnToDashboard}
            className="w-full sm:w-auto flex-1 py-3.5 px-6 rounded-xl bg-[#181E2B] hover:bg-[#232B3E] border border-[#232B3E] text-white font-black text-xs uppercase tracking-wider transition-colors flex items-center justify-center space-x-2"
          >
            <Home className="w-4 h-4 text-[#969DAA]" />
            <span>Dashboard</span>
          </button>
        </div>
      </div>
    </div>
  );
};
