import React, { useState } from 'react';
import { HomePage } from './components/HomePage';
import { GameScreen } from './components/GameScreen';
import { LanguageSelector } from './components/LanguageSelector';
import { DailyChallenges } from './components/DailyChallenges';
import { ChallengeGameScreen } from './components/ChallengeGameScreen';
import { LanguagePair } from './data/languages';
import { Challenge } from './data/challenges';

type AppScreen = 'home' | 'language-selector' | 'game' | 'daily-challenges' | 'challenge-game';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('home');
  const [selectedLanguagePair, setSelectedLanguagePair] = useState<LanguagePair | null>(null);
  const [activeChallenge, setActiveChallenge] = useState<Challenge | null>(null);

  const handleGetStarted = () => {
    setCurrentScreen('language-selector');
  };

  const handleSelectLanguagePair = (languagePair: LanguagePair) => {
    setSelectedLanguagePair(languagePair);
    setCurrentScreen('game');
  };

  const handleViewDailyChallenges = () => {
    setCurrentScreen('daily-challenges');
  };

  const handleStartChallenge = (challenge: Challenge) => {
    setActiveChallenge(challenge);
    // For challenges, we'll use English-Spanish by default, but this could be made configurable
    const defaultLanguagePair = {
      id: 'en-es',
      from: { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
      to: { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
      name: 'English → Spanish'
    };
    setSelectedLanguagePair(defaultLanguagePair);
    setCurrentScreen('challenge-game');
  };

  const handleChallengeComplete = (challenge: Challenge) => {
    // Here you would typically save the challenge completion to local storage or backend
    console.log('Challenge completed:', challenge);
    setCurrentScreen('daily-challenges');
  };

  const handleBackToMain = () => {
    setCurrentScreen('home');
    setSelectedLanguagePair(null);
    setActiveChallenge(null);
  };

  const handleBackFromChallenges = () => {
    setCurrentScreen('language-selector');
  };

  const handleBackFromGame = () => {
    setCurrentScreen('language-selector');
    setSelectedLanguagePair(null);
  };

  const handleBackFromChallengeGame = () => {
    setCurrentScreen('daily-challenges');
    setActiveChallenge(null);
  };

  return (
    <div className="size-full dark">
      {currentScreen === 'home' && (
        <HomePage onGetStarted={handleGetStarted} />
      )}
      
      {currentScreen === 'language-selector' && (
        <LanguageSelector 
          onSelectLanguagePair={handleSelectLanguagePair}
          onViewDailyChallenges={handleViewDailyChallenges}
          onBack={handleBackToMain}
        />
      )}
      
      {currentScreen === 'game' && selectedLanguagePair && (
        <GameScreen 
          languagePair={selectedLanguagePair}
          onBack={handleBackFromGame}
        />
      )}
      
      {currentScreen === 'daily-challenges' && (
        <DailyChallenges
          onBack={handleBackFromChallenges}
          onStartChallenge={handleStartChallenge}
        />
      )}
      
      {currentScreen === 'challenge-game' && activeChallenge && selectedLanguagePair && (
        <ChallengeGameScreen
          challenge={activeChallenge}
          languagePair={selectedLanguagePair}
          onBack={handleBackFromChallengeGame}
          onChallengeComplete={handleChallengeComplete}
        />
      )}
    </div>
  );
}