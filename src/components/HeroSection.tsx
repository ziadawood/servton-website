import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Play,
  PhoneMissed,
  Bot,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  CreditCard,
  Star,
  Clock,
  RefreshCw,
} from 'lucide-react';
import { heroStats } from '../data/servtonData';

interface HeroSectionProps {
  onOpenTrial: (plan?: 'starter' | 'pro', email?: string) => void;
  onOpenDemo: () => void;
}

const simStages = [
  {
    id: 0,
    status: 'Missed Call Intercepted',
    badge: '00:02s · Telnyx CCF',
    badgeColor: 'bg-red-500/20 text-red-300 border-red-500/30',
    headline: 'Incoming call from James W. (512) 555-0194 went unanswered',
    detail: "You're under a sink on another job. Servton intercepts automatically via CCF — zero missed lead.",
    recovered: 840,
    leads: 7,
  },
  {
    id: 1,
    status: 'AI Dispatcher Replied',
    badge: '00:18s · RCS + Trust Card',
    badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    headline: 'Servton sent instant branded reply + License & 4.9★ Trust Card',
    detail: '"Hi! Mike is on a job — what plumbing issue can we help with? Tap to share photos or pick a slot."',
    recovered: 840,
    leads: 8,
  },
  {
    id: 2,
    status: 'Customer Engaged & Quoted',
    badge: '01:45s · Kanban Updated',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    headline: 'James W. uploaded burst pipe photo → $485 quote approved',
    detail: 'Lead card automatically moved from New Opportunity → Approved Quote with 1-click Stripe link.',
    recovered: 1325,
    leads: 8,
  },
  {
    id: 3,
    status: 'Invoice Paid + 5★ Review Sent',
    badge: 'Completed · Zero Markup',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    headline: '$485 Stripe payment collected + Google review link delivered',
    detail: '100% pass-through Stripe payout. Automatic 5-star review request boosted local Google ranking.',
    recovered: 1325,
    leads: 8,
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenTrial,
  onOpenDemo,
}) => {
  const [email, setEmail] = useState('');
  const [simStep, setSimStep] = useState(1);

  const handleQuickStart = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenTrial(undefined, email.trim() || undefined);
  };

  const advanceSim = () => {
    setSimStep((prev) => (prev + 1) % simStages.length);
  };

  const currentStage = simStages[simStep];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#071426] text-white pt-14 pb-20 lg:pt-20 lg:pb-28 grid-pattern-dark"
    >
      {/* Ambient radial lighting */}
      <div className="pointer-events-none absolute -top-24 right-0 w-[680px] h-[680px] rounded-full bg-[#00D084]/12 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 -left-32 w-[520px] h-[520px] rounded-full bg-blue-600/15 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT: Conversion Copy & Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold tracking-wide uppercase mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00D084] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00D084]" />
              </span>
              Revenue Automation OS · Trades & Appointments
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-tight text-white mb-6">
              Every missed call is a job you earned.{' '}
              <span className="bg-gradient-to-r from-[#00D084] via-[#45F5B0] to-blue-400 bg-clip-text text-transparent">
                Servton catches it.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-8 max-w-xl">
              Servton intercepts missed calls on your existing number, replies via AI in under{' '}
              <strong className="text-white font-semibold">30 seconds</strong>, drops the lead
              into a visual CRM, sends quotes & Stripe invoices, and collects 5-star Google reviews
              — all while you stay on the job.
            </p>

            {/* Frictionless Email Capture CTA (Jobber / Housecall Pro pattern) */}
            <form
              onSubmit={handleQuickStart}
              className="flex flex-col sm:flex-row gap-3 max-w-xl mb-5"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your work email..."
                aria-label="Work email"
                className="flex-1 bg-white/10 border border-white/15 focus:border-[#00D084] focus:bg-white/15 rounded-xl px-4 py-3.5 text-white placeholder:text-slate-400 text-sm sm:text-base outline-none transition-all"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#00D084] hover:bg-[#00E896] text-[#071426] font-extrabold text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-lg shadow-emerald-500/25 hover:-translate-y-0.5 transition-all whitespace-nowrap cursor-pointer"
              >
                Start 14-Day Free Trial
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Secondary action + Trust micro-copy */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm text-slate-400 mb-8">
              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex items-center gap-2 text-white hover:text-[#00D084] font-semibold transition-colors cursor-pointer"
              >
                <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 fill-current text-[#00D084]" />
                </span>
                Run 90-second interactive simulation
              </button>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#00D084]" />
                No credit card required
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#00D084]" />
                Keep your existing number
              </span>
            </div>

            {/* Social Proof Pill Strip */}
            <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-white/10">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
                <span className="ml-1.5 text-white font-bold text-sm">4.9/5</span>
              </div>
              <span className="text-xs sm:text-sm text-slate-400">
                Trusted by plumbers, HVAC crews, electricians, salons & med spas across the US
              </span>
            </div>
          </motion.div>

          {/* RIGHT: Interactive Servton OS Command Preview */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl bg-[#0D213D]/90 border border-white/15 shadow-2xl shadow-black/50 p-5 sm:p-6 backdrop-blur-xl">
              {/* Window chrome */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-400/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 text-xs font-mono text-slate-400">
                    app.servton.com / live-dispatch
                  </span>
                </div>
                <button
                  type="button"
                  onClick={advanceSim}
                  className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#00D084]/15 hover:bg-[#00D084]/25 text-[#00D084] border border-[#00D084]/35 px-3 py-1.5 rounded-full transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Simulate Next Step ({simStep + 1}/4)
                </button>
              </div>

              {/* KPI Strip inside Command Center */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="rounded-xl bg-[#071426]/80 border border-white/10 p-3">
                  <div className="text-[11px] text-slate-400 mb-1">Recovered This Week</div>
                  <div className="font-mono font-bold text-lg sm:text-xl text-[#00D084]">
                    ${currentStage.recovered.toLocaleString()}
                  </div>
                </div>
                <div className="rounded-xl bg-[#071426]/80 border border-white/10 p-3">
                  <div className="text-[11px] text-slate-400 mb-1">Active Leads</div>
                  <div className="font-mono font-bold text-lg sm:text-xl text-white">
                    {currentStage.leads}
                    <span className="text-xs text-emerald-400 ml-1">+3 today</span>
                  </div>
                </div>
                <div className="rounded-xl bg-[#071426]/80 border border-white/10 p-3">
                  <div className="text-[11px] text-slate-400 mb-1">Avg AI Reply</div>
                  <div className="font-mono font-bold text-lg sm:text-xl text-blue-400">
                    18s
                  </div>
                </div>
              </div>

              {/* Live Event Banner */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl bg-[#071426] border border-white/10 p-4 mb-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="inline-flex items-center gap-2 text-xs font-bold text-white">
                      {simStep === 0 && <PhoneMissed className="w-4 h-4 text-red-400" />}
                      {simStep === 1 && <Bot className="w-4 h-4 text-blue-400" />}
                      {simStep === 2 && <Sparkles className="w-4 h-4 text-amber-400" />}
                      {simStep === 3 && <CreditCard className="w-4 h-4 text-[#00D084]" />}
                      {currentStage.status}
                    </div>
                    <span
                      className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${currentStage.badgeColor}`}
                    >
                      {currentStage.badge}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-white mb-1">
                    {currentStage.headline}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{currentStage.detail}</p>
                </motion.div>
              </AnimatePresence>

              {/* Step progress pills */}
              <div className="grid grid-cols-4 gap-1.5 mb-4">
                {['1. Call', '2. AI Reply', '3. Quote', '4. Paid'].map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setSimStep(idx)}
                    className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                      simStep === idx
                        ? 'bg-[#00D084] text-[#071426]'
                        : idx < simStep
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-white/5 text-slate-400 hover:bg-white/10'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* Mini Kanban Preview Row */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-wider font-semibold text-slate-400 px-1">
                  <span>Live Pipeline Feed</span>
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <Clock className="w-3 h-3" /> Real-time sync
                  </span>
                </div>
                {[
                  {
                    initials: 'JW',
                    name: 'James W.',
                    job: 'Burst pipe · Urgent',
                    stage: simStep >= 3 ? 'PAID $485' : simStep >= 2 ? 'QUOTED $485' : 'AI REPLIED 18s',
                    stageStyle:
                      simStep >= 3
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : simStep >= 2
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-blue-500/20 text-blue-300',
                  },
                  {
                    initials: 'SL',
                    name: 'Sarah T.',
                    job: 'AC tune-up · WhatsApp booked',
                    stage: 'SCHEDULED',
                    stageStyle: 'bg-indigo-500/20 text-indigo-300',
                  },
                  {
                    initials: 'TR',
                    name: 'Tom R.',
                    job: 'Drain clear · 5★ review left',
                    stage: 'PAID $290',
                    stageStyle: 'bg-emerald-500/20 text-emerald-300',
                  },
                ].map((lead) => (
                  <div
                    key={lead.name}
                    className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/8 px-3.5 py-2.5 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-full bg-[#071426] border border-white/15 text-xs font-bold text-[#00D084] flex items-center justify-center shrink-0">
                        {lead.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate">{lead.name}</div>
                        <div className="text-[11px] text-slate-400 truncate">{lead.job}</div>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full shrink-0 ${lead.stageStyle}`}
                    >
                      {lead.stage}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom 4-Stat Authority Bar */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
          {heroStats.map((item) => (
            <div
              key={item.label}
              className="bg-[#0B1F3A]/80 backdrop-blur px-6 py-5 text-center sm:text-left"
            >
              <div className="font-mono font-bold text-2xl sm:text-3xl text-[#00D084]">
                {item.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-300 mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
