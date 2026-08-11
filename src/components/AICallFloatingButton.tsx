import React from 'react';
import { PhoneCall, Sparkles } from 'lucide-react';

interface AICallFloatingButtonProps {
  onClick: () => void;
}

export const AICallFloatingButton: React.FC<AICallFloatingButtonProps> = ({ onClick }) => {
  return (
    <div className="fixed bottom-5 right-5 z-40 animate-fade-in">
      <button
        onClick={onClick}
        className="group flex items-center gap-3 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 px-4 py-3 rounded-full shadow-2xl shadow-emerald-500/40 border-2 border-emerald-200 transition-all transform hover:scale-105 active:scale-95 cursor-pointer font-fredoka font-black text-sm"
      >
        <div className="relative">
          <div className="w-9 h-9 bg-slate-950 text-emerald-400 rounded-full flex items-center justify-center text-lg shadow">
            <PhoneCall className="w-5 h-5 animate-pulse" />
          </div>
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-yellow-400 rounded-full border-2 border-slate-950 animate-ping" />
        </div>
        
        <div className="text-left hidden sm:block">
          <div className="text-xs font-black uppercase tracking-tight text-slate-950 flex items-center gap-1">
            <span>Teacher Bee IA</span>
            <Sparkles className="w-3 h-3 text-slate-950" />
          </div>
          <div className="text-[10px] text-slate-900 font-bold opacity-90">
            Llamada de Voz 🟢
          </div>
        </div>
      </button>
    </div>
  );
};
