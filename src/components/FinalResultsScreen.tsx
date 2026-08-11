import React, { useEffect } from 'react';
import { Trophy, Award, RotateCcw, Volume2, Sparkles, BookOpen, Star, ShieldCheck } from 'lucide-react';
import { Team, WordItem } from '../types';
import { audioService } from '../utils/audio';

interface FinalResultsScreenProps {
  teams: Team[];
  words: WordItem[];
  onPlayAgain: () => void;
  isMuted: boolean;
}

export const FinalResultsScreen: React.FC<FinalResultsScreenProps> = ({
  teams,
  words,
  onPlayAgain,
  isMuted,
}) => {
  // Sort teams by score descending
  const sortedTeams = [...teams].sort((a, b) => b.score - a.score);
  const winner = sortedTeams[0];

  useEffect(() => {
    if (!isMuted) {
      audioService.triggerVictoryConfetti();
      audioService.playLevelUp();
    }
  }, [isMuted]);

  const getMedalEmoji = (index: number) => {
    switch (index) {
      case 0:
        return '🥇 1er Lugar';
      case 1:
        return '🥈 2do Lugar';
      case 2:
        return '🥉 3er Lugar';
      default:
        return '🏅 Mención de Honor';
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 py-6 px-2">
      {/* Winner Hero Card */}
      <div className="bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900 border-4 border-yellow-400 p-8 sm:p-12 rounded-3xl text-center space-y-6 shadow-2xl relative overflow-hidden">
        <div className="inline-flex items-center gap-2 bg-yellow-400/20 border border-yellow-400/50 text-yellow-300 font-bold px-4 py-1.5 rounded-full text-sm uppercase tracking-wider">
          <Sparkles className="w-5 h-5 text-yellow-400" /> ¡RESULTADOS FINALES DE LA CLASE!
        </div>

        <div className="space-y-3">
          <span className="text-7xl sm:text-8xl block animate-bounce">{winner.icon}</span>
          <h2 className="text-4xl sm:text-6xl font-black font-fredoka text-white tracking-tight text-shadow-glow">
            ¡EQUIPO GANADOR: {winner.name.toUpperCase()}!
          </h2>
          <p className="text-yellow-300 font-black font-fredoka text-2xl sm:text-3xl flex items-center justify-center gap-2">
            <Trophy className="w-8 h-8 text-yellow-400 fill-yellow-400" />
            <span>PUNTAJE CAMPEÓN: {winner.score} PUNTOS</span>
          </p>
        </div>

        <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
          ¡Felicitaciones a todos los estudiantes de <strong>Grado Sexto</strong> de la <strong>I.E. Bello Horizonte</strong> por su esfuerzo en la clase con la docente <strong>Laura Isabel Bedoya</strong>!
        </p>

        {/* Play Again Button */}
        <div>
          <button
            onClick={onPlayAgain}
            className="bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 hover:from-yellow-300 hover:to-amber-400 text-slate-950 font-black font-fredoka text-2xl px-10 py-5 rounded-2xl shadow-xl shadow-yellow-500/20 border-b-4 border-amber-600 hover:border-amber-700 active:translate-y-1 transition-all cursor-pointer inline-flex items-center gap-3"
          >
            <RotateCcw className="w-7 h-7" />
            <span>JUGAR OTRA VEZ</span>
          </button>
        </div>
      </div>

      {/* Podium Breakdown */}
      <div className="space-y-4">
        <h3 className="text-2xl font-black font-fredoka text-white flex items-center gap-2">
          <Award className="w-7 h-7 text-yellow-400" />
          <span>TABLA FINAL DE POSICIONES</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {sortedTeams.map((team, idx) => (
            <div
              key={team.id}
              className={`p-5 rounded-2xl border-2 ${team.borderClass} ${team.bgClass} flex flex-col items-center text-center space-y-2 shadow-lg relative`}
            >
              <span className="bg-slate-900 border border-slate-700 text-yellow-300 font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                {getMedalEmoji(idx)}
              </span>

              <span className="text-5xl">{team.icon}</span>

              <h4 className={`font-black font-fredoka text-xl ${team.textClass}`}>
                {team.name}
              </h4>

              <div className="bg-slate-900/80 px-4 py-2 rounded-xl border border-slate-700">
                <span className="text-2xl font-black font-fredoka text-white">{team.score}</span>
                <span className="text-xs text-slate-400 block font-bold">Puntos Totales</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Vocabulary Summary & Review */}
      <div className="bg-slate-800/90 border border-slate-700 p-6 rounded-3xl space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-700 pb-3">
          <div className="flex items-center gap-2 text-yellow-400 font-bold font-fredoka text-lg">
            <BookOpen className="w-6 h-6" />
            <span>RESUMEN DE PALABRAS APRENDIDAS ({words.length})</span>
          </div>
          <span className="text-xs text-slate-400">Haz clic en 🔊 para repasar la pronunciación</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {words.map((w) => (
            <div
              key={w.id}
              className="bg-slate-900 border border-slate-700 p-3.5 rounded-2xl flex items-center justify-between gap-3 hover:border-yellow-400/50 transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{w.icon}</span>
                <div>
                  <p className="font-black font-fredoka text-base text-yellow-300 uppercase">
                    {w.word}
                  </p>
                  <p className="text-xs text-slate-300 capitalize font-medium">
                    {w.translation}
                  </p>
                </div>
              </div>

              <button
                onClick={() => audioService.speakWord(w.word)}
                className="bg-slate-800 hover:bg-slate-700 text-yellow-400 p-2.5 rounded-xl border border-slate-700 transition cursor-pointer"
                title="Escuchar pronunciación"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Credits Footer */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl text-center text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>I.E. Bello Horizonte • Medellín, Colombia</span>
        </div>
        <div>
          Docente: <strong className="text-slate-200">Laura Isabel Bedoya</strong>
        </div>
      </div>
    </div>
  );
};
