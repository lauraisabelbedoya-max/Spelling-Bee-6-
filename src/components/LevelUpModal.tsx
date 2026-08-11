import React from 'react';
import { Sparkles, Trophy, Star } from 'lucide-react';
import { Team } from '../types';

interface LevelUpModalProps {
  team: Team;
  newLevel: number;
  onClose: () => void;
}

export const LevelUpModal: React.FC<LevelUpModalProps> = ({
  team,
  newLevel,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 border-4 border-yellow-400 p-8 rounded-3xl max-w-md w-full text-center space-y-6 shadow-2xl relative overflow-hidden">
        {/* Confetti Glow */}
        <div className="absolute -top-16 -left-16 w-32 h-32 bg-yellow-400/20 rounded-full blur-xl pointer-events-none"></div>

        <div className="w-24 h-24 bg-gradient-to-tr from-yellow-400 to-amber-500 rounded-3xl mx-auto flex items-center justify-center text-6xl shadow-xl shadow-yellow-500/30 animate-bounce">
          {team.icon}
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 bg-yellow-400/20 border border-yellow-400/50 text-yellow-300 font-bold px-4 py-1 rounded-full text-xs tracking-wider uppercase">
            <Sparkles className="w-4 h-4 text-yellow-400" /> ¡NIVEL DESBLOQUEADO!
          </div>

          <h3 className="text-3xl font-black font-fredoka text-white">
            {team.name}
          </h3>

          <p className="text-yellow-400 font-black font-fredoka text-2xl flex items-center justify-center gap-2">
            <Trophy className="w-7 h-7 text-yellow-400" />
            <span>¡HA SUBIDO AL NIVEL {newLevel}!</span>
            <Star className="w-7 h-7 text-yellow-400 fill-yellow-400" />
          </p>

          <p className="text-slate-300 text-sm">
            ¡Increíble trabajo de deletreo! Sigan así para alcanzar la victoria final.
          </p>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black font-fredoka text-xl py-4 rounded-2xl shadow-lg cursor-pointer transition active:scale-95"
        >
          ¡CONTINUAR JUGANDO! 🎉
        </button>
      </div>
    </div>
  );
};
