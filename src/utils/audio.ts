// Safe Web Audio API synthesizer for sound effects without loading assets.
let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  
  if (!audioCtx) {
    // Standard AudioContext initialization
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  
  // Resume if suspended (browser security blocks audio until first user interaction)
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  
  return audioCtx;
}

export function playSound(type: 'flip' | 'match' | 'mismatch' | 'victory' | 'gameover' | 'tick') {
  const ctx = getAudioContext();
  if (!ctx) return;
  
  const now = ctx.currentTime;
  
  switch (type) {
    case 'flip': {
      // Short soft organic pluck
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(330, now); // E4
      osc.frequency.exponentialRampToValueAtTime(150, now + 0.1);
      
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now);
      osc.stop(now + 0.15);
      break;
    }
    
    case 'match': {
      // Pleasant bright ascending dual-tone (Major chord interval)
      const playNote = (freq: number, startDelay: number, duration: number, volume: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + startDelay);
        
        // Add subtle vibrato / secondary oscillator for depth
        gain.gain.setValueAtTime(0, now + startDelay);
        gain.gain.linearRampToValueAtTime(volume, now + startDelay + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + startDelay + duration);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(now + startDelay);
        osc.stop(now + startDelay + duration + 0.05);
      };
      
      playNote(523.25, 0, 0.25, 0.12); // C5
      playNote(659.25, 0.08, 0.3, 0.12); // E5
      playNote(783.99, 0.16, 0.4, 0.12); // G5
      playNote(1046.50, 0.24, 0.5, 0.15); // C6
      break;
    }
    
    case 'mismatch': {
      // Double dark low buzzer sound
      const playBuzz = (startDelay: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, now + startDelay);
        osc.frequency.linearRampToValueAtTime(120, now + startDelay + 0.15);
        
        // Lowpass filter to avoid too much harshness
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(350, now + startDelay);
        
        gain.gain.setValueAtTime(0.12, now + startDelay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + startDelay + 0.18);
        
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(now + startDelay);
        osc.stop(now + startDelay + 0.2);
      };
      
      playBuzz(0);
      playBuzz(0.12);
      break;
    }
    
    case 'tick': {
      // Tiny mechanical click
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, now);
      
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now);
      osc.stop(now + 0.04);
      break;
    }
    
    case 'victory': {
      // Multi-note triumphant scale major arpeggio
      const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // C4, E4, G4, C5, E5, G5, C6
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        
        gain.gain.setValueAtTime(0, now + i * 0.08);
        gain.gain.linearRampToValueAtTime(0.1, now + i * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.4);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.45);
      });
      break;
    }
    
    case 'gameover': {
      // Sad descending synth tones
      const notes = [311.13, 293.66, 277.18, 220.00]; // Eb4, D4, Db4, A3
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sawtooth';
        
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(250, now + i * 0.18);
        
        osc.frequency.setValueAtTime(freq, now + i * 0.18);
        
        gain.gain.setValueAtTime(0, now + i * 0.18);
        gain.gain.linearRampToValueAtTime(0.08, now + i * 0.18 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.18 + 0.35);
        
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(now + i * 0.18);
        osc.stop(now + i * 0.18 + 0.40);
      });
      break;
    }
  }
}
