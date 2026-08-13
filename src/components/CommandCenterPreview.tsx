import React, { useState } from 'react';
import { Terminal, Cpu, RefreshCw, Send, Radio } from 'lucide-react';
import { DAMAGE_ZONES } from '../data/resqData';
import { AIBriefingResponse } from '../types';
import { BlurReveal } from './primitives/BlurReveal';
import { useSound } from '../context/SoundContext';

interface CommandCenterPreviewProps {
  onOpenCommandCenter: () => void;
}

export const CommandCenterPreview: React.FC<CommandCenterPreviewProps> = ({ onOpenCommandCenter }) => {
  const [selectedZone, setSelectedZone] = useState(DAMAGE_ZONES[0]);
  const [loadingBriefing, setLoadingBriefing] = useState(false);
  const [aiBriefing, setAiBriefing] = useState<AIBriefingResponse | null>(null);
  const { playSound } = useSound();

  const handleGenerateBriefing = async () => {
    playSound('select');
    setLoadingBriefing(true);
    try {
      const response = await fetch('/api/ai/briefing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          incidentName: 'Operation Coastal Surge',
          disasterType: 'Flash Flood & Urban Structural Collapse',
          affectedSector: selectedZone.name,
          severity: `${selectedZone.severityScore}% SEVERE`,
          roadAccess: `${selectedZone.roadAccessPercent}% Passable`,
          survivorsDetected: `${selectedZone.survivorsDetected} Persons Confirmed`,
        }),
      });

      const data = await response.json();
      setAiBriefing(data);
      playSound('chime');
    } catch (err) {
      console.error('Error generating briefing:', err);
    } finally {
      setLoadingBriefing(false);
    }
  };

  return (
    <section id="command-center" className="py-24 bg-[#050608] text-white border-b border-[#202538]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <BlurReveal delayMs={0}>
          <div className="flex items-center space-x-2 text-xs font-mono text-[#00ff88] mb-3 tracking-widest uppercase">
            <span className="w-2 h-0.5 bg-[#00ff88]" />
            <span>05 / RESQ-AI COMMAND CENTER PREVIEW</span>
          </div>
        </BlurReveal>

        <BlurReveal delayMs={80}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal text-white leading-tight">
                From image <span className="italic text-[#00ff88]">to decision.</span>
              </h2>
            </div>

            <button
              onClick={() => {
                playSound('select');
                onOpenCommandCenter();
              }}
              onMouseEnter={() => playSound('hover')}
              className="bg-[#00ff88] hover:bg-white text-black font-semibold px-6 py-3 font-mono text-xs tracking-wider transition-all duration-200 flex items-center gap-2 cursor-pointer self-start md:self-auto"
            >
              <Terminal className="w-4 h-4" />
              <span>LAUNCH FULL COMMAND PLATFORM →</span>
            </button>
          </div>
        </BlurReveal>

        {/* Command Center Mock HUD Interface */}
        <BlurReveal delayMs={160}>
          <div className="bg-[#0d0f17] border border-[#202538] p-4 sm:p-6 shadow-2xl scanline-effect font-mono">
            
            {/* Top Status Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#202538] text-xs">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 bg-[#00ff88] rounded-full animate-ping" />
                <span className="text-white font-semibold tracking-widest">COMMAND HUD v2.4</span>
                <span className="px-2 py-0.5 bg-[#121522] border border-[#202538] text-[#8c92a4] text-[10px]">
                  OP COASTAL SURGE
                </span>
              </div>

              <div className="flex items-center gap-6 text-[11px] text-[#8c92a4]">
                <span>NODES: 12 / 12 ONLINE</span>
                <span className="text-white">INFERENCE: 90 FPS</span>
                <span>PORT 8000</span>
              </div>
            </div>

            {/* HUD Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
              
              {/* Left Column: Live Map & Metrics */}
              <div className="lg:col-span-7 space-y-6">
                {/* Main Viewport Frame */}
                <div className="relative aspect-16/10 bg-[#050608] border border-[#202538] overflow-hidden group">
                  <img
                    src={selectedZone.image}
                    alt={selectedZone.name}
                    className="w-full h-full object-cover filter contrast-[1.2] brightness-[0.9]"
                    referrerPolicy="no-referrer"
                  />

                  {/* Grid Lines */}
                  <div className="absolute inset-0 bg-tactical-grid opacity-30 pointer-events-none" />

                  {/* HUD Live Overlay Labels */}
                  <div className="absolute top-3 left-3 bg-[#050608]/90 border border-[#202538] px-2.5 py-1 text-[10px] text-[#00ff88]">
                    TARGET: {selectedZone.code} // {selectedZone.name}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 bg-[#050608]/95 border border-[#202538] p-3 grid grid-cols-3 gap-2 text-[10px] text-center">
                    <div>
                      <div className="text-[#8c92a4]">DAMAGE SEVERITY</div>
                      <div className="text-sm font-semibold text-[#00ff88]">{selectedZone.severityScore}%</div>
                    </div>
                    <div>
                      <div className="text-[#8c92a4]">ROAD ACCESS</div>
                      <div className="text-sm font-semibold text-white">{selectedZone.roadAccessPercent}% CLEAR</div>
                    </div>
                    <div>
                      <div className="text-[#8c92a4]">SURVIVORS</div>
                      <div className="text-sm font-semibold text-white">{selectedZone.survivorsDetected} DETECTED</div>
                    </div>
                  </div>
                </div>

                {/* Sector Selector Strip */}
                <div className="grid grid-cols-4 gap-2 text-xs">
                  {DAMAGE_ZONES.map((zone) => (
                    <button
                      key={zone.id}
                      onClick={() => {
                        playSound('select');
                        setSelectedZone(zone);
                      }}
                      onMouseEnter={() => playSound('hover')}
                      className={`p-2 border text-center transition-all cursor-pointer ${
                        zone.id === selectedZone.id
                          ? 'bg-[#00ff88] text-black font-semibold border-[#00ff88]'
                          : 'bg-[#121522] text-[#8c92a4] border-[#202538] hover:text-white'
                      }`}
                    >
                      <div className="text-[9px]">{zone.code}</div>
                      <div className="text-[11px] truncate">{zone.name.split(' ')[0]}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Column: AI Briefing & Command Dispatch Engine */}
              <div className="lg:col-span-5 bg-[#121522] border border-[#202538] p-5 space-y-5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[#202538] pb-2">
                    <div className="flex items-center gap-2 text-xs text-[#00ff88] font-semibold">
                      <Cpu className="w-4 h-4" />
                      <span>AI BRIEFING SYNTHESIZER</span>
                    </div>
                    <span className="text-[10px] text-[#8c92a4]">GEMINI 2.5 FLASH</span>
                  </div>

                  <div className="text-xs text-[#8c92a4] leading-relaxed font-sans">
                    Generate a real-time, mission-critical briefing synthesizing current UAV telemetry, road access vectors, and survivor heat signatures.
                  </div>

                  {/* Generated AI Briefing Output Display */}
                  {aiBriefing ? (
                    <div className="bg-[#050608] border border-[#00ff88]/40 p-4 space-y-3 text-xs max-h-72 overflow-y-auto">
                      <div className="flex items-center justify-between text-[10px] text-[#00ff88] border-b border-[#202538] pb-1">
                        <span>[TACTICAL BRIEFING // {aiBriefing.source}]</span>
                        <span>CONFIDENCE: {aiBriefing.metrics.confidence}%</span>
                      </div>

                      <div className="text-white text-[11px] whitespace-pre-line leading-relaxed font-sans">
                        {aiBriefing.briefing}
                      </div>

                      <div className="pt-2 border-t border-[#202538] flex items-center justify-between text-[10px] text-[#8c92a4]">
                        <span>RECOMMENDED UNITS:</span>
                        <span className="text-[#00ff88] font-semibold">{aiBriefing.metrics.recommendedUnits.join(', ')}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-[#050608] border border-[#202538] p-6 text-center space-y-2">
                      <Radio className="w-6 h-6 text-[#00ff88] mx-auto animate-pulse" />
                      <div className="text-xs text-white font-semibold">AWAITING AI SYNTHESIS COMMAND</div>
                      <div className="text-[10px] text-[#8c92a4] font-sans">
                        Trigger server-side Gemini synthesis for {selectedZone.name}.
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="space-y-2 pt-2">
                  <button
                    onClick={handleGenerateBriefing}
                    disabled={loadingBriefing}
                    onMouseEnter={() => playSound('hover')}
                    className="w-full bg-[#050608] hover:bg-[#1f2438] text-white font-semibold py-3 px-4 border border-[#202538] hover:border-[#00ff88] transition-all duration-200 flex items-center justify-center gap-2 text-xs cursor-pointer disabled:opacity-50"
                  >
                    {loadingBriefing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin text-[#00ff88]" />
                        <span>SYNTHESIZING BRIEFING...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-[#00ff88]" />
                        <span>GENERATE AI BRIEFING ({selectedZone.code})</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => {
                      playSound('select');
                      onOpenCommandCenter();
                    }}
                    onMouseEnter={() => playSound('hover')}
                    className="w-full bg-[#00ff88] hover:bg-white text-black font-semibold py-3 px-4 text-xs transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>LAUNCH FULL COMMAND INTERFACE</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        </BlurReveal>

      </div>
    </section>
  );
};

