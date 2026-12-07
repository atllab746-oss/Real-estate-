import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DevelopmentsSection } from './components/DevelopmentsSection';
import { MasterplanSpotlight } from './components/MasterplanSpotlight';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ResidenceExplorer } from './components/ResidenceExplorer';
import { InquirySection } from './components/InquirySection';
import { Footer } from './components/Footer';

export default function App() {
  const [inquirySubject, setInquirySubject] = useState<string | undefined>(undefined);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInquiryTrigger = (subject: string) => {
    setInquirySubject(subject);
    scrollToSection('inquire');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9F8] text-[#141716]">
      <Navbar onScheduleClick={() => scrollToSection('inquire')} />
      <main className="flex-1">
        <HeroSection
          onExploreDevelopments={() => scrollToSection('developments')}
          onExploreResidences={() => scrollToSection('residences')}
        />
        <DevelopmentsSection onRequestDossier={handleInquiryTrigger} />
        <MasterplanSpotlight />
        <CapabilitiesSection />
        <ResidenceExplorer onSelectUnitForInquiry={handleInquiryTrigger} />
        <InquirySection preselectedSubject={inquirySubject} />
      </main>
      <Footer />
    </div>
  );
}
