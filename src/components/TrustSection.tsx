import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  PhoneForwarded,
  BadgeDollarSign,
  FileCheck2,
  ShieldCheck,
  Wrench,
  Zap,
} from 'lucide-react';

const cardExamples = [
  {
    id: 'plumbing',
    label: 'Plumber',
    initials: 'EP',
    business: 'Example Plumbing',
    license: 'License # (Example)',
    insurance: 'General liability insured (Example)',
    years: 'Years in business (Example)',
    photos: ['Pipe Repair', 'Water Heater', 'Shutoff Valve'],
    icon: Wrench,
  },
  {
    id: 'electrical',
    label: 'Electrician',
    initials: 'EE',
    business: 'Example Electrical',
    license: 'License # (Example)',
    insurance: 'General liability insured (Example)',
    years: 'Years in business (Example)',
    photos: ['Breaker Panel', 'EV Charger', 'Lighting'],
    icon: Zap,
  },
];

const benefitBoxes = [
  {
    icon: PhoneForwarded,
    title: 'Your number stays yours',
    body: 'Keep your current number and forward missed calls. Servton also gives you a number for calls and texts.',
    dark: true,
  },
  {
    icon: BadgeDollarSign,
    title: 'One job can cover it',
    body: 'A single $285 job covers six months of Starter.',
    dark: false,
  },
  {
    icon: FileCheck2,
    title: 'No long contracts',
    body: 'Pay month to month and cancel any time.',
    dark: false,
  },
  {
    icon: ShieldCheck,
    title: 'No Servton markup',
    body: "Stripe's standard fees apply: 2.9% + $0.30 for cards. Servton adds nothing.",
    dark: true,
  },
];

export const TrustSection: React.FC = () => {
  const [exampleIdx, setExampleIdx] = useState(0);
  const card = cardExamples[exampleIdx];

  return (
    <section className="py-22 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured Business Card Showcase */}
        <div className="rounded-3xl bg-[#F4F8F9] border border-[#D4E3E8] p-6 sm:p-10 lg:p-12 mb-10">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#042530] tracking-tight mb-4">
                Show customers who you are
              </h2>
              <p className="text-[#1F3B47] text-lg sm:text-xl leading-relaxed mb-6">
                Your license, insurance, years in business and Google rating, on one simple card.
              </p>

              {/* Switcher */}
              <div className="mb-6">
                <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#365663] mb-3">
                  Example by trade:
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {cardExamples.map((ex, idx) => (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => setExampleIdx(idx)}
                      className={`px-5 py-2.5 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
                        exampleIdx === idx
                          ? 'bg-[#D93815] text-white border-[#D93815] shadow-sm'
                          : 'bg-white text-[#1F3B47] border-[#CBDCE2] hover:border-[#073B4C]'
                      }`}
                    >
                      {ex.label}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-sm text-[#365663] italic">
                Details you enter are marked{' '}
                <strong>&quot;As stated by the business owner&quot;</strong>.
              </p>
            </div>

            {/* Interactive Example Profile Card Visual */}
            <div className="lg:col-span-6 flex justify-center">
              <motion.div
                key={card.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-7 shadow-2xl shadow-[#073B4C]/12 border border-[#D4E3E8]"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider bg-[#E8F2F5] text-[#073B4C] px-3 py-1 rounded-full">
                    Example
                  </span>
                </div>

                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-[#073B4C] text-[#FF8A6B] font-display font-extrabold text-2xl flex items-center justify-center shadow-md shrink-0">
                    {card.initials}
                  </div>
                  <div>
                    <div className="font-display font-extrabold text-xl text-[#042530]">
                      {card.business}
                    </div>
                    <div className="text-sm text-[#365663] mt-0.5">
                      Synced with your Google Business Profile
                    </div>
                  </div>
                </div>

                {/* Credential Badges */}
                <div className="flex flex-wrap gap-2 mb-5">
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold bg-[#E8F2F5] text-[#073B4C] border border-[#C7DFE6] px-3 py-1.5 rounded-full">
                    <ShieldCheck className="w-4 h-4 text-[#B82D0E]" />
                    {card.license}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold bg-[#FFF1ED] text-[#B82D0E] border border-[#F24E29]/25 px-3 py-1.5 rounded-full">
                    {card.insurance}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold bg-amber-50 text-[#7A4100] border border-amber-200 px-3 py-1.5 rounded-full">
                    {card.years}
                  </span>
                </div>

                {/* Example Work Gallery */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {card.photos.map((photoLabel) => {
                    const Icon = card.icon;
                    return (
                      <div
                        key={photoLabel}
                        className="aspect-square rounded-2xl bg-gradient-to-br from-[#F4F8F9] to-[#E3EEF1] border border-[#D4E3E8] flex flex-col items-center justify-center p-2 text-center"
                      >
                        <Icon className="w-7 h-7 text-[#073B4C] mb-1.5" />
                        <span className="text-xs font-bold text-[#1F3B47] leading-tight">
                          {photoLabel}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="text-center text-xs text-[#365663] italic pt-3 border-t border-slate-100">
                  As stated by the business owner · Example card
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* 4 Benefit Boxes (W-22) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefitBoxes.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between border ${
                  item.dark
                    ? 'bg-[#073B4C] text-white border-[#073B4C]'
                    : 'bg-[#F4F8F9] text-[#042530] border-[#D4E3E8]'
                }`}
              >
                <div>
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${
                      item.dark
                        ? 'bg-[#D93815] text-white'
                        : 'bg-[#073B4C] text-[#FF8A6B]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-xl mb-2.5">{item.title}</h3>
                  <p
                    className={`text-[15px] leading-relaxed ${
                      item.dark ? 'text-[#EAF4F7]' : 'text-[#1F3B47]'
                    }`}
                  >
                    {item.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
