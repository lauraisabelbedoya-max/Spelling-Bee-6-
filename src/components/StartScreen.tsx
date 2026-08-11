import React from 'react';
import { Play, Sparkles, BookOpen, Volume2, Trophy, Users, ShieldCheck } from 'lucide-react';
import { WordItem } from '../types';
import { CATEGORY_NAMES } from '../data/words';

interface StartScreenProps {
  onStart: () => void;
  words: WordItem[];
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart, words }) => {
  return (
    <div className="max-w-5xl mx-auto space-y-8 py-4 px-2">
      {/* Hero Card */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-950 border-2 border-yellow-400/50 rounded-3xl p-6 sm:p-10 shadow-2xl text-center space-y-6">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-yellow-400/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none"></div>

        {/* School Tag */}
        <div className="inline-flex items-center gap-2 bg-yellow-400/15 border border-yellow-400/40 text-yellow-300 font-bold px-4 py-1.5 rounded-full text-sm sm:text-base tracking-wide">
          <ShieldCheck className="w-5 h-5 text-yellow-400" />
          <span>I.E. BELLO HORIZONTE • MEDELLÍN</span>
        </div>

        {/* Big Title */}
        <div className="space-y-2">
          <h1 className="text-4xl sm:text-6xl font-black font-fredoka text-white text-shadow-glow tracking-tight">
            DELETREO EN INGLÉS
          </h1>
          <p className="text-xl sm:text-2xl font-bold text-yellow-300 font-fredoka">
            English Spelling Challenge - Grado 6º
          </p>
          <p className="text-slate-300 text-sm sm:text-base font-medium max-w-2xl mx-auto">
            Clase interactiva de 2 horas con la docente <strong className="text-emerald-300">Laura Isabel Bedoya</strong>.
            Aprende a deletrear vocabulario básico jugando por equipos en pantalla gigante.
          </p>
        </div>

        {/* Call to Action Button */}
        <div className="pt-2">
          <button
            onClick={onStart}
            className="group relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 hover:from-yellow-300 hover:to-amber-400 text-slate-950 text-2xl sm:text-3xl font-black font-fredoka px-10 py-5 rounded-2xl shadow-xl shadow-yellow-500/25 border-b-4 border-amber-600 hover:border-amber-700 active:translate-y-1 active:border-b-0 transition-all duration-150 cursor-pointer"
          >
            <Play className="w-8 h-8 fill-slate-950 transition-transform group-hover:scale-110" />
            <span>¡COMENZAR JUEGO!</span>
            <Sparkles className="w-7 h-7 text-slate-900 animate-bounce" />
          </button>
        </div>
      </div>

      {/* Grid of Mini-Games Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-800/80 border border-indigo-500/30 p-5 rounded-2xl shadow-md flex flex-col items-center text-center space-y-2">
          <div className="w-14 h-14 bg-indigo-500/20 text-indigo-400 rounded-2xl flex items-center justify-center text-2xl font-bold">
            <Volume2 className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-white font-fredoka">1. Dictado Auditivo</h3>
          <p className="text-xs text-slate-300">
            Escucha la palabra en inglés con pronunciación nativa y escríbela letra por letra.
          </p>
        </div>

        <div className="bg-slate-800/80 border border-emerald-500/30 p-5 rounded-2xl shadow-md flex flex-col items-center text-center space-y-2">
          <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center text-2xl font-bold">
            🧩
          </div>
          <h3 className="text-lg font-bold text-white font-fredoka">2. Ordenar Letras</h3>
          <p className="text-xs text-slate-300">
            Fichas gigantes de letras desordenadas. Selecciona en el orden correcto para armar la palabra.
          </p>
        </div>

        <div className="bg-slate-800/80 border border-purple-500/30 p-5 rounded-2xl shadow-md flex flex-col items-center text-center space-y-2">
          <div className="w-14 h-14 bg-purple-500/20 text-purple-400 rounded-2xl flex items-center justify-center text-2xl font-bold">
            <Trophy className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-white font-fredoka">3. Elección Múltiple</h3>
          <p className="text-xs text-slate-300">
            Identifica la escritura correcta entre opciones con errores ortográficos comunes.
          </p>
        </div>
      </div>

      {/* Vocabulary Categories Section */}
      <div className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-yellow-400 font-bold text-lg font-fredoka">
          <BookOpen className="w-5 h-5" />
          <span>VOCABULARIO A APRENDER ({words.length} PALABRAS)</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Object.entries(CATEGORY_NAMES).map(([key, cat]) => {
            const count = words.filter((w) => w.category === key).length;
            return (
              <div key={key} className="bg-slate-900/80 border border-slate-700 p-3.5 rounded-xl flex items-center gap-3">
                <span className="text-3xl">{cat.icon}</span>
                <div>
                  <h4 className="font-bold text-sm text-slate-100">{cat.name.split(' ')[0]}</h4>
                  <span className="text-xs text-slate-400">{count} palabras</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Teacher / Group Info Badge */}
      <div className="flex items-center justify-between bg-slate-900 border border-slate-700 px-6 py-4 rounded-2xl text-xs sm:text-sm text-slate-400">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-emerald-400" />
          <span>Modo pantalla de proyector (Proyección Grupal por Equipos)</span>
        </div>
        <div className="text-yellow-400 font-semibold">
          I.E. Bello Horizonte • Medellín
        </div>
      </div>
    </div>
  );
};
