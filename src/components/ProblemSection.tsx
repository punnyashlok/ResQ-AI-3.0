import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';
import { BlurReveal } from './primitives/BlurReveal';
import { useSound } from '../context/SoundContext';

export const ProblemSection: React.FC = () => {
  const [activeApproach, setActiveApproach] = useState<'TRADITIONAL' | 'RESQ_AI'>('RESQ_AI');
  const { playSound } = useSound();

  const stages = [
    {
      num: '01',
      title: 'RAW IMAGERY FLOOD',
      metric: '250+ GB / HOUR',
      desc: 'Unstructured drone passes, satellite scenes, and ground photos pour into command posts without spatial alignment or context.',
    },
    {
      num: '02',
      title: 'MANUAL INSPECTION',
      metric: '45 MIN / FRAME',
      desc: 'Human analysts manually inspect images frame-by-frame to guess structural integrity and identify blocked access roads.',
    },
    {
      num: '03',
      title: 'DATA PARALYSIS',
      metric: 'HIGH MISALLOCATION',
      desc: 'Command teams are overwhelmed by conflicting reports. Emergency vehicles get stuck in unverified flooded dead-ends.',
    },
    {
      num: '04',
      title: 'DELAYED DISPATCH',
      metric: '12 - 36 HOURS',
      desc: 'Critical hours lapse before high-vulnerability collapse zones are confirmed, delaying life-saving SAR teams.',
    },
  ];

  return (
    <section id="intelligence" className="py-24 bg-[#050608] text-white border-b border-[#202538]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Label */}
        <BlurReveal delayMs={0}>
          <div className="flex items-center space-x-2 text-xs font-mono text-[#00ff88] mb-3 tracking-widest uppercase">
            <span className="w-2 h-0.5 bg-[#00ff88]" />
            <span>01 / THE POST-DISASTER BOTTLENECK</span>
          </div>
        </BlurReveal>

        {/* Section Headline */}
        <BlurReveal delayMs={80}>
          <div className="max-w-4xl space-y-3">
            <h2 className="font-serif text-4xl sm:text-6xl font-normal text-white leading-tight">
              The first hours are <span className="italic text-[#00ff88]">pure friction.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#8c92a4] font-normal leading-relaxed max-w-2xl">
              When disaster strikes, thousands of aerial images flood in. Emergency responders are drowned in raw pixels and manual inspection delays while survival windows close.
            </p>
          </div>
        </BlurReveal>

        {/* 4 Stage Bottleneck Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6 font-mono">
          {stages.map((stage, idx) => (
            <BlurReveal key={stage.num} delayMs={160 + idx * 60}>
              <div
                onMouseEnter={() => playSound('hover')}
                className="border border-[#202538] bg-[#0d0f17] p-6 space-y-4 hover:border-[#8c92a4]/60 transition-all duration-300 group"
              >
                <div className="flex justify-between items-center text-xs text-[#8c92a4]">
                  <span className="text-[#00ff88] font-semibold">{stage.num}</span>
                  <span className="text-[10px] tracking-widest">{stage.metric}</span>
                </div>
                <div className="text-sm font-semibold tracking-wider text-white group-hover:text-[#00ff88] transition-colors">
                  {stage.title}
                </div>
                <p className="text-xs text-[#8c92a4] leading-relaxed font-sans">
                  {stage.desc}
                </p>
              </div>
            </BlurReveal>
          ))}
        </div>

        {/* Paradigm Comparison Header */}
        <BlurReveal delayMs={400}>
          <div className="mt-20 pt-12 border-t border-[#202538] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="text-xs font-mono text-[#00ff88] tracking-widest uppercase mb-1">
                PARADIGM COMPARISON
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl font-normal text-white">
                How ResQ-AI transforms response velocity.
              </h3>
            </div>

            {/* Selector */}
            <div className="inline-flex bg-[#0d0f17] p-1 border border-[#202538] font-mono text-xs">
              <button
                onClick={() => {
                  playSound('select');
                  setActiveApproach('TRADITIONAL');
                }}
                onMouseEnter={() => playSound('hover')}
                className={`px-5 py-2 transition-all cursor-pointer ${
                  activeApproach === 'TRADITIONAL'
                    ? 'bg-red-500/20 text-red-400 font-medium border border-red-500/40'
                    : 'text-[#8c92a4] hover:text-white'
                }`}
              >
                TRADITIONAL RESPONSE
              </button>
              <button
                onClick={() => {
                  playSound('select');
                  setActiveApproach('RESQ_AI');
                }}
                onMouseEnter={() => playSound('hover')}
                className={`px-5 py-2 transition-all cursor-pointer ${
                  activeApproach === 'RESQ_AI'
                    ? 'bg-[#00ff88] text-black font-semibold'
                    : 'text-[#8c92a4] hover:text-white'
                }`}
              >
                RESQ-AI VECTORING
              </button>
            </div>
          </div>
        </BlurReveal>

        {/* Comparison Details Panel */}
        <BlurReveal delayMs={480}>
          <div className="mt-8 bg-[#0d0f17] border border-[#202538] p-8 font-mono">
            {activeApproach === 'TRADITIONAL' ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs">
                <div className="space-y-2">
                  <div className="text-red-400 font-medium flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-red-500" />
                    MANUAL PHOTO SCRUTINY
                  </div>
                  <p className="text-[#8c92a4] leading-relaxed font-sans">
                    GIS officers manually mark roof collapses line by line. Subjective, slow, and prone to extreme human cognitive fatigue.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="text-red-400 font-medium flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-red-500" />
                    FRAGMENTED FEEDS
                  </div>
                  <p className="text-[#8c92a4] leading-relaxed font-sans">
                    Drone video stays isolated on local SD cards. Field responders lack synchronized maps and drive into flooded blockages.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="text-red-400 font-medium flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-red-500" />
                    GUESSED DISPATCH
                  </div>
                  <p className="text-[#8c92a4] leading-relaxed font-sans">
                    Rescuers are dispatched based on anxious phone calls rather than actual spatial analytics of structural damage.
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs">
                <div className="space-y-2">
                  <div className="text-[#00ff88] font-medium flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00ff88]" />
                    INSTANT COMPUTER VISION
                  </div>
                  <p className="text-white leading-relaxed font-sans">
                    Neural models process satellite and UAV frames at 90 FPS, generating 8-class semantic damage masks in 15ms.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="text-[#00ff88] font-medium flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00ff88]" />
                    SYNCHRONIZED COMMAND HUD
                  </div>
                  <p className="text-white leading-relaxed font-sans">
                    Real-time geospatial vector overlays are instantly synchronized across central commanders and mobile responder units.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="text-[#00ff88] font-medium flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00ff88]" />
                    QUANTIFIED PRIORITY VECTORS
                  </div>
                  <p className="text-white leading-relaxed font-sans">
                    Ranked priority engine combines damage severity, survivor thermal signatures, and verified road access corridors.
                  </p>
                </div>
              </div>
            )}
          </div>
        </BlurReveal>

      </div>
    </section>
  );
};

