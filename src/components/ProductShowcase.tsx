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
      className="py-22 lg:py-28 bg-gradient-to-br from-[#042530] via-[#073B4C] to-[#042530] text-white relative overflow-hidden grid-pattern-dark"
    >
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[520px] rounded-full bg-[#F24E29]/12 blur-[140px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FF9B82] bg-[#F24E29]/15 border border-[#F24E29]/40 px-4 py-1.5 rounded-full mb-4">
            Interactive Servton OS GUI
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            One clean command center. Built for phones &amp; field crews.
          </h2>
          <p className="text-lg sm:text-xl text-[#D6E7ED] leading-relaxed">
            Click through the real Servton application modules below — designed for zero-training
            adoption on desktop, tablet, and mobile.
          </p>
        </div>

        {/* Module Tab Bar */}
        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm sm:text-base font-bold border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#F24E29] text-white border-[#F24E29] shadow-lg shadow-[#F24E29]/30'
                    : 'bg-white/[0.06] text-[#D6E7ED] border-white/15 hover:bg-white/[0.12] hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`text-xs font-mono px-2 py-0.5 rounded-md ${
                      isActive ? 'bg-black/20 text-white' : 'bg-white/12 text-[#FF9B82]'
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
        <div className="rounded-3xl bg-[#042530]/95 border border-white/18 shadow-2xl shadow-black/50 overflow-hidden backdrop-blur-xl">
          {/* Top Application Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-[#031B24] border-b border-white/12">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#F24E29]" />
                <span className="w-3 h-3 rounded-full bg-amber-400/90" />
                <span className="w-3 h-3 rounded-full bg-white/80" />
              </div>
              <span className="text-xs sm:text-sm font-mono text-[#9EC1CC]">
                servton.com / workspace / {activeTab}
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-2 bg-[#F24E29]/18 text-[#FFA58E] border border-[#F24E29]/40 px-3 py-1 rounded-full font-bold">
                <span className="w-2 h-2 rounded-full bg-[#F24E29] animate-pulse" />
                Telnyx CCF Active
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 bg-white/8 text-[#D6E7ED] border border-white/12 px-3 py-1 rounded-full font-mono">
                iOS · Android · Web
              </span>
            </div>
          </div>

          {/* Tab Content Body */}
          <div className="p-6 sm:p-8 min-h-[470px]">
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
                      <span className="text-xs sm:text-sm font-mono uppercase tracking-wider text-[#9EC1CC] font-bold">
                        Ghost Lead Queue (Live)
                      </span>
                      <span className="text-sm font-bold text-[#FF7A59]">3 Active</span>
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
                        className={`rounded-xl p-4 border transition-all ${
                          caller.active
                            ? 'bg-[#F24E29]/14 border-[#F24E29]/55'
                            : 'bg-[#073B4C]/60 border-white/12'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="font-bold text-base text-white flex items-center gap-2">
                            <PhoneMissed className="w-4 h-4 text-[#FF6A45]" />
                            {caller.name}
                          </span>
                          <span className="text-xs font-mono font-bold text-[#FFB19D] bg-[#F24E29]/20 px-2.5 py-0.5 rounded-full">
                            {caller.time}
                          </span>
                        </div>
                        <div className="text-xs text-[#A5C6D1] mb-1">{caller.phone}</div>
                        <div className="text-sm text-white/95">{caller.issue}</div>
                      </div>
                    ))}
                  </div>

                  {/* Right: Live AI Dispatcher Thread */}
                  <div className="lg:col-span-8 rounded-2xl bg-[#073B4C] border border-white/15 p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/15">
                      <div>
                        <div className="font-bold text-lg text-white">
                          James Wilson · Missed Call Recovery
                        </div>
                        <div className="text-sm text-[#B8D4DE]">
                          Auto-captured via Conditional Call Forwarding · Lead #SV-2084
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setAiAutopilot((v) => !v)}
                        className={`inline-flex items-center gap-2 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl border transition-all cursor-pointer ${
                          aiAutopilot
                            ? 'bg-[#F24E29] border-[#F24E29] text-white'
                            : 'bg-white text-[#042530] border-white'
                        }`}
                      >
                        {aiAutopilot ? (
                          <>
                            <Bot className="w-4 h-4" /> AI Autopilot ON (Take Over)
                          </>
                        ) : (
                          <>
                            <UserCheck className="w-4 h-4" /> Human Takeover Active (Resume AI)
                          </>
                        )}
                      </button>
                    </div>

                    <div className="space-y-4 mb-5">
                      <div className="flex justify-end">
                        <div className="max-w-lg bg-[#042530] border border-[#F24E29]/40 rounded-2xl rounded-tr-sm p-4 text-sm sm:text-base text-white leading-relaxed">
                          <div className="text-xs font-mono text-[#FF8C70] mb-1.5 font-bold">
                            Servton AI · Sent 18s after missed call (RCS)
                          </div>
                          Hi James! Mike&apos;s Plumbing is currently on a job. Tell me what&apos;s
                          going on or snap a quick photo — we&apos;ll get you prioritized today.
                          <div className="mt-3 flex items-center gap-2 text-xs bg-[#073B4C] px-3 py-2 rounded-lg border border-white/15 text-white font-semibold">
                            <Shield className="w-4 h-4 text-[#FF6A45] shrink-0" />
                            Trust Profile Card Attached · TX-PLB-84920 · 4.9★ (148 reviews)
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-start">
                        <div className="max-w-lg bg-white/14 border border-white/15 rounded-2xl rounded-tl-sm p-4 text-sm sm:text-base text-white leading-relaxed">
                          <div className="text-xs font-mono text-[#B8D4DE] mb-1.5 font-bold">
                            James Wilson · 42s later
                          </div>
                          Thank goodness you texted! Pipe under my kitchen sink split and I shut
                          the main valve off. Are you free around 2pm?
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <div className="max-w-lg bg-[#042530] border border-white/20 rounded-2xl rounded-tr-sm p-4 text-sm sm:text-base text-white leading-relaxed">
                          <div className="text-xs font-mono text-emerald-300 mb-1.5 font-bold">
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

                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm bg-[#042530]/80 border border-white/12 rounded-xl px-4 py-3.5">
                      <span className="text-[#DCEAF0]">
                        <strong className="text-[#FF7A59]">Ghost Lead Saved:</strong> Contact + Deal
                        + Transcript auto-synced to Kanban CRM
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveTab('kanban')}
                        className="text-white hover:text-[#FF8C70] font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                      >
                        View in CRM <ArrowRight className="w-4 h-4 text-[#FF6A45]" />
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
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="font-display font-bold text-xl text-white">
                        Interactive Dispatch Pipeline
                      </h3>
                      <p className="text-sm text-[#B8D4DE]">
                        Click <strong className="text-[#FF8C70]">Advance Stage →</strong> on any
                        lead card below to test real-time pipeline progression.
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="bg-[#073B4C] border border-white/15 rounded-xl px-4 py-2.5 text-sm">
                        <span className="text-[#B8D4DE]">Pipeline: </span>
                        <span className="font-mono font-bold text-white">
                          ${totalPipeline.toLocaleString()}
                        </span>
                      </div>
                      <div className="bg-[#F24E29]/20 border border-[#F24E29]/45 rounded-xl px-4 py-2.5 text-sm">
                        <span className="text-[#FFD6CB]">Collected: </span>
                        <span className="font-mono font-bold text-white">
                          ${paidTotal.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {(
                      [
                        { id: 'new', label: 'New Missed Lead', color: 'border-[#F24E29]' },
                        { id: 'quoted', label: 'Quote Sent', color: 'border-amber-400' },
                        { id: 'scheduled', label: 'Booked / Dispatched', color: 'border-sky-400' },
                        { id: 'paid', label: 'Paid + Reviewed', color: 'border-emerald-400' },
                      ] as const
                    ).map((col) => {
                      const colDeals = deals.filter((d) => d.stage === col.id);
                      return (
                        <div
                          key={col.id}
                          className={`rounded-2xl bg-[#073B4C]/70 border-t-4 ${col.color} border-x border-b border-white/12 p-4 min-h-[280px] flex flex-col`}
                        >
                          <div className="flex items-center justify-between mb-3.5">
                            <span className="text-sm font-bold text-white">{col.label}</span>
                            <span className="text-xs font-mono font-bold bg-white/12 text-white px-2.5 py-0.5 rounded-full">
                              {colDeals.length}
                            </span>
                          </div>

                          <div className="space-y-3 flex-1">
                            {colDeals.map((deal) => (
                              <motion.div
                                layout
                                key={deal.id}
                                className="rounded-xl bg-[#042530] border border-white/15 p-4 shadow-sm"
                              >
                                <div className="flex items-center justify-between gap-2 mb-1.5">
                                  <span className="font-bold text-base text-white">
                                    {deal.name}
                                  </span>
                                  <span className="font-mono text-sm font-extrabold text-[#FF7A59]">
                                    ${deal.value}
                                  </span>
                                </div>
                                <div className="text-sm text-[#D6E7ED] mb-3">{deal.service}</div>
                                <div className="flex items-center justify-between text-xs text-[#9EC1CC] mb-3.5">
                                  <span className="bg-white/8 px-2.5 py-0.5 rounded">
                                    {deal.source}
                                  </span>
                                  <span>{deal.age}</span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => advanceDeal(deal.id)}
                                  className="w-full py-2 rounded-lg bg-white/12 hover:bg-[#F24E29] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                                >
                                  {deal.stage === 'paid' ? 'Reset to New ↺' : 'Advance Stage →'}
                                </button>
                              </motion.div>
                            ))}
                            {colDeals.length === 0 && (
                              <div className="h-28 rounded-xl border border-dashed border-white/15 flex items-center justify-center text-sm text-[#9EC1CC]">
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
                  <div className="lg:col-span-7 rounded-2xl bg-[#073B4C] border border-white/15 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/15">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[#16A34A]/25 text-emerald-300 flex items-center justify-center">
                            <MessageCircle className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-base font-bold text-white">
                              WhatsApp Business AI Booking Bot
                            </div>
                            <div className="text-xs sm:text-sm text-[#B8D4DE]">
                              Synced with Google Calendar · Stripe Deposit Enabled
                            </div>
                          </div>
                        </div>
                        <span className="text-xs font-mono font-bold bg-emerald-500/20 text-emerald-200 px-3 py-1 rounded-full">
                          24/7 Active
                        </span>
                      </div>

                      <div className="space-y-3.5 text-sm sm:text-base">
                        <div className="bg-white/14 rounded-2xl rounded-tl-sm p-4 max-w-md leading-relaxed">
                          Hi! Saw Bella Cuts on Google Maps. Do you have any Friday slots for a
                          HydraFacial or cut &amp; style?
                        </div>
                        <div className="bg-[#042530] border border-emerald-400/35 rounded-2xl rounded-tr-sm p-4 max-w-md ml-auto leading-relaxed">
                          Welcome to Bella Cuts Studio! We have 2 openings with Sarah this Friday:
                          <div className="grid grid-cols-2 gap-2.5 mt-3">
                            <div className="bg-[#073B4C] border border-emerald-400/50 rounded-lg px-3 py-2 text-center font-mono text-xs sm:text-sm text-emerald-200 font-bold">
                              Fri · 1:30 PM ✓
                            </div>
                            <div className="bg-white/8 border border-white/15 rounded-lg px-3 py-2 text-center font-mono text-xs sm:text-sm text-[#D6E7ED]">
                              Fri · 3:45 PM
                            </div>
                          </div>
                        </div>
                        <div className="bg-white/14 rounded-2xl rounded-tl-sm p-4 max-w-md">
                          1:30 PM is perfect! Just paid the $30 Stripe deposit link.
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-sm text-emerald-200">
                      <span className="inline-flex items-center gap-2 font-semibold">
                        <CheckCircle2 className="w-4 h-4" /> Added to Google Calendar + 24h Reminder
                      </span>
                      <span className="font-mono font-bold text-white">+$30 Deposit</span>
                    </div>
                  </div>

                  {/* Cancellation Waitlist Auto-Refill Card */}
                  <div className="lg:col-span-5 rounded-2xl bg-[#073B4C] border border-white/15 p-6 flex flex-col justify-between">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#FFA58E] bg-[#F24E29]/20 border border-[#F24E29]/40 px-3 py-1 rounded-full mb-4">
                        <Calendar className="w-4 h-4" /> Smart Waitlist Engine
                      </div>
                      <h4 className="font-display font-bold text-2xl text-white mb-2.5">
                        Cancellation Auto-Refill
                      </h4>
                      <p className="text-sm sm:text-base text-[#D6E7ED] mb-6 leading-relaxed">
                        When a client cancels, Servton automatically pings your waitlisted VIPs via
                        SMS/WhatsApp so no chair or service slot sits empty.
                      </p>

                      <div className="rounded-xl bg-[#042530] border border-white/15 p-4 flex items-center justify-between mb-5">
                        <div>
                          <div className="text-sm font-bold text-white">Thu 2:00 PM Slot</div>
                          <div className="text-xs sm:text-sm text-[#B8D4DE]">
                            {waitlistFilled
                              ? 'Refilled by Sophia R. in 4 mins!'
                              : 'Just opened · 3 waitlist matches'}
                          </div>
                        </div>
                        <span
                          className={`text-xs font-mono font-bold px-3 py-1 rounded-full ${
                            waitlistFilled
                              ? 'bg-emerald-500/25 text-emerald-200'
                              : 'bg-[#F24E29]/25 text-[#FFA58E]'
                          }`}
                        >
                          {waitlistFilled ? 'FILLED $225' : 'OPEN SLOT'}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setWaitlistFilled((v) => !v)}
                      className="w-full py-3.5 rounded-xl bg-[#F24E29] hover:bg-[#FF623D] text-white font-extrabold text-sm sm:text-base transition-all cursor-pointer"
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
                  <div className="lg:col-span-7 rounded-2xl bg-white text-[#052B38] p-6 sm:p-7 shadow-xl">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[#D4E3E8]">
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-[#547480]">
                          Invoice #SV-4092 · Email-Primary + SMS Nudge
                        </div>
                        <div className="font-display font-extrabold text-2xl text-[#052B38]">
                          Mike&apos;s Plumbing &amp; Drain
                        </div>
                      </div>
                      <span
                        className={`text-xs sm:text-sm font-mono font-bold px-3 py-1 rounded-full ${
                          invoiceSent
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-[#F24E29]/12 text-[#C93B1B]'
                        }`}
                      >
                        {invoiceSent ? 'SENT + PAID' : 'READY TO SEND'}
                      </span>
                    </div>

                    <div className="space-y-3 text-base mb-5">
                      <div className="flex justify-between py-2 border-b border-slate-100">
                        <span className="text-[#3A5A66]">Emergency copper line replacement</span>
                        <span className="font-mono font-bold">$360.00</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-slate-100">
                        <span className="text-[#3A5A66]">Shutoff valve + parts kit</span>
                        <span className="font-mono font-bold">$125.00</span>
                      </div>
                      <div className="flex justify-between py-2 text-lg font-extrabold">
                        <span>Total Due</span>
                        <span className="font-mono text-[#073B4C]">$485.00</span>
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#F4F8F9] border border-[#D4E3E8] p-4 mb-5 flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span className="text-[#3A5A66] font-medium">
                        Apple Pay · Cards · ACH (0.8% max $5) · PayPal
                      </span>
                      <span className="font-extrabold text-[#F24E29]">0% Servton Markup</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setInvoiceSent((v) => !v)}
                      className="w-full py-4 rounded-xl bg-[#F24E29] hover:bg-[#FF623D] text-white font-extrabold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      {invoiceSent
                        ? 'Invoice Paid + 5★ Google Review Requested ✓'
                        : 'Send Invoice + Bundle Google Review Link'}
                    </button>
                  </div>

                  <div className="lg:col-span-5 space-y-4">
                    <div className="rounded-2xl bg-[#073B4C] border border-white/15 p-6">
                      <div className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-[#FF7A59] mb-2">
                        Zero Payment Markup Guarantee
                      </div>
                      <h4 className="font-display font-bold text-2xl text-white mb-3">
                        Keep every dollar you earn.
                      </h4>
                      <p className="text-base text-[#DCEAF0] leading-relaxed mb-5">
                        Stripe&apos;s standard rates pass straight through to your bank account
                        (2.9% + $0.30 card · 0.8% ACH capped at $5). Servton never skims a hidden
                        percentage off your invoices.
                      </p>
                      <div className="flex items-start gap-2.5 text-sm text-amber-200 bg-amber-500/15 border border-amber-400/30 rounded-xl p-4">
                        <Star className="w-5 h-5 fill-amber-400 text-amber-400 shrink-0 mt-0.5" />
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
                  <div className="lg:col-span-7 rounded-2xl bg-[#073B4C] border border-white/15 p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/15">
                      <div className="flex items-center gap-2 text-sm font-mono text-white">
                        <Globe className="w-4 h-4 text-[#FF7A59]" />
                        mikesplumbing.servton.site
                      </div>
                      <span className="text-xs font-bold bg-emerald-500/20 text-emerald-200 px-3 py-1 rounded-full">
                        Live · SSL + JSON-LD SEO
                      </span>
                    </div>

                    <div className="rounded-xl bg-[#042530] border border-white/15 p-5 mb-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="font-display font-extrabold text-xl text-white">
                          Mike&apos;s Plumbing · Austin, TX
                        </div>
                        <div className="flex items-center gap-1 text-amber-400 text-sm font-bold">
                          <Star className="w-4 h-4 fill-amber-400" /> 4.9 (148)
                        </div>
                      </div>
                      <p className="text-sm text-[#D6E7ED] mb-4">
                        24/7 Emergency Plumbing, Water Heaters &amp; Drain Cleaning · Licensed &amp;
                        Insured
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        <span className="bg-[#F24E29] text-white text-xs sm:text-sm font-bold px-3.5 py-2 rounded-lg">
                          Tap to Call (Tracked)
                        </span>
                        <span className="bg-white/12 text-white text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-lg">
                          WhatsApp AI Chat
                        </span>
                        <span className="bg-white/12 text-white text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-lg">
                          Book Online
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div className="rounded-xl bg-[#042530]/80 p-3.5">
                        <div className="font-mono font-extrabold text-xl text-[#FF7A59]">
                          94/100
                        </div>
                        <div className="text-xs text-[#B8D4DE] mt-0.5">Local SEO Score</div>
                      </div>
                      <div className="rounded-xl bg-[#042530]/80 p-3.5">
                        <div className="font-mono font-extrabold text-xl text-white">#2</div>
                        <div className="text-xs text-[#B8D4DE] mt-0.5">&quot;plumber near me&quot;</div>
                      </div>
                      <div className="rounded-xl bg-[#042530]/80 p-3.5">
                        <div className="font-mono font-extrabold text-xl text-emerald-300">
                          +38%
                        </div>
                        <div className="text-xs text-[#B8D4DE] mt-0.5">Google Map Clicks</div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-4">
                    <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#FFA58E] bg-[#F24E29]/20 border border-[#F24E29]/40 px-3.5 py-1.5 rounded-full">
                      <Sparkles className="w-4 h-4" /> Optional Add-On · $149 once + $5/mo
                    </div>
                    <h4 className="font-display font-extrabold text-3xl text-white">
                      Your mobile-first website &amp; Local SEO, done for you.
                    </h4>
                    <p className="text-base text-[#DCEAF0] leading-relaxed">
                      Don&apos;t pay an agency $3,000 for a static brochure. Servton auto-generates
                      a fast, Google-optimized site with live reviews, FAQs, click-to-call
                      tracking, and an embedded AI chat widget — ready in minutes.
                    </p>
                    <div className="flex items-center gap-2 text-sm text-[#FF9B82] font-bold">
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
