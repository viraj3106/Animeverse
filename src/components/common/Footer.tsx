import React from 'react';
import { ShieldCheck, Database, Zap } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#232B3E] bg-[#090B10] py-8 text-xs text-[#969DAA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-2">
          <span className="font-extrabold tracking-wider text-white">ANIME VERSE</span>
          <span>© 2026 Production-Grade Multiplayer Engine</span>
        </div>
        <div className="flex items-center space-x-6 text-[11px]">
          <span className="flex items-center space-x-1.5 text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <span>Server-Authoritative RLS</span>
          </span>
          <span className="flex items-center space-x-1.5 text-[#45A7FF]">
            <Database className="w-4 h-4" />
            <span>PostgreSQL ACID Engine</span>
          </span>
          <span className="flex items-center space-x-1.5 text-[#FF5D63]">
            <Zap className="w-4 h-4" />
            <span>Deterministic 1v1 Battle Math</span>
          </span>
        </div>
      </div>
    </footer>
  );
};
