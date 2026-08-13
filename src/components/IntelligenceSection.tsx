import React from 'react';
import { Cpu, MapPin, Zap, Layers } from 'lucide-react';
import { RESQ_ASSETS } from '../data/resqData';
import { BlurReveal } from './primitives/BlurReveal';
import { useSound } from '../context/SoundContext';

export const IntelligenceSection: React.FC = () => {
  const { playSound } = useSound();

  return (
    <section className="py-24 bg-[#050608] text-white border-b border-[#202538]/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <BlurReveal delayMs={0}>
          <div className="flex items-center space-x-2 text-xs font-mono text-[#00ff88] mb-3 tracking-widest uppercase">
            <span className="w-2 h-0.5 bg-[#00ff88]" />
            <span>02 / INTELLIGENCE REVELATION</span>
          </div>
        </BlurReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <BlurReveal delayMs={80}>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal text-white leading-tight">
                From raw imagery <br />
                <span className="italic text-[#00ff88]">to response vectors.</span>
              </h2>
            </BlurReveal>

            <BlurReveal delayMs={160}>
              <p className="text-base sm:text-lg text-[#8c92a4] font-normal leading-relaxed">
                ResQ-AI parses high-altitude disaster imagery and converts millions of uncalibrated pixels into structured spatial vectors. It tells commanders exactly where damage is concentrated, which roads are navigable, and where life-saving intervention is required first.
              </p>
            </BlurReveal>

            <div className="space-y-4 font-mono text-xs pt-4">
              <BlurReveal delayMs={240}>
                <div onMouseEnter={() => playSound('hover')} className="p-4 bg-[#0d0f17] border border-[#202538] flex items-start gap-3 hover:border-[#00ff88]/40 transition-all">
                  <MapPin className="w-5 h-5 text-[#00ff88] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white font-semibold">PRECISION GEOSPATIAL MAPPING</div>
                    <div className="text-[#8c92a4] text-[11px] mt-1 font-sans">
                      Every pixel is tied to WGS84 GPS coordinates with ±0.25m accuracy for pinpoint artillery and ground unit vectoring.
                    </div>
                  </div>
                </div>
              </BlurReveal>

              <BlurReveal delayMs={320}>
                <div onMouseEnter={() => playSound('hover')} className="p-4 bg-[#0d0f17] border border-[#202538] flex items-start gap-3 hover:border-[#00f0ff]/40 transition-all">
                  <Layers className="w-5 h-5 text-[#00f0ff] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white font-semibold">RESCUENET SEMANTIC MASKING</div>
                    <div className="text-[#8c92a4] text-[11px] mt-1 font-sans">
                      Separates intact buildings, collapsed structures, flooded streets, and debris piles into 8 distinct computer-vision color channels.
                    </div>
                  </div>
                </div>
              </BlurReveal>

              <BlurReveal delayMs={400}>
                <div onMouseEnter={() => playSound('hover')} className="p-4 bg-[#0d0f17] border border-[#202538] flex items-start gap-3 hover:border-[#00ff88]/40 transition-all">
                  <Zap className="w-5 h-5 text-[#00ff88] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white font-semibold">AUTOMATED MISSION VECTORING</div>
                    <div className="text-[#8c92a4] text-[11px] mt-1 font-sans">
                      Calculates survival probability scores and computes optimal ingress routes around impassable obstacles.
                    </div>
                  </div>
                </div>
              </BlurReveal>
            </div>
          </div>

          {/* Right Visual Representation */}
          <div className="lg:col-span-6">
            <BlurReveal delayMs={240}>
              <div className="relative bg-[#0d0f17] border border-[#202538] p-2 scanline-effect shadow-2xl">
                <div className="relative aspect-4/3 overflow-hidden border border-[#202538]">
                  <img
                    src={RESQ_ASSETS.satelliteScanImage}
                    alt="ResQ-AI Visual Processing"
                    className="w-full h-full object-cover filter contrast-[1.2]"
                    referrerPolicy="no-referrer"
                  />

                  {/* Animated Scan Line */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00ff88]/20 to-transparent h-16 w-full animate-pulse pointer-events-none" />

                  {/* Tactical HUD Overlay Elements */}
                  <div className="absolute top-4 left-4 bg-[#050608]/90 border border-[#00f0ff] p-3 font-mono text-[11px] space-y-1">
                    <div className="text-[#00f0ff] font-semibold">[RESCUENET v2.4 ENGINE]</div>
                    <div className="text-white">STATUS: ACTIVE INFERENCE</div>
                    <div className="text-[#8c92a4]">FPS: 92.4 // LATENCY: 14.2ms</div>
                  </div>

                  <div className="absolute bottom-4 right-4 bg-[#050608]/90 border border-[#00ff88] p-3 font-mono text-[11px] text-right">
                    <div className="text-[#00ff88] font-semibold">ZONE 04 DAMAGE INDEX</div>
                    <div className="text-2xl font-light text-white font-mono">88.4% SEVERE</div>
                    <div className="text-[#8c92a4]">14 SURVIVOR HEAT SIGNATURES</div>
                  </div>
                </div>

                <div className="p-4 font-mono text-xs flex items-center justify-between text-[#8c92a4]">
                  <span>INPUT: UAV-ORTHOMOSAIC-04</span>
                  <span className="text-[#00ff88] font-semibold">OUTPUT: VECTORIZED GIS PACKET</span>
                </div>
              </div>
            </BlurReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
