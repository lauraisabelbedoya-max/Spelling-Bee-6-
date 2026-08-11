import React, { useState, useEffect } from 'react';
import { Volume2, HelpCircle, Check, RotateCcw, Turtle } from 'lucide-react';
import { WordItem } from '../../types';
import { audioService } from '../../utils/audio';

interface DictationGameProps {
  wordItem: WordItem;
  onAnswerSubmitted: (isCorrect: boolean, userAnswer: string) => void;
  isMuted: boolean;
}

export const DictationGame: React.FC<DictationGameProps> = ({
  wordItem,
  onAnswerSubmitted,
  isMuted,
}) => {
  const [userInput, setUserInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'incorrect'>('idle');

  // Auto-play audio when word starts
  useEffect(() => {
    setUserInput('');
    setFeedback('idle');
    setShowHint(false);

    if (!isMuted) {
      const timer = setTimeout(() => {
        audioService.speakWord(wordItem.word, 0.85);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [wordItem, isMuted]);

  const handleSpeakNormal = () => {
    if (!isMuted) {
      audioService.speakWord(wordItem.word, 0.85);
    }
  };

  const handleSpeakSlow = () => {
    if (!isMuted) {
      audioService.speakWord(wordItem.word, 0.55);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const normalizedUser = userInput.trim().toLowerCase();
    const normalizedTarget = wordItem.word.trim().toLowerCase();

    const isCorrect = normalizedUser === normalizedTarget;

    if (isCorrect) {
      setFeedback('correct');
      if (!isMuted) audioService.playSuccess();
      onAnswerSubmitted(true, userInput);
    } else {
      setFeedback('incorrect');
      if (!isMuted) audioService.playTryAgain();
      onAnswerSubmitted(false, userInput);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner with Audio Controls */}
      <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-950 border-2 border-indigo-500/40 p-6 rounded-3xl text-center space-y-4 shadow-xl">
        <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 font-bold px-4 py-1 rounded-full text-xs uppercase tracking-wider">
          🎧 RETO 1: DICTADO AUDITIVO
        </div>

        {/* Big Word Category & Emoji */}
        <div className="flex items-center justify-center gap-4">
          <span className="text-6xl sm:text-7xl animate-float">{wordItem.icon}</span>
          <div className="text-left">
            <p className="text-xs text-indigo-300 font-semibold uppercase">Significado:</p>
            <p className="text-2xl sm:text-3xl font-black font-fredoka text-white uppercase">
              "{wordItem.translation}"
            </p>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Longitud: {wordItem.word.length} letras
            </p>
          </div>
        </div>

        {/* Audio Listen Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleSpeakNormal}
            className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black font-fredoka text-lg sm:text-xl px-6 py-3 rounded-2xl shadow-lg shadow-yellow-500/20 flex items-center gap-2.5 transition-all active:scale-95 cursor-pointer"
          >
            <Volume2 className="w-6 h-6 text-slate-950" />
            <span>🔊 ESCUCHAR PALABRA</span>
          </button>

          <button
            type="button"
            onClick={handleSpeakSlow}
            className="bg-slate-800 hover:bg-slate-700 text-yellow-300 font-bold text-sm px-4 py-3 rounded-2xl border border-yellow-400/40 flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
          >
            <Turtle className="w-5 h-5 text-amber-400" />
            <span>Escuchar Despacio (🐢)</span>
          </button>

          <button
            type="button"
            onClick={() => setShowHint(!showHint)}
            className="bg-slate-800 hover:bg-slate-700 text-sky-300 font-bold text-sm px-4 py-3 rounded-2xl border border-sky-400/40 flex items-center gap-2 transition-all cursor-pointer"
          >
            <HelpCircle className="w-5 h-5 text-sky-400" />
            <span>{showHint ? 'Ocultar Pista' : 'Pista Fonética'}</span>
          </button>
        </div>

        {/* Phonetic Hint Display */}
        {showHint && wordItem.phonetics && (
          <div className="bg-sky-500/10 border border-sky-400/30 p-3 rounded-2xl text-sky-200 text-sm font-mono animate-fade-in">
            💡 Pronunciación aproximada: <strong className="text-yellow-300 text-lg">"{wordItem.phonetics}"</strong>
          </div>
        )}
      </div>

      {/* Input Form for Spelling */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label className="block text-center text-sm sm:text-base font-bold text-slate-200 font-fredoka">
            Escribe el deletreo en inglés:
          </label>
          <div className="relative max-w-xl mx-auto">
            <input
              type="text"
              value={userInput}
              onChange={(e) => {
                setUserInput(e.target.value);
                if (feedback !== 'idle') setFeedback('idle');
              }}
              placeholder="Escribe la palabra..."
              autoFocus
              className={`w-full bg-slate-900 text-center font-black font-fredoka text-3xl sm:text-5xl tracking-widest text-yellow-300 py-4 px-6 rounded-2xl border-4 shadow-inner uppercase focus:outline-none transition-all ${
                feedback === 'correct'
                  ? 'border-emerald-400 bg-emerald-950/40 text-emerald-300'
                  : feedback === 'incorrect'
                  ? 'border-rose-500 bg-rose-950/40 text-rose-300'
                  : 'border-slate-700 focus:border-yellow-400'
              }`}
            />
          </div>
        </div>

        {/* Submitting & Checking */}
        <div className="flex justify-center gap-3">
          <button
            type="submit"
            disabled={!userInput.trim()}
            className="bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 font-black font-fredoka text-xl px-8 py-4 rounded-2xl shadow-lg shadow-emerald-500/20 flex items-center gap-2 disabled:opacity-50 transition-all cursor-pointer"
          >
            <Check className="w-6 h-6 stroke-[3]" />
            <span>VERIFICAR DELETREO</span>
          </button>

          {userInput && (
            <button
              type="button"
              onClick={() => {
                setUserInput('');
                setFeedback('idle');
              }}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 p-4 rounded-2xl border border-slate-700 cursor-pointer"
              title="Borrar"
            >
              <RotateCcw className="w-6 h-6" />
            </button>
          )}
        </div>
      </form>

      {/* Immediate Visual Feedback */}
      {feedback === 'correct' && (
        <div className="bg-emerald-500/20 border-2 border-emerald-400 p-4 rounded-2xl text-center text-emerald-300 font-black font-fredoka text-2xl animate-bounce">
          🎉 ¡EXCELENTE! La respuesta es correcta: <span className="underline">{wordItem.word.toUpperCase()}</span>
        </div>
      )}

      {feedback === 'incorrect' && (
        <div className="bg-rose-500/20 border-2 border-rose-400 p-4 rounded-2xl text-center text-rose-300 font-bold text-lg">
          💪 ¡Casi! Inténtalo de nuevo o asigna los puntos en el panel de abajo.
        </div>
      )}
    </div>
  );
};
