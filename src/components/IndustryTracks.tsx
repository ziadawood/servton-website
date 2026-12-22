import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wrench,
  CalendarHeart,
  CheckCircle2,
  Star,
  Shield,
  MessageSquare,
  ArrowRight,
  PhoneMissed,
} from 'lucide-react';
import { industryProfiles, TrackId } from '../data/servtonData';

interface IndustryTracksProps {
  onOpenTrial: (plan?: 'starter' | 'pro') => void;
}

export const IndustryTracks: React.FC<IndustryTracksProps> = ({ onOpenTrial }) => {
  const [activeTrack, setActiveTrack] = useState<TrackId>('trades');
  const [selectedIndustryId, setSelectedIndustryId] = useState<string>('plumbing');

  const trackIndustries = industryProfiles.filter((p) => p.track === activeTrack);
  const current =
    trackIndustries.find((p) => p.id === selectedIndustryId) || trackIndustries[0];

  const handleTrackSwitch = (track: TrackId) => {
    setActiveTrack(track);
    const first = industryProfiles.find((p) => p.track === track);
    if (first) setSelectedIndustryId(first.id);
  };

  return (
    <section id="industries" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full mb-4">
            Built for how you actually work
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#071426] tracking-tight mb-4">
            Two tailored tracks. One Revenue OS.
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Unlike generic CRMs that force every business into the same screen, Servton configures
            your pipeline, AI scripts, and booking flow around your exact industry.
          </p>
        </div>

        {/* Track Switcher */}
        <div className="flex justify-center mb-8">
          <div className="inline-grid grid-cols-2 p-1.5 rounded-2xl bg-slate-100 border border-slate-200 gap-1.5 w-full max-w-lg">
            <button
              type="button"
              onClick={() => handleTrackSwitch('trades')}
              className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeTrack === 'trades'
                  ? 'bg-[#071426] text-white shadow-md'
                  : 'text-slate-600 hover:text-[#071426]'
              }`}
            >
              <Wrench className="w-4 h-4 text-[#00D084]" />
              Track A: Trades & Home Services
            </button>
            <button
              type="button"
              onClick={() => handleTrackSwitch('appointments')}
              className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeTrack === 'appointments'
                  ? 'bg-[#071426] text-white shadow-md'
                  : 'text-slate-600 hover:text-[#071426]'
              }`}
            >
              <CalendarHeart className="w-4 h-4 text-[#00D084]" />
              Track B: Appointments & Salons
            </button>
          </div>
        </div>

        {/* Vertical Pills */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {trackIndustries.map((ind) => (
            <button
              key={ind.id}
              type="button"
              onClick={() => setSelectedIndustryId(ind.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all cursor-pointer ${
                current.id === ind.id
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-900 shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-[#071426]'
              }`}
            >
              {ind.name}
            </button>
          ))}
        </div>

        {/* Dynamic Vertical Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid lg:grid-cols-12 gap-8 items-stretch bg-[#F7F9FC] rounded-3xl border border-slate-200/80 p-6 sm:p-10"
          >
            {/* Left Info */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full mb-4">
                  {current.track === 'trades'
                    ? 'Track A · Dispatch Workflow'
                    : 'Track B · Booking Workflow'}
                </div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#071426] mb-3">
                  Servton for {current.name}
                </h3>
                <p className="text-slate-600 text-base sm:text-lg mb-6">{current.tagline}</p>

                <ul className="space-y-3.5 mb-8">
                  {current.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-[#00D084] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200">
                <div>
                  <div className="text-xs text-slate-500 uppercase font-semibold">
                    Typical Recovered Value
                  </div>
                  <div className="font-mono font-bold text-2xl text-[#071426]">
                    ${current.avgJobValue}
                    <span className="text-sm font-sans font-normal text-slate-500">
                      {' '}
                      / avg job · ~{current.missedPerWeek} missed calls/wk
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenTrial()}
                  className="inline-flex items-center gap-2 bg-[#071426] hover:bg-[#132C4E] text-white font-bold text-sm px-5 py-3 rounded-xl transition-colors cursor-pointer"
                >
                  Configure for {current.name}
                  <ArrowRight className="w-4 h-4 text-[#00D084]" />
                </button>
              </div>
            </div>

            {/* Right Interactive Conversation + Outcome Card */}
            <div className="lg:col-span-6 bg-[#071426] rounded-2xl p-5 sm:p-6 text-white flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-[#00D084]">
                      {current.track === 'trades' ? (
                        <PhoneMissed className="w-5 h-5" />
                      ) : (
                        <MessageSquare className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <div className="font-bold text-sm">{current.sampleBusiness}</div>
                      <div className="text-xs text-slate-400">
                        {current.track === 'trades'
                          ? `Missed Call → AI RCS Reply · ${current.sampleCaller}`
                          : `WhatsApp AI Concierge · ${current.sampleCaller}`}
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded-full">
                    Replied in 19s
                  </span>
                </div>

                {/* Chat bubbles */}
                <div className="space-y-3 mb-5">
                  <div className="bg-blue-600/25 border border-blue-500/30 rounded-2xl rounded-tr-sm p-3.5 text-xs sm:text-sm text-slate-100 leading-relaxed ml-6">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-blue-300 mb-1">
                      Servton AI Dispatcher
                    </div>
                    {current.sampleAiReply}
                    {/* Mini Trust Card Attachment */}
                    <div className="mt-3 rounded-xl bg-[#071426]/80 border border-white/10 p-2.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <Shield className="w-4 h-4 text-[#00D084] shrink-0" />
                        <div className="truncate">
                          <div className="text-[11px] font-bold text-white truncate">
                            {current.trustLicense} · {current.trustYears}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            As stated by the business owner
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-amber-400 text-xs font-bold shrink-0">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        {current.trustRating}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/10 border border-white/10 rounded-2xl rounded-tl-sm p-3.5 text-xs sm:text-sm text-white leading-relaxed mr-8">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                      {current.sampleCaller} (Customer)
                    </div>
                    {current.sampleCustomerReply}
                  </div>
                </div>
              </div>

              {/* Outcome Footer */}
              <div className="rounded-xl bg-emerald-500/15 border border-emerald-500/30 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#00D084] shrink-0" />
                  <div>
                    <div className="text-xs text-emerald-300 font-semibold uppercase tracking-wider">
                      Automated Outcome
                    </div>
                    <div className="text-sm sm:text-base font-bold text-white">
                      {current.outcomeLabel}
                    </div>
                  </div>
                </div>
                <div className="font-mono font-extrabold text-xl sm:text-2xl text-[#00D084]">
                  {current.outcomeAmount}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
