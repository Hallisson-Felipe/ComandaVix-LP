import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SegmentsBar } from './components/SegmentsBar';
import { ProblemsSection } from './components/ProblemsSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { DemoSection } from './components/DemoSection';
import { BenefitsSection } from './components/BenefitsSection';
import { FaqSection } from './components/FaqSection';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export function App() {
  return (
    <div className="min-h-screen bg-[#090a0f] text-zinc-100 flex flex-col selection:bg-emerald-500 selection:text-zinc-950">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <SegmentsBar />
        <ProblemsSection />
        <HowItWorksSection />
        <DemoSection />
        <BenefitsSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
