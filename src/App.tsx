import { useState, useEffect } from 'react';
import { AnimalId, getAnimalById } from './data/animalsData';
import { GameType } from './data/gamesData';
import { TopNavBar, ScreenName } from './components/TopNavBar';
import { HomeScreen } from './components/HomeScreen';
import { InstructionsModal } from './components/InstructionsModal';
import { VillageMapScreen } from './components/VillageMapScreen';
import { AnimalDetailScreen } from './components/AnimalDetailScreen';
import { GamesHubScreen } from './components/GamesHubScreen';
import { SummaryEndScreen } from './components/SummaryEndScreen';
import { audioEngine } from './utils/audioEngine';

export function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenName>('home');
  const [activeAnimalId, setActiveAnimalId] = useState<AnimalId>('kucing');
  const [discoveredIds, setDiscoveredIds] = useState<AnimalId[]>([]);
  const [completedGames, setCompletedGames] = useState<GameType[]>([]);
  const [stars, setStars] = useState<number>(0);
  const [awardedKeys, setAwardedKeys] = useState<Record<string, boolean>>({});
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [isInstructionsOpen, setIsInstructionsOpen] = useState<boolean>(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentScreen, activeAnimalId]);

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    audioEngine.setEnabled(next);
    if (next) {
      audioEngine.playClick();
      audioEngine.speak('Suara diaktifkan!');
    }
  };

  const awardUniqueStar = (key: string) => {
    if (awardedKeys[key]) return;
    setAwardedKeys((prev) => ({ ...prev, [key]: true }));
    setStars((s) => s + 1);
  };

  const handleSelectAnimal = (id: AnimalId) => {
    setActiveAnimalId(id);
    if (!discoveredIds.includes(id)) {
      setDiscoveredIds((prev) => [...prev, id]);
    }
    awardUniqueStar(`discover-${id}`);
    setCurrentScreen('animal');
  };

  const handleMarkGameComplete = (gameId: GameType) => {
    if (!completedGames.includes(gameId)) {
      setCompletedGames((prev) => [...prev, gameId]);
    }
  };

  const handleNavigate = (screen: ScreenName) => {
    audioEngine.stopSpeech();
    setCurrentScreen(screen);
  };

  const handlePlayAgain = () => {
    audioEngine.stopSpeech();
    setDiscoveredIds([]);
    setCompletedGames([]);
    setStars(0);
    setAwardedKeys({});
    setCurrentScreen('map');
    audioEngine.speak(
      'Ayo kita mulai petualangan baru menjelajahi desa dan menemukan keenam hewan!'
    );
  };

  const activeAnimal = getAnimalById(activeAnimalId);

  return (
    <div className="min-h-screen flex flex-col bg-sky-100 text-slate-900">
      {/* Persistent Top Navigation Bar on all screens except Home */}
      {currentScreen !== 'home' && (
        <TopNavBar
          currentScreen={currentScreen}
          onNavigate={handleNavigate}
          soundOn={soundOn}
          onToggleSound={handleToggleSound}
          stars={stars}
          discoveredCount={discoveredIds.length}
        />
      )}

      {/* Active Screen */}
      {currentScreen === 'home' && (
        <HomeScreen
          soundOn={soundOn}
          onToggleSound={handleToggleSound}
          onStartAdventure={() => handleNavigate('map')}
          onOpenInstructions={() => setIsInstructionsOpen(true)}
          onOpenGames={() => handleNavigate('games')}
          onSelectAnimalDirect={handleSelectAnimal}
          stars={stars}
          discoveredCount={discoveredIds.length}
        />
      )}

      {currentScreen === 'map' && (
        <VillageMapScreen
          discoveredIds={discoveredIds}
          onSelectAnimal={handleSelectAnimal}
          onGoHome={() => handleNavigate('home')}
          onGoGames={() => handleNavigate('games')}
          onGoSummary={() => handleNavigate('summary')}
        />
      )}

      {currentScreen === 'animal' && (
        <AnimalDetailScreen
          animal={activeAnimal}
          discoveredCount={discoveredIds.length}
          onSelectAnimal={handleSelectAnimal}
          onBackToMap={() => handleNavigate('map')}
          onGoGames={() => handleNavigate('games')}
          onGoSummary={() => handleNavigate('summary')}
          onAwardDiscoveryStar={awardUniqueStar}
        />
      )}

      {currentScreen === 'games' && (
        <GamesHubScreen
          completedGames={completedGames}
          onMarkGameComplete={handleMarkGameComplete}
          onEarnStar={() => setStars((s) => s + 1)}
          onBackToMap={() => handleNavigate('map')}
          onGoSummary={() => handleNavigate('summary')}
        />
      )}

      {currentScreen === 'summary' && (
        <SummaryEndScreen
          stars={stars}
          discoveredCount={discoveredIds.length}
          onPlayAgain={handlePlayAgain}
          onBackHome={() => handleNavigate('home')}
          onOpenGames={() => handleNavigate('games')}
          onSelectAnimal={handleSelectAnimal}
        />
      )}

      {/* Instructions Modal */}
      <InstructionsModal
        isOpen={isInstructionsOpen}
        onClose={() => setIsInstructionsOpen(false)}
        onStartAdventure={() => handleNavigate('map')}
      />
    </div>
  );
}

export default App;
