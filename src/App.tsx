import { useState, useEffect, useCallback } from 'react';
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
  const [loginEmail, setLoginEmail] = useState('');
  const [magicCallbackToken, setMagicCallbackToken] = useState<string | null>(null);
  const [magicCallbackType, setMagicCallbackType] = useState<'magiclink' | 'recovery' | null>(null);
  const [authCallbackError, setAuthCallbackError] = useState<string | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);

  useEffect(() => {
    captureInitialAttribution();

    if (typeof window === 'undefined') return;

    const hashStr = window.location.hash.replace(/^#/, '');
    const hashParams = new URLSearchParams(hashStr);
    const queryParams = new URLSearchParams(window.location.search);
    const pathname = window.location.pathname;

    const errDesc =
      hashParams.get('error_description') ||
      queryParams.get('error_description') ||
      hashParams.get('error') ||
      queryParams.get('error');

    const token = hashParams.get('access_token') || queryParams.get('access_token');
    const type = hashParams.get('type') || queryParams.get('type');
    const isResetPath = pathname.includes('/auth-reset');
    const isCallbackPath = pathname.includes('/auth-callback');

    if (errDesc) {
      setAuthCallbackError(errDesc.replace(/\+/g, ' '));
      setLoginOpen(true);
      window.history.replaceState(null, '', '/');
    } else if (token) {
      setMagicCallbackToken(token);
      setMagicCallbackType(type === 'recovery' || isResetPath ? 'recovery' : 'magiclink');
      setAuthCallbackError(null);
      setLoginOpen(true);
      window.history.replaceState(null, '', '/');
    } else if (isResetPath || isCallbackPath) {
      setAuthCallbackError(
        'This email link has expired or was already opened. Please request a fresh link below.'
      );
      setLoginOpen(true);
      window.history.replaceState(null, '', '/');
    }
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

  const openLogin = (prefillEmail = '') => {
    if (prefillEmail) setLoginEmail(prefillEmail);
    setLoginOpen(true);
  };

  const clearMagicCallback = useCallback(() => {
    setMagicCallbackToken(null);
    setMagicCallbackType(null);
    setAuthCallbackError(null);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#042530] flex flex-col">
      <Navbar
        onOpenTrial={(p) => openTrial(p, '', 'navbar_cta')}
        onOpenDemo={() => setDemoOpen(true)}
        onOpenLogin={() => openLogin()}
      />

      <main className="flex-1">
        <LiveTicker />
        <HeroSection
          onOpenTrial={(p, email) => openTrial(p, email, 'hero_email_bar')}
          onOpenDemo={() => setDemoOpen(true)}
          onOpenLogin={(email) => openLogin(email)}
        />
        <IndustryTracks onOpenTrial={(p) => openTrial(p, '', 'industry_track')} />
        <ProblemSection />
        <HowItWorks />
        <ProductShowcase />
        <TrustSection />
        <ROICalculator onOpenTrial={(p) => openTrial(p, '', 'roi_calculator')} />
        <ComparisonSection />
        <TestimonialsSection />
        <PricingSection
          onOpenTrial={(p) => openTrial(p, '', `pricing_${p || 'pro'}`)}
          onOpenLogin={() => openLogin()}
        />
        <FAQSection />
        <CTASection
          onOpenTrial={(p) => openTrial(p, '', 'bottom_cta')}
          onOpenDemo={() => setDemoOpen(true)}
          onOpenLogin={() => openLogin()}
        />
      </main>

      <Footer
        onOpenLegal={(doc) => setLegalDoc(doc)}
        onOpenDemo={() => setDemoOpen(true)}
        onOpenTrial={(p) => openTrial(p, '', 'footer_cta')}
        onOpenLogin={() => openLogin()}
      />

      {/* Interactive Modals */}
      <TrialModal
        open={trialOpen}
        initialPlan={trialPlan}
        initialEmail={trialEmail}
        triggerSource={trialTriggerSource}
        onClose={() => setTrialOpen(false)}
        onSwitchToLogin={(email) => openLogin(email)}
      />
      <DemoModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        onStartTrial={() => openTrial('pro', '', 'interactive_demo')}
      />
      <LoginModal
        open={loginOpen}
        initialEmail={loginEmail}
        magicCallbackToken={magicCallbackToken}
        magicCallbackType={magicCallbackType}
        initialError={authCallbackError}
        onClearMagicCallback={clearMagicCallback}
        onClose={() => setLoginOpen(false)}
        onSwitchToTrial={(email) => openTrial('starter', email || '', 'login_modal_switch')}
      />
      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
