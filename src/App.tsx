import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { LiveTicker } from './components/LiveTicker';
import { HeroSection } from './components/HeroSection';
import { IndustryTracks } from './components/IndustryTracks';
import { ProblemSection } from './components/ProblemSection';
import { HowItWorks } from './components/HowItWorks';
import { ProductShowcase } from './components/ProductShowcase';
import { TrustSection } from './components/TrustSection';
import { ROICalculator } from './components/ROICalculator';
import { ComparisonSection } from './components/ComparisonSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingSection } from './components/PricingSection';
import { FAQSection } from './components/FAQSection';
import { CTASection } from './components/CTASection';
import { Footer, LegalDocType } from './components/Footer';
import {
  TrialModal,
  DemoModal,
  LoginModal,
  LegalModal,
} from './components/InteractiveModals';

export default function App() {
  const [trialOpen, setTrialOpen] = useState(false);
  const [trialPlan, setTrialPlan] = useState<'starter' | 'pro'>('pro');
  const [trialEmail, setTrialEmail] = useState('');
  const [demoOpen, setDemoOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);

  const openTrial = (plan: 'starter' | 'pro' = 'pro', email = '') => {
    setTrialPlan(plan);
    setTrialEmail(email);
    setTrialOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#052B38] flex flex-col">
      <Navbar
        onOpenTrial={(p) => openTrial(p)}
        onOpenDemo={() => setDemoOpen(true)}
        onOpenLogin={() => setLoginOpen(true)}
      />

      <main className="flex-1">
        <LiveTicker />
        <HeroSection
          onOpenTrial={(p, email) => openTrial(p, email)}
          onOpenDemo={() => setDemoOpen(true)}
        />
        <IndustryTracks onOpenTrial={(p) => openTrial(p)} />
        <ProblemSection />
        <HowItWorks />
        <ProductShowcase />
        <TrustSection />
        <ROICalculator onOpenTrial={(p) => openTrial(p)} />
        <ComparisonSection />
        <TestimonialsSection />
        <PricingSection onOpenTrial={(p) => openTrial(p)} />
        <FAQSection />
        <CTASection
          onOpenTrial={(p) => openTrial(p)}
          onOpenDemo={() => setDemoOpen(true)}
        />
      </main>

      <Footer
        onOpenLegal={(doc) => setLegalDoc(doc)}
        onOpenDemo={() => setDemoOpen(true)}
        onOpenTrial={(p) => openTrial(p)}
      />

      {/* Interactive Modals */}
      <TrialModal
        open={trialOpen}
        initialPlan={trialPlan}
        initialEmail={trialEmail}
        onClose={() => setTrialOpen(false)}
      />
      <DemoModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        onStartTrial={() => openTrial('pro')}
      />
      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSwitchToTrial={() => openTrial('starter')}
      />
      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
