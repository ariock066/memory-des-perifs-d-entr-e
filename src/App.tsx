import { useState, useEffect } from 'react';
import { GameMode, Difficulty, GameStats } from './types';
import GameSelection from './components/GameSelection';
import GameBoard from './components/GameBoard';
import { Cpu, Moon, Sun, HelpCircle, ArrowRight, Laptop, Award } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'memory_game_io_stats_v1';

const DEFAULT_STATS: GameStats = {
  gamesPlayed: 0,
  bestMovesZen: {
    facile: null,
    moyen: null,
    difficile: null
  },
  bestTimeTimer: {
    facile: null,
    moyen: null,
    difficile: null
  }
};

export default function App() {
  const [screen, setScreen] = useState<'home' | 'game'>('home');
  const [gameMode, setGameMode] = useState<GameMode>('zen');
  const [difficulty, setDifficulty] = useState<Difficulty>('moyen');
  const [stats, setStats] = useState<GameStats>(DEFAULT_STATS);
  const [darkMode, setDarkMode] = useState<boolean>(true); // Fully lock & optimize for the sleek Professional Polish dark Slate tech theme

  // Load stats on mount
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        setStats(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse stats', e);
      }
    }
  }, []);

  // Update HTML class for dark mode theme
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.add('dark'); // Force dark theme for Professional Polish
  }, []);

  const handleStartGame = (mode: GameMode, diff: Difficulty) => {
    setGameMode(mode);
    setDifficulty(diff);
    setScreen('game');
  };

  const handleSaveScore = (score: number) => {
    setStats((prevStats) => {
      const updated = { ...prevStats };
      updated.gamesPlayed += 1;

      if (gameMode === 'zen') {
        const currentBest = prevStats.bestMovesZen[difficulty];
        if (currentBest === null || score < currentBest) {
          updated.bestMovesZen[difficulty] = score;
        }
      } else {
        const currentBest = prevStats.bestTimeTimer[difficulty];
        if (currentBest === null || score > currentBest) {
          updated.bestTimeTimer[difficulty] = score;
        }
      }

      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const handleClearStats = () => {
    if (window.confirm("Êtes-vous sûr de vouloir réinitialiser toutes les statistiques et records ?")) {
      setStats(DEFAULT_STATS);
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  };

  const handleGoHome = () => {
    setScreen('home');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans flex flex-col justify-between overflow-x-hidden selection:bg-indigo-500/30 selection:text-white">
      
      {/* Dynamic ambient dark tech glow */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Primary Header - Professional Polish Navigation */}
      <header className="relative z-10 w-full bg-slate-900/50 border-b border-slate-800 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center shadow-xs">
              <Cpu size={18} className="text-white animate-pulse" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <h1 className="text-lg font-bold tracking-tight text-white">
                INPUT<span className="text-indigo-400">MEMORY</span>
              </h1>
              <span className="text-[10px] font-mono text-slate-500 font-normal">v2.4</span>
            </div>
          </div>

          <div className="flex gap-6 items-center">
            <div className="flex flex-col items-end">
              <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold">Statut Système</span>
              <span className="text-emerald-400 text-xs flex items-center gap-1 font-mono">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span> En cours
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Dashboard Wrapper */}
      <main className="flex-grow z-10 w-full max-w-7xl mx-auto p-4 sm:p-6 md:p-8 flex flex-col justify-center">
        {screen === 'home' ? (
          <GameSelection
            onStart={handleStartGame}
            stats={stats}
            onClearStats={handleClearStats}
          />
        ) : (
          <GameBoard
            mode={gameMode}
            difficulty={difficulty}
            onGoHome={handleGoHome}
            onSaveScore={handleSaveScore}
          />
        )}
      </main>

      {/* Footer Status Bar - Professional Polish style */}
      <footer className="relative z-10 border-t border-slate-900 bg-slate-950 py-4 text-[10px] uppercase tracking-[0.15em] text-slate-400 font-bold">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 font-mono">
          <div className="flex flex-wrap gap-4 sm:gap-6 justify-center">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              Connexion Périphérique: OK
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
              Latence: 2ms
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-pink-500 rounded-full" />
              Mode: Pro-Series
            </span>
          </div>
          <div className="opacity-70 text-center md:text-right text-[9px] tracking-normal">
            © 2026 TechLearn Interactive - Systèmes d'Entrée
          </div>
        </div>
      </footer>

    </div>
  );
}
