import { useState } from 'react';
import { GameMode, Difficulty, GameStats } from '../types';
import { Flame, Infinity as InfinityIcon, Award, Play, Info, ArrowRight, Laptop } from 'lucide-react';
import { motion } from 'motion/react';

interface GameSelectionProps {
  onStart: (mode: GameMode, difficulty: Difficulty) => void;
  stats: GameStats;
  onClearStats: () => void;
}

export default function GameSelection({ onStart, stats, onClearStats }: GameSelectionProps) {
  const [selectedMode, setSelectedMode] = useState<GameMode>('zen');
  const [selectedDiff, setSelectedDiff] = useState<Difficulty>('moyen');
  const [showExplanation, setShowExplanation] = useState(false);

  const bestScore = selectedMode === 'zen'
    ? stats.bestMovesZen[selectedDiff]
    : stats.bestTimeTimer[selectedDiff];

  return (
    <div className="max-w-4xl mx-auto px-4 py-4" id="game-selection">
      {/* Title block with generous negative space */}
      <div className="text-center mb-12">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 border border-slate-850 rounded-full text-slate-400 text-[10px] font-mono tracking-wider mb-5"
        >
          <Laptop size={12} className="text-indigo-400 animate-pulse" />
          🎮 APPRENDRE EN S'AMUSANT
        </motion.div>
        
        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-4 uppercase">
          LES OBJETS DE <span className="text-indigo-500">L'ORDINATEUR</span>
        </h1>
        
        <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
          Trouve les paires et découvre les objets magiques qui envoient des dessins, de la musique et des ordres directement dans l'ordinateur !
        </p>
      </div>

      {/* Quick educational guide card - Professional Slate Accent */}
      <div className="mb-10 p-6 bg-slate-900/60 border border-slate-850 rounded-2xl shadow-xl backdrop-blur-xs">
        <div className="flex gap-4">
          <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400 h-fit border border-indigo-500/20">
            <Info size={20} />
          </div>
          <div className="flex-1">
            <h2 className="font-bold text-white text-base tracking-wide flex items-center gap-2">
              <span>C'est quoi un "périphérique d'entrée" ? 💡</span>
              <span className="text-[9px] font-mono bg-slate-800 text-indigo-400 px-1.5 py-0.5 rounded uppercase tracking-wider">Astuce !</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
              C'est un objet (comme la souris, le clavier ou ta manette) qui t'aide à <strong>envoyer des informations</strong> de la vraie vie directement dans la machine. C'est le contraire des haut-parleurs ou des écrans, qui font sortir les sons et les images de l'ordinateur !
            </p>
            
            <button
              id="toggle-explanation-btn"
              onClick={() => setShowExplanation(!showExplanation)}
              className="mt-4 text-xs font-mono font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer transition-colors animate-pulse"
            >
              {showExplanation ? "🙈 MASQUER LE SECRET" : "🔍 DÉCOUVRIR LE SECRET (COMMENT ÇA MARCHE ?) ↓"}
            </button>

            {showExplanation && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-4 p-4 bg-slate-950/80 rounded-xl border border-slate-800 text-xs text-slate-350 space-y-3 leading-relaxed"
              >
                <div>
                  <span className="font-semibold text-indigo-400 font-mono">1. Ton action :</span> Tu cliques sur un bouton, tu parles dans le micro ou tu bouges la souris.
                </div>
                <div>
                  <span className="font-semibold text-teal-400 font-mono">2. Le code secret :</span> L'appareil transforme ton geste en de l'électricité invisible ou en un signal fait de petits 0 et de 1.
                </div>
                <div>
                  <span className="font-semibold text-pink-400 font-mono">3. L'ordinateur réagit :</span> Ce signal voyage très vite dans le fil pour que l'ordinateur fasse ce que tu lui as demandé !
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-12">
        
        {/* GAME MODES CONTAINER */}
        <div className="space-y-4" id="selection-modes">
          <h3 className="font-bold text-xs uppercase tracking-widest text-slate-400 font-mono flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
            1. CHOISIR TON RYTHME DE JEU
          </h3>
          
          <div className="grid grid-cols-1 gap-4">
            {/* ZEN MODE */}
            <div
              id="mode-zen-option"
              onClick={() => setSelectedMode('zen')}
              className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                selectedMode === 'zen'
                  ? 'border-teal-500 bg-teal-500/5 shadow-[0_0_20px_rgba(20,184,166,0.05)]'
                  : 'border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/70'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-2.5 rounded-xl border ${
                  selectedMode === 'zen' ? 'bg-teal-500/10 text-teal-400 border-teal-500/30' : 'bg-slate-800 text-slate-500 border-slate-750'
                }`}>
                  <InfinityIcon size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">
                    Mode Cool (sans temps)
                  </h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Prends tout ton temps pour retrouver les paires à ton rythme et faire travailler ta mémoire en douceur !
                  </p>
                </div>
              </div>
            </div>

            {/* TIMER MODE */}
            <div
              id="mode-timer-option"
              onClick={() => setSelectedMode('timer')}
              className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                selectedMode === 'timer'
                  ? 'border-indigo-500 bg-indigo-500/5 shadow-[0_0_20px_rgba(99,102,241,0.05)]'
                  : 'border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/70'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-2.5 rounded-xl border ${
                  selectedMode === 'timer' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30' : 'bg-slate-800 text-slate-500 border-slate-750'
                }`}>
                  <Flame size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">
                    Mode Chrono (rapide !) ⏱️
                  </h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Le sablier se vide ! Trouve vite les paires pour ajouter de précieuses secondes de bonus à ton compteur !
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* DIFFICULTIES CONTAINER */}
        <div className="space-y-4" id="selection-difficulty">
          <h3 className="font-bold text-xs uppercase tracking-widest text-slate-400 font-mono flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
            2. CHOISIR LE NOMBRE DE CARTES
          </h3>
          
          <div className="bg-slate-900/30 border border-slate-850 rounded-2xl p-5 space-y-3.5">
            {[
              { id: 'facile', label: 'DÉBUTANT (12 cartes / 6 paires)', desc: 'Parfait pour s\'amuser et commencer à apprendre.', time: '45 secondes' },
              { id: 'moyen', label: 'APPRENTI (16 cartes / 8 paires)', desc: 'Un super défi pour exercer des yeux de lynx !', time: '60 secondes' },
              { id: 'difficile', label: 'CHAMPION ! (20 cartes / 10 paires)', desc: 'Pour les vrais pros des coulisses de l\'ordinateur !', time: '90 secondes' }
            ].map((d) => (
              <div
                key={d.id}
                id={`diff-option-${d.id}`}
                onClick={() => setSelectedDiff(d.id as Difficulty)}
                className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                  selectedDiff === d.id
                    ? 'border-indigo-500 bg-indigo-500/10 text-white font-medium shadow-xs'
                    : 'border-slate-850 bg-slate-900/10 hover:border-slate-800 hover:bg-slate-900/40 text-slate-400'
                }`}
              >
                <div className="pr-2">
                  <h4 className={`text-xs sm:text-sm font-bold font-mono tracking-tight ${selectedDiff === d.id ? 'text-indigo-400' : 'text-slate-200'}`}>
                    {d.label}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    {d.desc}
                  </p>
                </div>
                {selectedMode === 'timer' && (
                  <span className="text-[10px] bg-slate-950 text-indigo-400 border border-slate-800 px-2 py-1 rounded font-mono shrink-0">
                    {d.time}
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* BEST SCORE ROW */}
          <div className="flex items-center justify-between px-5 py-4 bg-slate-900/50 rounded-xl border border-slate-850 text-xs text-slate-400">
            <span className="flex items-center gap-2 font-mono text-[10px] tracking-wider uppercase font-bold">
              <Award size={14} className="text-amber-500" />
              🏆 TON MEILLEUR ENREGISTRÉ :
            </span>
            <span className="font-mono font-bold text-white text-sm bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
              {bestScore !== null ? (
                selectedMode === 'zen'
                  ? `${bestScore} COUPS`
                  : `${bestScore}SEC RESTANTES`
              ) : (
                "PAS ENCORE DE RECORD !"
              )}
            </span>
          </div>
        </div>

      </div>

      {/* START PLAY BTN */}
      <div className="text-center mt-10">
        <motion.button
          id="btn-start-game"
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onStart(selectedMode, selectedDiff)}
          className="px-10 py-5 rounded-xl font-bold text-white text-base tracking-wider uppercase bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/20 inline-flex items-center gap-3 cursor-pointer transition-all duration-200"
        >
          <span>C'est parti ! ({selectedMode === 'zen' ? 'Mode Cool' : 'Chrono'}) 🚀</span>
          <ArrowRight size={18} />
        </motion.button>
      </div>

      {/* Clear Stats utility inside footer */}
      {stats.gamesPlayed > 0 && (
        <div className="text-center mt-14">
          <button
            id="clear-stats-btn"
            onClick={onClearStats}
            className="text-[10px] font-mono text-slate-600 hover:text-rose-500 transition-colors uppercase tracking-wider cursor-pointer"
          >
            🗑️ EFFACER POUR RECOMMENCER LES SCORES À ZÉRO ({stats.gamesPlayed} PARTIES JOUÉES)
          </button>
        </div>
      )}
    </div>
  );
}
