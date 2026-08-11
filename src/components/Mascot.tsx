import React from 'react';

interface MascotProps {
  message: string;
  mood?: 'happy' | 'cheering' | 'thinking' | 'encouraging';
  size?: 'sm' | 'md' | 'lg';
}

export const Mascot: React.FC<MascotProps> = ({
  message,
  mood = 'happy',
  size = 'md'
}) => {
  const getEmoji = () => {
    switch (mood) {
      case 'cheering':
        return '🎉🦉';
      case 'thinking':
        return '🤔🦉';
      case 'encouraging':
        return '💪🦉';
      default:
        return '🦉';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'w-10 h-10 text-2xl';
      case 'lg':
        return 'w-20 h-20 text-5xl';
      default:
        return 'w-14 h-14 text-4xl';
    }
  };

  return (
    <div className="flex items-center gap-3 bg-slate-800/90 border-2 border-yellow-400/40 p-3 sm:p-4 rounded-2xl shadow-xl shadow-yellow-500/5">
      <div
        className={`${getSizeClasses()} bg-gradient-to-br from-amber-400 to-yellow-500 rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform animate-bounce-gentle shrink-0`}
      >
        <span>{getEmoji()}</span>
      </div>

      <div className="relative bg-slate-900 border border-slate-700 px-4 py-2.5 rounded-2xl text-slate-100 text-sm sm:text-base font-semibold shadow-inner max-w-xl">
        <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-0 h-0 border-y-8 border-y-transparent border-r-8 border-r-slate-900"></div>
        <p className="text-yellow-300 font-bold text-xs uppercase tracking-wider mb-0.5">
          Spelli dice:
        </p>
        <p className="text-slate-100 font-medium leading-snug">{message}</p>
      </div>
    </div>
  );
};
