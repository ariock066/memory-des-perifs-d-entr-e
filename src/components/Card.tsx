import React from 'react';
import { CardState, InputDevice } from '../types';
import DeviceIcon from './DeviceIcon';
import { ArrowDownLeft, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface CardProps {
  key?: string;
  card: CardState;
  device: InputDevice;
  onClick: (uniqueId: string) => void;
  disabled: boolean;
}

export default function Card({ card, device, onClick, disabled }: CardProps): React.JSX.Element {
  const { isFlipped, isMatched } = card;

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!isFlipped && !isMatched && !disabled) {
        onClick(card.uniqueId);
      }
    }
  };

  return (
    <div
      id={`card-container-${card.uniqueId}`}
      className="aspect-square w-full cursor-pointer card-perspective focus:outline-none"
      onClick={() => {
        if (!isFlipped && !isMatched && !disabled) {
          onClick(card.uniqueId);
        }
      }}
      tabIndex={isMatched ? -1 : 0}
      onKeyDown={handleKeyPress}
      aria-label={`Carte de memory, état: ${isFlipped ? 'Retournée' : isMatched ? 'Trouvée' : 'Cachée'}`}
    >
      <div className={`card-inner ${isFlipped || isMatched ? 'flipped' : ''}`}>
        
        {/* CARD FRONT (Which is actually the back of the card when playing: the pattern of input flow) */}
        <div 
          id={`card-front-${card.uniqueId}`}
          className="card-face border border-slate-800 bg-slate-900/85 hover:bg-slate-800/90 hover:border-slate-700 rounded-xl shadow-md transition-all duration-300 flex flex-col items-center justify-center p-3 text-center overflow-hidden"
        >
          <div className="w-12 h-12 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center shadow-inner">
            <span className="text-2xl font-serif text-slate-500/80 font-semibold italic">?</span>
          </div>
        </div>
        
        {/* CARD BACK (Reveals the actual input device!) */}
        <div 
          id={`card-back-${card.uniqueId}`}
          className={`card-face card-back border-2 border-indigo-500 bg-slate-900 shadow-2xl flex flex-col items-center justify-center p-2 text-center relative overflow-hidden rounded-xl`}
        >
          {/* Ambient blue glow behind the content matching the theme design */}
          <div className="absolute inset-0 bg-indigo-600/10 blur-md rounded-xl pointer-events-none" />
          
          {/* Subtle diagnostic horizontal line */}
          <div className="absolute top-1 left-2 text-[7px] font-mono font-semibold tracking-wider text-indigo-400 flex items-center gap-0.5">
            <ArrowDownLeft size={8} /> INPUT CAPTURE
          </div>
          
          <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center mb-1.5 bg-slate-950/80 border border-slate-800 transition-transform ${isMatched ? 'scale-105' : ''}`}>
            <DeviceIcon name={device.iconName} className={`w-8 h-8 text-indigo-400 stroke-[1.8]`} />
          </div>
          
          <div className="px-1 text-ellipsis overflow-hidden whitespace-nowrap w-full">
            <h3 className="font-sans font-bold text-xs sm:text-sm text-white leading-tight uppercase tracking-tight">
              {device.name}
            </h3>
          </div>
          
          {isMatched && (
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute bottom-1 right-1 bg-emerald-500 text-slate-950 rounded-full p-0.5 shadow-md"
              aria-label="Trouvé"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-2.5 w-2.5 stroke-[3] font-bold" viewBox="0 0 20 20" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </motion.div>
          )}
        </div>
        
      </div>
    </div>
  );
}
