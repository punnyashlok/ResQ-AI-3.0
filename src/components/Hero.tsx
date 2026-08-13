import React from 'react';
import { Terminal, ArrowRight, Activity, Eye, ShieldAlert } from 'lucide-react';
import { RESQ_ASSETS } from '../data/resqData';
import { BlurReveal } from './primitives/BlurReveal';
import { useSound } from '../context/SoundContext';

interface HeroProps {
  onOpenCommandCenter: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCommandCenter }) => {
  const { playSound } = useSound();

  return (
    <section className="relative min-h-screen bg-[#050608] text-white pt-28 pb-16 flex flex-col justify-between overflow-hidden border-b border-[#202538]/60 bg-noise-subtle">
      {/* Background Aerial Frame with Subtle Depth Blur */}
      <div className="absolute inset-0 z-0">
        <img
          src={RESQ_ASSETS.heroImage}
          alt="Aerial Disaster Intelligence Feed"
          className="w-full h-full object-cover object-center filter brightness-[0.25] contrast-[1.2] transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050608] via-[#050608]/80 to-transparent" />
        <div className="absolute inset-0 bg-tactical-grid opacity-20 pointer-events-none" />
      </div>

      {/* Top Telemetry Header Bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <BlurReveal delayMs={0}>
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-[#8c92a4] border-b border-[#202538]/80 pb-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/30 font-medium text-[10px] tracking-widest uppercase">
                <span className="w-1.5 h-1.5 bg-[#00ff88] rounded-full animate-signal-pulse" />
                ACTIVE DISASTER INSTRUMENT
              </span>
              <span className="hidden md:inline text-white/40">SENSOR LAYER: RESCUENET-V2 // MULTI-SPECTRAL</span>
            </div>

            <div className="flex items-center gap-4 text-[11px] font-mono">
              <span className="text-white/80">LAT 37°46'29"N</span>
              <span className="text-white/80">LON 122°25'09"W</span>
              <span className="hidden sm:inline text-white/40">ALT 420M</span>
            </div>
          </div>
        </BlurReveal>
      </div>

      {/* Main Hero Editorial Body */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Editorial Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <BlurReveal delayMs={80}>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#00ff88] tracking-widest uppercase">
                <span className="w-2 h-0.5 bg-[#00ff88]" />
                GEOSPATIAL DECISION SYSTEM
              </div>
            </BlurReveal>

            <BlurReveal delayMs={160}>
              <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-normal tracking-tight text-white leading-[0.98]">
                Disaster intelligence <br />
                <span className="italic text-[#00ff88]">in sharp focus.</span>
              </h1>
            </BlurReveal>

            <BlurReveal delayMs={240}>
              <p className="text-base sm:text-lg text-[#8c92a4] font-normal leading-relaxed max-w-xl">
                ResQ-AI transforms raw post-disaster satellite and drone feeds into instantaneous semantic damage maps, survivor signatures, and prioritized rescue vectors.
              </p>
            </BlurReveal>

            {/* CTAs */}
            <BlurReveal delayMs={320}>
              <div className="pt-4 flex flex-wrap items-center gap-5 font-mono text-xs">
                <button
                  onClick={() => {
                    playSound('select');
                    onOpenCommandCenter();
                  }}
                  onMouseEnter={() => playSound('hover')}
                  className="bg-[#00ff88] hover:bg-white text-black font-semibold px-7 py-3.5 tracking-widest transition-all duration-200 flex items-center gap-3 border border-[#00ff88] hover:border-white cursor-pointer"
                >
                  <Terminal className="w-4 h-4" />
                  <span>LAUNCH COMMAND CENTER</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#how-it-works"
                  onMouseEnter={() => playSound('hover')}
                  className="text-[#8c92a4] hover:text-white font-medium py-3.5 tracking-widest transition-all duration-200 flex items-center gap-2 hover:translate-x-1"
                >
                  <span>SEE THE PIPELINE →</span>
                </a>
              </div>
            </BlurReveal>

            {/* Micro Telemetry Metrics */}
            <BlurReveal delayMs={400}>
              <div className="pt-8 grid grid-cols-3 gap-6 border-t border-[#202538]/60 font-mono">
                <div>
                  <div className="text-2xl sm:text-3xl font-light text-white font-mono tracking-tight">15<span className="text-xs text-[#8c92a4] ml-1">ms</span></div>
                  <div className="text-[10px] text-[#8c92a4] uppercase tracking-widest mt-1">INFERENCE SPEED</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-light text-[#00ff88] font-mono tracking-tight">94.2<span className="text-xs text-[#00ff88]/60 ml-1">%</span></div>
                  <div className="text-[10px] text-[#8c92a4] uppercase tracking-widest mt-1">RESCUENET mIoU</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-light text-white font-mono tracking-tight">8<span className="text-xs text-[#8c92a4] ml-1">layers</span></div>
                  <div className="text-[10px] text-[#8c92a4] uppercase tracking-widest mt-1">SEMANTIC CLASSES</div>
                </div>
              </div>
            </BlurReveal>
          </div>

          {/* Right Column: Live Sensor Frame Viewport */}
          <div className="lg:col-span-5">
            <BlurReveal delayMs={240}>
              <div className="relative border border-[#202538] bg-[#0d0f17] p-3 scanline-effect group">
                <div className="flex items-center justify-between pb-2 text-[10px] font-mono text-[#8c92a4] border-b border-[#202538]">
                  <span className="flex items-center gap-1.5 text-white">
                    <Eye className="w-3.5 h-3.5 text-[#00ff88]" />
                    FRAME RECON // SEC-04
                  </span>
                  <span className="text-[#00ff88] font-mono">P1 CRITICAL</span>
                </div>

                {/* Viewport Box */}
                <div className="relative mt-2 aspect-video sm:aspect-[4/3] bg-[#050608] border border-[#202538]/80 overflow-hidden">
                  <img
                    src={RESQ_ASSETS.heroImage}
                    alt="UAV Recon Telemetry"
                    className="w-full h-full object-cover filter contrast-[1.25]"
                    referrerPolicy="no-referrer"
                  />

                  {/* Subtle Grid Reticle */}
                  <div className="absolute inset-0 border border-[#202538]/40 pointer-events-none flex items-center justify-center">
                    <div className="w-full h-[1px] bg-white/10" />
                    <div className="h-full w-[1px] bg-white/10 absolute" />
                  </div>

                  {/* Minimal Semantic Detection Label Overlays */}
                  <div className="absolute top-[20%] left-[25%] border border-[#00ff88] bg-[#00ff88]/20 px-1.5 py-0.5 text-[9px] font-mono text-white">
                    COLLAPSE [88%]
                  </div>

                  <div className="absolute bottom-[25%] right-[20%] border border-[#00f0ff] bg-[#00f0ff]/20 px-1.5 py-0.5 text-[9px] font-mono text-white">
                    SURVIVOR [14 HEAT SIGS]
                  </div>

                  {/* Bottom Viewport HUD */}
                  <div className="absolute bottom-2 left-2 right-2 bg-[#050608]/90 border border-[#202538] px-2.5 py-1.5 flex items-center justify-between text-[10px] font-mono">
                    <span className="text-white">SECTOR PASSABILITY: <strong className="text-[#00ff88]">35% PASSABLE</strong></span>
                    <span className="text-[#8c92a4]">CONFIDENCE 96.8%</span>
                  </div>
                </div>

                <div className="mt-2.5 flex items-center justify-between text-[10px] font-mono text-[#8c92a4]">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88]" />
                    YOLOv8 + RESCUENET ACTIVE
                  </span>
                  <span>FPS: 90 (TENSORRT)</span>
                </div>
              </div>
            </BlurReveal>
          </div>

        </div>
      </div>

      {/* Bottom Ticker */}
      <div className="relative z-10 border-t border-[#202538] bg-[#0d0f17]/80 py-2 font-mono text-[11px]">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between text-[#8c92a4]">
          <div className="flex items-center gap-2">
            <span className="text-[#00ff88] font-medium">[OPERATIONAL TICKER]</span>
            <span className="text-white hidden sm:inline">INCIDENT OP-COASTAL-SURGE: 4 CRITICAL SECTORS MONITORED</span>
          </div>
          <div className="flex items-center gap-4 text-[10px]">
            <span className="text-[#00ff88]">UAV-01 READY</span>
            <span className="text-[#00ff88]">UAV-02 IN FLIGHT</span>
            <span className="text-[#f59e0b]">UAV-03 REROUTING</span>
          </div>
        </div>
      </div>
    </section>
  );
};

