import React, { useState } from 'react';
import { DAMAGE_ZONES } from '../data/resqData';
import { DamageZone } from '../types';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { BlurReveal } from './primitives/BlurReveal';
import { useSound } from '../context/SoundContext';

interface DamageMapProps {
  onOpenCommandCenter: () => void;
}

export const DamageMap: React.FC<DamageMapProps> = ({ onOpenCommandCenter }) => {
  const [selectedZone, setSelectedZone] = useState<DamageZone>(DAMAGE_ZONES[0]);
  const [activeLayer, setActiveLayer] = useState<'ALL' | 'DAMAGE' | 'INFRASTRUCTURE' | 'SURVIVORS'>('ALL');
  const { playSound } = useSound();

  return (
    <section className="py-24 bg-[#050608] text-white border-b border-[#202538]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <BlurReveal delayMs={0}>
          <div className="flex items-center space-x-2 text-xs font-mono text-[#00ff88] mb-3 tracking-widest uppercase">
            <span className="w-2 h-0.5 bg-[#00ff88]" />
            <span>03 / INTERACTIVE SPATIAL VECTORING</span>
          </div>
        </BlurReveal>

        <BlurReveal delayMs={80}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal text-white leading-tight">
                See the damage. <span className="italic text-[#00ff88]">Understand the zone.</span>
              </h2>
            </div>

            {/* Layer Filter Toggles */}
            <div className="inline-flex bg-[#0d0f17] p-1 border border-[#202538] font-mono text-xs">
              {(['ALL', 'DAMAGE', 'INFRASTRUCTURE', 'SURVIVORS'] as const).map((layer) => (
                <button
                  key={layer}
                  onClick={() => {
                    playSound('select');
                    setActiveLayer(layer);
                  }}
                  onMouseEnter={() => playSound('hover')}
                  className={`px-3 py-1.5 transition-all cursor-pointer ${
                    activeLayer === layer
                      ? 'bg-[#00ff88] text-black font-semibold'
                      : 'text-[#8c92a4] hover:text-white'
                  }`}
                >
                  {layer === 'ALL' ? 'ALL LAYERS' : layer === 'DAMAGE' ? 'DAMAGE MASK' : layer === 'INFRASTRUCTURE' ? 'BRIDGES & ROADS' : 'SURVIVOR HEATMAP'}
                </button>
              ))}
            </div>
          </div>
        </BlurReveal>

        {/* Interactive Workspace */}
        <BlurReveal delayMs={160}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Main Map Viewport */}
            <div className="lg:col-span-8 bg-[#0d0f17] border border-[#202538] p-3 scanline-effect relative">
              <div className="relative aspect-16/10 bg-[#050608] overflow-hidden border border-[#202538]">
                <img
                  src={selectedZone.image}
                  alt={selectedZone.name}
                  className="w-full h-full object-cover filter contrast-[1.25] brightness-[0.85] transition-all duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Grid Lines */}
                <div className="absolute inset-0 bg-tactical-grid opacity-30 pointer-events-none" />

                {/* Sector Markers on Canvas */}
                {DAMAGE_ZONES.map((zone, idx) => {
                  const isSelected = zone.id === selectedZone.id;
                  const positions = [
                    { top: '35%', left: '40%' },
                    { top: '25%', left: '70%' },
                    { top: '65%', left: '30%' },
                    { top: '70%', left: '75%' },
                  ];
                  const pos = positions[idx % positions.length];

                  return (
                    <button
                      key={zone.id}
                      onClick={() => {
                        playSound('select');
                        setSelectedZone(zone);
                      }}
                      onMouseEnter={() => playSound('hover')}
                      style={{ top: pos.top, left: pos.left }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 font-mono text-xs border transition-all cursor-pointer group ${
                        isSelected
                          ? 'bg-[#00ff88] text-black border-white z-30 scale-105'
                          : 'bg-[#050608]/90 text-white border-[#00ff88]/60 hover:border-[#00ff88] z-20'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-semibold text-[11px]">
                        <span className={`w-2 h-2 rounded-full ${zone.status === 'CRITICAL' ? 'bg-red-500 animate-ping' : 'bg-[#00f0ff]'}`} />
                        <span>{zone.code}</span>
                      </div>

                      <div className="text-[9px] mt-0.5 opacity-90 hidden sm:block">
                        PRIORITY 0{zone.priorityRank} // {zone.severityScore}% SEVERE
                      </div>
                    </button>
                  );
                })}

                {/* Layer Overlays */}
                {activeLayer === 'DAMAGE' && (
                  <div className="absolute inset-0 bg-red-950/20 pointer-events-none border border-red-500/50">
                    <div className="absolute top-3 right-3 bg-[#050608]/90 border border-red-500/60 p-2 text-[10px] font-mono text-red-400">
                      STRUCTURAL DAMAGE MASK ACTIVE
                    </div>
                  </div>
                )}

                {activeLayer === 'SURVIVORS' && (
                  <div className="absolute inset-0 bg-cyan-950/20 pointer-events-none border border-[#00f0ff]/50">
                    <div className="absolute top-3 right-3 bg-[#050608]/90 border border-[#00f0ff]/60 p-2 text-[10px] font-mono text-[#00f0ff]">
                      SURVIVOR HEATMAP ACTIVE
                    </div>
                  </div>
                )}

                {/* Bottom Canvas Telemetry */}
                <div className="absolute bottom-3 left-3 right-3 bg-[#050608]/90 border border-[#202538] p-2 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#8c92a4]">SECTOR: <strong className="text-white">{selectedZone.name}</strong></span>
                  <span className="text-[#8c92a4]">GPS: <strong className="text-white">{selectedZone.coordinates}</strong></span>
                </div>
              </div>

              {/* Quick Sector Selector Buttons */}
              <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
                {DAMAGE_ZONES.map((zone) => (
                  <button
                    key={zone.id}
                    onClick={() => {
                      playSound('select');
                      setSelectedZone(zone);
                    }}
                    onMouseEnter={() => playSound('hover')}
                    className={`p-2.5 border text-left cursor-pointer transition-all ${
                      zone.id === selectedZone.id
                        ? 'bg-[#121522] border-[#00ff88] text-white font-semibold'
                        : 'bg-[#050608] border-[#202538] text-[#8c92a4] hover:text-white'
                    }`}
                  >
                    <div className="text-[10px] text-[#00ff88]">0{zone.priorityRank} // {zone.code}</div>
                    <div className="text-xs truncate font-semibold text-white mt-0.5">{zone.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Sector Inspector Panel */}
            <div className="lg:col-span-4 bg-[#0d0f17] border border-[#202538] p-6 space-y-6 font-mono">
              <div className="flex items-center justify-between border-b border-[#202538] pb-3">
                <div>
                  <span className="text-[10px] text-[#00ff88] tracking-widest uppercase">
                    INSPECTOR // {selectedZone.code}
                  </span>
                  <h3 className="font-serif text-2xl font-normal text-white">{selectedZone.name}</h3>
                </div>
                <span className={`px-2 py-0.5 text-[10px] font-semibold border ${
                  selectedZone.status === 'CRITICAL'
                    ? 'bg-red-500/20 text-red-400 border-red-500/40'
                    : 'bg-[#00ff88]/20 text-[#00ff88] border-[#00ff88]/40'
                }`}>
                  {selectedZone.status}
                </span>
              </div>

              <p className="text-xs text-[#8c92a4] leading-relaxed font-sans">
                {selectedZone.description}
              </p>

              {/* Core Telemetry Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-[#121522] p-3 border border-[#202538]">
                  <div className="text-[10px] text-[#8c92a4]">PRIORITY RANK</div>
                  <div className="text-xl font-bold text-[#00ff88] mt-1">#0{selectedZone.priorityRank}</div>
                </div>

                <div className="bg-[#121522] p-3 border border-[#202538]">
                  <div className="text-[10px] text-[#8c92a4]">SURVIVORS</div>
                  <div className="text-xl font-bold text-white mt-1">{selectedZone.survivorsDetected} DETECTED</div>
                </div>

                <div className="bg-[#121522] p-3 border border-[#202538]">
                  <div className="text-[10px] text-[#8c92a4]">BUILDING DAMAGE</div>
                  <div className="text-base font-semibold text-white mt-1">{selectedZone.buildingDamagePercent}% SEVERE</div>
                </div>

                <div className="bg-[#121522] p-3 border border-[#202538]">
                  <div className="text-[10px] text-[#8c92a4]">ROAD ACCESS</div>
                  <div className="text-base font-semibold text-white mt-1">{selectedZone.roadAccessPercent}% CLEAR</div>
                </div>
              </div>

              {/* Advanced Overlay Data */}
              <div className="bg-[#121522] p-4 border border-[#202538] space-y-2 text-xs">
                <div className="text-[10px] text-[#00ff88] font-semibold border-b border-[#202538] pb-1 tracking-widest">
                  GIS TELEMETRY DATA
                </div>
                <div className="flex justify-between text-[#8c92a4]">
                  <span>Flood Depth:</span>
                  <span className="text-white font-medium">{selectedZone.overlayData.floodLevelMeters} m</span>
                </div>
                <div className="flex justify-between text-[#8c92a4]">
                  <span>Bridge Status:</span>
                  <span className="text-white font-medium">{selectedZone.overlayData.bridgeStatus}</span>
                </div>
                <div className="flex justify-between text-[#8c92a4]">
                  <span>Sensor Feed:</span>
                  <span className="text-white font-medium">{selectedZone.overlayData.uavSensor}</span>
                </div>
                <div className="flex justify-between text-[#8c92a4]">
                  <span>Telemetry Sync:</span>
                  <span className="text-[#8c92a4] font-medium">{selectedZone.overlayData.lastUpdated}</span>
                </div>
              </div>

              {/* Primary Action Button */}
              <button
                onClick={() => {
                  playSound('select');
                  onOpenCommandCenter();
                }}
                onMouseEnter={() => playSound('hover')}
                className="w-full bg-[#00ff88] hover:bg-white text-black font-semibold py-3 px-4 font-mono text-xs tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>OPEN COMMAND CENTER</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </BlurReveal>

      </div>
    </section>
  );
};

