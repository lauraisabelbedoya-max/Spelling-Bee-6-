import React from 'react';
import { Award, ArrowRight, Eye, ArrowLeft } from 'lucide-react';
import { Team, WordItem } from '../types';

interface TeacherControlsProps {
  teams: Team[];
  onAwardPoint: (teamId: string) => void;
  onNextWord: () => void;
  onPrevWord: () => void;
  onRevealAnswer: () => void;
  wordItem: WordItem;
  isAnswerRevealed: boolean;
  canGoNext: boolean;
  canGoPrev: boolean;
}

export const TeacherControls: React.FC<TeacherControlsProps> = ({
  teams,
  onAwardPoint,
  onNextWord,
  onPrevWord,
  onRevealAnswer,
  wordItem,
  isAnswerRevealed,
  canGoNext,
  canGoPrev,
}) => {
  return (
    <div className="bg-slate-900 rounded-3xl p-4 sm:p-5 flex flex-col gap-4 border border-slate-800 shadow-2xl">
      {/* Top Header Row in Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-400 text-slate-950 font-black rounded-2xl flex items-center justify-center text-lg shadow-md shadow-yellow-500/20">
            👩‍🏫
          </div>
          <div>
            <h4 className="font-black font-fredoka text-sm sm:text-base text-yellow-300 tracking-wide">
              PANEL DE CONTROL DE LA DOCENTE
            </h4>
            <p className="text-xs text-slate-400">
              Prof. Laura Isabel Bedoya • Asigna puntos y avanza el reto
            </p>
          </div>
        </div>

        {/* Reveal Answer Button */}
        <button
          onClick={onRevealAnswer}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
            isAnswerRevealed
              ? 'bg-yellow-400/20 text-yellow-300 border border-yellow-400/50 shadow'
              : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
          }`}
        >
          <Eye className="w-4 h-4 text-yellow-400" />
          <span>{isAnswerRevealed ? `Respuesta: ${wordItem.word.toUpperCase()}` : 'Ver Respuesta'}</span>
        </button>
      </div>

      {/* Team Award Point Buttons with 3D tactile borders */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <span className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">
            Asignar punto:
          </span>
          {teams.map((team) => (
            <button
              key={`award-${team.id}`}
              onClick={() => onAwardPoint(team.id)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold font-fredoka rounded-xl shadow-lg border-b-4 border-emerald-800 active:translate-y-0.5 active:border-b-0 transition-all flex items-center gap-2 cursor-pointer text-sm"
            >
              <span>{team.icon}</span>
              <span className="truncate">{team.name} (+10)</span>
            </button>
          ))}
        </div>

        {/* Next / Prev Challenge Buttons */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <button
            onClick={onPrevWord}
            disabled={!canGoPrev}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-slate-300 font-bold rounded-xl border border-slate-700 flex items-center gap-1.5 text-xs sm:text-sm transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Anterior</span>
          </button>

          <button
            onClick={onNextWord}
            disabled={!canGoNext}
            className="px-6 py-3 bg-indigo-500 hover:bg-indigo-400 text-white font-black font-fredoka text-base sm:text-lg rounded-2xl flex items-center gap-2 shadow-lg shadow-indigo-500/25 border-b-4 border-indigo-800 active:translate-y-0.5 active:border-b-0 uppercase tracking-tight cursor-pointer transition-all disabled:opacity-40"
          >
            <span>Siguiente Reto</span>
            <ArrowRight className="w-5 h-5 stroke-[3]" />
          </button>
        </div>
      </div>
    </div>
  );
};

