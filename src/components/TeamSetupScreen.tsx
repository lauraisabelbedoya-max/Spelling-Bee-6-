import React, { useState } from 'react';
import { Users, Play, Sparkles, CheckCircle2 } from 'lucide-react';
import { Team } from '../types';

interface TeamSetupScreenProps {
  onConfirmTeams: (teams: Team[]) => void;
  onBack: () => void;
}

const DEFAULT_PRESETS = [
  { id: '1', name: 'Los Búhos', icon: '🦉', color: 'sky', bgClass: 'bg-sky-500/20', textClass: 'text-sky-300', borderClass: 'border-sky-500', badgeBg: 'bg-sky-500' },
  { id: '2', name: 'Los Leopardos', icon: '🐆', color: 'amber', bgClass: 'bg-amber-500/20', textClass: 'text-amber-300', borderClass: 'border-amber-500', badgeBg: 'bg-amber-500' },
  { id: '3', name: 'Los Cóndores', icon: '🦅', color: 'emerald', bgClass: 'bg-emerald-500/20', textClass: 'text-emerald-300', borderClass: 'border-emerald-500', badgeBg: 'bg-emerald-500' },
  { id: '4', name: 'Los Jaguares', icon: '🐅', color: 'rose', bgClass: 'bg-rose-500/20', textClass: 'text-rose-300', borderClass: 'border-rose-500', badgeBg: 'bg-rose-500' },
];

export const TeamSetupScreen: React.FC<TeamSetupScreenProps> = ({
  onConfirmTeams,
}) => {
  const [numTeams, setNumTeams] = useState<number>(2);
  const [teams, setTeams] = useState<Team[]>(
    DEFAULT_PRESETS.slice(0, 2).map((preset) => ({
      ...preset,
      score: 0,
      level: 1,
    }))
  );

  const handleNumTeamsChange = (count: number) => {
    setNumTeams(count);
    const updated = DEFAULT_PRESETS.slice(0, count).map((preset, idx) => {
      const existing = teams[idx];
      return {
        ...preset,
        name: existing ? existing.name : preset.name,
        icon: existing ? existing.icon : preset.icon,
        score: 0,
        level: 1,
      };
    });
    setTeams(updated);
  };

  const handleNameChange = (index: number, newName: string) => {
    const updated = [...teams];
    updated[index].name = newName;
    setTeams(updated);
  };

  const handleIconChange = (index: number, newIcon: string) => {
    const updated = [...teams];
    updated[index].icon = newIcon;
    setTeams(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmTeams(teams);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4 px-2">
      <div className="bg-slate-800/90 border-2 border-slate-700 p-6 sm:p-8 rounded-3xl shadow-2xl space-y-6">
        {/* Title */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 px-4 py-1.5 rounded-full font-bold text-sm">
            <Users className="w-4 h-4" /> CONFIGURACIÓN DE EQUIPOS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-fredoka text-white">
            ¿Cuántos equipos van a competir?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Elige la cantidad de equipos y asigna nombres personalizados para la clase.
          </p>
        </div>

        {/* Team Count Selector Buttons */}
        <div className="flex justify-center gap-3">
          {[2, 3, 4].map((count) => (
            <button
              key={count}
              type="button"
              onClick={() => handleNumTeamsChange(count)}
              className={`px-6 py-3 rounded-2xl font-black font-fredoka text-xl border-2 transition-all flex items-center gap-2 cursor-pointer ${
                numTeams === count
                  ? 'bg-yellow-400 text-slate-950 border-yellow-300 shadow-lg shadow-yellow-500/30 scale-105'
                  : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500'
              }`}
            >
              <span>{count} Equipos</span>
              {numTeams === count && <CheckCircle2 className="w-5 h-5 text-slate-950" />}
            </button>
          ))}
        </div>

        {/* Team List Form */}
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {teams.map((team, idx) => (
              <div
                key={team.id}
                className={`p-4 rounded-2xl border-2 ${team.borderClass} ${team.bgClass} space-y-3 transition-all`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-black font-fredoka text-sm uppercase tracking-wider ${team.textClass}`}>
                    Equipo #{idx + 1}
                  </span>
                  <div className="flex gap-1 text-xl">
                    {['🦉', '🐆', '🦅', '🐅', '🦁', '🐬', '🐼', '🚀'].map((emoji) => (
                      <button
                        type="button"
                        key={emoji}
                        onClick={() => handleIconChange(idx, emoji)}
                        className={`p-1 rounded-lg hover:bg-slate-800 transition ${
                          team.icon === emoji ? 'bg-slate-900 border border-yellow-400 scale-110' : 'opacity-70'
                        }`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-4xl bg-slate-900 p-2.5 rounded-2xl border border-slate-700 shrink-0">
                    {team.icon}
                  </span>
                  <input
                    type="text"
                    value={team.name}
                    onChange={(e) => handleNameChange(idx, e.target.value)}
                    required
                    placeholder={`Nombre del equipo ${idx + 1}`}
                    className="w-full bg-slate-900 text-white font-bold font-fredoka text-lg sm:text-xl px-4 py-3 rounded-xl border border-slate-700 focus:border-yellow-400 focus:outline-none"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row justify-end items-center gap-4">
            <button
              type="submit"
              className="w-full sm:w-auto bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 font-black font-fredoka text-xl px-8 py-4 rounded-2xl shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-all"
            >
              <span>Continuar a Instrucciones</span>
              <Play className="w-5 h-5 fill-slate-950" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
