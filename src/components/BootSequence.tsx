import React, { useState, useEffect } from 'react';
import { Shield, Check, Radio, Play, SkipForward } from 'lucide-react';

interface BootSequenceProps {
  onComplete: () => void;
}

export const BootSequence: React.FC<BootSequenceProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [fading, setFading] = useState(false);

  const steps = [
    'INITIALIZING VISUAL INTELLIGENCE...',
    'LOADING GEO-SPATIAL DATA...',
    'CALIBRATING DAMAGE ANALYSIS...',
    'ESTABLISHING RESPONSE NETWORK...',
    'SYSTEM ONLINE // RESQ-AI ACTIVE',
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(timer);
          setTimeout(() => {
            handleFinish();
          }, 800);
          return prev;
        }
      });
    }, 600);

    return () => clearInterval(timer);
  }, []);

  const handleFinish = () => {
    setFading(true);
    setTimeout(() => {
      onComplete();
    }, 500);
  };

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#050608] text-white font-mono flex flex-col justify-between p-6 sm:p-12 scanline-effect transition-opacity duration-500 bg-tactical-grid ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Top Header System Status */}
      <div className="flex items-center justify-between text-xs text-[#8c92a4] border-b border-[#202538] pb-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-[#00ff88] animate-ping" />
          <span className="text-white font-semibold tracking-widest">RESQ-AI BOOT SEQUENCE</span>
        </div>
        <div>LATENCY: 12ms // PORT 8000</div>
      </div>

      {/* Center Initialization Terminal */}
      <div className="max-w-xl mx-auto w-full my-auto space-y-6">
        <div className="space-y-1">
          <div className="text-[10px] text-[#00ff88] tracking-widest uppercase">
            [SYS.INIT // DISASTER RESPONSE PLATFORM]
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-widest text-white">
            RESQ-AI
          </h1>
          <p className="text-xs text-[#8c92a4] tracking-wider font-sans">
            AI-POWERED DISASTER RESPONSE & POST-DISASTER INTELLIGENCE
          </p>
        </div>

        {/* Console Log Lines */}
        <div className="bg-[#0d0f17] border border-[#202538] p-5 space-y-3 shadow-2xl">
          {steps.slice(0, currentStep + 1).map((step, idx) => {
            const isLast = idx === currentStep;
            const isOnline = idx === steps.length - 1;
            return (
              <div
                key={idx}
                className={`flex items-center justify-between text-xs ${
                  isOnline
                    ? 'text-[#00f0ff] font-semibold'
                    : isLast
                    ? 'text-[#00ff88]'
                    : 'text-[#8c92a4]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-[#8c92a4]">{`> 0${idx + 1}`}</span>
                  <span>{step}</span>
                </div>
                {idx < currentStep ? (
                  <Check className="w-3.5 h-3.5 text-[#00f0ff]" />
                ) : (
                  <span className="inline-block w-2 h-3 bg-[#00ff88] animate-pulse" />
                )}
              </div>
            );
          })}
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-[10px] text-[#8c92a4]">
            <span>SYSTEM CALIBRATION</span>
            <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
          </div>
          <div className="h-1 bg-[#121522] w-full overflow-hidden">
            <div
              className="h-full bg-[#00ff88] transition-all duration-300"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Footer & Skip Option */}
      <div className="flex items-center justify-between border-t border-[#202538] pt-4 text-xs text-[#8c92a4]">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-[#00ff88]" />
          <span className="hidden sm:inline">CRITICAL INFRASTRUCTURE PROTOCOL ENGAGED</span>
        </div>

        <button
          onClick={handleFinish}
          className="flex items-center gap-1.5 text-white hover:text-[#00ff88] px-3 py-1.5 bg-[#0d0f17] border border-[#202538] hover:border-[#00ff88] transition-colors cursor-pointer text-xs"
        >
          <span>SKIP INIT</span>
          <SkipForward className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
