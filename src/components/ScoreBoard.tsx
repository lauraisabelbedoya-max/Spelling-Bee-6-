import React from 'react';
import { Trophy, Star } from 'lucide-react';
import { Team } from '../types';

interface ScoreBoardProps {
  teams: Team[];
  onAdjustScore: (teamId: string, amount: number) => void;
  currentWordIndex: number;
  totalWords: number;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({
  teams,
  onAdjustScore,
  currentWordIndex,
  totalWords,
}) => {
  const progressPercent = Math.round(((currentWordIndex + 1) / totalWords) * 100);

  // Sort team copy for rank badges
  const sortedTeams = [...teams].sort((a, b) => b.score - a.score);

  return (
    <div className="space-y-4">
      {/* Overall Word Progress Bar */}
      <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-4 border border-slate-700 shadow-xl space-y-2">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-yellow-400 font-fredoka flex items-center gap-1.5 text-sm">
            <Trophy className="w-4 h-4 text-yellow-400" />
            Progreso de la Clase
          </span>
          <span className="text-slate-300 font-mono">
            Palabra {currentWordIndex + 1} de {totalWords} ({progressPercent}%)
          </span>
        </div>

        <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden border border-slate-700">
          <div
            className="bg-gradient-to-r from-yellow-400 via-emerald-400 to-teal-400 h-full rounded-full transition-all duration-500 shadow-inner"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Team Cards Container (Vertical on desktop sidebar or horizontal grid on mobile) */}
      <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
        {teams.map((team) => {
          const rank = sortedTeams.findIndex((t) => t.id === team.id) + 1;
          const isLeader = rank === 1 && team.score > 0;

          return (
            <div
              key={team.id}
              className={`bg-slate-800/80 rounded-2xl p-3 sm:p-4 border-2 ${
                isLeader ? 'border-yellow-400/80 bg-slate-800' : 'border-slate-700/80'
              } flex flex-col justify-between shadow-lg relative overflow-hidden transition-all`}
            >
              {/* Leader Badge standard */}
              {isLeader && (
                <div className="absolute top-0 right-0 bg-yellow-400 text-slate-950 font-black text-[10px] uppercase px-2 py-0.5 rounded-bl-lg font-fredoka flex items-center gap-1">
                  👑 Líder
                </div>
              )}

              {/* Team Info Header */}
              <div className="flex items-center justify-between gap-1 mb-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-2xl sm:text-3xl shrink-0">{team.icon}</span>
                  <div className="min-w-0">
                    <h3 className="font-bold font-fredoka text-sm sm:text-base text-white truncate">
                      {team.name}
                    </h3>
                    <div className="flex items-center gap-1">
                      <span className="text-[11px] text-yellow-300 font-bold flex items-center gap-0.5">
                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" /> Nivel {team.level}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Score Number Display */}
              <div className="my-1 flex items-baseline justify-between bg-slate-900/80 px-3 py-2 rounded-xl border border-slate-700/60">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Puntaje:
                </span>
                <span className="text-2xl sm:text-3xl font-black font-fredoka text-yellow-300">
                  {team.score} <span className="text-xs text-slate-400 font-normal">pts</span>
                </span>
              </div>

              {/* Score adjustment pills */}
              <div className="flex items-center justify-end gap-1 pt-1.5">
                <button
                  onClick={() => onAdjustScore(team.id, 10)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs px-2.5 py-1 rounded-lg border-b-2 border-emerald-800 active:translate-y-0.5 active:border-b-0 cursor-pointer"
                  title="Sumar +10 puntos"
                >
                  +10
                </button>
                <button
                  onClick={() => onAdjustScore(team.id, 5)}
                  className="bg-emerald-700 hover:bg-emerald-600 text-emerald-100 font-bold text-xs px-2 py-1 rounded-lg border-b-2 border-emerald-900 active:translate-y-0.5 active:border-b-0 cursor-pointer"
                  title="Sumar +5 puntos"
                >
                  +5
                </button>
                <button
                  onClick={() => onAdjustScore(team.id, -5)}
                  className="bg-slate-700 hover:bg-rose-600 text-slate-300 hover:text-white font-bold text-xs px-2 py-1 rounded-lg border-b-2 border-slate-900 active:translate-y-0.5 active:border-b-0 cursor-pointer"
                  title="Restar -5 puntos"
                >
                  -5
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

