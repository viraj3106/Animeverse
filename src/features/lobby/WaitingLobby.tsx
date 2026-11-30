import React, { useState, useEffect } from 'react';
import { Copy, Check, Users, Swords, Shield, AlertCircle, RefreshCw } from 'lucide-react';
import { Room, Profile } from '@/types/game';
import { RoomService } from '@/services/roomService';
import { MatchService } from '@/services/matchService';
import { sound } from '@/lib/sound';

interface WaitingLobbyProps {
  room: Room;
  currentProfile: Profile;
  onMatchStarted: (matchId: string) => void;
  onLeaveRoom: () => void;
}

export const WaitingLobby: React.FC<WaitingLobbyProps> = ({
  room: initialRoom,
  currentProfile,
  onMatchStarted,
  onLeaveRoom,
}) => {
  const [room, setRoom] = useState<Room>(initialRoom);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isTogglingReady, setIsTogglingReady] = useState(false);
  const [isStartingMatch, setIsStartingMatch] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isPlayer1 = room.player1_id === currentProfile.id;
  const isPlayer2 = room.player2_id === currentProfile.id;
  const isCurrentUserReady = isPlayer1 ? room.player1_ready : room.player2_ready;
  const bothReady = room.player1_ready && room.player2_ready && room.player2_id !== null;

  // Real-time synchronization subscription
  useEffect(() => {
    const unsubscribe = RoomService.subscribeToRoom(room.id, (updatedRoom) => {
      setRoom(updatedRoom);
      if (updatedRoom.current_match_id && updatedRoom.status === 'in_progress') {
        sound.playClash();
        onMatchStarted(updatedRoom.current_match_id);
      }
    });

    return () => {
      unsubscribe();
    };
  }, [room.id, onMatchStarted]);

  const copyRoomCode = () => {
    sound.playTick();
    navigator.clipboard.writeText(room.room_code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const copyInviteLink = () => {
    sound.playTick();
    const baseUrl = window.location.href.split('?')[0].replace(/\/$/, '');
    const url = `${baseUrl}/?join=${room.room_code}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const toggleReady = async () => {
    setIsTogglingReady(true);
    setError(null);
    try {
      sound.playTick();
      const nextState = !isCurrentUserReady;
      const updated = await RoomService.setPlayerReady(room.id, nextState);
      setRoom(updated);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to update ready state';
      setError(msg);
    } finally {
      setIsTogglingReady(false);
    }
  };

  const handleStartMatch = async () => {
    setIsStartingMatch(true);
    setError(null);
    try {
      sound.playClash();
      const res = await MatchService.startMatch(room.id);
      onMatchStarted(res.match_id);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to start match';
      setError(msg);
      setIsStartingMatch(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#232B3E] pb-6">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <h2 className="text-2xl font-black text-white font-heading uppercase">
              Combat Room #{room.room_code}
            </h2>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#181E2B] text-[#45A7FF] border border-[#232B3E]">
              {room.game_mode === 'best_of_10' ? 'Best of 10' : 'Endless Mode'}
            </span>
          </div>
          <p className="text-xs text-[#969DAA] mt-1">
            Private 2-player lobby. Both combatants must confirm readiness to clash.
          </p>
        </div>

        <button
          onClick={onLeaveRoom}
          className="text-xs text-[#969DAA] hover:text-white px-3 py-1.5 rounded-lg border border-[#232B3E] hover:bg-[#181E2B] transition-colors"
        >
          Leave Room
        </button>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-500/40 text-red-200 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Shareable Invite Code Box */}
      <div className="rounded-2xl bg-[#11151E] border border-[#232B3E] p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#969DAA]">
            Room Invitation Code
          </div>
          <div className="text-3xl font-mono font-black text-white tracking-widest mt-0.5">
            {room.room_code}
          </div>
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <button
            onClick={copyRoomCode}
            className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-[#181E2B] hover:bg-[#232B3E] border border-[#232B3E] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-colors"
          >
            {copiedCode ? <Check className="w-4 h-4 text-[#38C98A]" /> : <Copy className="w-4 h-4" />}
            <span>{copiedCode ? 'Copied Code' : 'Copy Code'}</span>
          </button>

          <button
            onClick={copyInviteLink}
            className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-[#45A7FF]/10 hover:bg-[#45A7FF]/20 border border-[#45A7FF]/30 text-[#45A7FF] text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-colors"
          >
            {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copiedLink ? 'Link Copied' : 'Copy Direct Link'}</span>
          </button>
        </div>
      </div>

      {/* Player Seats Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Player 1 Seat (Host) */}
        <div
          className={`rounded-2xl p-6 border transition-all ${
            room.player1_ready
              ? 'bg-[#181E2B] border-[#45A7FF] shadow-glow-p1'
              : 'bg-[#11151E] border-[#232B3E]'
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#45A7FF] bg-[#45A7FF]/10 px-2 py-0.5 rounded">
              Player 1 (Host)
            </span>
            <span
              className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                room.player1_ready
                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40'
                  : 'bg-zinc-800 text-zinc-400'
              }`}
            >
              {room.player1_ready ? 'READY' : 'NOT READY'}
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#45A7FF] to-blue-700 p-[2px]">
              <div className="w-full h-full bg-[#090B10] rounded-[10px] flex items-center justify-center text-xl font-black text-white font-heading">
                P1
              </div>
            </div>
            <div>
              <div className="font-extrabold text-white text-base">
                {isPlayer1 ? currentProfile.username : 'Opponent (Host)'}
              </div>
              <div className="text-xs text-[#38C98A] flex items-center space-x-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38C98A]" />
                <span>Connected Online</span>
              </div>
            </div>
          </div>
        </div>

        {/* Player 2 Seat (Challenger) */}
        <div
          className={`rounded-2xl p-6 border transition-all ${
            room.player2_id
              ? room.player2_ready
                ? 'bg-[#181E2B] border-[#FF5D63] shadow-glow-p2'
                : 'bg-[#11151E] border-[#232B3E]'
              : 'bg-[#11151E]/60 border-dashed border-[#232B3E]'
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF5D63] bg-[#FF5D63]/10 px-2 py-0.5 rounded">
              Player 2 (Challenger)
            </span>
            {room.player2_id && (
              <span
                className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                  room.player2_ready
                    ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40'
                    : 'bg-zinc-800 text-zinc-400'
                }`}
              >
                {room.player2_ready ? 'READY' : 'NOT READY'}
              </span>
            )}
          </div>

          {room.player2_id ? (
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#FF5D63] to-red-800 p-[2px]">
                <div className="w-full h-full bg-[#090B10] rounded-[10px] flex items-center justify-center text-xl font-black text-white font-heading">
                  P2
                </div>
              </div>
              <div>
                <div className="font-extrabold text-white text-base">
                  {isPlayer2 ? currentProfile.username : 'Rival Challenger'}
                </div>
                <div className="text-xs text-[#38C98A] flex items-center space-x-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38C98A]" />
                  <span>Connected Online</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-4 text-center">
              <div className="w-10 h-10 rounded-full bg-[#181E2B] flex items-center justify-center text-[#969DAA] mb-2 animate-pulse">
                <Users className="w-5 h-5" />
              </div>
              <div className="text-sm font-bold text-white">Waiting for Challenger...</div>
              <p className="text-xs text-[#969DAA] mt-0.5">
                Share code <span className="text-[#FF5D63] font-mono font-bold">{room.room_code}</span> with your rival
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Action Bar */}
      <div className="p-6 rounded-2xl bg-[#11151E] border border-[#232B3E] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-white uppercase tracking-wider">
            {bothReady ? 'Both Combatants Ready!' : 'Readiness Requirement'}
          </div>
          <p className="text-xs text-[#969DAA] mt-0.5">
            {bothReady
              ? 'Click Start Match to spawn round 1 characters and enter the arena.'
              : 'Toggle your ready state when you are prepared for combat.'}
          </p>
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto">
          {/* Toggle Ready Button */}
          <button
            onClick={toggleReady}
            disabled={isTogglingReady}
            className={`flex-1 sm:flex-none px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 ${
              isCurrentUserReady
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                : 'bg-[#181E2B] hover:bg-[#232B3E] border border-[#232B3E] text-white'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>{isCurrentUserReady ? 'You Are Ready' : 'Set Ready'}</span>
          </button>

          {/* Start Match Button (Host only, enabled when both ready) */}
          <button
            onClick={handleStartMatch}
            disabled={!bothReady || isStartingMatch}
            className="flex-1 sm:flex-none px-8 py-3 rounded-xl bg-gradient-to-r from-[#FF5D63] to-[#ef4444] text-white font-black text-xs uppercase tracking-wider hover:opacity-95 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-glow-p2 flex items-center justify-center space-x-2"
          >
            {isStartingMatch ? (
              <RefreshCw className="w-4 h-4 animate-spin text-white" />
            ) : (
              <Swords className="w-4 h-4 text-white" />
            )}
            <span>{isStartingMatch ? 'Initializing...' : 'Start Match'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
