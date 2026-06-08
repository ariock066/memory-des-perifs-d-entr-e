import { InputDevice } from '../types';
import DeviceIcon from './DeviceIcon';
import { ArrowRight, RotateCw, Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DeviceDetailModalProps {
  device: InputDevice | null;
  isOpen: boolean;
  onClose: () => void;
  matchesRemaining: number;
}

const bgColors: Record<string, string> = {
  'sky-500': 'bg-sky-500',
  'emerald-500': 'bg-emerald-500',
  'rose-500': 'bg-rose-500',
  'indigo-500': 'bg-indigo-500',
  'amber-500': 'bg-amber-500',
  'purple-500': 'bg-purple-500',
  'teal-500': 'bg-teal-500',
  'fuchsia-500': 'bg-fuchsia-500',
  'orange-500': 'bg-orange-500',
  'violet-500': 'bg-violet-500',
};

export default function DeviceDetailModal({ device, isOpen, onClose, matchesRemaining }: DeviceDetailModalProps) {
  if (!device || !isOpen) return null;

  return (
    <AnimatePresence>
      <div 
        id="device-modal-overlay"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      >
        <motion.div
          id="device-modal-content"
          initial={{ scale: 0.94, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.96, opacity: 0, y: 10 }}
          transition={{ type: 'spring', damping: 25, stiffness: 280 }}
          className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden focus:outline-none"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top colored aesthetic line matching active flow */}
          <div className="h-1 bg-indigo-500" />

          {/* Close button */}
          <button
            id="close-modal-btn"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full text-slate-500 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer border border-slate-800"
            aria-label="Fermer"
          >
            <X size={14} />
          </button>

          {/* Main content body */}
          <div className="p-6 sm:p-8">
            <div className="flex flex-col items-center text-center">
              
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-[10px] font-bold font-mono tracking-wider mb-5">
                <Sparkles size={11} className="animate-spin-slow text-indigo-400" /> ✨ BRAVO ! TU AS TROUVÉ LA PAIRE !
              </div>

              {/* Icon container */}
              <div className="w-20 h-20 rounded-xl flex items-center justify-center mb-4 bg-slate-950 border border-slate-850">
                <DeviceIcon name={device.iconName} className="w-10 h-10 text-indigo-400" />
              </div>

              <h3 className="text-xl font-black text-white uppercase tracking-tight">
                {device.name}
              </h3>
              
              <p className="mt-1.5 text-[9px] text-slate-500 uppercase tracking-widest font-bold font-mono">
                🎒 OBJET DE CONTRÔLE DE L'ORDINATEUR
              </p>

              {/* Description & Technical explanation */}
              <div className="w-full mt-6 text-left border-t border-slate-855 pt-5 space-y-4">
                <div>
                  <h4 className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                    🌟 SON SUPER RÔLE :
                  </h4>
                  <p className="text-slate-300 text-xs sm:text-sm mt-1 leading-relaxed">
                    {device.description}
                  </p>
                </div>

                {/* Computational / Mechanical flow */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-850/80">
                  <h4 className="text-[10px] font-mono font-bold text-teal-400 uppercase tracking-wider flex items-center gap-1.5">
                    <RotateCw size={10} className="text-teal-400 animate-spin-slow" /> 🔍 COMMENT ÇA MARCHE EN VRAI ?
                  </h4>
                  <p className="text-slate-400 text-xs mt-2 leading-relaxed">
                    {device.inputExplanation}
                  </p>
                </div>

                {/* Facts Trivia block */}
                {device.funFact && (
                  <div className="text-left">
                    <h4 className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                      💡 LE SAVAIS-TU ?
                    </h4>
                    <p className="text-slate-400 italic text-xs mt-1 leading-relaxed">
                      💡 {device.funFact}
                    </p>
                  </div>
                )}
              </div>

              {/* Action and status updates */}
              <div className="w-full mt-8 pt-4 border-t border-slate-855 flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider">
                  {matchesRemaining > 0 
                    ? `Encore ${matchesRemaining} paire${matchesRemaining > 1 ? 's' : ''} !`
                    : "Tout est trouvé ! 🎉"
                  }
                </span>

                <button
                  id="btn-continue-modal"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-lg font-bold bg-indigo-600 hover:bg-indigo-500 text-white text-xs tracking-wider uppercase inline-flex items-center gap-1.5 shadow-md cursor-pointer transition-all duration-150"
                >
                  Continuer
                  <ArrowRight size={12} />
                </button>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
