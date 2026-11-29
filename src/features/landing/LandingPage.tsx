import React from 'react';
import { Swords, Users, Flame, Sparkles, Trophy } from 'lucide-react';
import { ANIME_SERIES_LIST, CHARACTERS_ROSTER, getCharactersBySeries } from '@/data/characters';
import { sound } from '@/lib/sound';

interface LandingPageProps {
  onCreateBattle: () => void;
  onJoinBattle: () => void;
  onExploreRoster?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onCreateBattle,
  onJoinBattle,
}) => {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
      {/* Background radial glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#45A7FF]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-[#FF5D63]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 arena-grid-bg opacity-40 pointer-events-none" />

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 text-center">
        {/* Status pill */}
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#181E2B] border border-[#232B3E] text-xs font-semibold text-[#45A7FF] mb-8">
          <Sparkles className="w-3.5 h-3.5 text-[#45A7FF]" />
          <span>Real-time Online 1v1 Anime Crossover</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
        </div>

        {/* Hero Title */}
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight font-heading uppercase text-white mb-6">
          CLASH OF <span className="bg-gradient-to-r from-[#45A7FF] via-[#9D4EDD] to-[#FF5D63] bg-clip-text text-transparent">LEGENDS</span>
        </h1>

        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#969DAA] mb-10 leading-relaxed">
          Enter the authoritative split-screen battlefield. Two online players, cryptographically drawn anime combatants, balanced five-attribute formulas, and deterministic clash calculations.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-16">
          <button
            onClick={() => {
              sound.playClash();
              onCreateBattle();
            }}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#45A7FF] to-[#2563eb] text-black font-extrabold text-sm uppercase tracking-wider hover:opacity-95 transition-all transform hover:-translate-y-0.5 shadow-glow-p1 flex items-center justify-center space-x-2"
          >
            <Swords className="w-4 h-4 text-black" />
            <span>Create Battle Room</span>
          </button>

          <button
            onClick={() => {
              sound.playTick();
              onJoinBattle();
            }}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#141A26] border border-[#232B3E] hover:border-[#45A7FF]/50 text-white font-extrabold text-sm uppercase tracking-wider transition-all transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
          >
            <Users className="w-4 h-4 text-[#45A7FF]" />
            <span>Join with Code</span>
          </button>
        </div>

        {/* Key Features Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 border-t border-[#232B3E]">
          <div className="p-4 rounded-xl bg-[#11151E]/60 border border-[#232B3E] text-left">
            <div className="text-xs text-[#969DAA] uppercase font-bold tracking-wider mb-1">Universes</div>
            <div className="text-xl font-extrabold text-white">3 Major Anime</div>
            <div className="text-[11px] text-[#45A7FF] mt-1">MHA • JJK • Demon Slayer</div>
          </div>
          <div className="p-4 rounded-xl bg-[#11151E]/60 border border-[#232B3E] text-left">
            <div className="text-xs text-[#969DAA] uppercase font-bold tracking-wider mb-1">Total Roster</div>
            <div className="text-xl font-extrabold text-white">{CHARACTERS_ROSTER.length} Combatants</div>
            <div className="text-[11px] text-[#38C98A] mt-1">Canonical Verified Stats</div>
          </div>
          <div className="p-4 rounded-xl bg-[#11151E]/60 border border-[#232B3E] text-left">
            <div className="text-xs text-[#969DAA] uppercase font-bold tracking-wider mb-1">Cooldown</div>
            <div className="text-xl font-extrabold text-white">5-Round Guard</div>
            <div className="text-[11px] text-amber-400 mt-1">Independent Draw History</div>
          </div>
          <div className="p-4 rounded-xl bg-[#11151E]/60 border border-[#232B3E] text-left">
            <div className="text-xs text-[#969DAA] uppercase font-bold tracking-wider mb-1">Game Modes</div>
            <div className="text-xl font-extrabold text-white">Endless & Bo10</div>
            <div className="text-[11px] text-[#FF5D63] mt-1">Full Server Synchronization</div>
          </div>
        </div>
      </section>

      {/* Game Modes Explanation */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-[#232B3E]">
        <div className="text-center mb-12">
          <h2 className="text-xs font-bold text-[#45A7FF] uppercase tracking-widest mb-2">Combat Rules</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white font-heading uppercase">
            Two Competitive Game Modes
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Mode A: Endless */}
          <div className="rounded-2xl bg-[#11151E] border border-[#232B3E] p-8 hover:border-[#45A7FF]/40 transition-colors relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#45A7FF]/10 rounded-full blur-2xl group-hover:scale-150 transition-transform" />
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#45A7FF]/10 flex items-center justify-center text-[#45A7FF]">
                <Flame className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-extrabold text-white uppercase font-heading">Endless Mode</h4>
                <span className="text-xs text-[#969DAA]">Unlimited Continuous Combat</span>
              </div>
            </div>
            <ul className="space-y-3 text-sm text-[#969DAA] mb-6">
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#45A7FF]" />
                <span>Unlimited rounds with continuous score accumulation</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#45A7FF]" />
                <span>New random character assignment every round</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#45A7FF]" />
                <span>5-round cooldown prevents repetitive draws</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#45A7FF]" />
                <span>Voluntary leave anytime with persisted match history</span>
              </li>
            </ul>
          </div>

          {/* Mode B: Best of 10 */}
          <div className="rounded-2xl bg-[#11151E] border border-[#232B3E] p-8 hover:border-[#FF5D63]/40 transition-colors relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF5D63]/10 rounded-full blur-2xl group-hover:scale-150 transition-transform" />
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#FF5D63]/10 flex items-center justify-center text-[#FF5D63]">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-extrabold text-white uppercase font-heading">Best of 10</h4>
                <span className="text-xs text-[#969DAA]">Structured Tournament Clashes</span>
              </div>
            </div>
            <ul className="space-y-3 text-sm text-[#969DAA] mb-6">
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5D63]" />
                <span>Exactly 10 completed combat rounds</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5D63]" />
                <span>1 point per round win, 0 for loss or draw</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5D63]" />
                <span>Highest score after Round 10 wins the match</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5D63]" />
                <span>Equal scores resolve to an official match draw</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Anime Universes Showcase */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-[#232B3E]">
        <div className="text-center mb-12">
          <h2 className="text-xs font-bold text-[#38C98A] uppercase tracking-widest mb-2">Three Canonical Universes</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white font-heading uppercase">
            Initial Combat Roster
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {ANIME_SERIES_LIST.map((series) => {
            const characters = getCharactersBySeries(series.id);
            return (
              <div
                key={series.id}
                className="rounded-2xl bg-[#11151E] border border-[#232B3E] p-6 hover:border-white/20 transition-all flex flex-col justify-between"
              >
                <div>
                  <div
                    className="w-12 h-1.5 rounded-full mb-4"
                    style={{ backgroundColor: series.theme_color }}
                  />
                  <h4 className="text-2xl font-extrabold text-white uppercase font-heading">
                    {series.name}
                  </h4>
                  <div className="text-xs text-[#969DAA] mt-1 mb-6">
                    {characters.length} Verified Canon Combatants
                  </div>

                  <div className="space-y-2 mb-6">
                    {characters.slice(0, 4).map((char) => (
                      <div
                        key={char.id}
                        className="flex items-center justify-between text-xs py-1.5 px-3 rounded-lg bg-[#181E2B]/50 border border-[#232B3E]"
                      >
                        <span className="font-semibold text-white">{char.name}</span>
                        <span className="font-mono text-[11px] text-[#45A7FF] font-bold">
                          PWR {char.overall_power}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#232B3E] flex items-center justify-between text-xs text-[#969DAA]">
                  <span>5-attribute balance formula</span>
                  <span className="font-bold text-white uppercase">{series.id}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
