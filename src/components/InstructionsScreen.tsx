import React from 'react';
import { Volume2, Award, Play, Sparkles } from 'lucide-react';

interface InstructionsScreenProps {
  onStartGame: () => void;
}

export const InstructionsScreen: React.FC<InstructionsScreenProps> = ({ onStartGame }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4 px-2">
      <div className="bg-slate-800/90 border-2 border-slate-700 p-6 sm:p-8 rounded-3xl shadow-2xl space-y-6">
        {/* Title */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 px-4 py-1.5 rounded-full font-bold text-sm">
            <Sparkles className="w-4 h-4 text-yellow-400" /> CÓMO FUNCIONA EL JUEGO
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-fredoka text-white">
            Instrucciones para la Clase
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            El juego rotará automáticamente entre 3 dinámicas diferentes de deletreo.
          </p>
        </div>

        {/* 3 Game Rules Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Game 1 */}
          <div className="bg-slate-900 border-2 border-indigo-500/40 p-5 rounded-2xl space-y-3">
            <div className="w-12 h-12 bg-indigo-500/20 text-indigo-400 rounded-xl flex items-center justify-center font-bold text-2xl">
              <Volume2 className="w-7 h-7" />
            </div>
            <h3 className="font-bold text-lg text-indigo-300 font-fredoka">1. Dictado Auditivo</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Oirás el audio de la palabra en inglés. Los estudiantes deben escribir la palabra completa letra por letra en la casilla gigante.
            </p>
          </div>

          {/* Game 2 */}
          <div className="bg-slate-900 border-2 border-emerald-500/40 p-5 rounded-2xl space-y-3">
            <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-xl flex items-center justify-center font-bold text-2xl">
              🧩
            </div>
            <h3 className="font-bold text-lg text-emerald-300 font-fredoka">2. Ordenar Fichas</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Verás las letras de la palabra desordenadas en fichas grandes. Haz clic en las letras en el orden correcto para armar la palabra.
            </p>
          </div>

          {/* Game 3 */}
          <div className="bg-slate-900 border-2 border-purple-500/40 p-5 rounded-2xl space-y-3">
            <div className="w-12 h-12 bg-purple-500/20 text-purple-400 rounded-xl flex items-center justify-center font-bold text-2xl">
              🎯
            </div>
            <h3 className="font-bold text-lg text-purple-300 font-fredoka">3. Elección Múltiple</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Aparecerán 4 opciones de escritura. Selecciona la opción que tenga la ortografía en inglés 100% correcta.
            </p>
          </div>
        </div>

        {/* Teacher Point Assignment Note */}
        <div className="bg-yellow-400/10 border-2 border-yellow-400/40 p-4 rounded-2xl flex items-start gap-3">
          <Award className="w-8 h-8 text-yellow-400 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-yellow-200 space-y-1">
            <p className="font-bold font-fredoka text-base text-yellow-300">
              Control de Puntos por la Docente (Laura Isabel Bedoya):
            </p>
            <p>
              Después de responder cada palabra, la docente asigna el punto (+10 ptos) al equipo que haya acertado en clase. Al acumular puntaje, ¡los equipos subirán de nivel!
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2 text-center">
          <button
            onClick={onStartGame}
            className="w-full sm:w-auto bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 hover:from-yellow-300 hover:to-amber-400 text-slate-950 text-2xl font-black font-fredoka px-10 py-5 rounded-2xl shadow-xl shadow-yellow-500/25 border-b-4 border-amber-600 hover:border-amber-700 active:translate-y-1 cursor-pointer transition-all inline-flex items-center justify-center gap-3"
          >
            <Play className="w-7 h-7 fill-slate-950" />
            <span>¡EMPEZAR PRIMERA PALABRA!</span>
          </button>
        </div>
      </div>
    </div>
  );
};
