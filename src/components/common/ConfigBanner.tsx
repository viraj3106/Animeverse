import React from 'react';
import { isSupabaseConfigured } from '@/lib/supabase';
import { AlertTriangle, ExternalLink } from 'lucide-react';

export const ConfigBanner: React.FC = () => {
  const configured = isSupabaseConfigured();

  if (configured) return null;

  return (
    <div className="bg-gradient-to-r from-amber-950/80 via-[#181E2B] to-amber-950/80 border-b border-amber-500/40 px-4 py-2 text-xs text-amber-200">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong>Local Mode Active:</strong> Supabase credentials not detected in <code className="bg-black/40 px-1 py-0.5 rounded text-amber-300">.env</code>. Running locally with full interactive simulation.
          </span>
        </div>
        <div className="flex items-center space-x-3 shrink-0 text-xs">
          <span className="text-amber-300/80">Connect your Supabase project in <code className="bg-black/40 px-1 rounded">.env</code></span>
          <a
            href="https://supabase.com/dashboard"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1 text-amber-400 underline hover:text-amber-300 font-semibold"
          >
            <span>Supabase Dashboard</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};
