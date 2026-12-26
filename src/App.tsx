import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { HeroStage } from './components/HeroStage';
import { HighlightsStage } from './components/HighlightsStage';
import {
  AcademicsSection,
  CampusLifeSection,
  QuestionsSection,
} from './components/EditorialSections';
import { PhasePlanner } from './components/PhasePlanner';
import { ContactAndFooter } from './components/ContactAndFooter';
import { useScrollReveals } from './hooks/useReveal';
import { AcademicPhase } from './data/school';

export const App: React.FC = () => {
  const [selectedPhaseId, setSelectedPhaseId] = useState<string>('foundation');
  const [enquiryGrade, setEnquiryGrade] = useState<string>('Grade R to Grade 3');

  useScrollReveals();

  const handleEnquirePhase = (phase: AcademicPhase) => {
    setEnquiryGrade(phase.grades);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-[100dvh] bg-gallery-white text-ink">
      <Navigation />
      <main className="pt-[60px]">
        <HeroStage />
        <HighlightsStage />
        <AcademicsSection />
        <PhasePlanner
          selectedPhaseId={selectedPhaseId}
          onSelectPhase={setSelectedPhaseId}
          onEnquirePhase={handleEnquirePhase}
        />
        <CampusLifeSection />
        <QuestionsSection />
        <ContactAndFooter preselectedGrade={enquiryGrade} />
      </main>
    </div>
  );
};

export default App;
