import React, { useState, useEffect } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Wrench,
  CalendarHeart,
  PhoneMissed,
  Bot,
  CreditCard,
  Star,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ServtonLogo } from './ServtonLogo';
import { LegalDocType } from './Footer';

interface TrialModalProps {
  open: boolean;
  initialPlan?: 'starter' | 'pro';
  initialEmail?: string;
  onClose: () => void;
}

export const TrialModal: React.FC<TrialModalProps> = ({
  open,
  initialPlan = 'pro',
  initialEmail = '',
  onClose,
}) => {
  const [step, setStep] = useState(1);
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState(initialEmail);
  const [track, setTrack] = useState<'trades' | 'appointments'>('trades');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [plan, setPlan] = useState<'starter' | 'pro'>(initialPlan);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setPlan(initialPlan);
      if (initialEmail) setEmail(initialEmail);
      setStep(1);
      setSubmitted(false);
    }
  }, [open, initialPlan, initialEmail]);

  if (!open) return null;

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#042530]/85 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-3xl bg-white text-[#042530] shadow-2xl border border-[#D4E3E8] overflow-hidden">
        {/* Top bar */}
        <div className="bg-[#073B4C] text-white px-6 py-5 flex items-center justify-between">
          <div>
            <ServtonLogo variant="light" size="sm" />
            <div className="text-xs sm:text-sm text-[#D4E8EE] mt-1">
              14-Day Free Trial · No Credit Card Required
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-lg text-[#C8E0E8] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress strip */}
        {!submitted && (
          <div className="bg-[#E6EFF2] h-2 w-full">
            <div
              className="h-full bg-[#D93815] transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        )}

        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full bg-[#FFF1ED] text-[#B82D0E] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="font-display font-extrabold text-2xl text-[#042530] mb-2">
                Your Servton workspace is ready!
              </h3>
              <p className="text-base text-[#1F3B47] mb-6 leading-relaxed">
                We reserved{' '}
                <strong className="text-[#042530]">
                  {(businessName || 'your-business')
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, '-')}
                  .servton.com
                </strong>{' '}
                on the <strong className="uppercase">{plan}</strong> 14-day free trial for{' '}
                <strong className="text-[#042530]">{email || 'your account'}</strong>.
              </p>

              <div className="rounded-2xl bg-[#F4F8F9] border border-[#D4E3E8] p-4 text-left text-sm space-y-2.5 mb-6">
                <div className="font-bold text-[#042530] uppercase tracking-wider text-xs">
                  Configured Automatically:
                </div>
                <div className="flex items-center gap-2 text-[#14303B]">
                  <CheckCircle2 className="w-4 h-4 text-[#B82D0E] shrink-0" />
                  Track:{' '}
                  {track === 'trades'
                    ? 'Track A — Trades & Dispatch Kanban'
                    : 'Track B — Appointments & WhatsApp AI'}
                </div>
                <div className="flex items-center gap-2 text-[#14303B]">
                  <CheckCircle2 className="w-4 h-4 text-[#B82D0E] shrink-0" />
                  Telnyx Conditional Call Forwarding setup guide emailed
                </div>
                <div className="flex items-center gap-2 text-[#14303B]">
                  <CheckCircle2 className="w-4 h-4 text-[#B82D0E] shrink-0" />
                  Trust Profile Card + AI Dispatcher templates loaded
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-3.5 rounded-xl bg-[#073B4C] hover:bg-[#0B4F66] text-white font-bold text-base transition-colors cursor-pointer"
              >
                Return to servton.com
              </button>
            </div>
          ) : (
            <form onSubmit={handleFinish}>
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#365663] mb-1">
                Step {step} of 3
              </div>

              {step === 1 && (
                <div className="space-y-4">
                  <h3 className="font-display font-extrabold text-2xl text-[#042530] mb-3">
                    Tell us about your business
                  </h3>
                  <div>
                    <label className="block text-sm font-bold text-[#14303B] mb-1.5">
                      Business Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Mike's Plumbing or Bella Cuts Studio"
                      className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-4 py-3.5 text-base outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-[#14303B] mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="mike@mikesplumbing.com"
                      className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-4 py-3.5 text-base outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-[#14303B] mb-2">
                      Select Your Workflow Track
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setTrack('trades')}
                        className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                          track === 'trades'
                            ? 'border-[#073B4C] bg-[#073B4C] text-white'
                            : 'border-[#CBDCE2] hover:border-[#073B4C]'
                        }`}
                      >
                        <Wrench className={`w-5 h-5 mb-2 ${track === 'trades' ? 'text-[#FF9578]' : 'text-[#B82D0E]'}`} />
                        <div className="font-bold text-base">Trades &amp; Field</div>
                        <div
                          className={`text-xs mt-0.5 ${
                            track === 'trades' ? 'text-[#D4E8EE]' : 'text-[#365663]'
                          }`}
                        >
                          Plumbing, HVAC, Electrical, Auto
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setTrack('appointments')}
                        className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                          track === 'appointments'
                            ? 'border-[#073B4C] bg-[#073B4C] text-white'
                            : 'border-[#CBDCE2] hover:border-[#073B4C]'
                        }`}
                      >
                        <CalendarHeart className={`w-5 h-5 mb-2 ${track === 'appointments' ? 'text-[#FF9578]' : 'text-[#B82D0E]'}`} />
                        <div className="font-bold text-base">Appointments</div>
                        <div
                          className={`text-xs mt-0.5 ${
                            track === 'appointments' ? 'text-[#D4E8EE]' : 'text-[#365663]'
                          }`}
                        >
                          Salons, Med Spas, Clinics
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <h3 className="font-display font-extrabold text-2xl text-[#042530] mb-3">
                    Location &amp; Call Forwarding
                  </h3>
                  <div>
                    <label className="block text-sm font-bold text-[#14303B] mb-1.5">
                      City &amp; State (for Local SEO &amp; Area Code)
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Dallas, Fort Worth, Plano, Frisco, TX"
                      className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-4 py-3.5 text-base outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-[#14303B] mb-1.5">
                      Existing Business Phone (Kept via CCF — No Porting)
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(214) 555-0199"
                      className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-4 py-3.5 text-base outline-none"
                    />
                  </div>
                  <div className="rounded-xl bg-[#E8F2F5] border border-[#C7DFE6] p-4 text-sm text-[#073B4C] flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-[#B82D0E] shrink-0 mt-0.5" />
                    <span>
                      Your current mobile or office number stays untouched. Servton only steps in
                      when a call goes unanswered or busy.
                    </span>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <h3 className="font-display font-extrabold text-2xl text-[#042530] mb-3">
                    Choose your 14-day free trial tier
                  </h3>
                  <div className="space-y-3">
                    {(
                      [
                        {
                          id: 'starter',
                          name: 'Starter — $45/mo after trial',
                          desc: 'Missed-call CCF, AI Dispatcher, Kanban CRM, Trust Card, Stripe Invoices & Google Reviews.',
                        },
                        {
                          id: 'pro',
                          name: 'Pro — $105/mo after trial (Most Popular)',
                          desc: 'Everything in Starter + Google Calendar sync, WhatsApp AI Booking Bot, Deposits, Waitlist & Local SEO.',
                        },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPlan(opt.id)}
                        className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                          plan === opt.id
                            ? 'border-[#D93815] bg-[#FFF4F1] ring-2 ring-[#F24E29]/25'
                            : 'border-[#CBDCE2] hover:border-[#073B4C]'
                        }`}
                      >
                        <div className="font-bold text-base text-[#042530]">{opt.name}</div>
                        <div className="text-sm text-[#1F3B47] mt-1">{opt.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Footer buttons */}
              <div className="flex items-center justify-between gap-3 mt-7 pt-5 border-t border-slate-100">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="inline-flex items-center gap-1.5 text-base font-bold text-[#1F3B47] hover:text-[#042530] px-4 py-2.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                ) : (
                  <span className="text-sm text-[#365663]">No credit card needed</span>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (step === 1 && (!businessName.trim() || !email.trim())) return;
                      setStep((s) => s + 1);
                    }}
                    className="inline-flex items-center gap-2 bg-[#073B4C] hover:bg-[#0B4F66] text-white font-bold text-base px-6 py-3 rounded-xl transition-colors cursor-pointer"
                  >
                    Continue <ArrowRight className="w-4 h-4 text-[#FF9578]" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-[#D93815] hover:bg-[#BD2E0E] text-white font-extrabold text-base px-6 py-3 rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    Activate 14-Day Free Trial <Sparkles className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
  onStartTrial: () => void;
}

const demoTimeline = [
  {
    time: '00:00',
    title: 'Missed Ring Caught',
    subtitle: 'Customer dials from Google Maps while you are on a job',
    icon: PhoneMissed,
    color: 'text-[#FF8A6B]',
    bubbleSender: 'System · Telnyx CCF',
    bubbleText:
      'Call from (214) 555-0194 went unanswered after 4 rings. Conditional Call Forwarding triggered Servton Ghost Lead Engine.',
  },
  {
    time: '00:18',
    title: 'AI Replies + Trust Card',
    subtitle: 'Branded RCS message stops the caller from dialing your competitor',
    icon: Bot,
    color: 'text-[#8BE3FA]',
    bubbleSender: "Servton AI · Mike's Plumbing",
    bubbleText:
      "Hi! Mike's on a job right now — what plumbing issue can we help with? Attached is our license (#TX-PLB-84920), insurance & 4.9★ Google rating.",
  },
  {
    time: '01:12',
    title: 'Lead Quoted & Booked',
    subtitle: 'Customer uploads photo → Kanban card created → 1-click RCS quote approved',
    icon: Sparkles,
    color: 'text-amber-300',
    bubbleSender: 'Customer (James W.)',
    bubbleText:
      'Kitchen pipe burst under sink! Uploaded photo. Approved the $485 same-day repair quote for 2:00 PM.',
  },
  {
    time: '04:30',
    title: 'Revenue + 5★ Review',
    subtitle: 'Email invoice paid with 0% markup + Google review link delivered together',
    icon: CreditCard,
    color: 'text-emerald-300',
    bubbleSender: 'Servton Revenue Engine',
    bubbleText:
      '$485.00 settled via Stripe (0% Servton markup). James tapped the bundled Google link and left a 5-star review!',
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
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#042530]/88 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl rounded-3xl bg-[#073B4C] text-white shadow-2xl border border-white/18 overflow-hidden">
        <div className="px-6 py-5 bg-[#042530] border-b border-white/12 flex items-center justify-between">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF9578]">
              90-Second Interactive Walkthrough
            </div>
            <h3 className="font-display font-extrabold text-xl text-white">
              Watch Servton turn a missed ring into $485 + a 5★ review
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo modal"
            className="p-2 rounded-lg text-[#C8E0E8] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {/* Timeline Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6">
            {demoTimeline.map((item, idx) => (
              <button
                key={item.time}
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
                <div className="font-mono text-xs font-bold">{item.time}</div>
                <div className="text-xs sm:text-sm font-bold truncate mt-0.5">{item.title}</div>
              </button>
            ))}
          </div>

          {/* Active Stage Display */}
          <div className="rounded-2xl bg-[#042530] border border-white/15 p-6 mb-6">
            <div className="flex items-start gap-4 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-white/8 border border-white/12 flex items-center justify-center shrink-0">
                <Icon className={`w-6 h-6 ${current.color}`} />
              </div>
              <div>
                <div className="text-xs font-mono text-[#C8E0E8]">
                  Timestamp {current.time}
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
              {step === 3 && (
                <div className="mt-3.5 flex items-center gap-1 text-amber-400 text-sm font-bold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                  <span className="ml-1.5 text-white">
                    &quot;Fastest response in Dallas — fixed our leak same day!&quot;
                  </span>
                </div>
              )}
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
                Next Event →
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
                Set This Up for My Business <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onSwitchToTrial: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  open,
  onClose,
  onSwitchToTrial,
}) => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (open) setSent(false);
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#042530]/85 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl bg-white text-[#042530] shadow-2xl border border-[#D4E3E8] overflow-hidden">
        <div className="bg-[#073B4C] text-white px-6 py-5 flex items-center justify-between">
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

        <div className="p-6 sm:p-8">
          {sent ? (
            <div className="text-center py-4">
              <CheckCircle2 className="w-12 h-12 text-[#B82D0E] mx-auto mb-3" />
              <h3 className="font-display font-extrabold text-2xl mb-2">Magic sign-in link sent</h3>
              <p className="text-base text-[#1F3B47] mb-6">
                Check <strong>{email}</strong> for your secure Servton workspace login link.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-3.5 rounded-xl bg-[#073B4C] text-white font-bold text-base cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setSent(true);
              }}
              className="space-y-4"
            >
              <div>
                <h3 className="font-display font-extrabold text-2xl mb-1">Sign in to Servton</h3>
                <p className="text-sm text-[#365663]">
                  Enter your workspace email to receive a passwordless sign-in link.
                </p>
              </div>
              <div>
                <label className="block text-sm font-bold text-[#14303B] mb-1.5">
                  Work Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="owner@yourbusiness.com"
                  className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-4 py-3.5 text-base outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#D93815] hover:bg-[#BD2E0E] text-white font-extrabold text-base transition-colors cursor-pointer"
              >
                Send Secure Login Link →
              </button>
              <div className="text-center text-sm text-[#365663] pt-2">
                New to Servton?{' '}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSwitchToTrial();
                  }}
                  className="text-[#B82D0E] font-bold hover:underline cursor-pointer"
                >
                  Start your 14-day free trial
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

interface LegalModalProps {
  doc: LegalDocType | null;
  onClose: () => void;
}

const legalCopy: Record<LegalDocType, { title: string; body: string[] }> = {
  privacy: {
    title: 'Servton Privacy Policy',
    body: [
      'Servton Inc. (servton.com) protects tenant and end-customer data using strict multi-tenant Row Level Security (RLS) isolation.',
      'Call logs, RCS/SMS transcripts, WhatsApp conversations, and invoicing records belong exclusively to the respective business tenant and are never sold or shared with third-party data brokers.',
      'Payment credentials are processed directly via Stripe Connect with zero raw card data stored on Servton servers.',
    ],
  },
  terms: {
    title: 'Servton Terms of Service',
    body: [
      'Servton subscriptions are month-to-month (or annual when explicitly selected) with a 14-day free trial and zero long-term lock-in contracts.',
      'Tenants are responsible for the accuracy of self-attested business license, insurance, and credential fields displayed on their Servton Trust Profile Card ("As stated by the business owner").',
      'Standard payment processing fees from Stripe or PayPal apply directly without Servton platform markups.',
    ],
  },
  messaging: {
    title: 'A2P 10DLC, RCS & WhatsApp Messaging Policy',
    body: [
      'Servton enforces strict US A2P 10DLC, TCPA, and Meta WhatsApp Business compliance across every messaging rail.',
      'Missed-call text-back replies respond solely to inbound callers who initiated contact with the business. Every automated message supports instant STOP opt-out handling.',
      'WhatsApp messaging operates strictly as pull-only (customer-initiated conversations and approved 24-hour utility templates).',
    ],
  },
};

export const LegalModal: React.FC<LegalModalProps> = ({ doc, onClose }) => {
  if (!doc) return null;
  const content = legalCopy[doc];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#042530]/85 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-3xl bg-white text-[#042530] shadow-2xl border border-[#D4E3E8] overflow-hidden">
        <div className="px-6 py-5 bg-[#073B4C] text-white flex items-center justify-between">
          <h3 className="font-display font-bold text-xl">{content.title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal modal"
            className="p-2 rounded-lg text-[#C8E0E8] hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-4 text-base text-[#1F3B47] leading-relaxed">
          {content.body.map((para) => (
            <p key={para}>{para}</p>
          ))}
          <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-sm text-[#365663]">
            <span>Contact: legal@servton.com</span>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg bg-[#073B4C] text-white font-bold cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
