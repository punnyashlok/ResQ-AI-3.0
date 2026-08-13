import React, { useState } from 'react';
import { X, Cpu, Radio, Activity, Send, RefreshCw, ShieldAlert } from 'lucide-react';
import { DAMAGE_ZONES } from '../data/resqData';
import { DamageZone, AIBriefingResponse } from '../types';
import { useSound } from '../context/SoundContext';

interface CommandCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandCenterModal: React.FC<CommandCenterModalProps> = ({ isOpen, onClose }) => {
  const [selectedZone, setSelectedZone] = useState<DamageZone>(DAMAGE_ZONES[0]);
  const [activeLayer, setActiveLayer] = useState<'ALL' | 'DAMAGE' | 'INFRASTRUCTURE' | 'SURVIVORS'>('ALL');
  const [loadingBriefing, setLoadingBriefing] = useState(false);
  const [aiBriefing, setAiBriefing] = useState<AIBriefingResponse | null>(null);
  const [dispatchStatus, setDispatchStatus] = useState<string | null>(null);
  const { playSound } = useSound();

  // Simulation parameters
  const [simulatedFlood, setSimulatedFlood] = useState(2.8);
  const [simulatedRoadClearance, setSimulatedRoadClearance] = useState(28);

  if (!isOpen) return null;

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
          roadAccess: `${simulatedRoadClearance}% Passable`,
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

  const handleDispatchUnits = () => {
    playSound('chime');
    setDispatchStatus(`RESCUE VECTOR DISPATCHED TO ${selectedZone.code} // COORD: ${selectedZone.coordinates}`);
    setTimeout(() => {
      setDispatchStatus(null);
    }, 5000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#050608] text-white flex flex-col font-mono overflow-hidden scanline-effect">
      
      {/* Top Header Controls */}
      <header className="bg-[#0d0f17] border-b border-[#202538] px-6 py-3 flex items-center justify-between text-xs">
        <div className="flex items-center space-x-3">
          <div className="w-6 h-6 bg-[#00ff88] text-black font-semibold flex items-center justify-center text-xs">
            R3
          </div>
          <span className="font-semibold tracking-widest text-sm text-white">
            RESQ-AI COMMAND PLATFORM
          </span>
          <span className="hidden sm:inline-block px-2 py-0.5 bg-[#121522] text-[#8c92a4] border border-[#202538] text-[10px]">
            SYS.ONLINE // PORT 8000
          </span>
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center gap-2 text-[#8c92a4] text-[11px]">
            <Activity className="w-3.5 h-3.5 text-[#00ff88] animate-pulse" />
            <span>LATENCY: 12ms</span>
          </div>

          <button
            onClick={() => {
              playSound('select');
              onClose();
            }}
            className="p-2 text-[#8c92a4] hover:text-white hover:bg-[#121522] border border-[#202538] transition-colors cursor-pointer"
            aria-label="Close Command Center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Command Center Layout Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden bg-tactical-grid">
        
        {/* Left Side: Incident & Layer Selection (3 Cols) */}
        <div className="lg:col-span-3 bg-[#0d0f17] border-r border-[#202538] p-4 overflow-y-auto space-y-6">
          <div>
            <div className="text-[10px] text-[#00ff88] font-semibold tracking-widest uppercase mb-2">
              ACTIVE SECTORS
            </div>
            <div className="space-y-2">
              {DAMAGE_ZONES.map((zone) => (
                <button
                  key={zone.id}
                  onClick={() => {
                    playSound('select');
                    setSelectedZone(zone);
                  }}
                  onMouseEnter={() => playSound('hover')}
                  className={`w-full p-3 text-left border transition-all cursor-pointer ${
                    zone.id === selectedZone.id
                      ? 'bg-[#00ff88] text-black font-semibold border-[#00ff88]'
                      : 'bg-[#121522] text-[#8c92a4] border-[#202538] hover:text-white'
                  }`}
                >
                  <div className="flex justify-between items-center text-[10px]">
                    <span>PRIORITY 0{zone.priorityRank}</span>
                    <span>{zone.code}</span>
                  </div>
                  <div className="text-xs truncate font-semibold text-white mt-1">{zone.name}</div>
                  <div className="text-[10px] mt-1 flex justify-between">
                    <span>{zone.severityScore}% SEVERE</span>
                    <span className="text-white">{zone.survivorsDetected} SURVIVORS</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Layer Filter Toggles */}
          <div className="pt-4 border-t border-[#202538] space-y-2">
            <div className="text-[10px] text-[#00ff88] font-semibold tracking-widest uppercase mb-1">
              UAV LAYER OVERLAYS
            </div>
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              {(['ALL', 'DAMAGE', 'INFRASTRUCTURE', 'SURVIVORS'] as const).map((layer) => (
                <button
                  key={layer}
                  onClick={() => {
                    playSound('select');
                    setActiveLayer(layer);
                  }}
                  onMouseEnter={() => playSound('hover')}
                  className={`p-2 border cursor-pointer transition-all ${
                    activeLayer === layer
                      ? 'bg-[#00ff88] text-black font-semibold'
                      : 'bg-[#121522] text-[#8c92a4] border-[#202538]'
                  }`}
                >
                  {layer}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Simulation Controls */}
          <div className="pt-4 border-t border-[#202538] space-y-3">
            <div className="text-[10px] text-white font-semibold tracking-widest uppercase">
              SCENARIO SIMULATION
            </div>
            <div className="space-y-3 text-[11px]">
              <div>
                <div className="flex justify-between text-[#8c92a4] mb-1">
                  <span>Simulated Flood Level:</span>
                  <span className="text-white font-mono">{simulatedFlood}m</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="6"
                  step="0.2"
                  value={simulatedFlood}
                  onChange={(e) => setSimulatedFlood(parseFloat(e.target.value))}
                  className="w-full accent-[#00ff88] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[#8c92a4] mb-1">
                  <span>Road Clearance Rate:</span>
                  <span className="text-[#00ff88] font-mono">{simulatedRoadClearance}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={simulatedRoadClearance}
                  onChange={(e) => setSimulatedRoadClearance(parseInt(e.target.value))}
                  className="w-full accent-[#00ff88] cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Center: Live Map Viewport (6 Cols) */}
        <div className="lg:col-span-6 bg-[#050608] p-4 flex flex-col justify-between overflow-y-auto space-y-4">
          <div className="relative flex-1 bg-[#0d0f17] border border-[#202538] overflow-hidden min-h-[350px]">
            <img
              src={selectedZone.image}
              alt={selectedZone.name}
              className="w-full h-full object-cover filter contrast-[1.3] brightness-[0.85]"
              referrerPolicy="no-referrer"
            />

            {/* Bounding Box Highlights */}
            <div className="absolute top-[35%] left-[25%] border border-[#00ff88] bg-[#00ff88]/20 p-1 text-[9px] font-semibold text-white">
              DAMAGE [{selectedZone.buildingDamagePercent}%]
            </div>

            <div className="absolute top-[60%] left-[55%] border border-[#00f0ff] bg-[#00f0ff]/20 p-1 text-[9px] font-semibold text-white">
              SURVIVORS [{selectedZone.survivorsDetected} PERSONS]
            </div>

            {activeLayer === 'DAMAGE' && (
              <div className="absolute inset-0 bg-red-950/40 pointer-events-none border border-red-500" />
            )}

            {/* Top Overlay Badge */}
            <div className="absolute top-3 left-3 bg-[#050608]/90 border border-[#202538] p-2 text-[10px]">
              <span className="text-[#00ff88] font-semibold">UAV FEED // {selectedZone.code}</span>
              <div className="text-[#8c92a4]">GPS: {selectedZone.coordinates}</div>
            </div>

            {/* Notification Toast */}
            {dispatchStatus && (
              <div className="absolute top-3 right-3 bg-[#00ff88] text-black p-3 font-semibold text-xs border border-white animate-bounce shadow-2xl">
                {dispatchStatus}
              </div>
            )}
          </div>

          {/* Dispatch Trigger Bar */}
          <div className="bg-[#0d0f17] border border-[#202538] p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-xs text-white font-semibold">{selectedZone.name}</div>
              <div className="text-[10px] text-[#8c92a4]">
                ROAD CLEARANCE: {simulatedRoadClearance}% // FLOOD DEPTH: {simulatedFlood}m
              </div>
            </div>

            <button
              onClick={handleDispatchUnits}
              onMouseEnter={() => playSound('hover')}
              className="bg-[#00ff88] hover:bg-white text-black font-semibold px-6 py-2.5 text-xs transition-colors cursor-pointer flex items-center gap-2"
            >
              <Radio className="w-4 h-4" />
              <span>DISPATCH RESCUE VECTOR</span>
            </button>
          </div>
        </div>

        {/* Right Side: AI Mission Briefing & Output (3 Cols) */}
        <div className="lg:col-span-3 bg-[#0d0f17] border-l border-[#202538] p-4 flex flex-col justify-between overflow-y-auto space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#202538] pb-2 text-xs">
              <span className="text-[#00ff88] font-semibold flex items-center gap-1">
                <Cpu className="w-4 h-4" />
                AI TACTICAL ENGINE
              </span>
              <span className="text-[10px] text-[#8c92a4]">GEMINI 2.5</span>
            </div>

            <button
              onClick={handleGenerateBriefing}
              disabled={loadingBriefing}
              onMouseEnter={() => playSound('hover')}
              className="w-full bg-[#121522] hover:bg-[#1f2438] text-white font-semibold py-2.5 px-3 border border-[#202538] hover:border-[#00ff88] text-xs transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
            >
              {loadingBriefing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-[#00ff88]" />
                  <span>SYNTHESIZING...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 text-[#00ff88]" />
                  <span>GENERATE MISSION BRIEFING</span>
                </>
              )}
            </button>

            {aiBriefing ? (
              <div className="bg-[#050608] border border-[#00ff88]/40 p-3 space-y-2 text-[11px]">
                <div className="text-[#00ff88] font-semibold text-[10px] border-b border-[#202538] pb-1">
                  TACTICAL BRIEFING RESULT
                </div>
                <div className="text-white whitespace-pre-line leading-relaxed font-sans text-xs">
                  {aiBriefing.briefing}
                </div>
                <div className="pt-2 border-t border-[#202538] text-[10px] text-[#00ff88] font-semibold">
                  UNITS: {aiBriefing.metrics.recommendedUnits.join(', ')}
                </div>
              </div>
            ) : (
              <div className="bg-[#121522] p-4 border border-[#202538] text-center text-xs text-[#8c92a4] space-y-2 font-sans">
                <ShieldAlert className="w-6 h-6 text-[#00ff88] mx-auto" />
                <div>No active AI mission brief generated yet.</div>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#202538] text-[10px] text-[#8c92a4] space-y-1">
            <div>SYSTEM STATUS: ONLINE</div>
            <div>FASTAPI INFERENCE: PORT 8000</div>
            <div className="text-white">ENCRYPTED MESH NETWORK SYNCHRONIZED</div>
          </div>
        </div>

      </div>
    </div>
  );
};

