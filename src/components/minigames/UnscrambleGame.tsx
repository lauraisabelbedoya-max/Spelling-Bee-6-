import React, { useState, useEffect } from 'react';
import { Volume2, RotateCcw, Check, Sparkles } from 'lucide-react';
import { WordItem } from '../../types';
import { audioService } from '../../utils/audio';

interface UnscrambleGameProps {
  wordItem: WordItem;
  onAnswerSubmitted: (isCorrect: boolean, userAnswer: string) => void;
  isMuted: boolean;
}

interface Tile {
  id: string;
  char: string;
  used: boolean;
}

export const UnscrambleGame: React.FC<UnscrambleGameProps> = ({
  wordItem,
  onAnswerSubmitted,
  isMuted,
}) => {
  const [tiles, setTiles] = useState<Tile[]>([]);
  const [selectedTiles, setSelectedTiles] = useState<Tile[]>([]);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'incorrect'>('idle');

  // Shuffle letters on word change
  useEffect(() => {
    const chars = wordItem.word.toLowerCase().split('');
    let scrambled = [...chars];

    // Ensure it's actually scrambled if length > 1
    let attempts = 0;
    while (scrambled.join('') === wordItem.word.toLowerCase() && chars.length > 1 && attempts < 10) {
      scrambled = [...chars].sort(() => Math.random() - 0.5);
      attempts++;
    }

    const tileList: Tile[] = scrambled.map((c, i) => ({
      id: `${c}-${i}`,
      char: c.toUpperCase(),
      used: false,
    }));

    setTiles(tileList);
    setSelectedTiles([]);
    setFeedback('idle');

    if (!isMuted) {
      const timer = setTimeout(() => {
        audioService.speakWord(wordItem.word, 0.85);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [wordItem, isMuted]);

  const handleTileClick = (tile: Tile) => {
    if (tile.used) return;

    audioService.playClick();
    setSelectedTiles([...selectedTiles, tile]);

    setTiles(
      tiles.map((t) => (t.id === tile.id ? { ...t, used: true } : t))
    );
    setFeedback('idle');
  };

  const handleDeselectTile = (tile: Tile) => {
    audioService.playClick();
    setSelectedTiles(selectedTiles.filter((t) => t.id !== tile.id));
    setTiles(
      tiles.map((t) => (t.id === tile.id ? { ...t, used: false } : t))
    );
    setFeedback('idle');
  };

  const handleReset = () => {
    audioService.playClick();
    setSelectedTiles([]);
    setTiles(tiles.map((t) => ({ ...t, used: false })));
    setFeedback('idle');
  };

  const handleSpeak = () => {
    if (!isMuted) audioService.speakWord(wordItem.word, 0.85);
  };

  const handleVerify = () => {
    const userWord = selectedTiles.map((t) => t.char).join('');
    const targetWord = wordItem.word.toUpperCase();

    const isCorrect = userWord === targetWord;

    if (isCorrect) {
      setFeedback('correct');
      if (!isMuted) audioService.playSuccess();
      onAnswerSubmitted(true, userWord);
    } else {
      setFeedback('incorrect');
      if (!isMuted) audioService.playTryAgain();
      onAnswerSubmitted(false, userWord);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-900 border-2 border-emerald-500/40 p-6 rounded-3xl text-center space-y-4 shadow-xl">
        <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 font-bold px-4 py-1 rounded-full text-xs uppercase tracking-wider">
          🧩 RETO 2: ORDENAR LAS LETRAS
        </div>

        <div className="flex items-center justify-center gap-4">
          <span className="text-6xl sm:text-7xl animate-float">{wordItem.icon}</span>
          <div className="text-left">
            <p className="text-xs text-emerald-300 font-semibold uppercase">Palabra en español:</p>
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

      {/* Answer Slots */}
      <div className="bg-slate-900 border-2 border-slate-700 p-6 rounded-3xl text-center space-y-3">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Fichas seleccionadas en orden:
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2.5 min-h-[72px]">
          {selectedTiles.length === 0 ? (
            <p className="text-slate-500 italic text-sm py-4">
              Haz clic en las fichas desordenadas de abajo para armar la palabra...
            </p>
          ) : (
            selectedTiles.map((tile) => (
              <button
                key={`sel-${tile.id}`}
                onClick={() => handleDeselectTile(tile)}
                className="w-14 h-16 sm:w-16 sm:h-20 bg-yellow-400 text-slate-950 font-black font-fredoka text-3xl sm:text-4xl rounded-2xl shadow-lg border-b-4 border-amber-600 hover:bg-rose-400 hover:text-white transition-all transform hover:scale-105 cursor-pointer"
                title="Quitar esta letra"
              >
                {tile.char}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Available Scrambled Tiles */}
      <div className="bg-slate-800/80 border border-slate-700 p-6 rounded-3xl text-center space-y-4">
        <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">
          Fichas desordenadas:
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          {tiles.map((tile) => (
            <button
              key={tile.id}
              disabled={tile.used}
              onClick={() => handleTileClick(tile)}
              className={`w-14 h-16 sm:w-16 sm:h-20 font-black font-fredoka text-3xl sm:text-4xl rounded-2xl shadow-md transition-all ${
                tile.used
                  ? 'bg-slate-800 text-slate-600 border border-slate-700 opacity-30 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white border-b-4 border-indigo-800 hover:scale-105 active:scale-95 cursor-pointer'
              }`}
            >
              {tile.char}
            </button>
          ))}
        </div>

        {/* Control Buttons */}
        <div className="flex justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleVerify}
            disabled={selectedTiles.length === 0}
            className="bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 font-black font-fredoka text-xl px-8 py-4 rounded-2xl shadow-lg shadow-emerald-500/20 flex items-center gap-2 disabled:opacity-50 transition-all cursor-pointer"
          >
            <Check className="w-6 h-6 stroke-[3]" />
            <span>VERIFICAR ORDEN</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-4 rounded-2xl border border-slate-700 flex items-center gap-2 font-bold cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Reiniciar</span>
          </button>
        </div>
      </div>

      {/* Feedback Messages */}
      {feedback === 'correct' && (
        <div className="bg-emerald-500/20 border-2 border-emerald-400 p-4 rounded-2xl text-center text-emerald-300 font-black font-fredoka text-2xl animate-bounce">
          🎉 ¡CORRECTO! Has ordenado perfectamente: <span className="underline">{wordItem.word.toUpperCase()}</span>
        </div>
      )}

      {feedback === 'incorrect' && (
        <div className="bg-rose-500/20 border-2 border-rose-400 p-4 rounded-2xl text-center text-rose-300 font-bold text-lg">
          💪 ¡Casi! Reorganiza las letras o asigna el punto abajo.
        </div>
      )}
    </div>
  );
};
