import React, { useState, useEffect, useRef } from 'react';
import { GameMode, Difficulty, CardState, InputDevice } from '../types';
import { DEVICES } from '../data/devices';
import Card from './Card';
import DeviceDetailModal from './DeviceDetailModal';
import { playSound } from '../utils/audio';
import { RotateCcw, Home, Timer, Award, CheckCircle, Brain, Play, AlertCircle, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

interface GameBoardProps {
  mode: GameMode;
  difficulty: Difficulty;
  onGoHome: () => void;
  onSaveScore: (score: number) => void;
}

export default function GameBoard({ mode, difficulty, onGoHome, onSaveScore }: GameBoardProps) {
  // Game Setup
  const [cards, setCards] = useState<CardState[]>([]);
  const [selectedCards, setSelectedCards] = useState<string[]>([]);
  const [matchedCount, setMatchedCount] = useState<number>(0);
  const [movesCount, setMovesCount] = useState<number>(0);
  const [gameState, setGameState] = useState<'playing' | 'paused' | 'victory' | 'gameover'>('playing');
  
  // Timer settings
  const [timeLeft, setTimeLeft] = useState<number>(() => {
    if (difficulty === 'facile') return 45;
    if (difficulty === 'moyen') return 60;
    return 90; // difficile
  });
  const maxTime = useRef<number>(timeLeft);
  
  // Educational Modal State
  const [currentMatchedDevice, setCurrentMatchedDevice] = useState<InputDevice | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  
  // Grid tracking
  const activeDevices = useRef<InputDevice[]>([]);
  const isChecking = useRef<boolean>(false);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Stats calculation
  const totalPairs = difficulty === 'facile' ? 6 : difficulty === 'moyen' ? 8 : 10;
  const accuracy = movesCount > 0 ? Math.round((matchedCount / movesCount) * 100) : 0;

  // Initialize Game Board on mount / restart
  const startNewGame = () => {
    isChecking.current = false;
    setSelectedCards([]);
    setMatchedCount(0);
    setMovesCount(0);
    setGameState('playing');
    setIsModalOpen(false);
    setCurrentMatchedDevice(null);
    
    // Choose N devices for grid
    const numPairs = totalPairs;
    const shuffledSource = [...DEVICES].sort(() => Math.random() - 0.5);
    const selectedDevices = shuffledSource.slice(0, numPairs);
    activeDevices.current = selectedDevices;
    
    // Duplicate devices into pairs
    const cardsPool: CardState[] = [];
    selectedDevices.forEach((device) => {
      // Create first card
      cardsPool.push({
        uniqueId: `${device.id}-pairA`,
        deviceId: device.id,
        isFlipped: false,
        isMatched: false
      });
      // Create second card
      cardsPool.push({
        uniqueId: `${device.id}-pairB`,
        deviceId: device.id,
        isFlipped: false,
        isMatched: false
      });
    });
    
    // Shuffle the final pairs
    const shuffledCards = cardsPool.sort(() => Math.random() - 0.5);
    setCards(shuffledCards);
    
    // Setup time limit
    const initialTime = difficulty === 'facile' ? 45 : difficulty === 'moyen' ? 60 : 90;
    setTimeLeft(initialTime);
    maxTime.current = initialTime;
  };

  useEffect(() => {
    startNewGame();
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [difficulty]);

  // Timer interval scheduler (only for 'timer' mode)
  useEffect(() => {
    if (mode !== 'timer' || gameState !== 'playing' || isModalOpen) {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
      return;
    }

    timerIntervalRef.current = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          // Time is up! Game Over
          setGameState('gameover');
          playSound('gameover');
          if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
          return 0;
        }
        
        // Play tick warning on last 10 seconds
        if (prevTime <= 11) {
          playSound('tick');
        }
        
        return prevTime - 1;
      });
    }, 1000);

    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    };
  }, [mode, gameState, isModalOpen]);

  // Check victory condition
  useEffect(() => {
    if (matchedCount > 0 && matchedCount === totalPairs) {
      setGameState('victory');
      playSound('victory');
      
      // Save high score
      if (mode === 'zen') {
        onSaveScore(movesCount);
      } else {
        onSaveScore(timeLeft); // For timer, higher time left is better!
      }
    }
  }, [matchedCount, totalPairs, mode, movesCount, timeLeft, onSaveScore]);

  // Handle Card selection
  const handleCardClick = (uniqueId: string) => {
    if (isChecking.current || gameState !== 'playing') return;
    
    // Find current card
    const targetCard = cards.find(c => c.uniqueId === uniqueId);
    if (!targetCard || targetCard.isFlipped || targetCard.isMatched) return;
    
    // Play sound
    playSound('flip');
    
    // Update card isFlipped state
    setCards((prev) => prev.map(c => c.uniqueId === uniqueId ? { ...c, isFlipped: true } : c));
    
    const updatedSelected = [...selectedCards, uniqueId];
    setSelectedCards(updatedSelected);
    
    // If it's the second card being flipped
    if (updatedSelected.length === 2) {
      isChecking.current = true;
      setMovesCount(prev => prev + 1);
      
      const [firstUniqueId, secondUniqueId] = updatedSelected;
      const firstCard = cards.find(c => c.uniqueId === firstUniqueId)!;
      const secondCard = cards.find(c => c.uniqueId === secondUniqueId)!;
      
      const isMatch = firstCard.deviceId === secondCard.deviceId;
      
      if (isMatch) {
        // MATCH FOUND
        setTimeout(() => {
          setCards((prev) => prev.map(c => {
            if (c.uniqueId === firstUniqueId || c.uniqueId === secondUniqueId) {
              return { ...c, isMatched: true, isFlipped: false };
            }
            return c;
          }));
          
          setMatchedCount(prev => prev + 1);
          
          // Play matched sound
          playSound('match');
          
          // Get educational config
          const deviceDetail = activeDevices.current.find(d => d.id === firstCard.deviceId);
          if (deviceDetail) {
            setCurrentMatchedDevice(deviceDetail);
            setIsModalOpen(true);
          }
          
          // Add standard 10s bonus for timer mode matches
          if (mode === 'timer') {
            setTimeLeft(prev => Math.min(prev + 10, maxTime.current + 20)); // cap maximum layout bonuses
          }
          
          setSelectedCards([]);
          isChecking.current = false;
        }, 500);
        
      } else {
        // MISMATCH, flip them back after a visual window delay
        setTimeout(() => {
          setCards((prev) => prev.map(c => {
            if (c.uniqueId === firstUniqueId || c.uniqueId === secondUniqueId) {
              return { ...c, isFlipped: false };
            }
            return c;
          }));
          
          playSound('mismatch');
          setSelectedCards([]);
          isChecking.current = false;
        }, 1200);
      }
    }
  };

  const handlesCloseModal = () => {
    setIsModalOpen(false);
  };

  // Determine grid dimensions dynamically for responsive design
  const getGridClasses = () => {
    if (difficulty === 'facile') {
      return 'grid-cols-3 sm:grid-cols-4 max-w-xl';
    } else if (difficulty === 'moyen') {
      return 'grid-cols-4 max-w-2xl';
    } else {
      return 'grid-cols-4 sm:grid-cols-5 max-w-3xl';
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto" id="active-gameboard">
      
      {/* Dynamic Main Workspace: Left Sidebar, Right Grid */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* STATS CONTROL PANEL - Beautiful sidebar on large screens, elegant header card on mobile */}
        <aside className="w-full lg:w-72 bg-slate-900/60 border border-slate-850 p-6 rounded-2xl flex flex-col gap-6 shrink-0 backdrop-blur-md">
          
          {/* Header Action Row */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <span className="text-xs font-mono font-bold tracking-widest text-slate-400">🎮 Partie en cours</span>
            <div className="flex gap-2">
              <button
                id="back-home-btn"
                onClick={onGoHome}
                className="p-2 rounded bg-slate-950 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all cursor-pointer"
                title="Quitter et sauvegarder"
              >
                <Home size={15} />
              </button>
              <button
                id="restart-game-btn"
                onClick={startNewGame}
                className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase rounded bg-slate-950 border border-slate-800 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/30 transition-all cursor-pointer inline-flex items-center gap-1"
              >
                <RotateCcw size={11} className="animate-spin-slow" />
                Reset
              </button>
            </div>
          </div>

          {/* Settings Badges */}
          <div className="grid grid-cols-2 gap-2 text-center text-[10px] font-mono">
            <div className="p-2 bg-slate-950 rounded border border-slate-850">
              <span className="block text-slate-500 uppercase tracking-wider mb-0.5">Règles</span>
              <span className="font-bold text-indigo-400 uppercase">{mode === 'zen' ? 'Mode Cool' : 'Chrono'}</span>
            </div>
            <div className="p-2 bg-slate-950 rounded border border-slate-850">
              <span className="block text-slate-500 uppercase tracking-wider mb-0.5">Cartes</span>
              <span className="font-bold text-teal-400 uppercase">{difficulty === 'facile' ? '12 cartes' : difficulty === 'moyen' ? '16 cartes' : '20 cartes'}</span>
            </div>
          </div>

          {/* Metrics List */}
          <div className="space-y-4">
            
            {/* Countdown timer (if active) */}
            {mode === 'timer' && (
              <div id="hud-timer" className="p-4 bg-slate-950/60 rounded-xl border border-slate-850 relative overflow-hidden">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-[10px] font-mono tracking-wider text-slate-500 font-bold uppercase">⏳ Temps Restant</span>
                  <span className={`text-base font-mono font-bold ${timeLeft <= 10 ? 'text-rose-400 animate-pulse' : 'text-indigo-400'}`}>
                    {timeLeft}s
                  </span>
                </div>
                {/* Glowing status line */}
                <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${timeLeft <= 10 ? 'bg-rose-500 animate-pulse' : 'bg-indigo-500'}`} 
                    style={{ width: `${(timeLeft / maxTime.current) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {/* Turn / Moves statistic */}
            <div className="flex items-center justify-between p-3 bg-slate-950/20 border border-slate-850 rounded-xl" id="hud-moves">
              <span className="text-xs font-semibold text-slate-400">Essais tentés :</span>
              <span className="font-mono font-black text-white text-sm bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                {movesCount}
              </span>
            </div>

            {/* Matched / Remaining Pairs tracking (with completion percentage bar!) */}
            <div className="p-3 bg-slate-950/20 border border-slate-850 rounded-xl space-y-2" id="hud-pairs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400">Paires trouvées :</span>
                <span className="font-mono font-black text-white text-sm">
                  {matchedCount} <span className="text-xs text-slate-500">/ {totalPairs}</span>
                </span>
              </div>
              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-linear-to-r from-indigo-500 to-teal-400 transition-all duration-300" 
                  style={{ width: `${(matchedCount / totalPairs) * 100}%` }}
                />
              </div>
            </div>

            {/* Efficiency index statistic */}
            <div className="flex items-center justify-between p-3 bg-slate-950/20 border border-slate-850 rounded-xl" id="hud-accuracy">
              <span className="text-xs font-semibold text-slate-400">Super Mémoire :</span>
              <span className="font-mono font-black text-white text-sm">
                {accuracy}%
              </span>
            </div>

          </div>

        </aside>

        {/* WORKSTAGE CONTAINER (Grid of Memory Cards or victory states) */}
        <section className="flex-1 w-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-900/30 via-slate-950 to-slate-950 min-h-[460px] flex items-center justify-center p-4 sm:p-6 border border-slate-850 rounded-2xl relative overflow-hidden">
          
          {mode === 'timer' && timeLeft <= 10 && gameState === 'playing' && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-4 left-4 right-4 z-20 px-3 py-1.5 rounded bg-rose-500/10 border border-rose-500/20 text-center text-[10px] font-mono tracking-wider text-rose-400 uppercase animate-pulse flex items-center justify-center gap-1.5"
            >
              <AlertCircle size={10} /> ⏱️ Vite d'urgence ! Moins de 10 secondes restantes !
            </motion.div>
          )}

          {/* Active Gaming Cards Grid */}
          {gameState === 'playing' && (
            <div className={`grid ${getGridClasses()} gap-3 sm:gap-4 w-full`} id="cards-grid-wrapper">
              {cards.map((card) => {
                const device = activeDevices.current.find(d => d.id === card.deviceId)!;
                return (
                  <Card
                    key={card.uniqueId}
                    card={card}
                    device={device}
                    onClick={handleCardClick}
                    disabled={isChecking.current || isModalOpen}
                  />
                );
              })}
            </div>
          )}

          {/* Victory Screening Card */}
          {gameState === 'victory' && (
            <motion.div 
              id="victory-card-screen"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-slate-900/90 border border-slate-800 p-8 rounded-2xl shadow-2xl max-w-md w-full text-center backdrop-blur-lg"
            >
              <div className="w-14 h-14 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto mb-5 border border-emerald-500/20">
                <CheckCircle size={28} className="animate-bounce" />
              </div>

              <h2 className="text-2xl font-black text-white tracking-tight uppercase mb-2">
                Gagné ! 🏆🎉
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm max-w-xs mx-auto mb-6">
                Bravo ! Tu as retrouvé toutes les paires de cartes et découvert tous les secrets des objets de l'ordinateur !
              </p>

              <div className="grid grid-cols-3 gap-2.5 mb-6 bg-slate-950 p-4 rounded-xl border border-slate-850">
                <div className="text-center">
                  <span className="text-[9px] font-mono uppercase text-slate-500 block mb-1">
                    Essais
                  </span>
                  <span className="text-xs sm:text-emerald-400 font-extrabold font-mono">
                    {movesCount}
                  </span>
                </div>
                <div className="text-center border-x border-slate-850">
                  <span className="text-[9px] font-mono uppercase text-slate-500 block mb-1">
                    Mémoire
                  </span>
                  <span className="text-xs sm:text-teal-400 font-extrabold font-mono">
                    {accuracy}%
                  </span>
                </div>
                <div className="text-center">
                  <span className="text-[9px] font-mono uppercase text-slate-500 block mb-1">
                    Règles
                  </span>
                  <span className="text-xs sm:text-indigo-400 font-extrabold font-mono uppercase">
                    {mode === 'zen' ? 'Zen' : `${timeLeft}s`}
                  </span>
                </div>
              </div>

              <div className="flex gap-3 justify-center">
                <button
                  id="victory-retry-btn"
                  onClick={startNewGame}
                  className="px-5 py-2.5 rounded-lg font-bold bg-indigo-600 hover:bg-indigo-500 text-white text-xs tracking-wider uppercase shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <RefreshCw size={12} /> Rejouer !
                </button>
                <button
                  id="victory-home-btn"
                  onClick={onGoHome}
                  className="px-5 py-2.5 rounded-lg font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs tracking-wider uppercase transition-all cursor-pointer flex items-center gap-1"
                >
                  Accueil
                </button>
              </div>
            </motion.div>
          )}

          {/* Game Over Screen */}
          {gameState === 'gameover' && (
            <motion.div 
              id="gameover-card-screen"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-slate-900/90 border border-slate-800 p-8 rounded-2xl shadow-2xl max-w-md w-full text-center backdrop-blur-lg"
            >
              <div className="w-14 h-14 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto mb-5 border border-rose-500/20">
                <AlertCircle size={28} className="animate-pulse" />
              </div>

              <h2 className="text-2xl font-black text-white tracking-tight uppercase mb-2">
                Temps Écoulé ! ⏳
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm max-w-xs mx-auto mb-6">
                Mince, le sablier s'est vidé ! Ce n'est pas grave, réessaye pour exercer ta mémoire ou choisis le mode Cool pour jouer tranquille !
              </p>

              <div className="grid grid-cols-2 gap-2.5 mb-6 bg-slate-950 p-4 rounded-xl border border-slate-850 max-w-[240px] mx-auto">
                <div className="text-center border-r border-slate-850">
                  <span className="text-[9px] font-mono uppercase text-slate-500 block mb-1">
                    Paires
                  </span>
                  <span className="text-xs sm:text-rose-400 font-extrabold font-mono">
                    {matchedCount} / {totalPairs}
                  </span>
                </div>
                <div className="text-center">
                  <span className="text-[9px] font-mono uppercase text-slate-500 block mb-1">
                    Essais
                  </span>
                  <span className="text-xs sm:text-slate-300 font-extrabold font-mono">
                    {movesCount}
                  </span>
                </div>
              </div>

              <div className="flex gap-3 justify-center">
                <button
                  id="gameover-retry-btn"
                  onClick={startNewGame}
                  className="px-5 py-2.5 rounded-lg font-bold bg-rose-500 hover:bg-rose-400 text-white text-xs tracking-wider uppercase shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <RefreshCw size={12} /> Réessayer !
                </button>
                <button
                  id="gameover-home-btn"
                  onClick={onGoHome}
                  className="px-5 py-2.5 rounded-lg font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs tracking-wider uppercase transition-all cursor-pointer flex items-center gap-1"
                >
                  Accueil
                </button>
              </div>
            </motion.div>
          )}

        </section>

      </div>

      {/* Matched device detailed informational modal */}
      <DeviceDetailModal
        device={currentMatchedDevice}
        isOpen={isModalOpen}
        onClose={handlesCloseModal}
        matchesRemaining={totalPairs - matchedCount}
      />

    </div>
  );
}
