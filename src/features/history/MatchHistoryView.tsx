import React, { useState, useEffect } from 'react';
import { History, Trophy, Swords, Calendar, Scale } from 'lucide-react';
import { Profile } from '@/types/game';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

interface MatchHistoryItem {
  id: string;
  game_mode: string;
  player1_score: number;
  player2_score: number;
  winner_id: string | null;
  is_draw: boolean;
  started_at: string;
}

interface MatchHistoryViewProps {
  profile: Profile;
  onBack: () => void;
}

export const MatchHistoryView: React.FC<MatchHistoryViewProps> = ({
  profile,
  onBack,
}) => {
  const [history, setHistory] = useState<MatchHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchHistory() {
      setIsLoading(true);
      if (!isSupabaseConfigured()) {
        // Retrieve local simulated matches if any
        const localMatches: MatchHistoryItem[] = [];
        for (let i = 0; i < sessionStorage.length; i++) {
          const key = sessionStorage.key(i);
          if (key && key.startsWith('match_')) {
            try {
              const raw = sessionStorage.getItem(key);
              if (raw) {
                const data = JSON.parse(raw);
                if (data.match) {
                  localMatches.push({
                    id: data.match.id,
                    game_mode: data.match.game_mode,
                    player1_score: data.match.player1_score,
                    player2_score: data.match.player2_score,
                    winner_id: data.match.winner_id,
                    is_draw: data.match.is_draw,
                    started_at: data.match.started_at,
                  });
                }
              }
            } catch {
              // ignore
            }
          }
        }
        setHistory(localMatches);
        setIsLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('matches')
        .select('*')
        .or(`player1_id.eq.${profile.id},player2_id.eq.${profile.id}`)
        .order('started_at', { ascending: false })
        .limit(20);

      if (!error && data) {
        setHistory(data as unknown as MatchHistoryItem[]);
      }
      setIsLoading(false);
    }

    fetchHistory();
  }, [profile.id]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex items-center justify-between border-b border-[#232B3E] pb-4">
        <div>
          <h2 className="text-2xl font-black text-white font-heading uppercase">
            Match History & Combat Log
          </h2>
          <p className="text-xs text-[#969DAA] mt-0.5">
            Permanent records of concluded battles and clash statistics
          </p>
        </div>
        <button
          onClick={onBack}
          className="text-xs text-[#969DAA] hover:text-white px-3 py-1.5 rounded-lg border border-[#232B3E] hover:bg-[#181E2B] transition-colors"
        >
          Back to Dashboard
        </button>
      </div>

      {isLoading ? (
        <div className="p-12 text-center text-xs text-[#969DAA]">
          Loading match records...
        </div>
      ) : history.length === 0 ? (
        <div className="p-12 rounded-2xl bg-[#11151E] border border-[#232B3E] text-center">
          <History className="w-10 h-10 text-[#969DAA] mx-auto mb-3 opacity-50" />
          <h3 className="text-base font-bold text-white uppercase">No Matches Recorded</h3>
          <p className="text-xs text-[#969DAA] mt-1 max-w-sm mx-auto">
            Launch or join a Best of 10 or Endless combat room to establish your competitive battle record.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {history.map((m) => {
            const isWinner = m.winner_id === profile.id;
            const isDraw = m.is_draw;
            return (
              <div
                key={m.id}
                className="p-4 sm:p-5 rounded-2xl bg-[#11151E] border border-[#232B3E] flex items-center justify-between gap-4"
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-black ${
                      isDraw
                        ? 'bg-zinc-800 text-zinc-300'
                        : isWinner
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30'
                        : 'bg-red-950 text-red-400 border border-red-500/30'
                    }`}
                  >
                    {isDraw ? (
                      <Scale className="w-5 h-5" />
                    ) : isWinner ? (
                      <Trophy className="w-5 h-5" />
                    ) : (
                      <Swords className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white flex items-center space-x-2">
                      <span className="uppercase">{m.game_mode.replace('_', ' ')}</span>
                      <span
                        className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                          isDraw
                            ? 'bg-zinc-800 text-zinc-400'
                            : isWinner
                            ? 'bg-emerald-500/10 text-emerald-400'
                            : 'bg-red-500/10 text-red-400'
                        }`}
                      >
                        {isDraw ? 'DRAW' : isWinner ? 'VICTORY' : 'DEFEAT'}
                      </span>
                    </div>
                    <div className="text-xs text-[#969DAA] mt-0.5 flex items-center space-x-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{new Date(m.started_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] text-[#969DAA] uppercase font-bold">Score</div>
                  <div className="text-lg font-mono font-black text-white">
                    {m.player1_score} - {m.player2_score}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
