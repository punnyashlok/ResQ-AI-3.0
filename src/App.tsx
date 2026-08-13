import React, { useState, useEffect } from 'react';
import { BootSequence } from './components/BootSequence';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { IntelligenceSection } from './components/IntelligenceSection';
import { PipelineSection } from './components/PipelineSection';
import { DamageMap } from './components/DamageMap';
import { DecisionSection } from './components/DecisionSection';
import { CommandCenterPreview } from './components/CommandCenterPreview';
import { MissionTimeline } from './components/MissionTimeline';
import { TechnologySection } from './components/TechnologySection';
import { ImpactSection } from './components/ImpactSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { CommandCenterModal } from './components/CommandCenterModal';

export default function App() {
  const [bootCompleted, setBootCompleted] = useState<boolean>(() => {
    return sessionStorage.getItem('resq_boot_completed') === 'true';
  });

  const [commandCenterOpen, setCommandCenterOpen] = useState<boolean>(false);

  const handleBootComplete = () => {
    sessionStorage.setItem('resq_boot_completed', 'true');
    setBootCompleted(true);
  };

  return (
    <div className="min-h-screen bg-[#090a0f] text-white selection:bg-[#ff5500] selection:text-black font-sans antialiased">
      {/* Boot Sequence Modal */}
      {!bootCompleted && <BootSequence onComplete={handleBootComplete} />}

      {/* Main ResQ-AI Experience */}
      <div className={bootCompleted ? 'opacity-100 transition-opacity duration-700' : 'opacity-0'}>
        <Navbar onOpenCommandCenter={() => setCommandCenterOpen(true)} />

        <main>
          <Hero onOpenCommandCenter={() => setCommandCenterOpen(true)} />
          <ProblemSection />
          <IntelligenceSection />
          <PipelineSection />
          <DamageMap onOpenCommandCenter={() => setCommandCenterOpen(true)} />
          <DecisionSection />
          <CommandCenterPreview onOpenCommandCenter={() => setCommandCenterOpen(true)} />
          <MissionTimeline />
          <TechnologySection />
          <ImpactSection />
          <FinalCTA onOpenCommandCenter={() => setCommandCenterOpen(true)} />
        </main>

        <Footer onOpenCommandCenter={() => setCommandCenterOpen(true)} />

        {/* Fullscreen ResQ Command Center Application Modal */}
        <CommandCenterModal
          isOpen={commandCenterOpen}
          onClose={() => setCommandCenterOpen(false)}
        />
      </div>
    </div>
  );
}
