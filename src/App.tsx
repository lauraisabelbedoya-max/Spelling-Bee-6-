import React, { useState } from 'react';
import { ScreenState, Team, WordItem } from './types';
import { INITIAL_WORDS } from './data/words';
import { Header } from './components/Header';
import { StartScreen } from './components/StartScreen';
import { TeamSetupScreen } from './components/TeamSetupScreen';
import { InstructionsScreen } from './components/InstructionsScreen';
import { GameScreen } from './components/GameScreen';
import { FinalResultsScreen } from './components/FinalResultsScreen';
import { AICallAssistantModal } from './components/AICallAssistantModal';
import { AICallFloatingButton } from './components/AICallFloatingButton';

export default function App() {
  const [screenState, setScreenState] = useState<ScreenState>('start');
  const [teams, setTeams] = useState<Team[]>([]);
  const [words] = useState<WordItem[]>(INITIAL_WORDS);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isAICallOpen, setIsAICallOpen] = useState<boolean>(false);

  // Transition handlers
  const handleStartSetup = () => {
    setScreenState('teamSetup');
  };

  const handleConfirmTeams = (configuredTeams: Team[]) => {
    setTeams(configuredTeams);
    setScreenState('instructions');
  };

  const handleStartGame = () => {
    setScreenState('game');
  };

  const handleFinishGame = (finalTeams: Team[]) => {
    setTeams(finalTeams);
    setScreenState('results');
  };

  const handleResetGame = () => {
    setScreenState('start');
    setTeams([]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-yellow-400 selection:text-slate-950 relative">
      {/* Persistent Header with School & Teacher Info */}
      <Header
        screenState={screenState}
        onResetGame={handleResetGame}
        isMuted={isMuted}
        onToggleMute={() => setIsMuted(!isMuted)}
        onOpenAICall={() => setIsAICallOpen(true)}
      />

      {/* Main Content Arena */}
      <main className="flex-1 p-3 sm:p-6 container mx-auto">
        {screenState === 'start' && (
          <StartScreen onStart={handleStartSetup} words={words} />
        )}

        {screenState === 'teamSetup' && (
          <TeamSetupScreen
            onConfirmTeams={handleConfirmTeams}
            onBack={() => setScreenState('start')}
          />
        )}

        {screenState === 'instructions' && (
          <InstructionsScreen onStartGame={handleStartGame} />
        )}

        {screenState === 'game' && (
          <GameScreen
            teams={teams}
            words={words}
            onFinishGame={handleFinishGame}
            isMuted={isMuted}
          />
        )}

        {screenState === 'results' && (
          <FinalResultsScreen
            teams={teams}
            words={words}
            onPlayAgain={handleResetGame}
            isMuted={isMuted}
          />
        )}
      </main>

      {/* Floating AI Voice Call Trigger Button */}
      <AICallFloatingButton onClick={() => setIsAICallOpen(true)} />

      {/* AI Voice Call Assistant Modal */}
      <AICallAssistantModal
        isOpen={isAICallOpen}
        onClose={() => setIsAICallOpen(false)}
        isMutedApp={isMuted}
      />

      {/* Footer Banner */}
      <footer className="border-t border-slate-800 bg-slate-900/60 py-3 text-center text-xs text-slate-400">
        <p>
          Spelling Bee English • I.E. Bello Horizonte • Profesora Laura Isabel Bedoya • Medellín, Colombia
        </p>
      </footer>
    </div>
  );
}

