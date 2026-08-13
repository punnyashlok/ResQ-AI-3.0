import React from 'react';
import { IMPACT_PILLARS } from '../data/resqData';
import { BlurReveal } from './primitives/BlurReveal';

export const ImpactSection: React.FC = () => {
  return (
    <section id="impact" className="py-24 bg-[#050608] text-white border-b border-[#202538]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <BlurReveal delayMs={0}>
          <div className="flex items-center space-x-2 text-xs font-mono text-[#00ff88] mb-3 tracking-widest uppercase">
            <span className="w-2 h-0.5 bg-[#00ff88]" />
            <span>05 / REAL-WORLD IMPACT</span>
          </div>
        </BlurReveal>

        <BlurReveal delayMs={80}>
          <div className="max-w-4xl space-y-3 mb-16">
            <h2 className="font-serif text-4xl sm:text-6xl font-normal text-white leading-tight">
              When information moves faster, <span className="italic text-[#00ff88]">so can response.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#8c92a4] font-normal leading-relaxed">
              By eliminating information delays during the critical window after a catastrophe, ResQ-AI empowers emergency commanders to make decisions backed by ground-truth visual data.
            </p>
          </div>
        </BlurReveal>

        {/* Impact Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {IMPACT_PILLARS.map((pillar, idx) => (
            <BlurReveal key={idx} delayMs={160 + idx * 80}>
              <div className="bg-[#0d0f17] border border-[#202538] overflow-hidden flex flex-col justify-between group hover:border-[#00ff88] transition-all">
                <div className="relative aspect-16/10 overflow-hidden bg-[#050608] border-b border-[#202538]">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="w-full h-full object-cover filter contrast-[1.2] brightness-[0.8] group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-[#050608]/90 border border-[#00ff88] px-2.5 py-1 text-[10px] font-mono text-[#00ff88] font-semibold">
                    {pillar.title}
                  </div>
                </div>

                <div className="p-6 space-y-4 font-mono">
                  <div className="border-b border-[#202538] pb-4">
                    <div className="text-3xl font-normal font-serif text-[#00f0ff] tracking-tight">{pillar.metric}</div>
                    <div className="text-[10px] text-[#8c92a4] tracking-widest uppercase mt-0.5">{pillar.metricLabel}</div>
                  </div>

                  <h3 className="font-serif text-xl font-normal text-white leading-snug">
                    {pillar.headline}
                  </h3>

                  <p className="text-xs text-[#8c92a4] leading-relaxed font-sans">
                    {pillar.description}
                  </p>

                  <div className="pt-2 text-xs font-semibold flex items-center gap-1.5 text-[#00ff88]">
                    <span>OUTCOME:</span>
                    <span className="text-white text-[11px] font-normal font-sans">{pillar.keyOutcome}</span>
                  </div>
                </div>
              </div>
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
