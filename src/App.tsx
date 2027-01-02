import { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IndustryTracks } from './components/IndustryTracks';
import { ProblemSection } from './components/ProblemSection';
import { HowItWorks } from './components/HowItWorks';
import { ProductShowcase } from './components/ProductShowcase';
import { TrustSection } from './components/TrustSection';
import { ROICalculator } from './components/ROICalculator';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingSection } from './components/PricingSection';
import { FAQSection } from './components/FAQSection';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import { SignupPage } from './components/SignupPage';
import { DemoModal, LoginModal } from './components/InteractiveModals';
import { captureInitialAttribution } from './utils/telemetry';

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath = '/' }: AppProps) {
  const [pathname, setPathname] = useState(initialPath);
  const [demoOpen, setDemoOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [magicCallbackToken, setMagicCallbackToken] = useState<string | null>(null);
  const [magicCallbackType, setMagicCallbackType] = useState<'magiclink' | 'recovery' | null>(null);
  const [authCallbackError, setAuthCallbackError] = useState<string | null>(null);

  useEffect(() => {
    captureInitialAttribution();

    if (typeof window === 'undefined') return;

    const currentPath = window.location.pathname;
    if (currentPath !== pathname) {
      setPathname(currentPath);
    }

    const onPopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);

    const hashStr = window.location.hash.replace(/^#/, '');
    const hashParams = new URLSearchParams(hashStr);
    const queryParams = new URLSearchParams(window.location.search);

    const errDesc =
      hashParams.get('error_description') ||
      queryParams.get('error_description') ||
      hashParams.get('error') ||
      queryParams.get('error');

    const token = hashParams.get('access_token') || queryParams.get('access_token');
    const type = hashParams.get('type') || queryParams.get('type');
    const isResetPath = currentPath.includes('/auth-reset');
    const isCallbackPath = currentPath.includes('/auth-callback');

    if (errDesc) {
      setAuthCallbackError(errDesc.replace(/\+/g, ' '));
      setLoginOpen(true);
      window.history.replaceState(null, '', '/');
      setPathname('/');
    } else if (token) {
      setMagicCallbackToken(token);
      setMagicCallbackType(type === 'recovery' || isResetPath ? 'recovery' : 'magiclink');
      setAuthCallbackError(null);
      setLoginOpen(true);
      window.history.replaceState(null, '', '/');
      setPathname('/');
    } else if (isResetPath || isCallbackPath) {
      setAuthCallbackError(
        'This email link has expired or was already opened. Please request a fresh link below.'
      );
      setLoginOpen(true);
      window.history.replaceState(null, '', '/');
      setPathname('/');
    }

    return () => {
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  const goToSignup = (plan?: 'starter' | 'pro', email?: string) => {
    if (typeof window !== 'undefined') {
      try {
        if (email && email.trim()) {
          window.sessionStorage.setItem('servton_prefill_email', email.trim());
        }
        if (plan) {
          window.sessionStorage.setItem('servton_prefill_plan', plan);
        }
      } catch {
        // Ignore storage restrictions
      }
      window.location.assign('/signup');
    }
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

  const isSignupRoute = pathname === '/signup' || pathname === '/signup/';

  return (
    <div className="min-h-screen bg-white text-[#042530] flex flex-col">
      <Navbar
        onOpenTrial={(p) => goToSignup(p)}
        onOpenDemo={() => setDemoOpen(true)}
        onOpenLogin={() => openLogin()}
      />

      <main className="flex-1">
        {isSignupRoute ? (
          <SignupPage onOpenLogin={(email) => openLogin(email)} />
        ) : (
          <>
            <HeroSection
              onOpenTrial={(p, email) => goToSignup(p, email)}
              onOpenDemo={() => setDemoOpen(true)}
              onOpenLogin={(email) => openLogin(email)}
            />
            <IndustryTracks onOpenTrial={(p) => goToSignup(p)} />
            <ProblemSection />
            <HowItWorks />
            <ProductShowcase />
            <TrustSection />
            <ROICalculator onOpenTrial={(p) => goToSignup(p)} />
            <TestimonialsSection onOpenTrial={(p) => goToSignup(p)} />
            <PricingSection
              onOpenTrial={(p) => goToSignup(p)}
              onOpenLogin={() => openLogin()}
            />
            <FAQSection />
            <CTASection
              onOpenTrial={(p) => goToSignup(p)}
              onOpenDemo={() => setDemoOpen(true)}
              onOpenLogin={() => openLogin()}
            />
          </>
        )}
      </main>

      <Footer
        onOpenDemo={() => setDemoOpen(true)}
        onOpenTrial={(p) => goToSignup(p)}
        onOpenLogin={() => openLogin()}
      />

      {/* Interactive Modals */}
      <DemoModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        onStartTrial={() => goToSignup('starter')}
      />
      <LoginModal
        open={loginOpen}
        initialEmail={loginEmail}
        magicCallbackToken={magicCallbackToken}
        magicCallbackType={magicCallbackType}
        initialError={authCallbackError}
        onClearMagicCallback={clearMagicCallback}
        onClose={() => setLoginOpen(false)}
        onSwitchToTrial={(email) => goToSignup('starter', email)}
      />
    </div>
  );
}
