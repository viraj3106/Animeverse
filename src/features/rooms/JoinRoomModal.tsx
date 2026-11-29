import React, { useState } from 'react';
import { X, Users, ArrowRight } from 'lucide-react';
import { Room } from '@/types/game';
import { RoomService } from '@/services/roomService';
import { sound } from '@/lib/sound';

interface JoinRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRoomJoined: (room: Room) => void;
  initialCode?: string;
}

export const JoinRoomModal: React.FC<JoinRoomModalProps> = ({
  isOpen,
  onClose,
  onRoomJoined,
  initialCode = '',
}) => {
  const [code, setCode] = useState(initialCode);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) {
      setError('Please enter a 6-character room code');
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      sound.playPowerReveal();
      const room = await RoomService.joinRoom(code);
      onRoomJoined(room);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Could not join room';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl bg-[#11151E] border border-[#232B3E] p-6 sm:p-8 shadow-2xl">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-[#969DAA] hover:text-white p-1 rounded-lg hover:bg-[#181E2B] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-[#38C98A]/10 text-[#38C98A] flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-white font-heading uppercase">
              Join Match Room
            </h3>
            <p className="text-xs text-[#969DAA]">
              Enter 6-character room invitation code
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-950/60 border border-red-500/40 text-red-200 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleJoin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#969DAA] mb-2">
              Room Invitation Code
            </label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="e.g. 7F9A2B"
              maxLength={8}
              autoFocus
              className="w-full px-4 py-3.5 rounded-xl bg-[#181E2B] border border-[#232B3E] text-white text-center text-2xl font-mono font-black tracking-widest placeholder-[#969DAA]/30 focus:outline-none focus:border-[#38C98A] transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading || !code.trim()}
            className="w-full py-3.5 rounded-xl bg-[#38C98A] hover:bg-emerald-400 text-black font-black text-sm uppercase tracking-wider transition-colors disabled:opacity-50 shadow-glow-victory flex items-center justify-center space-x-2"
          >
            {isLoading ? (
              <span>Connecting to Room...</span>
            ) : (
              <>
                <span>Enter Room Seat</span>
                <ArrowRight className="w-4 h-4 text-black" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
