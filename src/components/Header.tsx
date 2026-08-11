import React from 'react';
import { Volume2, VolumeX, RefreshCw, PhoneCall, Sparkles } from 'lucide-react';
import { ScreenState } from '../types';

interface HeaderProps {
  screenState: ScreenState;
  onResetGame: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenAICall?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  screenState,
  onResetGame,
  isMuted,
  onToggleMute,
  onOpenAICall,
}) => {
  return (
    <header className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-4 mb-4 border border-slate-700 shadow-xl max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Left: School & Teacher Badge with Gold Trophy */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 sm:w-16 sm:h-16 bg-yellow-400 rounded-full flex items-center justify-center text-3xl sm:text-4xl border-4 border-white shadow-lg shadow-yellow-400/20 shrink-0 transform hover:scale-105 transition-transform">
            🏆
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white font-fredoka">
              I.E. BELLO HORIZONTE
            </h1>
            <p className="text-yellow-400 font-bold uppercase text-xs tracking-widest flex items-center gap-2">
              <span>Prof. Laura Isabel Bedoya</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-300">Grado 6º</span>
            </p>
          </div>
        </div>

        {/* Center/Right: App Title & Game Sub-badge */}
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <div className="text-2xl sm:text-3xl font-black text-white italic tracking-wide font-fredoka text-shadow-glow">
              SPELLING HERO
            </div>
            <div className="bg-indigo-600 px-3 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider text-indigo-100 inline-block">
              Desafío de Vocabulario en Inglés
            </div>
          </div>

          {/* Audio & Control Buttons */}
          <div className="flex items-center gap-2">
            {/* AI Call Assistant Trigger */}
            {onOpenAICall && (
              <button
                onClick={onOpenAICall}
                className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black border border-emerald-300 shadow-lg shadow-emerald-500/20 transition-all active:scale-95 cursor-pointer"
                title="Llamada de voz en vivo con Asistente IA"
              >
                <PhoneCall className="w-4 h-4 text-slate-950 animate-bounce" />
                <span>Llamada IA</span>
                <span className="hidden sm:inline-flex bg-slate-950/20 text-slate-950 text-[10px] px-1.5 py-0.5 rounded-md font-bold uppercase">
                  <Sparkles className="w-3 h-3 inline mr-0.5" /> En vivo
                </span>
              </button>
            )}

            <button
              onClick={onToggleMute}
              title={isMuted ? 'Activar sonido' : 'Silenciar'}
              className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-slate-200 px-3 py-2 rounded-xl text-xs sm:text-sm font-bold border border-slate-600 transition-all active:scale-95 cursor-pointer"
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-4 h-4 text-rose-400" />
                  <span className="hidden lg:inline">Sin Sonido</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-emerald-400" />
                  <span className="hidden lg:inline font-bold text-emerald-300">Sonido ON</span>
                </>
              )}
            </button>

            {screenState !== 'start' && (
              <button
                onClick={onResetGame}
                className="flex items-center gap-2 bg-rose-500/20 hover:bg-rose-500/40 text-rose-300 px-3 py-2 rounded-xl text-xs sm:text-sm font-bold border border-rose-500/40 transition-all active:scale-95 cursor-pointer"
                title="Reiniciar aplicación"
              >
                <RefreshCw className="w-4 h-4" />
                <span className="hidden lg:inline">Inicio</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};


