import React, { useState } from 'react';
import { WordItem, Team, MiniGameType } from '../types';
import { ScoreBoard } from './ScoreBoard';
import { Mascot } from './Mascot';
import { DictationGame } from './minigames/DictationGame';
import { UnscrambleGame } from './minigames/UnscrambleGame';
import { MultipleChoiceGame } from './minigames/MultipleChoiceGame';
import { TeacherControls } from './TeacherControls';
import { LevelUpModal } from './LevelUpModal';
import { audioService } from '../utils/audio';

interface GameScreenProps {
  teams: Team[];
  words: WordItem[];
  onFinishGame: (finalTeams: Team[]) => void;
  isMuted: boolean;
}

export const GameScreen: React.FC<GameScreenProps> = ({
  teams: initialTeams,
  words,
  onFinishGame,
  isMuted,
}) => {
  const [teams, setTeams] = useState<Team[]>(initialTeams);
  const [currentWordIndex, setCurrentWordIndex] = useState<number>(0);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState<boolean>(false);
  const [levelUpData, setLevelUpData] = useState<{ team: Team; newLevel: number } | null>(null);

  const currentWord = words[currentWordIndex] || words[0];

  // Rotate between mini-game types automatically
  const getGameType = (index: number): MiniGameType => {
    const types: MiniGameType[] = ['dictation', 'unscramble', 'multipleChoice'];
    return types[index % types.length];
  };

  const gameType = getGameType(currentWordIndex);

  // Mascot phrases depending on game mode
  const getMascotMessage = () => {
    if (isAnswerRevealed) {
      return `La palabra es "${currentWord.word.toUpperCase()}" (${currentWord.translation}). ¡Muy bien clase!`;
    }

    switch (gameType) {
      case 'dictation':
        return `¡Atención clase! Escuchen con atención el audio y escriban la palabra completa en inglés. 🎧`;
      case 'unscramble':
        return `¡Las letras están todas revueltas! Ordenen la palabra "${currentWord.translation}" en inglés. 🧩`;
      case 'multipleChoice':
        return `¡Cuidado con la trampa de ortografía! Elijan la opción correcta. 🎯`;
      default:
        return '¡Muchos éxitos en este reto!';
    }
  };

  // Point assignment handler (+10 ptos)
  const handleAwardPoint = (teamId: string) => {
    let updatedLevelUp: { team: Team; newLevel: number } | null = null;

    const updatedTeams = teams.map((t) => {
      if (t.id === teamId) {
        const newScore = t.score + 10;
        // Level up every 30 points
        const newLevel = Math.floor(newScore / 30) + 1;

        if (newLevel > t.level) {
          updatedLevelUp = { team: { ...t, score: newScore, level: newLevel }, newLevel };
        }

        return { ...t, score: newScore, level: newLevel };
      }
      return t;
    });

    setTeams(updatedTeams);

    if (!isMuted) {
      audioService.playSuccess();
      audioService.triggerConfetti(50);
    }

    if (updatedLevelUp) {
      setLevelUpData(updatedLevelUp);
      if (!isMuted) audioService.playLevelUp();
    }
  };

  // Adjust score manually (+10, +5, -5)
  const handleAdjustScore = (teamId: string, amount: number) => {
    setTeams(
      teams.map((t) => {
        if (t.id === teamId) {
          const newScore = Math.max(0, t.score + amount);
          const newLevel = Math.floor(newScore / 30) + 1;
          return { ...t, score: newScore, level: newLevel };
        }
        return t;
      })
    );
  };

  const handleNextWord = () => {
    setIsAnswerRevealed(false);
    if (currentWordIndex + 1 < words.length) {
      setCurrentWordIndex(currentWordIndex + 1);
    } else {
      onFinishGame(teams);
    }
  };

  const handlePrevWord = () => {
    setIsAnswerRevealed(false);
    if (currentWordIndex > 0) {
      setCurrentWordIndex(currentWordIndex - 1);
    }
  };

  const handleAnswerSubmitted = (isCorrect: boolean) => {
    if (isCorrect) {
      setIsAnswerRevealed(true);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-6">
      {/* 2-Column Main Game Layout (Left: Arena, Right: Teams Sidebar) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Main Stage Arena (2 Columns wide on lg) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-slate-800/90 border-2 border-slate-700/80 p-4 sm:p-6 rounded-3xl shadow-2xl relative">
            {gameType === 'dictation' && (
              <DictationGame
                wordItem={currentWord}
                onAnswerSubmitted={handleAnswerSubmitted}
                isMuted={isMuted}
              />
            )}

            {gameType === 'unscramble' && (
              <UnscrambleGame
                wordItem={currentWord}
                onAnswerSubmitted={handleAnswerSubmitted}
                isMuted={isMuted}
              />
            )}

            {gameType === 'multipleChoice' && (
              <MultipleChoiceGame
                wordItem={currentWord}
                onAnswerSubmitted={handleAnswerSubmitted}
                isMuted={isMuted}
              />
            )}
          </div>
        </div>

        {/* Sidebar (1 Column wide on lg): Mascot Helper & Live Scoreboard */}
        <div className="space-y-4">
          {/* Mascot Helper Banner */}
          <Mascot message={getMascotMessage()} mood={isAnswerRevealed ? 'cheering' : 'happy'} />

          {/* Teams Live Scoreboard */}
          <ScoreBoard
            teams={teams}
            onAdjustScore={handleAdjustScore}
            currentWordIndex={currentWordIndex}
            totalWords={words.length}
          />
        </div>
      </div>

      {/* Teacher Controls Footer Panel across bottom */}
      <TeacherControls
        teams={teams}
        onAwardPoint={handleAwardPoint}
        onNextWord={handleNextWord}
        onPrevWord={handlePrevWord}
        onRevealAnswer={() => setIsAnswerRevealed(!isAnswerRevealed)}
        wordItem={currentWord}
        isAnswerRevealed={isAnswerRevealed}
        canGoNext={currentWordIndex <= words.length - 1}
        canGoPrev={currentWordIndex > 0}
      />

      {/* Level Up Celebration Modal */}
      {levelUpData && (
        <LevelUpModal
          team={levelUpData.team}
          newLevel={levelUpData.newLevel}
          onClose={() => setLevelUpData(null)}
        />
      )}
    </div>
  );
};

