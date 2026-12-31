import React, { useState, useEffect } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Wrench,
  Calendar,
  PhoneMissed,
  Headphones,
  CreditCard,
  FileText,
  Sparkles,
  MapPin,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  Lock,
} from 'lucide-react';
import { ServtonLogo } from './ServtonLogo';
import {
  BrowserGpsFix,
  fetchGeoContext,
  getMarketingTelemetry,
  requestBrowserGps,
} from '../utils/telemetry';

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

interface TrialModalProps {
  open: boolean;
  initialPlan?: 'starter' | 'pro';
  initialEmail?: string;
  triggerSource?: string;
  onClose: () => void;
  onSwitchToLogin?: (prefillEmail?: string) => void;
}

export const TrialModal: React.FC<TrialModalProps> = ({
  open,
  initialPlan = 'starter',
  initialEmail = '',
  triggerSource = 'cta_button',
  onClose,
  onSwitchToLogin,
}) => {
  const [step, setStep] = useState(1);

  // Step 1: Account & Business Identity
  const [ownerFullName, setOwnerFullName] = useState('');
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [businessName, setBusinessName] = useState('');
  const [track, setTrack] = useState<'trades' | 'appointments'>('trades');
  const [industry, setIndustry] = useState('Plumbing');

  // Step 2: Operations & Location
  const [phone, setPhone] = useState('');
  const [accountTextAlerts, setAccountTextAlerts] = useState(false);
  const [city, setCity] = useState('');
  const [stateCode, setStateCode] = useState('TX');
  const [zip, setZip] = useState('');
  const [teamSize, setTeamSize] = useState<'solo' | '2-5' | '6-15' | '16+'>('solo');
  const [missedCalls, setMissedCalls] = useState<number>(5);
  const [currentSoftware, setCurrentSoftware] = useState('voicemail_only');
  const [detectedGeoBanner, setDetectedGeoBanner] = useState<string | null>(null);
  const [gpsFix, setGpsFix] = useState<BrowserGpsFix | null>(null);
  const [gpsStatus, setGpsStatus] = useState<string | null>(null);

  // Step 3: Plan & Optional Email Updates
  const [plan, setPlan] = useState<'starter' | 'pro'>(initialPlan);
  const [websiteAddon, setWebsiteAddon] = useState(false);
  const [marketingEmailConsent, setMarketingEmailConsent] = useState(false);

  // Submission State
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [trialResult, setTrialResult] = useState<TrialResult | null>(null);

  useEffect(() => {
    if (open) {
      setPlan(initialPlan);
      if (initialEmail) setEmail(initialEmail);
      setStep(1);
      setErrorMsg(null);
      setErrorCode(null);
      setTrialResult(null);
      setAccountTextAlerts(false);
      setMarketingEmailConsent(false);

      // Pre-fill approximate city/state/zip from IP geo headers
      fetchGeoContext().then((geo) => {
        if (!geo) return;
        if (geo.city && !city) setCity(geo.city);
        if (geo.region) setStateCode(geo.region);
        if (geo.postalCode && !zip) setZip(geo.postalCode);
        if (geo.city) {
          setDetectedGeoBanner(
            `${geo.city}${geo.region ? `, ${geo.region}` : ''}${
              geo.isDfwLaunchMarket ? ' · Dallas–Fort Worth launch area' : ''
            }`
          );
        }
      });
    }
  }, [open, initialPlan, initialEmail]);

  const handleTrackChange = (nextTrack: 'trades' | 'appointments') => {
    setTrack(nextTrack);
    setIndustry(nextTrack === 'trades' ? 'Plumbing' : 'Hair Salons & Barbers');
  };

  const handleRequestGps = async () => {
    setGpsStatus('Asking your browser for location permission...');
    try {
      const fix = await requestBrowserGps();
      setGpsFix(fix);
      setGpsStatus(`Location shared (±${fix.accuracyMeters}m).`);
    } catch (err) {
      setGpsStatus(
        err instanceof Error
          ? err.message
          : 'No problem — you can continue without sharing precise location.'
      );
    }
  };

  const validateStep1 = (): boolean => {
    setErrorMsg(null);
    if (ownerFullName.trim().length < 2) {
      setErrorMsg('Please enter your name.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid work email.');
      return false;
    }
    if (password.length < 8) {
      setErrorMsg('Please create a password with at least 8 characters.');
      return false;
    }
    if (businessName.trim().length < 2) {
      setErrorMsg('Please enter your business name.');
      return false;
    }
    return true;
  };

  const validateStep2 = (): boolean => {
    setErrorMsg(null);
    if (phone.replace(/\D/g, '').length < 10) {
      setErrorMsg('Please enter a valid 10-digit US phone number.');
      return false;
    }
    if (!city.trim()) {
      setErrorMsg('Please enter your primary service city (for example, Dallas or Fort Worth).');
      return false;
    }
    return true;
  };

  const handleFinish = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setErrorCode(null);

    setSubmitting(true);
    try {
      const marketing = getMarketingTelemetry(triggerSource);
      const res = await fetch('/api/trial-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ownerFullName: ownerFullName.trim(),
          workEmail: email.trim().toLowerCase(),
          password,
          businessName: businessName.trim(),
          businessTrack: track,
          industry,
          phone: phone.trim(),
          serviceCity: city.trim(),
          serviceState: stateCode.trim() || 'TX',
          serviceZip: zip.trim() || undefined,
          teamSize,
          estMissedCallsPerWeek: missedCalls,
          currentSoftware,
          selectedPlan: plan,
          websiteSeoAddonInterest: websiteAddon,
          consents: {
            termsAndPrivacy: true,
            tcpaSmsOptIn: accountTextAlerts,
            marketingEmailOptIn: marketingEmailConsent,
            browserGeolocationGranted: Boolean(gpsFix),
          },
          browserGps: gpsFix,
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

  if (!open) return null;

  const industryOptions = track === 'trades' ? TRADE_INDUSTRIES : APPOINTMENT_INDUSTRIES;

  return (
    <div className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-3 sm:p-4 bg-[#042530]/88 backdrop-blur-sm overflow-y-auto overscroll-contain">
      <div className="relative w-full max-w-xl rounded-3xl bg-white text-[#042530] shadow-2xl border border-[#D4E3E8] overflow-hidden my-auto max-h-[92dvh] flex flex-col">
        {/* Top bar */}
        <div className="bg-[#073B4C] text-white px-6 py-4 flex items-center justify-between shrink-0">
          <div>
            <ServtonLogo variant="light" size="sm" />
            <div className="text-xs sm:text-sm text-[#EAF4F7] font-semibold mt-1 flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-[#34D399]" />
              14-day free trial · No card needed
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
        {!trialResult && (
          <div className="bg-[#E6EFF2] h-2 w-full shrink-0">
            <div
              className="h-full bg-[#D93815] transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        )}

        <div className="p-6 sm:p-7 overflow-y-auto">
          {trialResult ? (
            <div className="text-center py-2">
              <div className="w-16 h-16 rounded-full bg-[#FFF1ED] text-[#B82D0E] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider bg-[#047857] text-white px-3.5 py-1 rounded-full mb-3">
                14-day free trial active · No card on file
              </div>
              <h3 className="font-display font-extrabold text-2xl text-[#042530] mb-2">
                Welcome to Servton, {trialResult.owner_full_name.split(' ')[0]}!
              </h3>
              <p className="text-base text-[#1F3B47] mb-5 leading-relaxed">
                Your trial account for{' '}
                <strong className="text-[#042530]">{trialResult.business_name}</strong> is saved
                and active through{' '}
                <strong className="text-[#042530]">
                  {new Date(trialResult.trial_ends_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </strong>
                .
              </p>

              <div className="rounded-2xl bg-[#F4F8F9] border border-[#D4E3E8] p-4 text-left text-sm space-y-2.5 mb-6">
                <div className="font-extrabold text-[#042530] uppercase tracking-wider text-xs">
                  Account summary:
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
                {onSwitchToLogin && (
                  <button
                    type="button"
                    onClick={() => {
                      const targetEmail = trialResult.work_email;
                      onClose();
                      onSwitchToLogin(targetEmail);
                    }}
                    className="flex-1 py-3.5 rounded-xl bg-[#D93815] hover:bg-[#BD2E0E] text-white font-extrabold text-base transition-colors cursor-pointer"
                  >
                    Sign in to account →
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3.5 rounded-xl bg-[#073B4C] hover:bg-[#0B4F66] text-white font-bold text-base transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleFinish}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#365663]">
                  Step {step} of 3
                </span>
                <span className="text-xs font-bold text-[#047857] bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  No card needed
                </span>
              </div>

              {errorMsg && (
                <div className="mb-4 rounded-xl bg-[#FFF1ED] border border-[#D93815] p-3.5 text-sm text-[#B82D0E] font-semibold space-y-2.5">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                  {errorCode === 'EMAIL_ALREADY_EXISTS' && onSwitchToLogin && (
                    <button
                      type="button"
                      onClick={() => {
                        const prefill = email.trim().toLowerCase();
                        onClose();
                        onSwitchToLogin(prefill);
                      }}
                      className="w-full py-2.5 px-4 rounded-lg bg-[#073B4C] hover:bg-[#0B4F66] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      Sign in with {email.trim()} →
                    </button>
                  )}
                </div>
              )}

              {/* STEP 1: Account & Trade */}
              {step === 1 && (
                <div className="space-y-3.5">
                  <h3 className="font-display font-extrabold text-2xl text-[#042530]">
                    Create your 14-day free account
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-bold text-[#14303B] mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={ownerFullName}
                        onChange={(e) => setOwnerFullName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-3.5 py-3 text-base outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-[#14303B] mb-1">
                        Business Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="Your business name"
                        className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-3.5 py-3 text-base outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#14303B] mb-1">
                      Work Email (Your Login) *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@yourbusiness.com"
                      className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-3.5 py-3 text-base outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#14303B] mb-1">
                      Create Password (min. 8 characters) *
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        minLength={8}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Create a password"
                        className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-3.5 py-3 pr-11 text-base outline-none"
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

                  <div>
                    <label className="block text-sm font-bold text-[#14303B] mb-1.5">
                      Business Type &amp; Trade *
                    </label>
                    <div className="grid grid-cols-2 gap-2.5 mb-2.5">
                      <button
                        type="button"
                        onClick={() => handleTrackChange('trades')}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          track === 'trades'
                            ? 'border-[#073B4C] bg-[#073B4C] text-white'
                            : 'border-[#CBDCE2] hover:border-[#073B4C]'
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
                            : 'border-[#CBDCE2] hover:border-[#073B4C]'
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
                          Hair Salons &amp; Barbers, Pet Grooming
                        </div>
                      </button>
                    </div>

                    <select
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-3.5 py-3 text-base bg-white outline-none font-medium"
                    >
                      {industryOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* STEP 2: Operations & Location */}
              {step === 2 && (
                <div className="space-y-3.5">
                  <h3 className="font-display font-extrabold text-2xl text-[#042530]">
                    Phone &amp; Service Area
                  </h3>

                  {detectedGeoBanner && (
                    <div className="rounded-xl bg-[#E8F2F5] border border-[#C7DFE6] px-3.5 py-2.5 text-xs sm:text-sm text-[#073B4C] flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <MapPin className="w-4 h-4 text-[#B82D0E] shrink-0" />
                        Approximate area: {detectedGeoBanner}
                      </span>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-bold text-[#14303B] mb-1">
                      Mobile or Business Phone (kept via call forwarding) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(214) 555-0199"
                      className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-3.5 py-3 text-base outline-none"
                    />
                  </div>

                  {/* W-31 exact optional text alerts checkbox directly under mobile number field */}
                  <label className="flex items-start gap-2.5 rounded-xl bg-[#F4F8F9] border border-[#D4E3E8] p-3.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={accountTextAlerts}
                      onChange={(e) => setAccountTextAlerts(e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#D93815] shrink-0"
                    />
                    <span className="text-xs sm:text-sm text-[#14303B] leading-relaxed">
                      I agree to receive account text alerts from Servton about new leads, missed
                      calls, jobs and payments. Message frequency varies. Message and data rates may
                      apply. Reply STOP to opt out or HELP for help. Consent is not required to use
                      Servton. See our{' '}
                      <a
                        href="/sms-terms"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#B82D0E] font-semibold underline underline-offset-2"
                      >
                        SMS Terms
                      </a>{' '}
                      and{' '}
                      <a
                        href="/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#B82D0E] font-semibold underline underline-offset-2"
                      >
                        Privacy Policy
                      </a>
                      .
                    </span>
                  </label>

                  <div className="grid grid-cols-2 sm:grid-cols-12 gap-2.5">
                    <div className="col-span-2 sm:col-span-6">
                      <label className="block text-sm font-bold text-[#14303B] mb-1">
                        Primary City *
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Dallas / Fort Worth"
                        className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-3.5 py-3 text-base outline-none"
                      />
                    </div>
                    <div className="col-span-1 sm:col-span-3">
                      <label className="block text-sm font-bold text-[#14303B] mb-1">State</label>
                      <input
                        type="text"
                        maxLength={2}
                        value={stateCode}
                        onChange={(e) => setStateCode(e.target.value.toUpperCase())}
                        placeholder="TX"
                        className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-3.5 py-3 text-base outline-none uppercase"
                      />
                    </div>
                    <div className="col-span-1 sm:col-span-3">
                      <label className="block text-sm font-bold text-[#14303B] mb-1">ZIP</label>
                      <input
                        type="text"
                        maxLength={10}
                        value={zip}
                        onChange={(e) => setZip(e.target.value)}
                        placeholder="75248"
                        className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-3.5 py-3 text-base outline-none"
                      />
                    </div>
                  </div>

                  {/* Optional explicit browser location permission */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={handleRequestGps}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#073B4C] hover:text-[#B82D0E] cursor-pointer"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      Share precise location (optional — you can skip this)
                    </button>
                    {gpsStatus && <span className="text-xs text-[#047857] font-semibold">{gpsStatus}</span>}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-bold text-[#14303B] mb-1">
                        Team Size
                      </label>
                      <select
                        value={teamSize}
                        onChange={(e) =>
                          setTeamSize(e.target.value as 'solo' | '2-5' | '6-15' | '16+')
                        }
                        className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-3.5 py-3 text-base bg-white outline-none"
                      >
                        <option value="solo">Solo owner</option>
                        <option value="2-5">2–5 people</option>
                        <option value="6-15">6–15 people</option>
                        <option value="16+">16+ people</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-[#14303B] mb-1">
                        Missed Calls / Week
                      </label>
                      <select
                        value={missedCalls}
                        onChange={(e) => setMissedCalls(Number(e.target.value))}
                        className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-3.5 py-3 text-base bg-white outline-none"
                      >
                        <option value={2}>1–3 missed calls / wk</option>
                        <option value={5}>4–7 missed calls / wk</option>
                        <option value={11}>8–15 missed calls / wk</option>
                        <option value={20}>15+ missed calls / wk</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#14303B] mb-1">
                      What tools do you use today?
                    </label>
                    <select
                      value={currentSoftware}
                      onChange={(e) => setCurrentSoftware(e.target.value)}
                      className="w-full rounded-xl border border-[#CBDCE2] focus:border-[#D93815] px-3.5 py-3 text-base bg-white outline-none"
                    >
                      <option value="voicemail_only">Phone and voicemail only</option>
                      <option value="other_fsm">Another field-service app</option>
                      <option value="spreadsheets">Paper or spreadsheets</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              )}

              {/* STEP 3: Plan & Legal Agreement */}
              {step === 3 && (
                <div className="space-y-4">
                  <h3 className="font-display font-extrabold text-2xl text-[#042530]">
                    Choose your plan (14 days free, no card needed)
                  </h3>

                  <div className="space-y-2.5">
                    {(
                      [
                        {
                          id: 'starter',
                          name: 'Starter — $45 a month after 14-day free trial',
                          desc: 'For solo owners who want to stop missing jobs.',
                        },
                        {
                          id: 'pro',
                          name: 'Pro — $119 a month after 14-day free trial',
                          desc: 'For growing shops that want repeat income and online booking.',
                        },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPlan(opt.id)}
                        className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                          plan === opt.id
                            ? 'border-[#D93815] bg-[#FFF4F1] ring-2 ring-[#F24E29]/25'
                            : 'border-[#CBDCE2] hover:border-[#073B4C]'
                        }`}
                      >
                        <div className="font-bold text-base text-[#042530]">{opt.name}</div>
                        <div className="text-sm text-[#1F3B47] mt-0.5">{opt.desc}</div>
                      </button>
                    ))}
                  </div>

                  <label className="flex items-start gap-2.5 rounded-xl bg-[#F4F8F9] border border-[#D4E3E8] p-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={websiteAddon}
                      onChange={(e) => setWebsiteAddon(e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#D93815] shrink-0"
                    />
                    <span className="text-sm text-[#14303B]">
                      <strong>Interested in Website and Google setup</strong> ($149 once, then $5 a
                      month — a simple website and Google profile with your chat and booking link).
                    </span>
                  </label>

                  {/* Separate optional product news email checkbox — starts empty */}
                  <label className="flex items-start gap-2.5 rounded-xl border border-[#CBDCE2] bg-white p-3.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={marketingEmailConsent}
                      onChange={(e) => setMarketingEmailConsent(e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#D93815] shrink-0"
                    />
                    <span className="text-xs sm:text-sm text-[#1F3B47] leading-snug">
                      Send me product news from Servton by email. You can unsubscribe at any time.
                    </span>
                  </label>

                  {/* W-31 exact line above final button */}
                  <p className="text-xs sm:text-sm text-[#1F3B47] leading-relaxed">
                    By creating an account, you agree to our{' '}
                    <a
                      href="/terms"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#B82D0E] font-semibold underline underline-offset-2"
                    >
                      Terms and Conditions
                    </a>
                    ,{' '}
                    <a
                      href="/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#B82D0E] font-semibold underline underline-offset-2"
                    >
                      Privacy Policy
                    </a>{' '}
                    and{' '}
                    <a
                      href="/acceptable-use"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#B82D0E] font-semibold underline underline-offset-2"
                    >
                      Acceptable Use Policy
                    </a>
                    .
                  </p>
                </div>
              )}

              {/* Footer buttons */}
              <div className="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-slate-100">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMsg(null);
                      setErrorCode(null);
                      setStep((s) => s - 1);
                    }}
                    className="inline-flex items-center gap-1.5 text-base font-bold text-[#1F3B47] hover:text-[#042530] px-3 py-2 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                ) : (
                  <span className="text-xs sm:text-sm text-[#365663] font-medium flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5 text-[#073B4C]" /> No card needed
                  </span>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (step === 1 && !validateStep1()) return;
                      if (step === 2 && !validateStep2()) return;
                      setStep((s) => s + 1);
                    }}
                    className="inline-flex items-center gap-2 bg-[#073B4C] hover:bg-[#0B4F66] text-white font-bold text-base px-6 py-3 rounded-xl transition-colors cursor-pointer"
                  >
                    Continue <ArrowRight className="w-4 h-4 text-[#FF9578]" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 bg-[#D93815] hover:bg-[#BD2E0E] disabled:opacity-60 text-white font-extrabold text-base px-6 py-3 rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Creating account...
                      </>
                    ) : (
                      <>
                        Start free trial <Sparkles className="w-4 h-4" />
                      </>
                    )}
                  </button>
                )}
              </div>

              {onSwitchToLogin && (
                <div className="mt-4 pt-3 border-t border-slate-100 text-center text-sm text-[#365663]">
                  Already have a Servton account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      const prefill = email.trim().toLowerCase();
                      onClose();
                      onSwitchToLogin(prefill || undefined);
                    }}
                    className="text-[#B82D0E] font-bold hover:underline cursor-pointer"
                  >
                    Sign in here →
                  </button>
                </div>
              )}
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
    stepLabel: 'Step 1',
    title: 'You miss a call',
    subtitle: 'Your phone rings as normal while you are on a job',
    icon: PhoneMissed,
    color: 'text-[#FF8A6B]',
    bubbleSender: 'Call forwarding (Example)',
    bubbleText:
      "You cannot pick up right now, so the call forwards to your Servton number. You keep your existing business number.",
  },
  {
    stepLabel: 'Step 2',
    title: 'The AI Dispatcher answers',
    subtitle: 'Takes details and asks permission before sending any text',
    icon: Headphones,
    color: 'text-[#8BE3FA]',
    bubbleSender: "AI Dispatcher (on the call · Example)",
    bubbleText:
      "Hi, you've reached Mike's Plumbing. I'm the AI dispatcher, and this call may be recorded. What's going on? ... Can Mike's Plumbing send you text updates about this request, including a link to review your details? Message and data rates may apply, and you can reply STOP at any time to stop.",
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

  // Automatically complete Magic Link sign-in when returning from email link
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
                <p className="text-sm text-[#365663]">
                  Access your 14-day free trial account.
                </p>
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
