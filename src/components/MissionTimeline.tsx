import React from 'react';
import { MISSION_TIMELINE_EVENTS } from '../data/resqData';
import { BlurReveal } from './primitives/BlurReveal';

export const MissionTimeline: React.FC = () => {
  return (
    <section className="py-24 bg-[#050608] text-white border-b border-[#202538]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <BlurReveal delayMs={0}>
          <div className="flex items-center space-x-2 text-xs font-mono text-[#00ff88] mb-3 tracking-widest uppercase">
            <span className="w-2 h-0.5 bg-[#00ff88]" />
            <span>07 / RESPONSE TIMELINE & SPEED</span>
          </div>
        </BlurReveal>

        <BlurReveal delayMs={80}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal text-white leading-tight">
                Speed saves <span className="italic text-[#00ff88]">lives.</span>
              </h2>
            </div>
            <p className="text-sm font-mono text-[#8c92a4] max-w-md">
              Observe the 10-minute automated sequence from initial seismic detection to targeted responder dispatch.
            </p>
          </div>
        </BlurReveal>

        {/* Timeline Sequence Rail */}
        <div className="relative border-l-2 border-[#202538] ml-4 sm:ml-8 space-y-8 font-mono">
          {MISSION_TIMELINE_EVENTS.map((event, idx) => (
            <BlurReveal key={event.id} delayMs={160 + idx * 80}>
              <div className="relative pl-6 sm:pl-10 group">
                {/* Marker Dot */}
                <div className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-none border-2 transition-transform group-hover:scale-125 ${
                  event.status === 'IN_PROGRESS'
                    ? 'bg-[#00ff88] border-white animate-ping'
                    : 'bg-[#050608] border-[#00f0ff]'
                }`} />

                <div className="bg-[#0d0f17] border border-[#202538] p-5 sm:p-6 group-hover:border-[#00ff88] transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-[#202538] pb-3 mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-[#00f0ff] font-semibold text-sm sm:text-base">{event.time} UTC</span>
                      <span className="px-2 py-0.5 bg-[#121522] text-[#8c92a4] text-[10px] border border-[#202538]">
                        {event.phase}
                      </span>
                    </div>

                    {event.telemetryMetric && (
                      <span className="text-[#00ff88] font-semibold text-[11px] bg-[#00ff88]/10 px-2 py-0.5 border border-[#00ff88]/30">
                        {event.telemetryMetric}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl font-normal text-white tracking-wide">
                    {event.title}
                  </h3>

                  <p className="text-xs text-[#8c92a4] mt-2 leading-relaxed max-w-3xl font-sans">
                    {event.details}
                  </p>
                </div>
              </div>
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

