import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Headphones,
  Kanban,
  MessageCircle,
  CreditCard,
  Globe,
  PhoneMissed,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Send,
  Mail,
} from 'lucide-react';

type TabId = 'ai' | 'kanban' | 'whatsapp' | 'payments' | 'website';

interface BoardLead {
  id: string;
  name: string;
  service: string;
  stage: 'new' | 'quoted' | 'scheduled' | 'paid';
  source: string;
  note: string;
}

const initialLeads: BoardLead[] = [
  {
    id: '1',
    name: 'James (Example)',
    service: 'Pipe leak, kitchen',
    stage: 'new',
    source: 'Missed call',
    note: 'Urgent · Text agreed',
  },
  {
    id: '2',
    name: 'Example customer 2',
    service: 'AC warm air check',
    stage: 'quoted',
    source: 'Photo form',
    note: 'Draft quote sent',
  },
  {
    id: '3',
    name: 'Example customer 3',
    service: 'Haircut appointment',
    stage: 'scheduled',
    source: 'Online booking',
    note: 'Day-before reminder set',
  },
  {
    id: '4',
    name: 'Example customer 4',
    service: 'Panel inspection',
    stage: 'paid',
    source: 'Missed call',
    note: 'Paid via Stripe · Review email sent',
  },
];

const tabs: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: 'ai', label: 'AI Dispatcher', icon: Headphones },
  { id: 'kanban', label: 'Lead board', icon: Kanban },
  { id: 'whatsapp', label: 'WhatsApp chat', icon: MessageCircle },
  { id: 'payments', label: 'Quotes and payments', icon: CreditCard },
  { id: 'website', label: 'Website add-on', icon: Globe },
];

export const ProductShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('ai');
  const [leads, setLeads] = useState<BoardLead[]>(initialLeads);
  const [quoteSent, setQuoteSent] = useState(false);

  const stageOrder: BoardLead['stage'][] = ['new', 'quoted', 'scheduled', 'paid'];

  const advanceLead = (id: string) => {
    setLeads((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        const idx = stageOrder.indexOf(d.stage);
        const nextStage = stageOrder[(idx + 1) % stageOrder.length];
        return { ...d, stage: nextStage };
      })
    );
  };

  return (
    <section
      id="platform"
      className="py-22 lg:py-28 bg-[#04232E] text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-white bg-[#D93815] px-4 py-1.5 rounded-full mb-4 shadow-sm">
            Example
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            See how Servton works
          </h2>
          <p className="text-lg sm:text-xl text-[#EAF4F7] leading-relaxed">
            Click through these example screens to see how missed calls, leads, messages, quotes
            and payments fit together.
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
                    ? 'bg-[#D93815] text-white border-[#D93815] shadow-lg shadow-[#F24E29]/30'
                    : 'bg-white/[0.06] text-[#EAF4F7] border-white/15 hover:bg-white/[0.12] hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Example Frame */}
        <div className="rounded-3xl bg-[#042530]/95 border border-white/18 shadow-2xl shadow-black/50 overflow-hidden backdrop-blur-xl">
          {/* Top Application Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-[#031B24] border-b border-white/12">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#D93815]" />
                <span className="w-3 h-3 rounded-full bg-amber-400/90" />
                <span className="w-3 h-3 rounded-full bg-white/80" />
              </div>
              <span className="text-xs sm:text-sm font-mono text-[#C8E0E8]">
                Example screen · {tabs.find((t) => t.id === activeTab)?.label}
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-2 bg-white/12 text-white px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                Example
              </span>
            </div>
          </div>

          {/* Tab Content Body */}
          <div className="p-6 sm:p-8 min-h-[450px]">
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
                  {/* Left: Example Missed Call List */}
                  <div className="lg:col-span-4 space-y-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs sm:text-sm font-mono uppercase tracking-wider text-[#C8E0E8] font-bold">
                        Example Call Log
                      </span>
                      <span className="text-xs font-bold text-[#FF9578] uppercase">Example</span>
                    </div>

                    {[
                      {
                        name: 'James (Example)',
                        issue: 'Pipe leak, kitchen',
                        status: 'Urgent · Text agreed',
                        active: true,
                      },
                      {
                        name: 'Example caller 2',
                        issue: 'Water heater pilot will not light',
                        status: 'Details taken',
                        active: false,
                      },
                      {
                        name: 'Example caller 3',
                        issue: 'Shutoff valve question',
                        status: 'Callback requested',
                        active: false,
                      },
                    ].map((caller) => (
                      <div
                        key={caller.name}
                        className={`rounded-xl p-4 border transition-all ${
                          caller.active
                            ? 'bg-[#0C5066] border-[#FF8A6B]'
                            : 'bg-[#073B4C]/60 border-white/12'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5 gap-2">
                          <span className="font-bold text-base text-white flex items-center gap-2">
                            <PhoneMissed className="w-4 h-4 text-[#FF8A6B] shrink-0" />
                            {caller.name}
                          </span>
                          <span className="text-xs font-mono font-bold text-white bg-[#D93815] px-2.5 py-0.5 rounded-full shrink-0">
                            {caller.status}
                          </span>
                        </div>
                        <div className="text-sm text-white/95">{caller.issue}</div>
                      </div>
                    ))}
                  </div>

                  {/* Right: Exact W-19 Call Transcript */}
                  <div className="lg:col-span-8 rounded-2xl bg-[#073B4C] border border-white/15 p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/15">
                      <div>
                        <div className="font-bold text-lg text-white">
                          Example missed call · AI Dispatcher
                        </div>
                        <div className="text-sm text-[#C8E0E8]">
                          Takes details, asks permission before texting, and passes the lead to you.
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold uppercase tracking-wider bg-[#042530] text-[#FFA891] border border-white/15 px-3 py-1 rounded-full">
                        Example
                      </span>
                    </div>

                    <div className="space-y-3.5 mb-5">
                      <div className="bg-[#042530] border border-[#F24E29]/40 rounded-2xl p-4 text-sm sm:text-base text-white leading-relaxed">
                        <strong className="text-[#FFA891]">AI Dispatcher (on the call):</strong>{' '}
                        Hi, you&apos;ve reached Mike&apos;s Plumbing. I&apos;m the AI dispatcher,
                        and this call may be recorded. What&apos;s going on?
                      </div>

                      <div className="bg-white/14 border border-white/15 rounded-2xl p-4 text-sm sm:text-base text-white leading-relaxed">
                        <strong className="text-[#C8E0E8]">James:</strong> A pipe split under my
                        kitchen sink.
                      </div>

                      <div className="bg-[#042530] border border-[#F24E29]/40 rounded-2xl p-4 text-sm sm:text-base text-white leading-relaxed">
                        <strong className="text-[#FFA891]">AI Dispatcher:</strong> Got it. Can
                        Mike&apos;s Plumbing send you text updates about this request, including a
                        link to review your details? Message and data rates may apply, and you can
                        reply STOP at any time to stop.
                      </div>

                      <div className="bg-white/14 border border-white/15 rounded-2xl p-4 text-sm sm:text-base text-white leading-relaxed">
                        <strong className="text-[#C8E0E8]">James:</strong> Yes.
                      </div>

                      <div className="bg-[#02151C] border border-emerald-400/40 rounded-2xl p-4 text-sm sm:text-base text-white leading-relaxed">
                        <strong className="text-emerald-300">Lead board:</strong> Urgent. Pipe
                        leak, kitchen. Text agreed. Alert sent to Mike.
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm bg-[#042530]/80 border border-white/12 rounded-xl px-4 py-3.5">
                      <span className="text-[#EAF4F7]">
                        The AI Dispatcher does not quote prices, book jobs or promise arrival
                        times. You decide the price and the time.
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveTab('kanban')}
                        className="text-white hover:text-[#FFA891] font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                      >
                        See Lead board <ArrowRight className="w-4 h-4 text-[#FF8A6B]" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 2: LEAD BOARD */}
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
                        Example Lead Board
                      </h3>
                      <p className="text-sm text-[#C8E0E8]">
                        Every missed call, voicemail and web form appears in one place. Click a
                        card to move it along the example board.
                      </p>
                    </div>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider bg-white/12 text-white px-3 py-1.5 rounded-full">
                      Example
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {(
                      [
                        { id: 'new', label: 'New', color: 'border-[#D93815]' },
                        { id: 'quoted', label: 'Quoted', color: 'border-amber-400' },
                        { id: 'scheduled', label: 'Scheduled', color: 'border-sky-400' },
                        { id: 'paid', label: 'Paid', color: 'border-emerald-400' },
                      ] as const
                    ).map((col) => {
                      const colLeads = leads.filter((d) => d.stage === col.id);
                      return (
                        <div
                          key={col.id}
                          className={`rounded-2xl bg-[#073B4C]/70 border-t-4 ${col.color} border-x border-b border-white/12 p-4 min-h-[260px] flex flex-col`}
                        >
                          <div className="flex items-center justify-between mb-3.5">
                            <span className="text-sm font-bold text-white">{col.label}</span>
                            <span className="text-xs font-mono font-bold bg-white/12 text-white px-2.5 py-0.5 rounded-full">
                              {colLeads.length}
                            </span>
                          </div>

                          <div className="space-y-3 flex-1">
                            {colLeads.map((lead) => (
                              <motion.div
                                layout
                                key={lead.id}
                                className="rounded-xl bg-[#042530] border border-white/15 p-4 shadow-sm"
                              >
                                <div className="font-bold text-base text-white mb-1">
                                  {lead.name}
                                </div>
                                <div className="text-sm text-[#EAF4F7] mb-2">{lead.service}</div>
                                <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-[#C8E0E8] mb-3">
                                  <span className="bg-white/8 px-2.5 py-0.5 rounded">
                                    {lead.source}
                                  </span>
                                  <span>{lead.note}</span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => advanceLead(lead.id)}
                                  className="w-full py-2 rounded-lg bg-white/12 hover:bg-[#D93815] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                                >
                                  {lead.stage === 'paid' ? 'Move back to New ↺' : 'Move to next stage →'}
                                </button>
                              </motion.div>
                            ))}
                            {colLeads.length === 0 && (
                              <div className="h-24 rounded-xl border border-dashed border-white/15 flex items-center justify-center text-sm text-[#C8E0E8]">
                                Empty column
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* TAB 3: WHATSAPP CHAT */}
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
                              WhatsApp chat · Example Hair Studio
                            </div>
                            <div className="text-xs sm:text-sm text-[#C8E0E8]">
                              Customer starts a chat from your website or Google profile
                            </div>
                          </div>
                        </div>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider bg-white/15 text-white px-3 py-1 rounded-full">
                          Example
                        </span>
                      </div>

                      <div className="space-y-3.5 text-sm sm:text-base">
                        <div className="bg-white/14 rounded-2xl rounded-tl-sm p-4 max-w-md leading-relaxed">
                          <div className="text-xs font-mono text-[#C8E0E8] mb-1 font-bold">
                            Customer (Example)
                          </div>
                          Hi! I found your shop on Google. Do you have any Friday openings for a
                          haircut?
                        </div>
                        <div className="bg-[#042530] border border-emerald-400/35 rounded-2xl rounded-tr-sm p-4 max-w-md ml-auto leading-relaxed">
                          <div className="text-xs font-mono text-emerald-300 mb-1 font-bold">
                            Example Hair Studio
                          </div>
                          Hi! Yes, we have Friday at 1:30 PM or 3:45 PM open for a haircut. You can
                          pick your time and leave a deposit using our booking link.
                        </div>
                        <div className="bg-white/14 rounded-2xl rounded-tl-sm p-4 max-w-md leading-relaxed">
                          <div className="text-xs font-mono text-[#C8E0E8] mb-1 font-bold">
                            Customer (Example)
                          </div>
                          Thanks! I booked Friday at 1:30 PM.
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-sm text-emerald-200">
                      <span className="inline-flex items-center gap-2 font-semibold">
                        <CheckCircle2 className="w-4 h-4" /> Synced with Google or Outlook calendar
                      </span>
                    </div>
                  </div>

                  {/* Waitlist Card (Pro) */}
                  <div className="lg:col-span-5 rounded-2xl bg-[#073B4C] border border-white/15 p-6 flex flex-col justify-between">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-white bg-[#042530] border border-white/15 px-3 py-1 rounded-full mb-4">
                        <Calendar className="w-4 h-4 text-[#FF9578]" /> Pro plan · Waitlist
                      </div>
                      <h4 className="font-display font-bold text-2xl text-white mb-2.5">
                        Waitlist to fill cancelled slots
                      </h4>
                      <p className="text-sm sm:text-base text-[#EAF4F7] mb-6 leading-relaxed">
                        On the Pro plan, customers can book online, get confirmations and
                        day-before reminders, and join your waitlist when an earlier slot opens up.
                      </p>

                      <div className="rounded-xl bg-[#042530] border border-white/15 p-4">
                        <div className="text-xs font-mono uppercase tracking-wider text-[#FFA891] mb-1">
                          Example slot
                        </div>
                        <div className="text-sm font-bold text-white">Thursday 2:00 PM — Haircut</div>
                        <div className="text-xs sm:text-sm text-[#C8E0E8] mt-1">
                          Cancelled slot offered to waitlisted customers who agreed to receive
                          updates.
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 4: QUOTES AND PAYMENTS */}
              {activeTab === 'payments' && (
                <motion.div
                  key="payments"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="grid lg:grid-cols-12 gap-6 items-center"
                >
                  <div className="lg:col-span-7 rounded-2xl bg-white text-[#042530] p-6 sm:p-7 shadow-xl">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[#D4E3E8]">
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-[#365663]">
                          Example Draft Quote · From Your Price List
                        </div>
                        <div className="font-display font-extrabold text-2xl text-[#042530]">
                          Example Plumbing
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold uppercase px-3 py-1 rounded-full bg-[#E8F2F5] text-[#073B4C]">
                        Example
                      </span>
                    </div>

                    <div className="space-y-3 text-base mb-5">
                      <div className="flex justify-between py-2 border-b border-slate-100">
                        <span className="text-[#1F3B47]">Under-sink pipe repair (example)</span>
                        <span className="font-mono font-bold">$240.00</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-slate-100">
                        <span className="text-[#1F3B47]">Replacement parts (example)</span>
                        <span className="font-mono font-bold">$45.00</span>
                      </div>
                      <div className="flex justify-between py-2 text-lg font-extrabold">
                        <span>Example Total</span>
                        <span className="font-mono text-[#073B4C]">$285.00</span>
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#F4F8F9] border border-[#D4E3E8] p-4 mb-5 flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span className="text-[#1F3B47] font-medium">
                        Deposits and payment links through Stripe
                      </span>
                      <span className="font-extrabold text-[#B82D0E]">No Servton markup</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setQuoteSent((v) => !v)}
                      className="w-full py-4 rounded-xl bg-[#D93815] hover:bg-[#BD2E0E] text-white font-extrabold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      {quoteSent
                        ? 'Example Quote Checked & Sent ✓ (Reset)'
                        : 'Preview Sending Checked Quote'}
                    </button>
                  </div>

                  <div className="lg:col-span-5 space-y-4">
                    <div className="rounded-2xl bg-[#073B4C] border border-white/15 p-6">
                      <h4 className="font-display font-bold text-2xl text-white mb-3">
                        You review every quote before it goes out
                      </h4>
                      <p className="text-base text-[#EAF4F7] leading-relaxed mb-5">
                        Turn a customer&apos;s photo into a draft quote from your own price list.
                        Check the numbers, send it, and take payment directly into your own Stripe
                        account. Stripe&apos;s standard fees apply: 2.9% + $0.30 for cards. Servton
                        adds nothing.
                      </p>
                      <div className="flex items-start gap-2.5 text-sm text-[#EAF4F7] bg-[#042530] border border-white/15 rounded-xl p-4">
                        <Mail className="w-5 h-5 text-[#FF8A6B] shrink-0 mt-0.5" />
                        After the job, every customer gets an email with your Google review link.
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 5: WEBSITE ADD-ON */}
              {activeTab === 'website' && (
                <motion.div
                  key="website"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="grid lg:grid-cols-12 gap-6 items-center"
                >
                  <div className="lg:col-span-7 rounded-2xl bg-[#073B4C] border border-white/15 p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/15">
                      <div className="flex items-center gap-2 text-sm font-mono text-white">
                        <Globe className="w-4 h-4 text-[#FF9578]" />
                        Example business website
                      </div>
                      <span className="text-xs font-mono font-bold uppercase tracking-wider bg-white/15 text-white px-3 py-1 rounded-full">
                        Example
                      </span>
                    </div>

                    <div className="rounded-xl bg-[#042530] border border-white/15 p-5">
                      <div className="font-display font-extrabold text-xl text-white mb-2">
                        Example Plumbing · Dallas–Fort Worth, TX
                      </div>
                      <p className="text-sm text-[#EAF4F7] mb-5 leading-relaxed">
                        A clear page with your services, contact details, Google profile link, chat
                        option and online booking link.
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        <span className="bg-[#D93815] text-white text-xs sm:text-sm font-bold px-3.5 py-2 rounded-lg">
                          Call Business
                        </span>
                        <span className="bg-white/12 text-white text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-lg">
                          WhatsApp Chat
                        </span>
                        <span className="bg-white/12 text-white text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-lg">
                          Book Online
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-4">
                    <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-white bg-[#D93815] px-3.5 py-1.5 rounded-full">
                      $149 once, then $5 a month
                    </div>
                    <h4 className="font-display font-extrabold text-3xl text-white">
                      Website and Google setup
                    </h4>
                    <p className="text-base text-[#EAF4F7] leading-relaxed">
                      We build you a simple website and set up your Google profile, with your chat
                      and booking link in place.
                    </p>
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
