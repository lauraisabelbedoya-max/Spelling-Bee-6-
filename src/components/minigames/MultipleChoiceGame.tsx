import React, { useState, useEffect } from 'react';
import { Volume2, CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { WordItem } from '../../types';
import { audioService } from '../../utils/audio';

interface MultipleChoiceGameProps {
  wordItem: WordItem;
  onAnswerSubmitted: (isCorrect: boolean, userAnswer: string) => void;
  isMuted: boolean;
}

export const MultipleChoiceGame: React.FC<MultipleChoiceGameProps> = ({
  wordItem,
  onAnswerSubmitted,
  isMuted,
}) => {
  const [options, setOptions] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'incorrect'>('idle');

  useEffect(() => {
    // Generate 3-4 option choices
    const correct = wordItem.word.toLowerCase();
    let distractors = wordItem.distractors || [];

    if (distractors.length < 3) {
      // Fallback generator for distractors
      distractors = generateFallbackDistractors(correct);
    }

    // Pick 3 distractors and shuffle with correct
    const chosenDistractors = distractors.slice(0, 3);
    const allOptions = [correct, ...chosenDistractors].sort(() => Math.random() - 0.5);

    setOptions(allOptions);
    setSelectedOption(null);
    setFeedback('idle');

    if (!isMuted) {
      const timer = setTimeout(() => {
        audioService.speakWord(wordItem.word, 0.85);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [wordItem, isMuted]);

  const handleSpeak = () => {
    if (!isMuted) audioService.speakWord(wordItem.word, 0.85);
  };

  const handleSelectOption = (option: string) => {
    setSelectedOption(option);
    const isCorrect = option.toLowerCase() === wordItem.word.toLowerCase();

    if (isCorrect) {
      setFeedback('correct');
      if (!isMuted) audioService.playSuccess();
      onAnswerSubmitted(true, option);
    } else {
      setFeedback('incorrect');
      if (!isMuted) audioService.playTryAgain();
      onAnswerSubmitted(false, option);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-purple-900 border-2 border-purple-500/40 p-6 rounded-3xl text-center space-y-4 shadow-xl">
        <div className="inline-flex items-center gap-2 bg-purple-500/20 text-purple-300 font-bold px-4 py-1 rounded-full text-xs uppercase tracking-wider">
          🎯 RETO 3: ELECCIÓN MÚLTIPLE DE ORTOGRAFÍA
        </div>

        <div className="flex items-center justify-center gap-4">
          <span className="text-6xl sm:text-7xl animate-float">{wordItem.icon}</span>
          <div className="text-left">
            <p className="text-xs text-purple-300 font-semibold uppercase">¿Cuál es la ortografía correcta?</p>
            <p className="text-2xl sm:text-3xl font-black font-fredoka text-white uppercase">
              "{wordItem.translation}"
            </p>
          </div>
        </div>

        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={handleSpeak}
            className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black font-fredoka text-lg px-6 py-2.5 rounded-2xl shadow-md flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
          >
            <Volume2 className="w-5 h-5 text-slate-950" />
            <span>Escuchar Audio</span>
          </button>
        </div>
      </div>

      {/* Grid of Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {options.map((opt, idx) => {
          const isSelected = selectedOption === opt;
          const isTarget = opt.toLowerCase() === wordItem.word.toLowerCase();

          let cardStyle = 'bg-slate-900 border-2 border-slate-700 hover:border-yellow-400 text-white';

          if (selectedOption !== null) {
            if (isTarget) {
              cardStyle = 'bg-emerald-950/80 border-4 border-emerald-400 text-emerald-300 scale-102 shadow-xl shadow-emerald-500/20';
            } else if (isSelected && !isTarget) {
              cardStyle = 'bg-rose-950/80 border-4 border-rose-500 text-rose-300 opacity-80';
            } else {
              cardStyle = 'bg-slate-900 border-2 border-slate-800 text-slate-500 opacity-40';
            }
          }

          return (
            <button
              key={opt}
              disabled={selectedOption !== null}
              onClick={() => handleSelectOption(opt)}
              className={`p-6 rounded-3xl font-black font-fredoka text-2xl sm:text-3xl text-center transition-all cursor-pointer flex items-center justify-between ${cardStyle}`}
            >
              <span className="text-sm font-bold opacity-60 font-mono text-slate-400 mr-2">
                {String.fromCharCode(65 + idx)})
              </span>
              <span className="tracking-wide uppercase text-center flex-1">{opt}</span>
              <div className="w-8">
                {selectedOption !== null && isTarget && <CheckCircle2 className="w-8 h-8 text-emerald-400 shrink-0" />}
                {selectedOption !== null && isSelected && !isTarget && <XCircle className="w-8 h-8 text-rose-400 shrink-0" />}
              </div>
            </button>
          );
        })}
      </div>

      {/* Feedback Banner */}
      {feedback === 'correct' && (
        <div className="bg-emerald-500/20 border-2 border-emerald-400 p-4 rounded-2xl text-center text-emerald-300 font-black font-fredoka text-2xl animate-bounce">
          🎉 ¡EXCELENTE! La opción correcta es: <span className="underline">{wordItem.word.toUpperCase()}</span>
        </div>
      )}

      {feedback === 'incorrect' && (
        <div className="bg-rose-500/20 border-2 border-rose-400 p-4 rounded-2xl text-center text-rose-300 font-bold text-lg">
          💪 La respuesta correcta era: <strong className="text-yellow-300 text-xl font-fredoka">{wordItem.word.toUpperCase()}</strong>
        </div>
      )}
    </div>
  );
};

// Fallback generator for distractors if not provided
function generateFallbackDistractors(word: string): string[] {
  const d1 = word.replace(/a/g, 'e').replace(/o/g, 'u').replace(/ee/g, 'e');
  const d2 = word + (word.endsWith('e') ? '' : 'e');
  const d3 = word.length > 3 ? word.slice(0, -1) : word + 's';
  return [d1 !== word ? d1 : word + 'w', d2 !== word ? d2 : 'un' + word, d3 !== word ? d3 : word + 'i'];
}
