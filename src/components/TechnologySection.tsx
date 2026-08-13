import React, { useState } from 'react';
import { TECH_SPECS } from '../data/resqData';
import { TechSpec } from '../types';
import { Code, Check } from 'lucide-react';
import { BlurReveal } from './primitives/BlurReveal';
import { useSound } from '../context/SoundContext';

export const TechnologySection: React.FC = () => {
  const [selectedTech, setSelectedTech] = useState<TechSpec>(TECH_SPECS[0]);
  const { playSound } = useSound();

  return (
    <section id="technology" className="py-24 bg-[#050608] text-white border-b border-[#202538]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <BlurReveal delayMs={0}>
          <div className="flex items-center space-x-2 text-xs font-mono text-[#00ff88] mb-3 tracking-widest uppercase">
            <span className="w-2 h-0.5 bg-[#00ff88]" />
            <span>04 / TECHNICAL BENCHMARKS</span>
          </div>
        </BlurReveal>

        <BlurReveal delayMs={80}>
          <div className="max-w-4xl space-y-3 mb-16">
            <h2 className="font-serif text-4xl sm:text-6xl font-normal text-white leading-tight">
              Engineered for <span className="italic text-[#00ff88]">real-world chaos.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#8c92a4] font-normal leading-relaxed">
              ResQ-AI combines state-of-the-art computer vision models, CUDA edge acceleration, and low-latency geospatial interfaces engineered to operate under extreme disaster scenarios.
            </p>
          </div>
        </BlurReveal>

        {/* Tech Spec Selector Navigation */}
        <BlurReveal delayMs={160}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 font-mono text-xs">
            {TECH_SPECS.map((spec) => (
              <button
                key={spec.id}
                onClick={() => {
                  playSound('select');
                  setSelectedTech(spec);
                }}
                onMouseEnter={() => playSound('hover')}
                className={`p-4 border text-left cursor-pointer transition-all ${
                  spec.id === selectedTech.id
                    ? 'bg-[#00ff88] text-black font-semibold border-[#00ff88]'
                    : 'bg-[#0d0f17] text-[#8c92a4] border-[#202538] hover:border-white/40 hover:text-white'
                }`}
              >
                <div className="text-[10px] opacity-80">{spec.category}</div>
                <div className="text-xs font-semibold tracking-wider mt-1 truncate">{spec.title.split(' ')[0]} Engine</div>
              </button>
            ))}
          </div>
        </BlurReveal>

        {/* Selected Tech Detail Breakdown Panel */}
        <BlurReveal delayMs={240}>
          <div className="bg-[#0d0f17] border border-[#202538] p-6 sm:p-8 font-mono">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs text-[#00f0ff] font-semibold tracking-widest uppercase">
                    {selectedTech.category} // {selectedTech.framework}
                  </span>
                  <h3 className="font-serif text-3xl font-normal text-white mt-1">
                    {selectedTech.title}
                  </h3>
                  <p className="text-xs text-[#00ff88] mt-1 font-semibold">
                    {selectedTech.tagline}
                  </p>
                </div>

                <p className="text-xs text-[#8c92a4] leading-relaxed font-sans">
                  {selectedTech.description}
                </p>

                <div className="space-y-2 pt-2">
                  <div className="text-[10px] text-white font-semibold tracking-widest uppercase">CORE CAPABILITIES</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {selectedTech.keyFeatures.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 bg-[#121522] p-2.5 border border-[#202538]">
                        <Check className="w-3.5 h-3.5 text-[#00f0ff] shrink-0 mt-0.5" />
                        <span className="text-white text-[11px] font-sans">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Side Specs & Benchmarks */}
              <div className="lg:col-span-5 bg-[#121522] border border-[#202538] p-6 space-y-6">
                <div className="border-b border-[#202538] pb-3 text-xs text-[#00f0ff] font-semibold tracking-widest">
                  BENCHMARK TELEMETRY & SPECS
                </div>

                <div className="space-y-4 text-xs">
                  {selectedTech.specs.map((s, idx) => (
                    <div key={idx} className="flex justify-between items-center border-b border-[#202538] pb-2">
                      <span className="text-[#8c92a4]">{s.label}:</span>
                      <span className="text-white font-semibold">{s.value}</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center border-b border-[#202538] pb-2">
                    <span className="text-[#8c92a4]">Framework Stack:</span>
                    <span className="text-[#00ff88] font-semibold">{selectedTech.framework}</span>
                  </div>
                </div>

                <div className="bg-[#050608] border border-[#202538] p-4 text-[10px] space-y-1">
                  <div className="text-[#00f0ff] font-semibold">[INFERENCE BENCHMARK SAMPLE]</div>
                  <div className="text-[#8c92a4]">Model Weights: RescueNet_ResNet50_FPN</div>
                  <div className="text-white">Batch Size: 8 // Precision: FP16 TensorRT</div>
                  <div className="text-[#00ff88]">Memory Footprint: 2.4 GB VRAM</div>
                </div>
              </div>
            </div>
          </div>
        </BlurReveal>

      </div>
    </section>
  );
};
