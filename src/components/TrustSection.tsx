import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  PhoneForwarded,
  BadgeDollarSign,
  FileCheck2,
  ShieldCheck,
  Star,
  Wrench,
  Zap,
  Sparkles,
} from 'lucide-react';

const cardExamples = [
  {
    id: 'plumbing',
    label: 'Plumber',
    initials: 'MP',
    business: "Mike's Plumbing & Drain",
    rating: '4.9',
    reviews: 148,
    license: 'Licensed TX-PLB-84920',
    insurance: 'Insured — Hiscox $2M',
    years: '12 yrs in business',
    photos: ['Copper Repipe', 'Tankless Install', 'Main Valve'],
    icon: Wrench,
  },
  {
    id: 'electrical',
    label: 'Electrician',
    initials: 'TR',
    business: 'TR Master Electrical',
    rating: '5.0',
    reviews: 112,
    license: 'Master Lic. TECL-31804',
    insurance: 'Insured — Next $2M',
    years: '14 yrs in business',
    photos: ['200A Panel', 'EV Charger', 'Recessed LED'],
    icon: Zap,
  },
  {
    id: 'medspa',
    label: 'Med Spa',
    initials: 'GM',
    business: 'Glow Med Spa & Laser',
    rating: '4.9',
    reviews: 241,
    license: 'MD Supervised Clinic',
    insurance: 'Insured — $3M Liability',
    years: '8 yrs in business',
    photos: ['Treatment Suite', 'HydraFacial', 'Laser Care'],
    icon: Sparkles,
  },
];

export const TrustSection: React.FC = () => {
  const [exampleIdx, setExampleIdx] = useState(0);
  const card = cardExamples[exampleIdx];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full mb-4">
            Built-In Credibility & Zero Friction
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#071426] tracking-tight mb-4">
            Win customer trust before you even say hello.
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Every first message Servton sends automatically attaches your branded Trust Profile
            Card — plus ironclad guarantees designed for busy owners.
          </p>
        </div>

        {/* Featured Trust Profile Card Showcase */}
        <div className="rounded-3xl bg-[#F7F9FC] border border-slate-200 p-6 sm:p-10 lg:p-12 mb-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#071426] bg-white border border-slate-200 px-3 py-1 rounded-full mb-4 shadow-xs">
                <ShieldCheck className="w-4 h-4 text-[#00D084]" />
                Auto-attached to every missed-call reply
              </div>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#071426] mb-4">
                Your Trust Profile Card closes jobs 30% faster.
              </h3>
              <p className="text-slate-600 text-base leading-relaxed mb-6">
                Homeowners hesitate to hire strangers from a random text message. Servton
                immediately displays your license number, insurance carrier, years in business, live
                Google rating, and proof-of-work gallery — turning a missed call into an instant
                professional impression.
              </p>

              {/* Switcher */}
              <div className="mb-6">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                  Preview Trust Card by trade:
                </div>
                <div className="flex flex-wrap gap-2">
                  {cardExamples.map((ex, idx) => (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => setExampleIdx(idx)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        exampleIdx === idx
                          ? 'bg-[#071426] text-white border-[#071426]'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {ex.label}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-xs text-slate-500 italic">
                Compliance-first design: self-attested credentials are transparently labeled{' '}
                <strong>&quot;As stated by the business owner&quot;</strong> — never misrepresented
                as third-party verified.
              </p>
            </div>

            {/* Interactive Profile Card Visual */}
            <div className="lg:col-span-6 flex justify-center">
              <motion.div
                key={card.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-7 shadow-2xl shadow-slate-300/60 border border-slate-200"
              >
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-[#071426] text-[#00D084] font-display font-extrabold text-xl flex items-center justify-center shadow-md shrink-0">
                    {card.initials}
                  </div>
                  <div>
                    <div className="font-display font-extrabold text-lg text-[#071426]">
                      {card.business}
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-slate-600">
                      <span className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                        ))}
                      </span>
                      <span className="font-bold text-[#071426]">{card.rating}</span>
                      <span className="text-xs text-slate-500">({card.reviews} Google Reviews)</span>
                    </div>
                  </div>
                </div>

                {/* Credential Badges */}
                <div className="flex flex-wrap gap-2 mb-5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-full">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    {card.license}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-blue-50 text-blue-800 border border-blue-200 px-3 py-1.5 rounded-full">
                    {card.insurance}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1.5 rounded-full">
                    {card.years}
                  </span>
                </div>

                {/* Proof-of-Work Gallery */}
                <div className="grid grid-cols-3 gap-2.5 mb-4">
                  {card.photos.map((photoLabel) => {
                    const Icon = card.icon;
                    return (
                      <div
                        key={photoLabel}
                        className="aspect-square rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200/70 border border-slate-200 flex flex-col items-center justify-center p-2 text-center"
                      >
                        <Icon className="w-6 h-6 text-[#071426]/70 mb-1.5" />
                        <span className="text-[10px] font-semibold text-slate-600 leading-tight">
                          {photoLabel}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="text-center text-[11px] text-slate-400 italic pt-2 border-t border-slate-100">
                  As stated by the business owner · Hosted on servton.com
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* 4 Operator Guarantees Bento */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: PhoneForwarded,
              stat: '0 Porting',
              title: 'Your number stays yours',
              body: 'Conditional Call Forwarding works with your existing cell or landline. Customers never see a new number.',
              dark: true,
            },
            {
              icon: BadgeDollarSign,
              stat: '6× ROI',
              title: 'Pays back in one job',
              body: 'At $45/mo, recovering a single $285 service call pays for six full months of Servton.',
              dark: false,
            },
            {
              icon: FileCheck2,
              stat: 'No Lock-In',
              title: 'Month-to-month freedom',
              body: 'No setup fees, no annual traps, and zero cancellation penalties. Stay because it earns you money.',
              dark: false,
            },
            {
              icon: ShieldCheck,
              stat: '0% Markup',
              title: 'Pass-through Stripe fees',
              body: 'Standard 2.9% + $0.30 card and 0.8% ACH (max $5) go straight to Stripe. Zero margin taken by Servton.',
              dark: true,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`rounded-2xl p-6 flex flex-col justify-between border ${
                  item.dark
                    ? 'bg-[#071426] text-white border-[#071426]'
                    : 'bg-[#F7F9FC] text-[#071426] border-slate-200'
                }`}
              >
                <div>
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
                      item.dark
                        ? 'bg-emerald-500/15 text-[#00D084]'
                        : 'bg-[#071426] text-[#00D084]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div
                    className={`font-mono font-extrabold text-2xl mb-1 ${
                      item.dark ? 'text-[#00D084]' : 'text-[#071426]'
                    }`}
                  >
                    {item.stat}
                  </div>
                  <h4 className="font-display font-bold text-base mb-2">{item.title}</h4>
                  <p
                    className={`text-sm leading-relaxed ${
                      item.dark ? 'text-slate-300' : 'text-slate-600'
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
