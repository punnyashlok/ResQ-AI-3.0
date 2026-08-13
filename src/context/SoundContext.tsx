import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

type SoundType = 'hover' | 'select' | 'success' | 'error' | 'tick';

interface SoundContextType {
  soundEnabled: boolean;
  toggleSound: () => void;
  playSound: (type: SoundType) => void;
}

const SoundContext = createContext<SoundContextType>({
  soundEnabled: true,
  toggleSound: () => {},
  playSound: () => {},
});

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('resq_sound_enabled');
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  const audioCtxRef = useRef<AudioContext | null>(null);
  const lastHoverTimeRef = useRef<number>(0);

  const initAudioCtx = () => {
    if (!audioCtxRef.current) {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxClass) {
        audioCtxRef.current = new AudioCtxClass();
      }
    } else if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  };

  useEffect(() => {
    const handleFirstGesture = () => {
      initAudioCtx();
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };

    window.addEventListener('pointerdown', handleFirstGesture);
    window.addEventListener('keydown', handleFirstGesture);

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, []);

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('resq_sound_enabled', JSON.stringify(next));
      } catch {
        // ignore storage error
      }
      return next;
    });
  };

  const playSound = (type: SoundType) => {
    if (!soundEnabled) return;

    // Check prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const now = Date.now();
    // Throttle hover ticks to avoid audio spam
    if (type === 'hover' || type === 'tick') {
      if (now - lastHoverTimeRef.current < 80) return;
      lastHoverTimeRef.current = now;
    }

    try {
      initAudioCtx();
      const ctx = audioCtxRef.current;
      if (!ctx || ctx.state !== 'running') return;

      const masterGain = ctx.createGain();
      masterGain.connect(ctx.destination);

      if (type === 'hover' || type === 'tick') {
        // Very quiet, soft high-frequency chime tick
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(1400, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1800, ctx.currentTime + 0.025);

        gain.gain.setValueAtTime(0.012, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.025);

        osc.connect(gain);
        gain.connect(masterGain);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.025);
      } else if (type === 'select') {
        // Subtle two-tone soft glass chime
        const nowTime = ctx.currentTime;
        
        // Tone 1
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(880, nowTime); // A5
        gain1.gain.setValueAtTime(0.02, nowTime);
        gain1.gain.exponentialRampToValueAtTime(0.0001, nowTime + 0.09);
        osc1.connect(gain1);
        gain1.connect(masterGain);
        osc1.start(nowTime);
        osc1.stop(nowTime + 0.09);

        // Tone 2
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(1320, nowTime + 0.03); // E6
        gain2.gain.setValueAtTime(0.018, nowTime + 0.03);
        gain2.gain.exponentialRampToValueAtTime(0.0001, nowTime + 0.12);
        osc2.connect(gain2);
        gain2.connect(masterGain);
        osc2.start(nowTime + 0.03);
        osc2.stop(nowTime + 0.12);
      } else if (type === 'success') {
        // Soft resolving three-tone major chord arpeggio
        const nowTime = ctx.currentTime;
        const freqs = [659.25, 830.61, 987.77]; // E5, G#5, B5

        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const startTime = nowTime + idx * 0.04;

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, startTime);
          gain.gain.setValueAtTime(0.018, startTime);
          gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.2);

          osc.connect(gain);
          gain.connect(masterGain);

          osc.start(startTime);
          osc.stop(startTime + 0.2);
        });
      } else if (type === 'error') {
        // Low warm dampened pulse
        const nowTime = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, nowTime);
        osc.frequency.exponentialRampToValueAtTime(140, nowTime + 0.15);

        gain.gain.setValueAtTime(0.025, nowTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, nowTime + 0.15);

        osc.connect(gain);
        gain.connect(masterGain);

        osc.start(nowTime);
        osc.stop(nowTime + 0.15);
      }
    } catch {
      // Audio fallback silent
    }
  };

  return (
    <SoundContext.Provider value={{ soundEnabled, toggleSound, playSound }}>
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = () => useContext(SoundContext);
