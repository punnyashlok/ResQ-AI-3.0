import React from 'react';
import { Terminal } from 'lucide-react';
import { useSound } from '../context/SoundContext';

interface FooterProps {
  onOpenCommandCenter: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCommandCenter }) => {
  const { playSound } = useSound();

  return (
    <footer className="bg-[#050608] text-white py-16 border-t border-[#202538]/60 font-mono text-xs relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-[#00ff88] text-black font-semibold flex items-center justify-center text-xs tracking-wider">
                R3
              </div>
              <span className="font-serif text-2xl text-white tracking-wide">
                ResQ-AI
              </span>
            </div>
            <p className="text-[#8c92a4] text-xs max-w-sm leading-relaxed font-sans">
              AI-Powered Disaster Response & Post-Disaster Intelligence Platform. Transforming raw aerial and satellite imagery into actionable mission command vectors.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-[10px] text-[#00ff88] tracking-widest uppercase font-mono">NAVIGATION</div>
            <ul className="space-y-2 text-[#8c92a4] font-mono">
              <li><a href="#intelligence" onMouseEnter={() => playSound('hover')} className="hover:text-white transition-colors">01 / Intelligence</a></li>
              <li><a href="#how-it-works" onMouseEnter={() => playSound('hover')} className="hover:text-white transition-colors">02 / Pipeline</a></li>
              <li><a href="#technology" onMouseEnter={() => playSound('hover')} className="hover:text-white transition-colors">03 / Technology</a></li>
              <li><a href="#impact" onMouseEnter={() => playSound('hover')} className="hover:text-white transition-colors">04 / Impact</a></li>
            </ul>
          </div>

          {/* System Control Links */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-[10px] text-[#00ff88] tracking-widest uppercase font-mono">SYSTEM PORTAL</div>
            <div className="space-y-2">
              <button
                onClick={() => {
                  playSound('select');
                  onOpenCommandCenter();
                }}
                onMouseEnter={() => playSound('hover')}
                className="w-full bg-[#0d0f17] hover:bg-[#1f2438] text-white hover:text-[#00ff88] p-3 border border-[#202538] hover:border-[#00ff88] text-left transition-all duration-200 flex items-center justify-between cursor-pointer"
              >
                <span>LAUNCH COMMAND PLATFORM</span>
                <Terminal className="w-4 h-4 text-[#00ff88]" />
              </button>
              <div className="p-3 bg-[#0d0f17] border border-[#202538] text-[10px] text-[#8c92a4] flex items-center justify-between font-mono">
                <span>INFERENCE ENGINE: PORT 8000</span>
                <span className="text-white font-semibold">READY</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom System Status Strip */}
        <div className="pt-8 border-t border-[#202538]/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#8c92a4] text-[11px]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#00ff88] rounded-full animate-pulse" />
            <span>SYSTEM STATUS: <strong className="text-white">ONLINE</strong> // PORT 8000 // LATENCY: 12ms</span>
          </div>

          <div className="font-sans">
            © {new Date().getFullYear()} RESQ-AI PLATFORM. MISSION-CRITICAL INTELLIGENCE.
          </div>
        </div>
      </div>
    </footer>
  );
};

