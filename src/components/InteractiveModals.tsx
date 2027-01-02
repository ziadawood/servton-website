import React, { useState, useEffect } from 'react';
import {
  X,
  ArrowRight,
  CheckCircle2,
  PhoneMissed,
  Headphones,
  CreditCard,
  FileText,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { ServtonLogo } from './ServtonLogo';

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
  onStartTrial: () => void;
}

const demoTimeline = [
  {
    stepLabel: 'Step 1',
    title: 'You miss a call',
    subtitle: 'Your phone rings as normal while you are on a job',
    icon: PhoneMissed,
    color: 'text-[#FF8A6B]',
    bubbleSender: 'Call forwarding (Example)',
    bubbleText:
      'You cannot pick up right now, so the call forwards to your Servton number. You keep your existing business number.',
  },
  {
    stepLabel: 'Step 2',
    title: 'The AI Dispatcher answers',
    subtitle: 'Takes details and asks permission before sending any text',
    icon: Headphones,
    color: 'text-[#8BE3FA]',
    bubbleSender: 'AI Dispatcher (on the call · Example)',
    bubbleText:
      "Hi, you've reached Mike's Plumbing. I'm the AI dispatcher, and this call may be recorded. What's going on? ... Can Mike's Plumbing send you text updates about this request, including a link to review your details? Message frequency varies, and message and data rates may apply. Reply STOP to opt out or HELP for help. We don't share your number for marketing. Is that okay?",
  },
  {
    stepLabel: 'Step 3',
    title: 'Lead lands on your board',
    subtitle: 'Caller says yes, adds a photo, and you review a draft quote',
    icon: FileText,
    color: 'text-amber-300',
    bubbleSender: 'Lead board (Example)',
    bubbleText:
      'Urgent. Pipe leak, kitchen. Text agreed. Alert sent to Mike. You check a draft quote built from your own price list and decide the price and time.',
  },
  {
    stepLabel: 'Step 4',
    title: 'Get paid and ask for a review',
    subtitle: 'Stripe payment with no Servton markup + review link by email',
    icon: CreditCard,
    color: 'text-emerald-300',
    bubbleSender: 'Payment & email (Example)',
    bubbleText:
      "Customer pays through Stripe into your own Stripe account (standard 2.9% + $0.30 card fee, no Servton markup). After the job, every customer gets an email with your Google review link.",
  },
];

export const DemoModal: React.FC<DemoModalProps> = ({
  open,
  onClose,
  onStartTrial,
}) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (open) setStep(0);
  }, [open]);

  if (!open) return null;

  const current = demoTimeline[step];
  const Icon = current.icon;

  return (
    <div className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-3 sm:p-4 bg-[#042530]/88 backdrop-blur-sm overflow-y-auto overscroll-contain">
      <div className="relative w-full max-w-2xl rounded-3xl bg-[#073B4C] text-white shadow-2xl border border-white/18 overflow-hidden my-auto max-h-[92dvh] flex flex-col">
        <div className="px-5 sm:px-6 py-4 sm:py-5 bg-[#042530] border-b border-white/12 flex items-center justify-between shrink-0">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF9578]">
              Example Walkthrough
            </div>
            <h3 className="font-display font-extrabold text-xl text-white">
              From missed call to paid job (Example)
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close example modal"
            className="p-2 rounded-lg text-[#C8E0E8] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-8 overflow-y-auto overscroll-contain">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6">
            {demoTimeline.map((item, idx) => (
              <button
                key={item.stepLabel}
                type="button"
                onClick={() => setStep(idx)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  step === idx
                    ? 'bg-[#D93815] text-white border-[#D93815]'
                    : idx < step
                    ? 'bg-white/15 text-white border-white/25'
                    : 'bg-[#042530]/60 text-[#C8E0E8] border-white/12 hover:bg-white/10'
                }`}
              >
                <div className="font-mono text-xs font-bold">{item.stepLabel}</div>
                <div className="text-xs sm:text-sm font-bold truncate mt-0.5">{item.title}</div>
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-[#042530] border border-white/15 p-6 mb-6">
            <div className="flex items-start gap-4 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-white/8 border border-white/12 flex items-center justify-center shrink-0">
                <Icon className={`w-6 h-6 ${current.color}`} />
              </div>
              <div>
                <div className="text-xs font-mono text-[#C8E0E8] uppercase">
                  {current.stepLabel} · Example
                </div>
                <h4 className="font-display font-extrabold text-2xl text-white">
                  {current.title}
                </h4>
                <p className="text-sm sm:text-base text-[#D4E8EE]">{current.subtitle}</p>
              </div>
            </div>

            <div className="rounded-xl bg-[#073B4C]/90 border border-white/12 p-4 sm:p-5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#FFA891] font-bold mb-1.5">
                {current.bubbleSender}
              </div>
              <p className="text-base text-white leading-relaxed">{current.bubbleText}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep((s) => (s > 0 ? s - 1 : 0))}
              disabled={step === 0}
              className="px-5 py-3 rounded-xl bg-white/12 hover:bg-white/18 disabled:opacity-30 text-sm sm:text-base font-bold transition-colors cursor-pointer"
            >
              ← Previous
            </button>

            {step < demoTimeline.length - 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#D93815] hover:bg-[#BD2E0E] text-white font-extrabold text-sm sm:text-base transition-colors cursor-pointer"
              >
                Next step →
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartTrial();
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#D93815] hover:bg-[#BD2E0E] text-white font-extrabold text-sm sm:text-base transition-colors cursor-pointer"
              >
                Start free trial <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface LoggedInSession {
  id: string;
  workspaceSlug: string;
  ownerFullName: string;
  workEmail: string;
  businessName: string;
  industry: string;
  serviceCity: string;
  serviceState: string;
  isDfwLaunchMarket: boolean;
  selectedPlan: string;
  daysRemaining: number;
  loginGeo?: {
    city: string | null;
    region: string | null;
    country: string | null;
  };
}

interface LoginModalProps {
  open: boolean;
  initialEmail?: string;
  magicCallbackToken?: string | null;
  magicCallbackType?: 'magiclink' | 'recovery' | null;
  initialError?: string | null;
  onClearMagicCallback?: () => void;
  onClose: () => void;
  onSwitchToTrial: (prefillEmail?: string) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  open,
  initialEmail = '',
  magicCallbackToken = null,
  magicCallbackType = null,
  initialError = null,
  onClearMagicCallback,
  onClose,
  onSwitchToTrial,
}) => {
  const [mode, setMode] = useState<'password' | 'magic_link' | 'reset_password'>('password');
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const [session, setSession] = useState<LoggedInSession | null>(null);

  useEffect(() => {
    if (open) {
      if (initialEmail) setEmail(initialEmail);
      setErrorMsg(initialError || null);
      setStatusBanner(null);
      setSession(null);
      setPassword('');
      setNewPassword('');
      if (!magicCallbackToken) {
        setMode(initialError ? 'reset_password' : 'password');
      }
    }
  }, [open, initialEmail, magicCallbackToken, initialError]);

  useEffect(() => {
    if (!open || !magicCallbackToken || magicCallbackType === 'recovery') return;
    let active = true;
    setLoading(true);
    setErrorMsg(null);
    fetch('/api/auth-callback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accessToken: magicCallbackToken }),
    })
      .then(async (res) => {
        const data = await res.json();
        if (!active) return;
        if (!res.ok) {
          setErrorMsg(data?.error || 'Sign-in link expired. Please request a fresh link.');
        } else if (data.session) {
          setSession(data.session as LoggedInSession);
          onClearMagicCallback?.();
        }
      })
      .catch(() => {
        if (active) setErrorMsg('Unable to verify sign-in link.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [open, magicCallbackToken, magicCallbackType, onClearMagicCallback]);

  if (!open) return null;

  const handleCompleteRecovery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!magicCallbackToken) return;
    setErrorMsg(null);
    setLoading(true);
    try {
      const res = await fetch('/api/auth-callback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accessToken: magicCallbackToken,
          newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || 'Could not update password.');
        return;
      }
      if (data.session) {
        setSession(data.session as LoggedInSession);
        onClearMagicCallback?.();
      }
    } catch {
      setErrorMsg('Network error updating password.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setStatusBanner(null);
    setLoading(true);
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password: mode === 'password' ? password : undefined,
          mode,
          redirectTo:
            typeof window !== 'undefined' ? window.location.origin : 'https://www.servton.com',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || 'Sign-in failed. Please verify your details.');
        return;
      }
      if (data.status === 'magic_link_sent' || data.status === 'reset_email_sent') {
        setStatusBanner(data.message);
      } else if (data.session) {
        setSession(data.session as LoggedInSession);
      }
    } catch {
      setErrorMsg('Network error reaching Servton login server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-3 sm:p-4 bg-[#042530]/85 backdrop-blur-sm overflow-y-auto overscroll-contain">
      <div className="w-full max-w-md rounded-3xl bg-white text-[#042530] shadow-2xl border border-[#D4E3E8] overflow-hidden my-auto max-h-[92dvh] flex flex-col">
        <div className="bg-[#073B4C] text-white px-6 py-5 flex items-center justify-between shrink-0">
          <ServtonLogo variant="light" size="sm" showDomain />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close login modal"
            className="p-2 rounded-lg text-[#C8E0E8] hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-8 overflow-y-auto overscroll-contain">
          {session ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#073B4C] text-white font-display font-extrabold text-lg flex items-center justify-center">
                  {session.businessName.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="font-display font-extrabold text-xl text-[#042530]">
                    {session.businessName}
                  </div>
                  <div className="text-xs font-mono text-[#365663]">
                    {session.workspaceSlug}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#04232E] text-white p-4 flex items-center justify-between">
                <div>
                  <div className="text-xs text-[#C8E0E8]">14-Day Free Trial Status</div>
                  <div className="font-display font-extrabold text-lg text-[#FF8A6B]">
                    {session.daysRemaining} Days Remaining · {session.selectedPlan.toUpperCase()}
                  </div>
                </div>
                <span className="text-xs font-bold bg-[#047857] text-white px-2.5 py-1 rounded-full">
                  ACTIVE
                </span>
              </div>

              <div className="rounded-xl bg-[#F4F8F9] border border-[#D4E3E8] p-4 text-sm space-y-1.5 text-[#14303B]">
                <div>
                  <strong>Owner:</strong> {session.ownerFullName} ({session.workEmail})
                </div>
                <div>
                  <strong>Trade &amp; Area:</strong> {session.industry} · {session.serviceCity},{' '}
                  {session.serviceState}
                </div>
                {session.loginGeo?.city && (
                  <div className="text-xs text-[#365663] pt-1">
                    Signed in from {session.loginGeo.city}
                    {session.loginGeo.region ? `, ${session.loginGeo.region}` : ''}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-3.5 rounded-xl bg-[#073B4C] hover:bg-[#0B4F66] text-white font-bold text-base cursor-pointer"
              >
                Close
              </button>
            </div>
          ) : magicCallbackToken && magicCallbackType === 'recovery' ? (
            <form onSubmit={handleCompleteRecovery} className="space-y-4">
              <div>
                <h3 className="font-display font-extrabold text-2xl mb-1">Set a new password</h3>
                <p className="text-sm text-[#365663]">
                  Choose a new password (min. 8 characters) for your Servton account.
                </p>
              </div>
              {errorMsg && (
                <div className="rounded-xl bg-[#FFF1ED] border border-[#D93815] p-3 text-sm text-[#B82D0E] font-semibold flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}
              <div>
                <label className="block text-sm font-bold text-[#14303B] mb-1.5">
                  New Password *
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Min. 8 characters"
                    className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-4 py-3 pr-11 text-base outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#365663] hover:text-[#042530] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-[#D93815] hover:bg-[#BD2E0E] disabled:opacity-60 text-white font-extrabold text-base cursor-pointer"
              >
                {loading ? 'Updating Password...' : 'Save New Password & Sign In →'}
              </button>
            </form>
          ) : statusBanner ? (
            <div className="text-center py-4">
              <CheckCircle2 className="w-12 h-12 text-[#047857] mx-auto mb-3" />
              <h3 className="font-display font-extrabold text-2xl mb-2">Check your email</h3>
              <p className="text-base text-[#1F3B47] mb-6 leading-relaxed">{statusBanner}</p>
              <button
                type="button"
                onClick={() => {
                  setStatusBanner(null);
                  setMode('password');
                }}
                className="w-full py-3.5 rounded-xl bg-[#073B4C] text-white font-bold text-base cursor-pointer"
              >
                Back to Sign In
              </button>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <h3 className="font-display font-extrabold text-2xl mb-1">Sign in to Servton</h3>
                <p className="text-sm text-[#365663]">Access your 14-day free trial account.</p>
              </div>

              <div className="grid grid-cols-3 p-1 rounded-xl bg-[#EBF2F4] gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setMode('password');
                    setErrorMsg(null);
                  }}
                  className={`py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    mode === 'password'
                      ? 'bg-[#073B4C] text-white shadow-xs'
                      : 'text-[#1F3B47]'
                  }`}
                >
                  Password
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('magic_link');
                    setErrorMsg(null);
                  }}
                  className={`py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    mode === 'magic_link'
                      ? 'bg-[#073B4C] text-white shadow-xs'
                      : 'text-[#1F3B47]'
                  }`}
                >
                  Magic Link
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('reset_password');
                    setErrorMsg(null);
                  }}
                  className={`py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    mode === 'reset_password'
                      ? 'bg-[#073B4C] text-white shadow-xs'
                      : 'text-[#1F3B47]'
                  }`}
                >
                  Reset
                </button>
              </div>

              {errorMsg && (
                <div className="rounded-xl bg-[#FFF1ED] border border-[#D93815] p-3 text-sm text-[#B82D0E] font-semibold space-y-2">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                  {mode === 'password' && (
                    <div className="flex gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setMode('magic_link');
                          setErrorMsg(null);
                        }}
                        className="flex-1 py-1.5 px-2.5 rounded-lg bg-[#073B4C] text-white text-xs font-bold cursor-pointer"
                      >
                        Email Magic Link
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMode('reset_password');
                          setErrorMsg(null);
                        }}
                        className="flex-1 py-1.5 px-2.5 rounded-lg border border-[#073B4C] text-[#073B4C] text-xs font-bold cursor-pointer"
                      >
                        Reset Password
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div>
                <label className="block text-sm font-bold text-[#14303B] mb-1.5">
                  Work Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@yourbusiness.com"
                  className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-4 py-3 text-base outline-none"
                />
              </div>

              {mode === 'password' && (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-sm font-bold text-[#14303B]">Password</label>
                    <button
                      type="button"
                      onClick={() => {
                        setMode('reset_password');
                        setErrorMsg(null);
                      }}
                      className="text-xs font-bold text-[#B82D0E] hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-4 py-3 pr-11 text-base outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label="Toggle password visibility"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#365663] hover:text-[#042530] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-[#D93815] hover:bg-[#BD2E0E] disabled:opacity-60 text-white font-extrabold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Working...
                  </>
                ) : mode === 'password' ? (
                  'Sign In →'
                ) : mode === 'magic_link' ? (
                  'Send Magic Login Link →'
                ) : (
                  'Send Password Reset Email →'
                )}
              </button>

              <div className="text-center text-sm text-[#365663] pt-2">
                New to Servton?{' '}
                <button
                  type="button"
                  onClick={() => {
                    const prefill = email.trim().toLowerCase();
                    onClose();
                    onSwitchToTrial(prefill || undefined);
                  }}
                  className="text-[#B82D0E] font-bold hover:underline cursor-pointer"
                >
                  Start free trial (14 days, no card needed)
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
