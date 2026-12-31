import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Play,
  PhoneMissed,
  Headphones,
  CheckCircle2,
  ShieldCheck,
  FileText,
  CreditCard,
  RefreshCw,
} from 'lucide-react';
import { heroStats } from '../data/servtonData';

interface HeroSectionProps {
  onOpenTrial: (plan?: 'starter' | 'pro', email?: string) => void;
  onOpenDemo: () => void;
  onOpenLogin: (email?: string) => void;
}

const simStages = [
  {
    id: 0,
    status: 'Missed Call Forwarded',
    badge: 'Step 1 · Call forwarding',
    badgeColor: 'bg-[#D93815] text-white border-[#D93815]',
    headline: 'You cannot pick up while on a job',
    detail:
      'Your phone rings as normal. When you cannot answer, the call forwards to your Servton number.',
  },
  {
    id: 1,
    status: 'AI Dispatcher Answers Call',
    badge: 'Step 2 · Permission first',
    badgeColor: 'bg-[#0C5E78] text-white border-[#1C7E9E]',
    headline: 'AI Dispatcher answers in your business name and asks permission to text',
    detail:
      'It asks what the caller needs, takes the details, and sends a text link only if the caller says yes.',
  },
  {
    id: 2,
    status: 'Lead Added & Draft Quote Ready',
    badge: 'Step 3 · Lead board',
    badgeColor: 'bg-[#B45309] text-white border-[#D97706]',
    headline: 'Caller uploads a photo → draft quote from your price list',
    detail:
      'The lead appears on your board with details and photos. You check the draft quote and send it when ready.',
  },
  {
    id: 3,
    status: 'Paid Through Stripe & Review Email Sent',
    badge: 'Step 4 · Payment & email',
    badgeColor: 'bg-[#047857] text-white border-[#10B981]',
    headline: 'Customer pays through Stripe and gets your Google review email',
    detail:
      "Payment goes to your Stripe account with no Servton markup. After the job, every customer gets an email with your Google review link.",
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenTrial,
  onOpenDemo,
  onOpenLogin,
}) => {
  const [email, setEmail] = useState('');
  const [simStep, setSimStep] = useState(0);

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
      className="relative overflow-hidden bg-[#04232E] text-white pt-28 pb-20 lg:pt-36 lg:pb-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT: Conversion Copy & Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 text-left"
          >
            {/* Solid, crisp, zero-blur eyebrow badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#02151C] border border-[#FF7F5C] text-white text-xs sm:text-sm font-bold tracking-wide uppercase mb-6 shadow-sm">
              <span className="inline-flex rounded-full h-2.5 w-2.5 bg-[#FF6B45] shrink-0" />
              For home-service businesses
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-tight text-white mb-6">
              Every missed call is a job you could win.{' '}
              <span className="text-[#FF8A6B]">Servton helps you win it back.</span>
            </h1>

            {/* Pure crisp white body copy — 16.5:1 contrast on #04232E */}
            <p className="text-lg sm:text-[20px] text-white leading-relaxed mb-8 max-w-xl font-normal">
              When you can&apos;t pick up, Servton&apos;s AI Dispatcher answers new callers in your
              business name, takes the details and puts the lead on your board. If the caller
              agrees, they get a text link to add photos and job details.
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
                className="flex-1 bg-[#02151C] border-2 border-white/30 focus:border-[#FF8A6B] rounded-xl px-4 py-4 text-white placeholder:text-[#C8E0E8] text-base outline-none transition-all"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#D93815] hover:bg-[#BD2E0E] text-white font-extrabold text-base px-7 py-4 rounded-xl shadow-lg hover:-translate-y-0.5 transition-all whitespace-nowrap cursor-pointer"
              >
                Start free trial
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            {/* Secondary action + Trust micro-copy */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm sm:text-[15px] text-white">
              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex items-center gap-2.5 text-white hover:text-[#FFA891] font-bold transition-colors cursor-pointer"
              >
                <span className="w-8 h-8 rounded-full bg-[#D93815] flex items-center justify-center shrink-0">
                  <Play className="w-3.5 h-3.5 fill-current text-white" />
                </span>
                See example walkthrough
              </button>
              <span className="inline-flex items-center gap-1.5 text-[#EAF4F7] font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#FF8A6B] shrink-0" />
                No credit card required
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#EAF4F7] font-medium">
                <ShieldCheck className="w-4 h-4 text-[#FF8A6B] shrink-0" />
                Keep your existing number
              </span>
              <button
                type="button"
                onClick={() => onOpenLogin(email.trim() || undefined)}
                className="text-[#FFA891] hover:text-white font-bold underline underline-offset-4 transition-colors cursor-pointer"
              >
                Already registered? Sign in →
              </button>
            </div>
          </motion.div>

          {/* RIGHT: Interactive Example Preview */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl bg-[#02151C] border-2 border-white/20 shadow-2xl p-5 sm:p-6">
              {/* Window chrome */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/15">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#FF6B45]" />
                  <span className="w-3 h-3 rounded-full bg-[#FBBF24]" />
                  <span className="w-3 h-3 rounded-full bg-white" />
                  <span className="ml-2 text-xs font-mono font-bold uppercase tracking-wider bg-white/15 text-white px-2.5 py-0.5 rounded-full">
                    Example
                  </span>
                </div>
                <button
                  type="button"
                  onClick={advanceSim}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold bg-[#D93815] hover:bg-[#BD2E0E] text-white px-3.5 py-1.5 rounded-full transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Simulate Step ({simStep + 1}/4)
                </button>
              </div>

              {/* Example Event Banner */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl bg-[#073B4C] border border-white/20 p-4 sm:p-5 mb-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="inline-flex items-center gap-2 text-sm font-bold text-white">
                      {simStep === 0 && <PhoneMissed className="w-4 h-4 text-[#FF8A6B]" />}
                      {simStep === 1 && <Headphones className="w-4 h-4 text-[#7DD3FC]" />}
                      {simStep === 2 && <FileText className="w-4 h-4 text-[#FBBF24]" />}
                      {simStep === 3 && <CreditCard className="w-4 h-4 text-[#34D399]" />}
                      {currentStage.status}
                    </div>
                    <span
                      className={`text-xs font-mono font-bold px-3 py-1 rounded-full border ${currentStage.badgeColor}`}
                    >
                      {currentStage.badge}
                    </span>
                  </div>
                  <div className="text-base font-extrabold text-white mb-1.5">
                    {currentStage.headline}
                  </div>
                  <p className="text-sm text-[#EAF4F7] leading-relaxed">{currentStage.detail}</p>
                </motion.div>
              </AnimatePresence>

              {/* Step progress pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
                {['1. Missed call', '2. Dispatcher', '3. Lead board', '4. Paid'].map(
                  (label, idx) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setSimStep(idx)}
                      className={`min-h-[40px] py-2 px-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        simStep === idx
                          ? 'bg-[#D93815] text-white shadow'
                          : idx < simStep
                          ? 'bg-[#0C5066] text-white border border-white/25'
                          : 'bg-[#073B4C] text-[#E2F1F6] hover:bg-[#0C5066]'
                      }`}
                    >
                      {label}
                    </button>
                  )
                )}
              </div>

              {/* Example Lead Board Preview Row */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs uppercase tracking-wider font-bold text-[#E2F1F6] px-1">
                  <span>Example Lead Board</span>
                  <span className="text-[#FFA891]">Sample entries</span>
                </div>
                {[
                  {
                    initials: 'JW',
                    name: 'Example caller 1',
                    job: 'Kitchen pipe leak · Urgent · Text agreed',
                    stage:
                      simStep >= 3
                        ? 'PAID'
                        : simStep >= 2
                        ? 'DRAFT QUOTE'
                        : simStep >= 1
                        ? 'TEXT AGREED'
                        : 'NEW CALL',
                    stageStyle:
                      simStep >= 3
                        ? 'bg-[#047857] text-white'
                        : simStep >= 2
                        ? 'bg-[#B45309] text-white'
                        : 'bg-[#D93815] text-white',
                  },
                  {
                    initials: 'AC',
                    name: 'Example caller 2',
                    job: 'AC blowing warm air · Photo added',
                    stage: 'QUOTED',
                    stageStyle: 'bg-[#0C5E78] text-white',
                  },
                  {
                    initials: 'EV',
                    name: 'Example caller 3',
                    job: 'EV charger outlet · Review email sent',
                    stage: 'PAID',
                    stageStyle: 'bg-[#047857] text-white',
                  },
                ].map((lead) => (
                  <div
                    key={lead.name}
                    className="flex items-center justify-between gap-3 rounded-xl bg-[#073B4C] border border-white/15 px-4 py-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-[#02151C] border border-[#FF8A6B] text-xs font-extrabold text-white flex items-center justify-center shrink-0">
                        {lead.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-white truncate">{lead.name}</div>
                        <div className="text-xs text-[#E2F1F6] truncate">{lead.job}</div>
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

        {/* Bottom 4 Boxes */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/20 rounded-2xl overflow-hidden border border-white/20">
          {heroStats.map((item) => (
            <div
              key={item.value}
              className="bg-[#02151C] px-6 py-6 text-left"
            >
              <div className="font-display font-extrabold text-2xl sm:text-[26px] text-[#FF8A6B]">
                {item.value}
              </div>
              <div className="text-sm sm:text-[15px] text-white mt-1.5 font-medium leading-snug">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
