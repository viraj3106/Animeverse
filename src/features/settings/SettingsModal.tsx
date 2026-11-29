import React, { useState } from 'react';
import { X, Volume2, VolumeX, Database, ExternalLink } from 'lucide-react';
import { sound } from '@/lib/sound';
import { isSupabaseConfigured } from '@/lib/supabase';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [isMuted, setIsMuted] = useState(sound.getMuted());
  const configured = isSupabaseConfigured();

  if (!isOpen) return null;

  const handleToggleSound = () => {
    const next = !isMuted;
    sound.setMuted(next);
    setIsMuted(next);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-2xl bg-[#11151E] border border-[#232B3E] p-6 sm:p-8 shadow-2xl space-y-6">
        <button
          onClick={onClose}
          aria-label="Close settings"
          className="absolute top-4 right-4 text-[#969DAA] hover:text-white p-1 rounded-lg hover:bg-[#181E2B] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl font-black text-white font-heading uppercase">
          Settings & Environment
        </h3>

        {/* Audio Toggle */}
        <div className="p-4 rounded-xl bg-[#181E2B]/80 border border-[#232B3E] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {isMuted ? <VolumeX className="w-5 h-5 text-red-400" /> : <Volume2 className="w-5 h-5 text-[#38C98A]" />}
            <div>
              <div className="text-sm font-bold text-white">Synthesized Combat SFX</div>
              <p className="text-xs text-[#969DAA]">Procedural Web Audio API versus clash and whoosh effects</p>
            </div>
          </div>
          <button
            onClick={handleToggleSound}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors ${
              isMuted ? 'bg-zinc-800 text-zinc-400' : 'bg-[#38C98A] text-black font-black'
            }`}
          >
            {isMuted ? 'Muted' : 'Active'}
          </button>
        </div>

        {/* Supabase Status Card */}
        <div className="p-4 rounded-xl bg-[#181E2B]/80 border border-[#232B3E] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Database className="w-4 h-4 text-[#45A7FF]" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                Supabase Backend Status
              </span>
            </div>
            <span
              className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                configured
                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40'
                  : 'bg-amber-950 text-amber-400 border border-amber-500/40'
              }`}
            >
              {configured ? 'Connected' : 'Local Standalone Mode'}
            </span>
          </div>

          <p className="text-xs text-[#969DAA] leading-relaxed">
            {configured
              ? 'Authoritative PostgreSQL transactions and Supabase Realtime channels are active.'
              : 'Configure your real Supabase project by providing VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.'}
          </p>

          <div className="pt-2 flex items-center space-x-3 text-xs">
            <a
              href="https://supabase.com/dashboard"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#45A7FF] hover:underline flex items-center space-x-1 font-semibold"
            >
              <span>Supabase Dashboard</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-[#232B3E] hover:bg-zinc-700 text-white font-bold text-xs uppercase tracking-wider transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
};
