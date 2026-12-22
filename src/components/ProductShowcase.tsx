import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  Kanban,
  MessageCircle,
  CreditCard,
  Globe,
  PhoneMissed,
  ArrowRight,
  CheckCircle2,
  Star,
  Calendar,
  TrendingUp,
  Send,
  Shield,
  Sparkles,
  UserCheck,
} from 'lucide-react';

type TabId = 'ai' | 'kanban' | 'whatsapp' | 'payments' | 'seo';

interface KanbanDeal {
  id: string;
  name: string;
  service: string;
  value: number;
  stage: 'new' | 'quoted' | 'scheduled' | 'paid';
  source: string;
  age: string;
}

const initialDeals: KanbanDeal[] = [
  {
    id: '1',
    name: 'James Wilson',
    service: 'Burst pipe repair',
    value: 485,
    stage: 'new',
    source: 'Missed Call',
    age: '2m ago',
  },
  {
    id: '2',
    name: 'Rachel Diaz',
    service: 'AC condenser diagnostics',
    value: 640,
    stage: 'quoted',
    source: 'Webform',
    age: '34m ago',
  },
  {
    id: '3',
    name: 'Elena Gomez',
    service: 'Balayage + Trim',
    value: 165,
    stage: 'scheduled',
    source: 'WhatsApp AI',
    age: '2h ago',
  },
  {
    id: '4',
    name: 'Tom Alvarez',
    service: '200A Panel inspection',
    value: 390,
    stage: 'paid',
    source: 'Missed Call',
    age: 'Today',
  },
];

const tabs: { id: TabId; label: string; icon: React.ElementType; badge?: string }[] = [
  { id: 'ai', label: 'AI Dispatcher', icon: Bot, badge: '<30s' },
  { id: 'kanban', label: 'Kanban CRM', icon: Kanban },
  { id: 'whatsapp', label: 'WhatsApp Bot', icon: MessageCircle, badge: 'Pro' },
  { id: 'payments', label: 'Quotes & Stripe', icon: CreditCard },
  { id: 'seo', label: 'Website & SEO', icon: Globe },
];

export const ProductShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('ai');
  const [aiAutopilot, setAiAutopilot] = useState(true);
  const [deals, setDeals] = useState<KanbanDeal[]>(initialDeals);
  const [invoiceSent, setInvoiceSent] = useState(false);
  const [waitlistFilled, setWaitlistFilled] = useState(false);

  const stageOrder: KanbanDeal['stage'][] = ['new', 'quoted', 'scheduled', 'paid'];

  const advanceDeal = (id: string) => {
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        const idx = stageOrder.indexOf(d.stage);
        const nextStage = stageOrder[(idx + 1) % stageOrder.length];
        return { ...d, stage: nextStage };
      })
    );
  };

  const totalPipeline = deals.reduce((sum, d) => sum + d.value, 0);
  const paidTotal = deals
    .filter((d) => d.stage === 'paid')
    .reduce((sum, d) => sum + d.value, 0);

  return (
    <section
      id="platform"
      className="py-20 lg:py-28 bg-[#071426] text-white relative overflow-hidden grid-pattern-dark"
    >
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[520px] rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#00D084] bg-emerald-500/10 border border-emerald-500/25 px-3.5 py-1.5 rounded-full mb-4">
            Interactive Servton OS GUI
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight mb-4">
            One clean command center. Built for phones & field crews.
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            Click through the real Servton application modules below — designed for zero-training
            adoption on desktop, tablet, and mobile.
          </p>
        </div>

        {/* Module Tab Bar */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#00D084] text-[#071426] border-[#00D084] shadow-lg shadow-emerald-500/25'
                    : 'bg-white/[0.04] text-slate-300 border-white/10 hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                      isActive
                        ? 'bg-[#071426]/15 text-[#071426]'
                        : 'bg-white/10 text-emerald-300'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Interactive App Frame */}
        <div className="rounded-3xl bg-[#0D213D]/90 border border-white/15 shadow-2xl shadow-black/50 overflow-hidden backdrop-blur-xl">
          {/* Top Application Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[#071426] border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-400/80" />
                <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
              </div>
              <span className="text-xs font-mono text-slate-400">
                servton.com / workspace / {activeTab}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded-full font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00D084] animate-pulse" />
                Telnyx CCF Active
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 bg-white/5 text-slate-300 border border-white/10 px-2.5 py-1 rounded-full font-mono">
                iOS · Android · Web
              </span>
            </div>
          </div>

          {/* Tab Content Body */}
          <div className="p-5 sm:p-8 min-h-[450px]">
            <AnimatePresence mode="wait">
              {/* TAB 1: AI DISPATCHER */}
              {activeTab === 'ai' && (
                <motion.div
                  key="ai"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="grid lg:grid-cols-12 gap-6 items-start"
                >
                  {/* Left: Ghost Lead Queue */}
                  <div className="lg:col-span-4 space-y-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                        Ghost Lead Queue (Live)
                      </span>
                      <span className="text-xs font-bold text-[#00D084]">3 Active</span>
                    </div>

                    {[
                      {
                        name: 'James Wilson',
                        phone: '(512) 555-0194',
                        issue: 'Burst pipe under kitchen sink',
                        time: '18s AI reply',
                        active: true,
                      },
                      {
                        name: 'Karen Morales',
                        phone: '(512) 555-0842',
                        issue: 'Water heater pilot won’t light',
                        time: '22s AI reply',
                        active: false,
                      },
                      {
                        name: 'Derek Patel',
                        phone: '(512) 555-0411',
                        issue: 'Emergency shutoff valve leak',
                        time: 'Booked · $420',
                        active: false,
                      },
                    ].map((caller) => (
                      <div
                        key={caller.phone}
                        className={`rounded-xl p-3.5 border transition-all ${
                          caller.active
                            ? 'bg-emerald-500/10 border-[#00D084]/50'
                            : 'bg-[#071426]/60 border-white/10'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-sm text-white flex items-center gap-2">
                            <PhoneMissed className="w-3.5 h-3.5 text-red-400" />
                            {caller.name}
                          </span>
                          <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/15 px-2 py-0.5 rounded-full">
                            {caller.time}
                          </span>
                        </div>
                        <div className="text-xs text-slate-400 mb-1">{caller.phone}</div>
                        <div className="text-xs text-slate-200">{caller.issue}</div>
                      </div>
                    ))}
                  </div>

                  {/* Right: Live AI Dispatcher Thread */}
                  <div className="lg:col-span-8 rounded-2xl bg-[#071426] border border-white/10 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
                      <div>
                        <div className="font-bold text-base text-white">
                          James Wilson · Missed Call Recovery
                        </div>
                        <div className="text-xs text-slate-400">
                          Auto-captured via Conditional Call Forwarding · Lead #LA-2084
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setAiAutopilot((v) => !v)}
                        className={`inline-flex items-center gap-2 text-xs font-bold px-3.5 py-2 rounded-xl border transition-all cursor-pointer ${
                          aiAutopilot
                            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                            : 'bg-blue-500/20 border-blue-400/40 text-blue-200'
                        }`}
                      >
                        {aiAutopilot ? (
                          <>
                            <Bot className="w-4 h-4" /> AI Autopilot ON (Click to Take Over)
                          </>
                        ) : (
                          <>
                            <UserCheck className="w-4 h-4" /> Human Takeover Active (Resume AI)
                          </>
                        )}
                      </button>
                    </div>

                    <div className="space-y-3.5 mb-5">
                      <div className="flex justify-end">
                        <div className="max-w-md bg-blue-600/25 border border-blue-500/35 rounded-2xl rounded-tr-sm p-3.5 text-xs sm:text-sm text-slate-100">
                          <div className="text-[10px] font-mono text-blue-300 mb-1">
                            Servton AI · Sent 18s after missed call (RCS)
                          </div>
                          Hi James! Mike&apos;s Plumbing is currently on a job. Tell me what&apos;s
                          going on or snap a quick photo — we&apos;ll get you prioritized today.
                          <div className="mt-2.5 flex items-center gap-2 text-[11px] bg-[#071426]/80 px-2.5 py-1.5 rounded-lg border border-white/10 text-emerald-300">
                            <Shield className="w-3.5 h-3.5 shrink-0" />
                            Trust Profile Card Attached · TX-PLB-84920 · 4.9★ (148 reviews)
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-start">
                        <div className="max-w-md bg-white/10 border border-white/10 rounded-2xl rounded-tl-sm p-3.5 text-xs sm:text-sm text-white">
                          <div className="text-[10px] font-mono text-slate-400 mb-1">
                            James Wilson · 42s later
                          </div>
                          Thank goodness you texted! Pipe under my kitchen sink split and I shut
                          the main valve off. Are you free around 2pm?
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <div className="max-w-md bg-emerald-500/15 border border-emerald-500/35 rounded-2xl rounded-tr-sm p-3.5 text-xs sm:text-sm text-slate-100">
                          <div className="text-[10px] font-mono text-emerald-300 mb-1">
                            {aiAutopilot
                              ? 'Servton AI · Qualification Complete'
                              : 'You (Manual Takeover)'}
                          </div>
                          {aiAutopilot
                            ? 'Got it — emergency main-line shutoff logged as High Priority. We have a 2:00 PM–3:00 PM arrival window open ($485 est.). Tap Confirm to lock it in!'
                            : 'Hey James, Mike here! Just finished up early — I can be at your place at 1:45 PM with parts on the truck.'}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3">
                      <span className="text-slate-300">
                        <strong className="text-[#00D084]">Ghost Lead Saved:</strong> Contact + Deal
                        + Transcript auto-synced to Kanban CRM
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveTab('kanban')}
                        className="text-[#00D084] hover:underline font-bold inline-flex items-center gap-1 shrink-0 ml-3 cursor-pointer"
                      >
                        View in CRM <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 2: INTERACTIVE KANBAN CRM */}
              {activeTab === 'kanban' && (
                <motion.div
                  key="kanban"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                    <div>
                      <h3 className="font-display font-bold text-lg text-white">
                        Interactive Dispatch Pipeline
                      </h3>
                      <p className="text-xs text-slate-400">
                        Click <strong className="text-emerald-300">Advance Stage →</strong> on any
                        lead card below to test real-time pipeline progression.
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="bg-[#071426] border border-white/10 rounded-xl px-3.5 py-2 text-xs">
                        <span className="text-slate-400">Pipeline: </span>
                        <span className="font-mono font-bold text-white">
                          ${totalPipeline.toLocaleString()}
                        </span>
                      </div>
                      <div className="bg-emerald-500/15 border border-emerald-500/30 rounded-xl px-3.5 py-2 text-xs">
                        <span className="text-emerald-200">Collected: </span>
                        <span className="font-mono font-bold text-[#00D084]">
                          ${paidTotal.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {(
                      [
                        { id: 'new', label: 'New Missed Lead', color: 'border-red-500/50' },
                        { id: 'quoted', label: 'Quote Sent', color: 'border-amber-500/50' },
                        { id: 'scheduled', label: 'Booked / Dispatched', color: 'border-blue-500/50' },
                        { id: 'paid', label: 'Paid + Reviewed', color: 'border-[#00D084]/60' },
                      ] as const
                    ).map((col) => {
                      const colDeals = deals.filter((d) => d.stage === col.id);
                      return (
                        <div
                          key={col.id}
                          className={`rounded-2xl bg-[#071426]/80 border-t-2 ${col.color} border-x border-b border-white/10 p-3.5 min-h-[260px] flex flex-col`}
                        >
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold text-slate-200">{col.label}</span>
                            <span className="text-[11px] font-mono bg-white/10 text-slate-300 px-2 py-0.5 rounded-full">
                              {colDeals.length}
                            </span>
                          </div>

                          <div className="space-y-3 flex-1">
                            {colDeals.map((deal) => (
                              <motion.div
                                layout
                                key={deal.id}
                                className="rounded-xl bg-[#112746] border border-white/10 p-3.5 shadow-sm"
                              >
                                <div className="flex items-center justify-between gap-2 mb-1">
                                  <span className="font-bold text-sm text-white">{deal.name}</span>
                                  <span className="font-mono text-xs font-bold text-[#00D084]">
                                    ${deal.value}
                                  </span>
                                </div>
                                <div className="text-xs text-slate-300 mb-2.5">{deal.service}</div>
                                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-3">
                                  <span className="bg-white/5 px-2 py-0.5 rounded">
                                    {deal.source}
                                  </span>
                                  <span>{deal.age}</span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => advanceDeal(deal.id)}
                                  className="w-full py-1.5 rounded-lg bg-white/10 hover:bg-[#00D084] hover:text-[#071426] text-xs font-bold text-emerald-300 transition-colors cursor-pointer"
                                >
                                  {deal.stage === 'paid' ? 'Reset to New ↺' : 'Advance Stage →'}
                                </button>
                              </motion.div>
                            ))}
                            {colDeals.length === 0 && (
                              <div className="h-24 rounded-xl border border-dashed border-white/10 flex items-center justify-center text-xs text-slate-500">
                                Empty stage
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* TAB 3: WHATSAPP BOOKING & WAITLIST */}
              {activeTab === 'whatsapp' && (
                <motion.div
                  key="whatsapp"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="grid lg:grid-cols-12 gap-6 items-stretch"
                >
                  <div className="lg:col-span-7 rounded-2xl bg-[#071426] border border-white/10 p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/10">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-full bg-[#16A34A]/20 text-[#22C55E] flex items-center justify-center">
                            <MessageCircle className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-white">
                              WhatsApp Business AI Booking Bot
                            </div>
                            <div className="text-xs text-slate-400">
                              Synced with Google Calendar · Stripe Deposit Enabled
                            </div>
                          </div>
                        </div>
                        <span className="text-[11px] font-mono bg-emerald-500/15 text-emerald-300 px-2.5 py-1 rounded-full">
                          24/7 Active
                        </span>
                      </div>

                      <div className="space-y-3 text-xs sm:text-sm">
                        <div className="bg-white/10 rounded-2xl rounded-tl-sm p-3.5 max-w-md">
                          Hi! Saw Bella Cuts on Google Maps. Do you have any Friday slots for a
                          HydraFacial or cut & style?
                        </div>
                        <div className="bg-[#16A34A]/25 border border-[#22C55E]/35 rounded-2xl rounded-tr-sm p-3.5 max-w-md ml-auto">
                          Welcome to Bella Cuts Studio! We have 2 openings with Sarah this Friday:
                          <div className="grid grid-cols-2 gap-2 mt-2.5">
                            <div className="bg-[#071426]/80 border border-emerald-400/40 rounded-lg px-2.5 py-2 text-center font-mono text-xs text-emerald-300">
                              Fri · 1:30 PM ✓
                            </div>
                            <div className="bg-[#071426]/60 border border-white/10 rounded-lg px-2.5 py-2 text-center font-mono text-xs text-slate-300">
                              Fri · 3:45 PM
                            </div>
                          </div>
                        </div>
                        <div className="bg-white/10 rounded-2xl rounded-tl-sm p-3.5 max-w-md">
                          1:30 PM is perfect! Just paid the $30 Stripe deposit link.
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-emerald-300">
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <CheckCircle2 className="w-4 h-4" /> Added to Google Calendar + 24h Reminder
                        Scheduled
                      </span>
                      <span className="font-mono font-bold">+$30 Deposit</span>
                    </div>
                  </div>

                  {/* Cancellation Waitlist Auto-Refill Card */}
                  <div className="lg:col-span-5 rounded-2xl bg-[#071426] border border-white/10 p-5 flex flex-col justify-between">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 rounded-full mb-3">
                        <Calendar className="w-3.5 h-3.5" /> Smart Waitlist Engine
                      </div>
                      <h4 className="font-display font-bold text-lg text-white mb-2">
                        Cancellation Auto-Refill
                      </h4>
                      <p className="text-xs text-slate-400 mb-5 leading-relaxed">
                        When a client cancels, Servton automatically pings your waitlisted VIPs via
                        SMS/WhatsApp so no chair or service slot sits empty.
                      </p>

                      <div className="space-y-2.5 mb-5">
                        <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3 flex items-center justify-between">
                          <div>
                            <div className="text-xs font-bold text-white">Thu 2:00 PM Slot</div>
                            <div className="text-[11px] text-slate-400">
                              {waitlistFilled
                                ? 'Refilled by Sophia R. in 4 mins!'
                                : 'Just opened · 3 waitlist matches'}
                            </div>
                          </div>
                          <span
                            className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full ${
                              waitlistFilled
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : 'bg-amber-500/20 text-amber-300'
                            }`}
                          >
                            {waitlistFilled ? 'FILLED $225' : 'OPEN SLOT'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setWaitlistFilled((v) => !v)}
                      className="w-full py-3 rounded-xl bg-[#00D084] hover:bg-[#00E896] text-[#071426] font-extrabold text-xs sm:text-sm transition-all cursor-pointer"
                    >
                      {waitlistFilled
                        ? 'Reset Waitlist Demo ↺'
                        : 'Trigger 1-Tap Waitlist Blast →'}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* TAB 4: QUOTES, INVOICES & STRIPE */}
              {activeTab === 'payments' && (
                <motion.div
                  key="payments"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="grid lg:grid-cols-12 gap-6 items-center"
                >
                  <div className="lg:col-span-7 rounded-2xl bg-white text-[#071426] p-6 shadow-xl">
                    <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          Invoice #SV-4092 · Email-Primary + SMS Nudge
                        </div>
                        <div className="font-display font-extrabold text-xl text-[#071426]">
                          Mike&apos;s Plumbing & Drain
                        </div>
                      </div>
                      <span
                        className={`text-xs font-mono font-bold px-3 py-1 rounded-full ${
                          invoiceSent
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {invoiceSent ? 'SENT + PAID' : 'READY TO SEND'}
                      </span>
                    </div>

                    <div className="space-y-2.5 text-sm mb-5">
                      <div className="flex justify-between py-2 border-b border-slate-100">
                        <span className="text-slate-600">Emergency copper line replacement</span>
                        <span className="font-mono font-bold">$360.00</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-slate-100">
                        <span className="text-slate-600">Shutoff valve + parts kit</span>
                        <span className="font-mono font-bold">$125.00</span>
                      </div>
                      <div className="flex justify-between py-2 text-base font-extrabold">
                        <span>Total Due</span>
                        <span className="font-mono text-emerald-700">$485.00</span>
                      </div>
                    </div>

                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 mb-5 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-slate-600 font-medium">
                        Accepted: Apple Pay · Cards · ACH (0.8% max $5) · PayPal
                      </span>
                      <span className="font-bold text-emerald-700">0% Servton Markup</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setInvoiceSent((v) => !v)}
                      className="w-full py-3 rounded-xl bg-[#071426] hover:bg-[#132C4E] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4 text-[#00D084]" />
                      {invoiceSent
                        ? 'Invoice Paid + 5★ Google Review Requested ✓'
                        : 'Send Invoice + Bundle Google Review Link'}
                    </button>
                  </div>

                  <div className="lg:col-span-5 space-y-4">
                    <div className="rounded-2xl bg-[#071426] border border-white/10 p-5">
                      <div className="text-xs font-mono uppercase tracking-wider text-[#00D084] mb-2">
                        Zero Payment Markup Guarantee
                      </div>
                      <h4 className="font-display font-bold text-xl text-white mb-2">
                        Keep every dollar you earn.
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed mb-4">
                        Stripe&apos;s standard rates pass straight through to your bank account
                        (2.9% + $0.30 card · 0.8% ACH capped at $5). Servton never skims a hidden
                        percentage off your invoices.
                      </p>
                      <div className="flex items-center gap-2 text-xs text-amber-300 bg-amber-500/10 border border-amber-500/25 rounded-xl p-3">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400 shrink-0" />
                        One final RCS message sends both the payment link and your 1-tap Google
                        review request together.
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 5: DONE-FOR-YOU WEBSITE & SEO */}
              {activeTab === 'seo' && (
                <motion.div
                  key="seo"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="grid lg:grid-cols-12 gap-6 items-center"
                >
                  <div className="lg:col-span-7 rounded-2xl bg-[#071426] border border-white/10 p-5">
                    <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/10">
                      <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                        <Globe className="w-4 h-4 text-[#00D084]" />
                        mikesplumbing.servton.site
                      </div>
                      <span className="text-[11px] font-bold bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full">
                        Live · SSL + JSON-LD SEO
                      </span>
                    </div>

                    <div className="rounded-xl bg-gradient-to-br from-[#132C4E] to-[#0B1F3A] border border-white/10 p-5 mb-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="font-display font-extrabold text-lg text-white">
                          Mike&apos;s Plumbing · Austin, TX
                        </div>
                        <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-400" /> 4.9 (148)
                        </div>
                      </div>
                      <p className="text-xs text-slate-300 mb-4">
                        24/7 Emergency Plumbing, Water Heaters & Drain Cleaning · Licensed & Insured
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="bg-[#00D084] text-[#071426] text-xs font-bold px-3 py-1.5 rounded-lg">
                          Tap to Call (Tracked)
                        </span>
                        <span className="bg-white/10 text-white text-xs font-semibold px-3 py-1.5 rounded-lg">
                          WhatsApp AI Chat
                        </span>
                        <span className="bg-white/10 text-white text-xs font-semibold px-3 py-1.5 rounded-lg">
                          Book Online
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div className="rounded-xl bg-white/[0.04] p-3">
                        <div className="font-mono font-bold text-lg text-[#00D084]">94/100</div>
                        <div className="text-[11px] text-slate-400">Local SEO Score</div>
                      </div>
                      <div className="rounded-xl bg-white/[0.04] p-3">
                        <div className="font-mono font-bold text-lg text-white">#2</div>
                        <div className="text-[11px] text-slate-400">&quot;plumber near me&quot;</div>
                      </div>
                      <div className="rounded-xl bg-white/[0.04] p-3">
                        <div className="font-mono font-bold text-lg text-blue-400">+38%</div>
                        <div className="text-[11px] text-slate-400">Google Map Clicks</div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-4">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-300 bg-blue-500/15 border border-blue-500/30 px-3 py-1 rounded-full">
                      <Sparkles className="w-3.5 h-3.5" /> Optional Add-On · $149 once + $5/mo
                    </div>
                    <h4 className="font-display font-extrabold text-2xl text-white">
                      Your mobile-first website & Local SEO, done for you.
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Don&apos;t pay an agency $3,000 for a static brochure. Servton auto-generates
                      a fast, Google-optimized site with live reviews, FAQs, click-to-call
                      tracking, and an embedded AI chat widget — ready in minutes.
                    </p>
                    <div className="flex items-center gap-2 text-xs text-emerald-300 font-semibold">
                      <TrendingUp className="w-4 h-4" /> Custom domain support included
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
