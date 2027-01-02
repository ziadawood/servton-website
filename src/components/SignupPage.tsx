import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Wrench,
  Calendar,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { fetchGeoContext, getMarketingTelemetry } from '../utils/telemetry';

const TRADE_INDUSTRIES = [
  'Plumbing',
  'HVAC',
  'Electrical',
  'Roofing',
  'Auto Repair',
  'Construction & General Contracting',
  'Landscaping',
  'Cleaning',
  'Other',
];

const APPOINTMENT_INDUSTRIES = [
  'Hair Salons & Barbers',
  'Pet Grooming',
  'Foundation Problems',
  'Free Roofing Evaluation',
  'Free Window Inspections',
  'Other',
];

interface TrialResult {
  id: string;
  workspace_slug: string;
  owner_full_name: string;
  work_email: string;
  business_name: string;
  business_track: 'trades' | 'appointments';
  industry: string;
  service_city: string;
  service_state: string;
  is_dfw_launch_market: boolean;
  selected_plan: 'starter' | 'pro';
  trial_ends_at: string;
  daysRemaining: number;
}

interface SignupPageProps {
  onOpenLogin: (prefillEmail?: string) => void;
}

export const SignupPage: React.FC<SignupPageProps> = ({ onOpenLogin }) => {
  const [ownerFullName, setOwnerFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [track, setTrack] = useState<'trades' | 'appointments'>('trades');
  const [industry, setIndustry] = useState('Plumbing');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [stateCode, setStateCode] = useState('TX');
  const [zip, setZip] = useState('');
  const [plan, setPlan] = useState<'starter' | 'pro'>('starter');

  // Both consent boxes MUST start unticked; form must submit cleanly with both empty
  const [accountTextAlerts, setAccountTextAlerts] = useState(false);
  const [marketingEmailConsent, setMarketingEmailConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [trialResult, setTrialResult] = useState<TrialResult | null>(null);

  useEffect(() => {
    try {
      const savedEmail = window.sessionStorage.getItem('servton_prefill_email');
      if (savedEmail) {
        setEmail(savedEmail);
        window.sessionStorage.removeItem('servton_prefill_email');
      }
      const savedPlan = window.sessionStorage.getItem('servton_prefill_plan');
      if (savedPlan === 'starter' || savedPlan === 'pro') {
        setPlan(savedPlan);
        window.sessionStorage.removeItem('servton_prefill_plan');
      }
    } catch {
      // Ignore storage restrictions
    }

    fetchGeoContext().then((geo) => {
      if (!geo) return;
      if (geo.city) setCity((prev) => prev || geo.city || '');
      if (geo.region) setStateCode((prev) => prev || geo.region || 'TX');
      if (geo.postalCode) setZip((prev) => prev || geo.postalCode || '');
    });
  }, []);

  const handleTrackChange = (nextTrack: 'trades' | 'appointments') => {
    setTrack(nextTrack);
    setIndustry(nextTrack === 'trades' ? 'Plumbing' : 'Hair Salons & Barbers');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setErrorCode(null);

    if (ownerFullName.trim().length < 2) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (businessName.trim().length < 2) {
      setErrorMsg('Please enter your business name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid work email.');
      return;
    }
    if (password.length < 8) {
      setErrorMsg('Please create a password with at least 8 characters.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setErrorMsg('Please enter a valid 10-digit US phone number.');
      return;
    }
    if (!city.trim()) {
      setErrorMsg('Please enter your primary city.');
      return;
    }

    setSubmitting(true);
    try {
      const marketing = getMarketingTelemetry('signup_page');
      const res = await fetch('/api/trial-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ownerFullName: ownerFullName.trim(),
          businessName: businessName.trim(),
          workEmail: email.trim().toLowerCase(),
          password,
          businessTrack: track,
          industry,
          phone: phone.trim(),
          serviceCity: city.trim(),
          serviceState: stateCode.trim() || 'TX',
          serviceZip: zip.trim() || undefined,
          selectedPlan: plan,
          pageUrl:
            typeof window !== 'undefined'
              ? window.location.href
              : 'https://www.servton.com/signup',
          consents: {
            termsAndPrivacy: true,
            tcpaSmsOptIn: accountTextAlerts,
            marketingEmailOptIn: marketingEmailConsent,
          },
          marketing,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || 'Could not start your trial. Please check your details.');
        setErrorCode(data?.code || null);
        setSubmitting(false);
        return;
      }

      setTrialResult(data.trial as TrialResult);
    } catch {
      setErrorMsg('Network error reaching Servton servers. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const industryOptions = track === 'trades' ? TRADE_INDUSTRIES : APPOINTMENT_INDUSTRIES;

  return (
    <section className="pt-28 pb-20 lg:pt-32 lg:pb-24 bg-[#F4F8F9] min-h-[82vh]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#073B4C] bg-[#E8F2F5] border border-[#C7DFE6] px-4 py-1.5 rounded-full mb-3">
            14-day free trial · No card needed
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#042530] tracking-tight mb-2.5">
            Start your 14-day free trial
          </h1>
          <p className="text-base sm:text-lg text-[#1F3B47] leading-relaxed">
            Try Starter ($45 a month) or Pro ($119 a month) free for 14 days. No credit card
            required.
          </p>
        </div>

        <div className="rounded-3xl bg-white text-[#042530] border border-[#D4E3E8] shadow-xl shadow-[#073B4C]/10 p-6 sm:p-9">
          {trialResult ? (
            <div className="text-center py-2">
              <div className="w-16 h-16 rounded-full bg-[#FFF1ED] text-[#B82D0E] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider bg-[#047857] text-white px-3.5 py-1 rounded-full mb-3">
                14-day free trial active · No card on file
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#042530] mb-2">
                Welcome to Servton, {trialResult.owner_full_name.split(' ')[0]}!
              </h2>
              <p className="text-base text-[#1F3B47] mb-6 leading-relaxed">
                Your trial account for{' '}
                <strong className="text-[#042530]">{trialResult.business_name}</strong> is active
                through{' '}
                <strong className="text-[#042530]">
                  {new Date(trialResult.trial_ends_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </strong>
                .
              </p>

              <div className="rounded-2xl bg-[#F4F8F9] border border-[#D4E3E8] p-5 text-left text-[15px] space-y-2.5 mb-6">
                <div className="font-extrabold text-[#042530] uppercase tracking-wider text-xs">
                  Account summary
                </div>
                <div className="flex items-center gap-2 text-[#14303B]">
                  <CheckCircle2 className="w-4 h-4 text-[#B82D0E] shrink-0" />
                  Trade: <strong>{trialResult.industry}</strong> ({trialResult.service_city},{' '}
                  {trialResult.service_state})
                </div>
                {trialResult.is_dfw_launch_market && (
                  <div className="flex items-center gap-2 text-[#047857] font-bold">
                    <Sparkles className="w-4 h-4 shrink-0" />
                    Dallas–Fort Worth launch area
                  </div>
                )}
                <div className="flex items-center gap-2 text-[#14303B]">
                  <CheckCircle2 className="w-4 h-4 text-[#B82D0E] shrink-0" />
                  Plan: <strong className="uppercase">{trialResult.selected_plan}</strong> (
                  {trialResult.daysRemaining} days free · cancel any time)
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => onOpenLogin(trialResult.work_email)}
                  className="flex-1 py-3.5 px-5 rounded-xl bg-[#D93815] hover:bg-[#BD2E0E] text-white font-extrabold text-base transition-colors cursor-pointer"
                >
                  Sign in to account →
                </button>
                <a
                  href="/"
                  className="flex-1 py-3.5 px-5 rounded-xl bg-[#073B4C] hover:bg-[#0B4F66] text-white font-bold text-base text-center transition-colors"
                >
                  Back to home
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl bg-[#FFF1ED] border border-[#D93815] p-4 text-[15px] text-[#B82D0E] font-semibold space-y-2.5"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                  {errorCode === 'EMAIL_ALREADY_EXISTS' && (
                    <button
                      type="button"
                      onClick={() => onOpenLogin(email.trim().toLowerCase())}
                      className="w-full py-2.5 px-4 rounded-lg bg-[#073B4C] hover:bg-[#0B4F66] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      Sign in with {email.trim()} →
                    </button>
                  )}
                </div>
              )}

              {/* 1. Your name */}
              <div>
                <label
                  htmlFor="signup-name"
                  className="block text-[15px] font-bold text-[#042530] mb-1.5"
                >
                  Your name *
                </label>
                <input
                  id="signup-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={ownerFullName}
                  onChange={(e) => setOwnerFullName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-4 py-3 text-base text-[#042530] outline-none"
                />
              </div>

              {/* 2. Business name */}
              <div>
                <label
                  htmlFor="signup-business"
                  className="block text-[15px] font-bold text-[#042530] mb-1.5"
                >
                  Business name *
                </label>
                <input
                  id="signup-business"
                  name="organization"
                  type="text"
                  required
                  autoComplete="organization"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Your business name"
                  className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-4 py-3 text-base text-[#042530] outline-none"
                />
              </div>

              {/* 3. Work email */}
              <div>
                <label
                  htmlFor="signup-email"
                  className="block text-[15px] font-bold text-[#042530] mb-1.5"
                >
                  Work email (used as your login) *
                </label>
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@yourbusiness.com"
                  className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-4 py-3 text-base text-[#042530] outline-none"
                />
              </div>

              {/* 4. Password */}
              <div>
                <label
                  htmlFor="signup-password"
                  className="block text-[15px] font-bold text-[#042530] mb-1.5"
                >
                  Password (at least 8 characters) *
                </label>
                <div className="relative">
                  <input
                    id="signup-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-4 py-3 pr-12 text-base text-[#042530] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#365663] hover:text-[#042530] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* 5. Business type and trade */}
              <div>
                <label
                  htmlFor="signup-trade"
                  className="block text-[15px] font-bold text-[#042530] mb-1.5"
                >
                  Business type and trade *
                </label>
                <div className="grid grid-cols-2 gap-2.5 mb-2.5">
                  <button
                    type="button"
                    onClick={() => handleTrackChange('trades')}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      track === 'trades'
                        ? 'border-[#073B4C] bg-[#073B4C] text-white'
                        : 'border-[#CBDCE2] text-[#042530] hover:border-[#073B4C]'
                    }`}
                  >
                    <Wrench
                      className={`w-4 h-4 mb-1 ${
                        track === 'trades' ? 'text-[#FF9578]' : 'text-[#B82D0E]'
                      }`}
                    />
                    <div className="font-bold text-sm">Trades</div>
                    <div
                      className={`text-xs ${
                        track === 'trades' ? 'text-[#D4E8EE]' : 'text-[#365663]'
                      }`}
                    >
                      Plumbing, HVAC, Electrical
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTrackChange('appointments')}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      track === 'appointments'
                        ? 'border-[#073B4C] bg-[#073B4C] text-white'
                        : 'border-[#CBDCE2] text-[#042530] hover:border-[#073B4C]'
                    }`}
                  >
                    <Calendar
                      className={`w-4 h-4 mb-1 ${
                        track === 'appointments' ? 'text-[#FF9578]' : 'text-[#B82D0E]'
                      }`}
                    />
                    <div className="font-bold text-sm">Appointments</div>
                    <div
                      className={`text-xs ${
                        track === 'appointments' ? 'text-[#D4E8EE]' : 'text-[#365663]'
                      }`}
                    >
                      Salons, Grooming, Inspections
                    </div>
                  </button>
                </div>

                <select
                  id="signup-trade"
                  name="industry"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-4 py-3 text-base text-[#042530] bg-white outline-none font-medium"
                >
                  {industryOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* 6. Mobile or business phone */}
              <div>
                <label
                  htmlFor="signup-phone"
                  className="block text-[15px] font-bold text-[#042530] mb-1.5"
                >
                  Mobile or business phone *
                </label>
                <input
                  id="signup-phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(214) 555-0199"
                  className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-4 py-3 text-base text-[#042530] outline-none"
                />
              </div>

              {/* 7. Primary city, state and ZIP */}
              <div className="grid grid-cols-2 sm:grid-cols-12 gap-3">
                <div className="col-span-2 sm:col-span-6">
                  <label
                    htmlFor="signup-city"
                    className="block text-[15px] font-bold text-[#042530] mb-1.5"
                  >
                    Primary city *
                  </label>
                  <input
                    id="signup-city"
                    name="city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Dallas"
                    className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-4 py-3 text-base text-[#042530] outline-none"
                  />
                </div>
                <div className="col-span-1 sm:col-span-3">
                  <label
                    htmlFor="signup-state"
                    className="block text-[15px] font-bold text-[#042530] mb-1.5"
                  >
                    State
                  </label>
                  <input
                    id="signup-state"
                    name="state"
                    type="text"
                    maxLength={2}
                    value={stateCode}
                    onChange={(e) => setStateCode(e.target.value.toUpperCase())}
                    placeholder="TX"
                    className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-4 py-3 text-base text-[#042530] outline-none uppercase"
                  />
                </div>
                <div className="col-span-1 sm:col-span-3">
                  <label
                    htmlFor="signup-zip"
                    className="block text-[15px] font-bold text-[#042530] mb-1.5"
                  >
                    ZIP
                  </label>
                  <input
                    id="signup-zip"
                    name="zip"
                    type="text"
                    maxLength={10}
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    placeholder="75248"
                    className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-4 py-3 text-base text-[#042530] outline-none"
                  />
                </div>
              </div>

              {/* 8. Plan: Starter $45 a month or Pro $119 a month */}
              <fieldset>
                <legend className="block text-[15px] font-bold text-[#042530] mb-2">
                  Plan (14 days free, no card needed)
                </legend>
                <div className="grid sm:grid-cols-2 gap-3">
                  {(
                    [
                      {
                        id: 'starter',
                        title: 'Starter — $45 a month',
                        desc: 'For solo owners who want to stop missing jobs.',
                      },
                      {
                        id: 'pro',
                        title: 'Pro — $119 a month',
                        desc: 'For growing shops that want repeat income and online booking.',
                      },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPlan(opt.id)}
                      aria-pressed={plan === opt.id}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        plan === opt.id
                          ? 'border-[#D93815] bg-[#FFF4F1] ring-2 ring-[#F24E29]/25'
                          : 'border-[#CBDCE2] bg-white hover:border-[#073B4C]'
                      }`}
                    >
                      <div className="font-bold text-base text-[#042530]">{opt.title}</div>
                      <div className="text-sm text-[#1F3B47] mt-1">{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* 9. Consent section — both checkboxes start unticked, 15px dark readable text */}
              <div className="space-y-3.5 pt-2 border-t border-[#E6EFF2]">
                <label className="flex items-start gap-3 rounded-xl bg-[#F4F8F9] border border-[#CBDCE2] p-4 cursor-pointer">
                  <input
                    id="consent-text-alerts"
                    type="checkbox"
                    checked={accountTextAlerts}
                    onChange={(e) => setAccountTextAlerts(e.target.checked)}
                    className="mt-1 w-5 h-5 accent-[#D93815] shrink-0"
                  />
                  <span className="text-[15px] text-[#042530] leading-relaxed">
                    I agree to receive account text alerts from Servton about new leads, missed
                    calls, jobs and payments at the number above. Message frequency varies. Message
                    and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not
                    required to use Servton or to buy anything. We do not sell or share mobile
                    information with third parties for marketing. See our{' '}
                    <a
                      href="/sms-terms"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#B82D0E] font-bold underline underline-offset-2"
                    >
                      SMS Terms
                    </a>{' '}
                    and{' '}
                    <a
                      href="/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#B82D0E] font-bold underline underline-offset-2"
                    >
                      Privacy Policy
                    </a>
                    .
                  </span>
                </label>

                <label className="flex items-start gap-3 rounded-xl border border-[#CBDCE2] bg-white p-4 cursor-pointer">
                  <input
                    id="consent-email-news"
                    type="checkbox"
                    checked={marketingEmailConsent}
                    onChange={(e) => setMarketingEmailConsent(e.target.checked)}
                    className="mt-1 w-5 h-5 accent-[#D93815] shrink-0"
                  />
                  <span className="text-[15px] text-[#042530] leading-relaxed">
                    Send me product news from Servton by email. You can unsubscribe at any time.
                  </span>
                </label>

                <p className="text-[15px] text-[#042530] leading-relaxed pt-1">
                  By creating an account, you agree to our{' '}
                  <a
                    href="/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B82D0E] font-bold underline underline-offset-2"
                  >
                    Terms and Conditions
                  </a>
                  ,{' '}
                  <a
                    href="/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B82D0E] font-bold underline underline-offset-2"
                  >
                    Privacy Policy
                  </a>{' '}
                  and{' '}
                  <a
                    href="/acceptable-use"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B82D0E] font-bold underline underline-offset-2"
                  >
                    Acceptable Use Policy
                  </a>
                  .
                </p>
              </div>

              {/* 10. Start free trial button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 px-6 rounded-xl bg-[#D93815] hover:bg-[#BD2E0E] disabled:opacity-60 text-white font-extrabold text-base sm:text-lg inline-flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" /> Creating account...
                  </>
                ) : (
                  'Start free trial'
                )}
              </button>

              <div className="pt-2 text-center text-[15px] text-[#1F3B47]">
                Already have a Servton account?{' '}
                <button
                  type="button"
                  onClick={() => onOpenLogin(email.trim().toLowerCase() || undefined)}
                  className="text-[#B82D0E] font-bold hover:underline cursor-pointer"
                >
                  Log in
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
