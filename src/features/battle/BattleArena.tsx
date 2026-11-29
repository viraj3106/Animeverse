import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles } from 'lucide-react';
import { Profile } from '@/types/game';
import { CharacterCard } from './CharacterCard';
import { RoundResultModal } from './RoundResultModal';
import { MatchResultsModal } from './MatchResultsModal';
import { MatchService, CompleteMatchState } from '@/services/matchService';
import { sound } from '@/lib/sound';

interface BattleArenaProps {
  initialMatchState: CompleteMatchState;
  currentProfile: Profile;
  onReturnToDashboard: () => void;
}

export const BattleArena: React.FC<BattleArenaProps> = ({
  initialMatchState,
  currentProfile,
  onReturnToDashboard,
}) => {
  const [matchState, setMatchState] = useState<CompleteMatchState>(initialMatchState);
  const [battlePhase, setBattlePhase] = useState<'revealing' | 'clashing' | 'resolved'>('revealing');
  const [isResolving, setIsResolving] = useState(false);
  const [isAdvancing, setIsAdvancing] = useState(false);
  const [showRoundModal, setShowRoundModal] = useState(false);
  const [showMatchModal, setShowMatchModal] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { match, round, participant1, participant2 } = matchState;

  const isPlayer1 = currentProfile.id === match.player1_id;

  // Trigger Automatic Battle Calculation after reveal sequence
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (battlePhase === 'revealing' && round.status === 'revealing') {
      sound.playPowerReveal();
      timer = setTimeout(() => {
        setBattlePhase('clashing');
        sound.playClash();
      }, 1400);
    }
    return () => clearTimeout(timer);
  }, [battlePhase, round.status]);

  // Execute Server Battle Resolution during clashing phase
  const executeResolution = useCallback(async () => {
    if (isResolving || round.status === 'resolved') return;
    setIsResolving(true);
    setError(null);

    try {
      const res = await MatchService.resolveRound(match.id, round.round_number);
      // Re-fetch ground truth state
      const updated = await MatchService.getMatchState(match.id);
      setMatchState(updated);
      setBattlePhase('resolved');

      if (res.match_completed || updated.match.status === 'completed') {
        setShowMatchModal(true);
      } else {
        setShowRoundModal(true);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error during battle resolution';
      setError(msg);
    } finally {
      setIsResolving(false);
    }
  }, [isResolving, round.status, match.id, round.round_number]);

  useEffect(() => {
    if (battlePhase === 'clashing' && round.status !== 'resolved') {
      const timer = setTimeout(() => {
        executeResolution();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [battlePhase, round.status, executeResolution]);

  // Advance to next round
  const handleAdvanceRound = async () => {
    setIsAdvancing(true);
    setShowRoundModal(false);
    setError(null);

    try {
      const nextState = await MatchService.advanceRound(match.id);
      setMatchState(nextState);
      setBattlePhase('revealing');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to advance round';
      setError(msg);
    } finally {
      setIsAdvancing(false);
    }
  };

  // Forfeit / Leave Match voluntarily
  const handleForfeit = async () => {
    if (window.confirm('Are you sure you want to forfeit this match? Your opponent will be awarded victory.')) {
      try {
        await MatchService.forfeitMatch(match.id);
        onReturnToDashboard();
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Failed to forfeit';
        setError(msg);
      }
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] pb-12 overflow-x-hidden">
      {/* Background Arena FX */}
      <div className="absolute inset-0 arena-grid-bg opacity-30 pointer-events-none" />
      <div className="absolute inset-0 arena-radial-p1 pointer-events-none" />
      <div className="absolute inset-0 arena-radial-p2 pointer-events-none" />

      {/* Top Arena Navigation & Info Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#232B3E] pb-4">
          <div className="flex items-center space-x-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <h1 className="text-xl sm:text-2xl font-black text-white font-heading uppercase tracking-wide">
              LIVE BATTLE ARENA
            </h1>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#181E2B] text-[#45A7FF] border border-[#232B3E]">
              {match.game_mode === 'best_of_10' ? 'Best of 10' : 'Endless'}
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={handleForfeit}
              className="text-xs text-rose-400 hover:text-rose-300 px-3 py-1.5 rounded-lg border border-rose-500/30 hover:bg-rose-950/40 transition-colors font-semibold"
            >
              Forfeit Match
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-red-950/60 border border-red-500/40 text-red-200 text-xs">
            {error}
          </div>
        )}
      </div>

      {/* Central Arena Battlefield (Split-Screen Layout) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* LEFT: Player 1 Fighter */}
          <div className="lg:col-span-5 order-1">
            {participant1.character && (
              <CharacterCard
                playerNumber={1}
                playerName={isPlayer1 ? currentProfile.username : 'Opponent'}
                isCurrentUser={isPlayer1}
                score={match.player1_score}
                character={participant1.character}
                isRevealing={battlePhase === 'revealing'}
                battleVariance={round.status === 'resolved' ? participant1.variance : null}
                finalBattleScore={round.status === 'resolved' ? participant1.battle_score : null}
                isRoundWinner={round.status === 'resolved' && participant1.is_winner}
              />
            )}
          </div>

          {/* CENTER: VS Indicator & Round Status */}
          <div className="lg:col-span-2 order-2 flex flex-col items-center justify-center py-4 sm:py-6">
            {/* Round Badge */}
            <div className="px-4 py-1.5 rounded-full bg-[#181E2B] border border-[#232B3E] text-xs font-black uppercase tracking-widest text-white mb-4 shadow-lg">
              {match.game_mode === 'best_of_10' ? (
                <span>Round {round.round_number} / 10</span>
              ) : (
                <span>Round {round.round_number}</span>
              )}
            </div>

            {/* VS Clash Icon */}
            <div
              className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#45A7FF] via-[#9D4EDD] to-[#FF5D63] p-[3px] shadow-2xl flex items-center justify-center transition-transform ${
                battlePhase === 'clashing' ? 'scale-110 animate-versus-clash' : 'scale-100'
              }`}
            >
              <div className="w-full h-full bg-[#090B10] rounded-full flex flex-col items-center justify-center">
                <span className="font-heading font-black text-2xl sm:text-3xl tracking-tighter text-transparent bg-gradient-to-r from-[#45A7FF] to-[#FF5D63] bg-clip-text">
                  VS
                </span>
              </div>
            </div>

            {/* Battle Status Indicator */}
            <div className="mt-4 text-center">
              {battlePhase === 'revealing' && (
                <div className="text-xs font-bold text-[#45A7FF] animate-pulse">
                  Revealing Combatants...
                </div>
              )}
              {battlePhase === 'clashing' && (
                <div className="text-xs font-extrabold text-[#FF5D63] flex items-center space-x-1.5 animate-bounce">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Clashing Powers...</span>
                </div>
              )}
              {battlePhase === 'resolved' && (
                <div className="text-xs font-extrabold text-[#38C98A]">
                  {round.is_draw ? 'Round Draw!' : 'Outcome Sealed!'}
                </div>
              )}
            </div>

            {/* Match Scoreboard */}
            <div className="mt-4 px-4 py-2 rounded-xl bg-[#11151E] border border-[#232B3E] flex items-center space-x-4">
              <span className="font-mono font-black text-xl text-[#45A7FF]">
                {match.player1_score}
              </span>
              <span className="text-xs font-bold text-[#969DAA]">-</span>
              <span className="font-mono font-black text-xl text-[#FF5D63]">
                {match.player2_score}
              </span>
            </div>
          </div>

          {/* RIGHT: Player 2 Fighter */}
          <div className="lg:col-span-5 order-3">
            {participant2.character && (
              <CharacterCard
                playerNumber={2}
                playerName={!isPlayer1 ? currentProfile.username : 'Opponent'}
                isCurrentUser={!isPlayer1}
                score={match.player2_score}
                character={participant2.character}
                isRevealing={battlePhase === 'revealing'}
                battleVariance={round.status === 'resolved' ? participant2.variance : null}
                finalBattleScore={round.status === 'resolved' ? participant2.battle_score : null}
                isRoundWinner={round.status === 'resolved' && participant2.is_winner}
              />
            )}
          </div>
        </div>
      </div>

      {/* Round Result Modal */}
      {showRoundModal && (
        <RoundResultModal
          roundNumber={round.round_number}
          winnerPlayerId={round.winner_id ?? null}
          isDraw={round.is_draw}
          player1Name={isPlayer1 ? currentProfile.username : 'Opponent (P1)'}
          player2Name={!isPlayer1 ? currentProfile.username : 'Opponent (P2)'}
          player1Score={match.player1_score}
          player2Score={match.player2_score}
          p1ClashScore={participant1.battle_score}
          p2ClashScore={participant2.battle_score}
          p1Variance={participant1.variance}
          p2Variance={participant2.variance}
          onAdvanceRound={handleAdvanceRound}
          isAdvancing={isAdvancing}
          currentUserId={currentProfile.id}
        />
      )}

      {/* Match Results Modal (Concluded Best of 10) */}
      {showMatchModal && (
        <MatchResultsModal
          match={match}
          player1Name={isPlayer1 ? currentProfile.username : 'Player 1'}
          player2Name={!isPlayer1 ? currentProfile.username : 'Player 2'}
          currentUserId={currentProfile.id}
          onRematch={() => {
            setShowMatchModal(false);
            onReturnToDashboard();
          }}
          onReturnToDashboard={onReturnToDashboard}
        />
      )}
    </div>
  );
};
