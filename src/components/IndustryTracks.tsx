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
    <section id="industries" className="py-22 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#B82D0E] bg-[#FFF1ED] border border-[#F24E29]/25 px-4 py-1.5 rounded-full mb-4">
            Built for how you actually work
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#042530] tracking-tight mb-4">
            Two tailored tracks. One Revenue OS.
          </h2>
          <p className="text-lg sm:text-xl text-[#1F3B47] leading-relaxed">
            Unlike generic CRMs that force every business into the same screen, Servton configures
            your pipeline, AI scripts, and booking flow around your exact industry.
          </p>
        </div>

        {/* Track Switcher */}
        <div className="flex justify-center mb-8">
          <div className="inline-grid grid-cols-2 p-1.5 rounded-2xl bg-[#EBF2F4] border border-[#D3E3E8] gap-1.5 w-full max-w-xl">
            <button
              type="button"
              onClick={() => handleTrackSwitch('trades')}
              className={`flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl text-sm sm:text-base font-bold transition-all cursor-pointer ${
                activeTrack === 'trades'
                  ? 'bg-[#073B4C] text-white shadow-md'
                  : 'text-[#1F3B47] hover:text-[#042530]'
              }`}
            >
              <Wrench className={`w-4 h-4 ${activeTrack === 'trades' ? 'text-[#FF9578]' : 'text-[#B82D0E]'}`} />
              Track A: Trades &amp; Field
            </button>
            <button
              type="button"
              onClick={() => handleTrackSwitch('appointments')}
              className={`flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl text-sm sm:text-base font-bold transition-all cursor-pointer ${
                activeTrack === 'appointments'
                  ? 'bg-[#073B4C] text-white shadow-md'
                  : 'text-[#1F3B47] hover:text-[#042530]'
              }`}
            >
              <CalendarHeart className={`w-4 h-4 ${activeTrack === 'appointments' ? 'text-[#FF9578]' : 'text-[#B82D0E]'}`} />
              Track B: Appointments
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
              className={`px-5 py-2.5 rounded-full text-sm sm:text-base font-bold border transition-all cursor-pointer ${
                current.id === ind.id
                  ? 'bg-[#D93815] border-[#D93815] text-white shadow-md shadow-[#F24E29]/25'
                  : 'bg-white border-[#CBDCE2] text-[#1F3B47] hover:border-[#073B4C] hover:text-[#042530]'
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
            className="grid lg:grid-cols-12 gap-8 items-stretch bg-[#F4F8F9] rounded-3xl border border-[#D4E3E8] p-6 sm:p-10"
          >
            {/* Left Info */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#073B4C] bg-[#DCEBEF] px-3.5 py-1.5 rounded-full mb-4">
                  {current.track === 'trades'
                    ? 'Track A · Dispatch Workflow'
                    : 'Track B · Booking Workflow'}
                </div>
                <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-[#042530] mb-3">
                  Servton for {current.name}
                </h3>
                <p className="text-[#1F3B47] text-base sm:text-lg mb-6 leading-relaxed">
                  {current.tagline}
                </p>

                <ul className="space-y-4 mb-8">
                  {current.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-base text-[#14303B] font-medium"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#B82D0E] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#D4E3E8]">
                <div>
                  <div className="text-xs text-[#365663] uppercase font-bold">
                    Typical Recovered Value
                  </div>
                  <div className="font-mono font-extrabold text-2xl sm:text-3xl text-[#042530]">
                    ${current.avgJobValue}
                    <span className="text-sm sm:text-base font-sans font-medium text-[#365663]">
                      {' '}
                      / avg job · ~{current.missedPerWeek} missed/wk
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenTrial()}
                  className="inline-flex items-center gap-2 bg-[#073B4C] hover:bg-[#0B4F66] text-white font-bold text-base px-6 py-3.5 rounded-xl transition-colors cursor-pointer"
                >
                  Configure for {current.name}
                  <ArrowRight className="w-4 h-4 text-[#FF9578]" />
                </button>
              </div>
            </div>

            {/* Right Interactive Conversation + Outcome Card */}
            <div className="lg:col-span-6 bg-[#073B4C] rounded-2xl p-6 text-white flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/15">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-[#F24E29]/20 border border-[#F24E29]/45 flex items-center justify-center text-[#FF9578]">
                      {current.track === 'trades' ? (
                        <PhoneMissed className="w-5 h-5" />
                      ) : (
                        <MessageSquare className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <div className="font-bold text-base">{current.sampleBusiness}</div>
                      <div className="text-xs sm:text-sm text-[#C8E0E8]">
                        {current.track === 'trades'
                          ? `Missed Call → AI RCS Reply · ${current.sampleCaller}`
                          : `WhatsApp AI Concierge · ${current.sampleCaller}`}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold bg-[#F24E29]/20 text-[#FFC2B3] border border-[#F24E29]/45 px-3 py-1 rounded-full">
                    Replied in 19s
                  </span>
                </div>

                {/* Chat bubbles */}
                <div className="space-y-3.5 mb-6">
                  <div className="bg-[#042530]/90 border border-[#F24E29]/35 rounded-2xl rounded-tr-sm p-4 text-sm sm:text-[15px] text-white leading-relaxed ml-4">
                    <div className="text-xs font-mono uppercase tracking-wider text-[#FFA891] mb-1.5 font-bold">
                      Servton AI Dispatcher
                    </div>
                    {current.sampleAiReply}
                    {/* Mini Trust Card Attachment */}
                    <div className="mt-3.5 rounded-xl bg-[#073B4C] border border-white/15 p-3 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Shield className="w-4 h-4 text-[#FF9578] shrink-0" />
                        <div className="truncate">
                          <div className="text-xs font-bold text-white truncate">
                            {current.trustLicense} · {current.trustYears}
                          </div>
                          <div className="text-[11px] text-[#C8E0E8]">
                            As stated by the business owner
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-amber-400 text-sm font-bold shrink-0">
                        <Star className="w-4 h-4 fill-amber-400" />
                        {current.trustRating}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/14 border border-white/15 rounded-2xl rounded-tl-sm p-4 text-sm sm:text-[15px] text-white leading-relaxed mr-6">
                    <div className="text-xs font-mono uppercase tracking-wider text-[#C8E0E8] mb-1 font-bold">
                      {current.sampleCaller} (Customer)
                    </div>
                    {current.sampleCustomerReply}
                  </div>
                </div>
              </div>

              {/* Outcome Footer */}
              <div className="rounded-xl bg-[#042530] border border-white/18 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#FF8A6B] shrink-0" />
                  <div>
                    <div className="text-xs text-[#FFB8A5] font-bold uppercase tracking-wider">
                      Backend Revenue Outcome
                    </div>
                    <div className="text-base font-bold text-white">{current.outcomeLabel}</div>
                  </div>
                </div>
                <div className="font-mono font-extrabold text-2xl text-white">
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
