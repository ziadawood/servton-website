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
    status: 'Incoming Call Ring Intercepted',
    badge: '00:02s · Telnyx CCF',
    badgeColor: 'bg-[#F24E29]/20 text-[#FFA891] border-[#F24E29]/45',
    headline: 'Missed call from James W. (512) 555-0194 caught automatically',
    detail:
      "You're under a sink on another job. Servton catches the ring via CCF — zero lost lead.",
    recovered: 840,
    leads: 7,
  },
  {
    id: 1,
    status: 'AI Dispatcher Replied',
    badge: '00:18s · RCS + Trust Card',
    badgeColor: 'bg-[#1794B8]/25 text-[#8BE3FA] border-[#29B6DB]/40',
    headline: 'Servton sent instant branded reply + License & 4.9★ Trust Card',
    detail:
      '"Hi! Mike is on a job — what plumbing issue can we help with? Tap to share photos or pick a slot."',
    recovered: 840,
    leads: 8,
  },
  {
    id: 2,
    status: 'Customer Engaged & Quoted',
    badge: '01:45s · Kanban Updated',
    badgeColor: 'bg-amber-500/20 text-amber-200 border-amber-400/40',
    headline: 'James W. uploaded burst pipe photo → $485 quote approved',
    detail:
      'Lead card automatically moved from New Opportunity → Approved Quote with 1-click Stripe link.',
    recovered: 1325,
    leads: 8,
  },
  {
    id: 3,
    status: 'Backend Revenue Collected + 5★ Review',
    badge: 'Completed · Zero Markup',
    badgeColor: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40',
    headline: '$485 Stripe payout settled + Google review link delivered',
    detail:
      'Call ring to backend revenue complete. 100% pass-through Stripe payout + 5-star Google review.',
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
      className="relative overflow-hidden bg-gradient-to-br from-[#042530] via-[#073B4C] to-[#052D3B] text-white pt-14 pb-20 lg:pt-20 lg:pb-28 grid-pattern-dark"
    >
      {/* Ambient petrol & coral lighting */}
      <div className="pointer-events-none absolute -top-24 right-0 w-[680px] h-[680px] rounded-full bg-[#F24E29]/16 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 -left-32 w-[560px] h-[560px] rounded-full bg-[#1794B8]/18 blur-[130px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT: Conversion Copy & Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 text-left"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#F24E29]/15 border border-[#F24E29]/40 text-[#FFC8BA] text-xs sm:text-sm font-bold tracking-wide uppercase mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D93815] opacity-80" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#D93815]" />
              </span>
              From Every Call Ring → Backend Revenue
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[60px] leading-[1.08] tracking-tight text-white mb-6">
              Every missed call is a job you earned.{' '}
              <span className="bg-gradient-to-r from-[#FF9578] via-[#FF8566] to-[#FFC4B5] bg-clip-text text-transparent">
                Servton turns it into revenue.
              </span>
            </h1>

            <p className="text-lg sm:text-[20px] text-[#EAF4F7] leading-relaxed mb-8 max-w-xl">
              Servton intercepts missed calls on your existing number, replies via AI in under{' '}
              <strong className="text-white font-bold">30 seconds</strong>, drops the lead into a
              visual CRM, sends quotes &amp; Stripe invoices, and collects 5-star Google reviews —
              all while you stay on the job.
            </p>

            {/* Frictionless Email Capture CTA */}
            <form
              onSubmit={handleQuickStart}
              className="flex flex-col sm:flex-row gap-3 max-w-xl mb-6"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your work email..."
                aria-label="Work email"
                className="flex-1 bg-white/12 border border-white/20 focus:border-[#D93815] focus:bg-white/18 rounded-xl px-4 py-4 text-white placeholder:text-[#C8E0E8] text-base outline-none transition-all"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#D93815] hover:bg-[#BD2E0E] text-white font-extrabold text-base px-7 py-4 rounded-xl shadow-lg shadow-[#F24E29]/30 hover:-translate-y-0.5 transition-all whitespace-nowrap cursor-pointer"
              >
                Start 14-Day Free Trial
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            {/* Secondary action + Trust micro-copy */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm sm:text-[15px] text-[#D4E8EE] mb-8">
              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex items-center gap-2.5 text-white hover:text-[#FFA891] font-bold transition-colors cursor-pointer"
              >
                <span className="w-8 h-8 rounded-full bg-[#F24E29]/20 border border-[#F24E29]/45 flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 fill-current text-[#FF8A6B]" />
                </span>
                Run 90-second interactive simulation
              </button>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#FF9578]" />
                No credit card required
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#FF9578]" />
                Keep your existing number
              </span>
            </div>

            {/* Social Proof Pill Strip */}
            <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-white/15">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
                <span className="ml-1.5 text-white font-bold text-base">4.9/5</span>
              </div>
              <span className="text-sm sm:text-[15px] text-[#C8E0E8]">
                Trusted by plumbers, HVAC crews, electricians, salons &amp; med spas across the US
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
            <div className="relative rounded-3xl bg-[#042530]/95 border border-white/18 shadow-2xl shadow-black/50 p-5 sm:p-6 backdrop-blur-xl">
              {/* Window chrome */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/12">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#D93815]" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/90" />
                  <span className="w-3 h-3 rounded-full bg-white/80" />
                  <span className="ml-2 text-xs sm:text-sm font-mono text-[#C8E0E8]">
                    app.servton.com / live-loop
                  </span>
                </div>
                <button
                  type="button"
                  onClick={advanceSim}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold bg-[#F24E29]/20 hover:bg-[#D93815]/30 text-[#FFB8A5] border border-[#F24E29]/45 px-3.5 py-1.5 rounded-full transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Simulate Step ({simStep + 1}/4)
                </button>
              </div>

              {/* KPI Strip inside Command Center */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="rounded-xl bg-[#073B4C]/80 border border-white/12 p-3.5">
                  <div className="text-xs text-[#C8E0E8] mb-1">Recovered / Wk</div>
                  <div className="font-mono font-bold text-xl sm:text-2xl text-white">
                    ${currentStage.recovered.toLocaleString()}
                  </div>
                </div>
                <div className="rounded-xl bg-[#073B4C]/80 border border-white/12 p-3.5">
                  <div className="text-xs text-[#C8E0E8] mb-1">Active Leads</div>
                  <div className="font-mono font-bold text-xl sm:text-2xl text-white">
                    {currentStage.leads}
                    <span className="text-xs text-[#FFA891] ml-1.5">+3</span>
                  </div>
                </div>
                <div className="rounded-xl bg-[#073B4C]/80 border border-white/12 p-3.5">
                  <div className="text-xs text-[#C8E0E8] mb-1">Avg AI Reply</div>
                  <div className="font-mono font-bold text-xl sm:text-2xl text-[#FF9578]">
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
                  className="rounded-2xl bg-[#073B4C] border border-white/15 p-4 sm:p-5 mb-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="inline-flex items-center gap-2 text-sm font-bold text-white">
                      {simStep === 0 && <PhoneMissed className="w-4 h-4 text-[#FF8A6B]" />}
                      {simStep === 1 && <Bot className="w-4 h-4 text-[#8BE3FA]" />}
                      {simStep === 2 && <Sparkles className="w-4 h-4 text-amber-300" />}
                      {simStep === 3 && <CreditCard className="w-4 h-4 text-emerald-300" />}
                      {currentStage.status}
                    </div>
                    <span
                      className={`text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full border ${currentStage.badgeColor}`}
                    >
                      {currentStage.badge}
                    </span>
                  </div>
                  <div className="text-base font-bold text-white mb-1.5">
                    {currentStage.headline}
                  </div>
                  <p className="text-sm text-[#EAF4F7] leading-relaxed">{currentStage.detail}</p>
                </motion.div>
              </AnimatePresence>

              {/* Step progress pills */}
              <div className="grid grid-cols-4 gap-2 mb-4">
                {['1. Ring', '2. AI Reply', '3. Quote', '4. Revenue'].map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setSimStep(idx)}
                    className={`py-2 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      simStep === idx
                        ? 'bg-[#D93815] text-white shadow'
                        : idx < simStep
                        ? 'bg-white/18 text-white'
                        : 'bg-white/6 text-[#C8E0E8] hover:bg-white/12'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* Mini Kanban Preview Row */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs uppercase tracking-wider font-bold text-[#C8E0E8] px-1">
                  <span>Live Call-to-Revenue Feed</span>
                  <span className="inline-flex items-center gap-1.5 text-[#FFA891]">
                    <Clock className="w-3.5 h-3.5" /> Real-time sync
                  </span>
                </div>
                {[
                  {
                    initials: 'JW',
                    name: 'James W.',
                    job: 'Burst pipe · Urgent',
                    stage:
                      simStep >= 3 ? 'PAID $485' : simStep >= 2 ? 'QUOTED $485' : 'AI REPLIED 18s',
                    stageStyle:
                      simStep >= 3
                        ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/35'
                        : simStep >= 2
                        ? 'bg-amber-500/20 text-amber-200 border border-amber-400/35'
                        : 'bg-[#F24E29]/20 text-[#FFB8A5] border border-[#F24E29]/40',
                  },
                  {
                    initials: 'SL',
                    name: 'Sarah T.',
                    job: 'AC tune-up · WhatsApp booked',
                    stage: 'SCHEDULED',
                    stageStyle: 'bg-white/15 text-white border border-white/20',
                  },
                  {
                    initials: 'TR',
                    name: 'Tom R.',
                    job: 'Drain clear · 5★ review left',
                    stage: 'PAID $290',
                    stageStyle: 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/35',
                  },
                ].map((lead) => (
                  <div
                    key={lead.name}
                    className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 px-4 py-3 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-[#073B4C] border border-[#F24E29]/50 text-xs font-extrabold text-white flex items-center justify-center shrink-0">
                        {lead.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-white truncate">{lead.name}</div>
                        <div className="text-xs text-[#C8E0E8] truncate">{lead.job}</div>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-mono font-bold px-3 py-1 rounded-full shrink-0 ${lead.stageStyle}`}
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
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/15 rounded-2xl overflow-hidden border border-white/15">
          {heroStats.map((item) => (
            <div
              key={item.label}
              className="bg-[#042530]/85 backdrop-blur px-6 py-6 text-center sm:text-left"
            >
              <div className="font-mono font-extrabold text-3xl sm:text-4xl text-[#FF8A6B]">
                {item.value}
              </div>
              <div className="text-sm sm:text-[15px] text-[#EAF4F7] mt-1.5 font-medium">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
