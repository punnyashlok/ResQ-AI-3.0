import React, { useState } from 'react';
import { PIPELINE_STEPS } from '../data/resqData';
import { PipelineStep } from '../types';
import { ArrowRight, Activity } from 'lucide-react';
import { BlurReveal } from './primitives/BlurReveal';
import { useSound } from '../context/SoundContext';

export const PipelineSection: React.FC = () => {
  const [selectedStepIndex, setSelectedStepIndex] = useState(0);
  const { playSound } = useSound();
  const currentStep: PipelineStep = PIPELINE_STEPS[selectedStepIndex];

  return (
    <section id="how-it-works" className="py-24 bg-[#050608] text-white border-b border-[#202538]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <BlurReveal delayMs={0}>
          <div className="flex items-center space-x-2 text-xs font-mono text-[#00ff88] mb-3 tracking-widest uppercase">
            <span className="w-2 h-0.5 bg-[#00ff88]" />
            <span>02 / THE INTELLIGENCE PIPELINE</span>
          </div>
        </BlurReveal>

        <BlurReveal delayMs={80}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal text-white leading-tight">
                How the system <span className="italic text-[#00ff88]">sees the zone.</span>
              </h2>
            </div>
            <p className="text-sm font-sans text-[#8c92a4] max-w-md leading-relaxed">
              Step through the 6-stage transformation pipeline to observe how raw multispectral feeds turn into actionable disaster response vectors.
            </p>
          </div>
        </BlurReveal>

        {/* Pipeline Step Selector Horizontal Rail */}
        <BlurReveal delayMs={160}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10 font-mono text-xs">
            {PIPELINE_STEPS.map((step, idx) => {
              const isSelected = idx === selectedStepIndex;
              return (
                <button
                  key={step.id}
                  onClick={() => {
                    playSound('select');
                    setSelectedStepIndex(idx);
                  }}
                  onMouseEnter={() => playSound('hover')}
                  className={`p-3.5 border text-left transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#00ff88] text-black border-[#00ff88] font-semibold'
                      : 'bg-[#0d0f17] text-[#8c92a4] border-[#202538] hover:border-[#8c92a4]/60 hover:text-white'
                  }`}
                >
                  <div className="text-[10px] opacity-80">{step.number} STAGE</div>
                  <div className="text-xs font-semibold tracking-wider mt-1 truncate">{step.title}</div>
                  <div className="text-[10px] truncate mt-0.5 opacity-80">{step.subtitle}</div>
                </button>
              );
            })}
          </div>
        </BlurReveal>

        {/* Selected Step Inspector Viewport */}
        <BlurReveal delayMs={240}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#0d0f17] border border-[#202538] p-6 sm:p-8">
            
            {/* Left Visual Simulation Frame */}
            <div className="lg:col-span-7 space-y-4">
              <div className="relative aspect-16/10 bg-[#050608] border border-[#202538] overflow-hidden scanline-effect">
                <img
                  src={currentStep.sampleImage}
                  alt={currentStep.title}
                  className={`w-full h-full object-cover transition-all duration-500 ${
                    currentStep.imageMode === 'RAW'
                      ? 'filter contrast-[1] saturate-[0.8]'
                      : currentStep.imageMode === 'DETECTED'
                      ? 'filter contrast-[1.3] brightness-[1.1]'
                      : currentStep.imageMode === 'SEGMENTED'
                      ? 'filter contrast-[1.5] hue-rotate-15'
                      : 'filter contrast-[1.4] saturate-[1.3]'
                  }`}
                  referrerPolicy="no-referrer"
                />

                {/* Overlays */}
                {currentStep.imageMode === 'DETECTED' && (
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-[30%] left-[20%] border border-[#00ff88] bg-[#00ff88]/20 px-2 py-0.5 text-[10px] font-mono text-white">
                      COLLAPSE [89%]
                    </div>
                    <div className="absolute bottom-[35%] right-[25%] border border-[#00f0ff] bg-[#00f0ff]/20 px-2 py-0.5 text-[10px] font-mono text-white">
                      SURVIVORS [14 SIGS]
                    </div>
                  </div>
                )}

                {currentStep.imageMode === 'SEGMENTED' && (
                  <div className="absolute inset-0 bg-blue-950/20 pointer-events-none border border-[#00f0ff]">
                    <div className="absolute top-3 left-3 bg-[#050608]/90 p-2 font-mono text-[10px] text-[#00f0ff]">
                      RESCUENET MASK: 8 CLASSES APPLIED
                    </div>
                  </div>
                )}

                {currentStep.imageMode === 'PRIORITIZED' && (
                  <div className="absolute inset-0 pointer-events-none border border-[#00ff88]">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#050608]/90 border border-[#00ff88] p-4 text-center font-mono space-y-1">
                      <div className="text-[#00ff88] font-semibold text-xs">MISSION VECTOR GENERATED</div>
                      <div className="text-white text-xs">PRIORITY 01 // SECTOR 04-A</div>
                      <div className="text-[#8c92a4] text-[10px]">INGRESS ROUTE CLEAR</div>
                    </div>
                  </div>
                )}

                <div className="absolute top-3 left-3 bg-[#050608]/90 border border-[#202538] px-2.5 py-1 font-mono text-[10px] text-white">
                  MODE: <span className="text-[#00ff88] font-semibold">{currentStep.imageMode}</span>
                </div>

                <div className="absolute bottom-3 right-3 bg-[#050608]/90 border border-[#202538] px-2.5 py-1 font-mono text-[10px] text-[#8c92a4]">
                  LATENCY: <span className="text-white font-mono">{currentStep.processingTimeMs} ms</span>
                </div>
              </div>

              <div className="flex items-center justify-between font-mono text-xs text-[#8c92a4]">
                <span>STAGE {currentStep.number} OF 06</span>
                <span className="text-white">{currentStep.subtitle}</span>
              </div>
            </div>

            {/* Right Stage Technical Data */}
            <div className="lg:col-span-5 space-y-6 font-mono">
              <div>
                <div className="text-xs text-[#00ff88] tracking-widest uppercase mb-1">
                  STAGE {currentStep.number} // {currentStep.subtitle}
                </div>
                <h3 className="font-serif text-3xl font-normal text-white">
                  {currentStep.title}
                </h3>
                <p className="text-xs text-[#8c92a4] mt-3 leading-relaxed font-sans">
                  {currentStep.description}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#202538] text-xs">
                <div className="bg-[#121522] p-3 border border-[#202538]">
                  <div className="text-[#8c92a4] text-[10px]">TECHNICAL ENGINE:</div>
                  <div className="text-white font-medium mt-0.5">{currentStep.technicalDetails}</div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#121522] p-3 border border-[#202538]">
                    <div className="text-[#8c92a4] text-[10px]">INPUT:</div>
                    <div className="text-white font-medium mt-0.5 text-[11px]">{currentStep.inputFormat}</div>
                  </div>

                  <div className="bg-[#121522] p-3 border border-[#202538]">
                    <div className="text-[#8c92a4] text-[10px]">OUTPUT:</div>
                    <div className="text-[#00ff88] font-medium mt-0.5 text-[11px]">{currentStep.outputFormat}</div>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <button
                  onClick={() => {
                    playSound('select');
                    setSelectedStepIndex((prev) => (prev + 1) % PIPELINE_STEPS.length);
                  }}
                  onMouseEnter={() => playSound('hover')}
                  className="bg-[#00ff88] hover:bg-white text-black px-4 py-2 text-xs font-mono font-semibold transition-all duration-200 cursor-pointer flex items-center gap-2"
                >
                  <span>ADVANCE STAGE</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <span className="text-[10px] text-[#8c92a4]">
                  TENSORRT INFERENCE
                </span>
              </div>
            </div>

          </div>
        </BlurReveal>

      </div>
    </section>
  );
};

