import { useState, useEffect } from 'react';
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
import { captureInitialAttribution } from './utils/telemetry';

export default function App() {
  const [trialOpen, setTrialOpen] = useState(false);
  const [trialPlan, setTrialPlan] = useState<'starter' | 'pro'>('pro');
  const [trialEmail, setTrialEmail] = useState('');
  const [trialTriggerSource, setTrialTriggerSource] = useState('cta_button');
  const [demoOpen, setDemoOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);

  useEffect(() => {
    captureInitialAttribution();
  }, []);

  const openTrial = (
    plan: 'starter' | 'pro' = 'pro',
    email = '',
    source = 'cta_button'
  ) => {
    setTrialPlan(plan);
    setTrialEmail(email);
    setTrialTriggerSource(source);
    setTrialOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#042530] flex flex-col">
      <Navbar
        onOpenTrial={(p) => openTrial(p, '', 'navbar_cta')}
        onOpenDemo={() => setDemoOpen(true)}
        onOpenLogin={() => setLoginOpen(true)}
      />

      <main className="flex-1">
        <LiveTicker />
        <HeroSection
          onOpenTrial={(p, email) => openTrial(p, email, 'hero_email_bar')}
          onOpenDemo={() => setDemoOpen(true)}
        />
        <IndustryTracks onOpenTrial={(p) => openTrial(p, '', 'industry_track')} />
        <ProblemSection />
        <HowItWorks />
        <ProductShowcase />
        <TrustSection />
        <ROICalculator onOpenTrial={(p) => openTrial(p, '', 'roi_calculator')} />
        <ComparisonSection />
        <TestimonialsSection />
        <PricingSection onOpenTrial={(p) => openTrial(p, '', `pricing_${p || 'pro'}`)} />
        <FAQSection />
        <CTASection
          onOpenTrial={(p) => openTrial(p, '', 'bottom_cta')}
          onOpenDemo={() => setDemoOpen(true)}
        />
      </main>

      <Footer
        onOpenLegal={(doc) => setLegalDoc(doc)}
        onOpenDemo={() => setDemoOpen(true)}
        onOpenTrial={(p) => openTrial(p, '', 'footer_cta')}
      />

      {/* Interactive Modals */}
      <TrialModal
        open={trialOpen}
        initialPlan={trialPlan}
        initialEmail={trialEmail}
        triggerSource={trialTriggerSource}
        onClose={() => setTrialOpen(false)}
        onSwitchToLogin={() => setLoginOpen(true)}
      />
      <DemoModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        onStartTrial={() => openTrial('pro', '', 'interactive_demo')}
      />
      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSwitchToTrial={() => openTrial('starter', '', 'login_modal_switch')}
      />
      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
