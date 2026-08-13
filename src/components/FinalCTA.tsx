import React from 'react';
import { Terminal, ArrowRight, Shield, Compass } from 'lucide-react';
import { RESQ_ASSETS } from '../data/resqData';
import { BlurReveal } from './primitives/BlurReveal';
import { useSound } from '../context/SoundContext';

interface FinalCTAProps {
  onOpenCommandCenter: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenCommandCenter }) => {
  const { playSound } = useSound();

  return (
    <section className="relative py-32 bg-[#050608] text-white border-b border-[#202538]/60 overflow-hidden flex items-center justify-center min-h-[80vh]">
      {/* Background Aerial Drone Image with Cinematic Vignette */}
      <div className="absolute inset-0 z-0">
        <img
          src={RESQ_ASSETS.heroImage}
          alt="ResQ-AI Final Frame"
          className="w-full h-full object-cover filter brightness-[0.25] contrast-[1.3] scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050608] via-[#050608]/80 to-[#050608]" />
        <div className="absolute inset-0 bg-tactical-grid opacity-30 pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-8 font-mono">
        <BlurReveal delayMs={0}>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0d0f17] border border-[#00ff88]/40 text-xs text-[#00ff88]">
            <Shield className="w-4 h-4" />
            <span>RESQ-AI DISASTER INTELLIGENCE PLATFORM</span>
          </div>
        </BlurReveal>

        <BlurReveal delayMs={80}>
          <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal text-white leading-tight">
            See the disaster. <br />
            Understand the damage. <br />
            <span className="italic text-[#00ff88]">Act faster.</span>
          </h2>
        </BlurReveal>

        <BlurReveal delayMs={160}>
          <p className="text-base sm:text-xl text-[#8c92a4] font-normal max-w-2xl mx-auto leading-relaxed font-sans">
            ResQ-AI transforms raw disaster imagery into actionable response intelligence. Equip your command center with real-time geospatial insight today.
          </p>
        </BlurReveal>

        {/* Action CTAs */}
        <BlurReveal delayMs={240}>
          <div className="pt-6 flex flex-wrap items-center justify-center gap-4 text-xs">
            <button
              onClick={() => {
                playSound('select');
                onOpenCommandCenter();
              }}
              onMouseEnter={() => playSound('hover')}
              className="bg-[#00ff88] hover:bg-white text-black font-semibold px-8 py-4 font-mono tracking-wider transition-all duration-200 flex items-center gap-3 border border-[#00ff88] hover:border-white cursor-pointer text-sm"
            >
              <Terminal className="w-5 h-5" />
              <span>LAUNCH COMMAND CENTER</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#technology"
              onClick={() => playSound('select')}
              onMouseEnter={() => playSound('hover')}
              className="bg-[#0d0f17] hover:bg-[#121522] text-white hover:text-[#00ff88] font-semibold px-6 py-4 font-mono tracking-wider transition-all duration-200 flex items-center gap-2 border border-[#202538] hover:border-[#00ff88] cursor-pointer text-sm"
            >
              <Compass className="w-4 h-4" />
              <span>EXPLORE TECHNOLOGY</span>
            </a>
          </div>
        </BlurReveal>

        <BlurReveal delayMs={320}>
          <div className="pt-12 text-[10px] text-[#8c92a4] uppercase tracking-widest flex items-center justify-center gap-4">
            <span>SYSTEM STATUS: <strong className="text-[#00ff88]">ONLINE</strong></span>
            <span>•</span>
            <span>LATENCY: 12ms</span>
            <span>•</span>
            <span>PORT: 8000</span>
          </div>
        </BlurReveal>
      </div>
    </section>
  );
};
