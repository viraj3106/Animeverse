import React, { useState } from 'react';
import { X, Swords, Flame, Trophy } from 'lucide-react';
import { GameMode, Room } from '@/types/game';
import { RoomService } from '@/services/roomService';
import { sound } from '@/lib/sound';

interface CreateRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRoomCreated: (room: Room) => void;
  initialMode?: GameMode;
}

export const CreateRoomModal: React.FC<CreateRoomModalProps> = ({
  isOpen,
  onClose,
  onRoomCreated,
  initialMode = 'best_of_10',
}) => {
  const [mode, setMode] = useState<GameMode>(initialMode);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCreate = async () => {
    setIsLoading(true);
    setError(null);
    try {
      sound.playPowerReveal();
      const room = await RoomService.createRoom(mode);
      onRoomCreated(room);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to create room';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-2xl bg-[#11151E] border border-[#232B3E] p-6 sm:p-8 shadow-2xl">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-[#969DAA] hover:text-white p-1 rounded-lg hover:bg-[#181E2B] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-[#45A7FF]/10 text-[#45A7FF] flex items-center justify-center">
            <Swords className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-white font-heading uppercase">
              Host Combat Room
            </h3>
            <p className="text-xs text-[#969DAA]">
              Choose match rules and generate invite code
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-950/60 border border-red-500/40 text-red-200 text-xs">
            {error}
          </div>
        )}

        <div className="space-y-4 mb-6">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#969DAA]">
            Select Battle Format
          </label>

          {/* Mode Option 1: Best of 10 */}
          <div
            onClick={() => setMode('best_of_10')}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              mode === 'best_of_10'
                ? 'bg-[#181E2B] border-[#FF5D63] shadow-glow-p2'
                : 'bg-[#141A26] border-[#232B3E] opacity-70 hover:opacity-100'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center space-x-2 font-black text-white uppercase text-sm font-heading">
                <Trophy className="w-4 h-4 text-[#FF5D63]" />
                <span>Best of 10 Tournament</span>
              </div>
              <span className="text-[10px] font-bold text-[#FF5D63] bg-[#FF5D63]/10 px-2 py-0.5 rounded">
                10 Rounds Fixed
              </span>
            </div>
            <p className="text-xs text-[#969DAA]">
              Exactly 10 completed rounds. 1 pt per win. Highest score claims match victory. Equal scores resolve to a draw.
            </p>
          </div>

          {/* Mode Option 2: Endless */}
          <div
            onClick={() => setMode('endless')}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              mode === 'endless'
                ? 'bg-[#181E2B] border-[#45A7FF] shadow-glow-p1'
                : 'bg-[#141A26] border-[#232B3E] opacity-70 hover:opacity-100'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center space-x-2 font-black text-white uppercase text-sm font-heading">
                <Flame className="w-4 h-4 text-[#45A7FF]" />
                <span>Endless Mode</span>
              </div>
              <span className="text-[10px] font-bold text-[#45A7FF] bg-[#45A7FF]/10 px-2 py-0.5 rounded">
                Continuous
              </span>
            </div>
            <p className="text-xs text-[#969DAA]">
              Unlimited combat rounds until either player leaves. 5-round cooldown ensures fresh character draws every round.
            </p>
          </div>
        </div>

        <button
          onClick={handleCreate}
          disabled={isLoading}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#45A7FF] to-[#2563eb] text-black font-black text-sm uppercase tracking-wider hover:opacity-95 transition-opacity disabled:opacity-50 shadow-glow-p1 flex items-center justify-center space-x-2"
        >
          {isLoading ? (
            <span>Generating Private Room...</span>
          ) : (
            <>
              <Swords className="w-4 h-4 text-black" />
              <span>Create Room & Get Code</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
