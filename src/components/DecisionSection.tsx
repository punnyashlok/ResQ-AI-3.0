import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { BlurReveal } from './primitives/BlurReveal';

export const DecisionSection: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'UNDERSTAND',
      subtitle: 'Contextual Spatial Parsing',
      desc: 'Raw bounding boxes are correlated with structural GIS layers to distinguish critical hospitals, school shelters, and high-density residential blocks from industrial zones.',
    },
    {
      step: '02',
      title: 'ASSESS',
      subtitle: 'Quantified Severity Index',
      desc: 'AI calculates total volume loss, mudslide trajectory risks, and flood inundation depths to output a mathematical Structural Damage Index (SDI).',
    },
    {
      step: '03',
      title: 'PRIORITIZE',
      subtitle: 'Multi-Objective Ranking',
      desc: 'Algorithmic prioritization balances human life-risk scores against reachable ingress routes, ensuring responders never waste time heading toward impassable bridges.',
    },
    {
      step: '04',
      title: 'RESPOND',
      subtitle: 'Tactical Dispatch Vectoring',
      desc: 'Generates field-ready tactical briefings, geoJSON coordinates, and amphibious vehicle route instructions directly sent to first responder tablets.',
    },
  ];

  return (
    <section className="py-24 bg-[#050608] text-white border-b border-[#202538]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <BlurReveal delayMs={0}>
          <div className="flex items-center space-x-2 text-xs font-mono text-[#00ff88] mb-3 tracking-widest uppercase">
            <span className="w-2 h-0.5 bg-[#00ff88]" />
            <span>05 / OPERATIONAL TRANSFORMATION</span>
          </div>
        </BlurReveal>

        <BlurReveal delayMs={80}>
          <div className="max-w-4xl space-y-3 mb-16">
            <h2 className="font-serif text-4xl sm:text-6xl font-normal text-white leading-tight">
              Detection is only <span className="italic text-[#00ff88]">the beginning.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#8c92a4] font-normal leading-relaxed">
              Knowing an object is a "collapsed building" does not save lives on its own. ResQ-AI elevates raw computer vision detection into strategic decision intelligence.
            </p>
          </div>
        </BlurReveal>

        {/* 4 Step Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 font-mono">
          {steps.map((item, idx) => (
            <BlurReveal key={item.step} delayMs={160 + idx * 80}>
              <div className="bg-[#0d0f17] border border-[#202538] p-6 space-y-4 relative group hover:border-[#00ff88] transition-all h-full flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-[#8c92a4]">
                    <span className="text-[#00ff88] font-semibold">PHASE // {item.step}</span>
                    <span className="w-2 h-2 bg-[#00ff88] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl font-normal text-white">{item.title}</h3>
                    <div className="text-xs text-[#00f0ff] mt-0.5">{item.subtitle}</div>
                  </div>

                  <p className="text-xs text-[#8c92a4] leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#202538] text-[10px] text-[#8c92a4] flex items-center justify-between">
                  <span>STAGE READY</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#00ff88] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

