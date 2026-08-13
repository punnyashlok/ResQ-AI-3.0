import React, { useState, useEffect } from 'react';
import { Terminal, Volume2, VolumeX, Menu, X, Shield, Activity } from 'lucide-react';
import { useSound } from '../context/SoundContext';

interface NavbarProps {
  onOpenCommandCenter: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommandCenter }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { soundEnabled, toggleSound, playSound } = useSound();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#intelligence', label: '01 / INTELLIGENCE' },
    { href: '#how-it-works', label: '02 / PIPELINE' },
    { href: '#technology', label: '03 / BENCHMARKS' },
    { href: '#impact', label: '04 / DEPLOYMENT' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#050608]/92 backdrop-blur-md border-[#202538] py-3'
            : 'bg-transparent border-white/5 py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            onMouseEnter={() => playSound('hover')}
            className="flex items-center space-x-3 group"
          >
            <div className="w-7 h-7 bg-[#00ff88] text-black font-semibold flex items-center justify-center text-xs font-mono group-hover:bg-white transition-colors">
              RQ
            </div>
            <div className="flex flex-col">
              <span className="font-semibold tracking-wider text-sm text-white font-mono flex items-center gap-2">
                RESQ-AI
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-signal-pulse" />
              </span>
              <span className="text-[9px] font-mono tracking-widest text-[#8c92a4] uppercase hidden sm:block">
                GEOSPATIAL INSTRUMENT
              </span>
            </div>
          </a>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8 font-mono text-[11px] tracking-widest text-[#8c92a4]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onMouseEnter={() => playSound('hover')}
                className="hover:text-white transition-colors py-1 group flex items-center gap-1.5"
              >
                <span className="group-hover:text-[#00ff88] transition-colors">{link.label}</span>
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center space-x-4 font-mono text-xs">
            {/* Global Audio Sound Toggle */}
            <button
              onClick={() => {
                toggleSound();
                playSound('select');
              }}
              onMouseEnter={() => playSound('hover')}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-[#202538] hover:border-[#8c92a4] text-[#8c92a4] hover:text-white transition-all text-[10px] tracking-widest uppercase cursor-pointer"
              title="Toggle Interactive Sound Engine"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[#00ff88]" />
                  <span>SOUND ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-[#8c92a4]" />
                  <span>SOUND OFF</span>
                </>
              )}
            </button>

            <button
              onClick={() => {
                playSound('select');
                onOpenCommandCenter();
              }}
              onMouseEnter={() => playSound('hover')}
              className="bg-[#00ff88] hover:bg-white text-black font-semibold px-4 py-1.5 font-mono text-[11px] tracking-widest transition-all duration-200 flex items-center gap-2 border border-[#00ff88] hover:border-white cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>COMMAND CENTER</span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => {
              playSound('select');
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="lg:hidden p-2 text-white hover:text-[#00ff88] border border-[#202538] bg-[#0d0f17]"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#050608] pt-24 px-6 flex flex-col justify-between border-t border-[#202538]">
          <div className="space-y-6 font-mono">
            <div className="text-[10px] text-[#00ff88] tracking-widest border-b border-[#202538] pb-2">
              INSTRUMENT MENU
            </div>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  playSound('select');
                  setMobileMenuOpen(false);
                }}
                className="block text-lg font-medium tracking-wider text-white hover:text-[#00ff88] py-2 border-b border-[#202538]/50"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pb-8 space-y-4 font-mono">
            <div className="flex justify-between items-center text-xs text-[#8c92a4] border-t border-[#202538] pt-4">
              <span>AUDIO FEEDBACK</span>
              <button
                onClick={toggleSound}
                className="text-[#00ff88] flex items-center gap-1 uppercase"
              >
                {soundEnabled ? 'SOUND ON' : 'SOUND OFF'}
              </button>
            </div>
            <button
              onClick={() => {
                playSound('select');
                setMobileMenuOpen(false);
                onOpenCommandCenter();
              }}
              className="w-full bg-[#00ff88] text-black font-semibold py-3 px-4 flex items-center justify-center gap-2 text-xs tracking-widest uppercase"
            >
              <Terminal className="w-4 h-4" />
              INITIALIZE COMMAND CENTER
            </button>
          </div>
        </div>
      )}
    </>
  );
};

