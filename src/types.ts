export type GameMode = 'zen' | 'timer';

export type Difficulty = 'facile' | 'moyen' | 'difficile';

export interface InputDevice {
  id: string;
  name: string;
  iconName: string;
  color: string;       // e.g., 'indigo-500' or 'emerald-500'
  bgClass: string;     // e.g., 'bg-indigo-50/80'
  textClass: string;   // e.g., 'text-indigo-600'
  borderClass: string; // e.g., 'border-indigo-200'
  description: string; // Qu'est-ce que c'est
  inputExplanation: string; // Pourquoi c'est un périphérique d'entrée
  funFact?: string;    // Anecdote ou info supplémentaire
}

export interface CardState {
  uniqueId: string;
  deviceId: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameStats {
  gamesPlayed: number;
  bestMovesZen: {
    facile: number | null;
    moyen: number | null;
    difficile: number | null;
  };
  bestTimeTimer: {
    facile: number | null;
    moyen: number | null;
    difficile: number | null;
  };
}
