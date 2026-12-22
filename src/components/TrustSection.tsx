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
    <section className="py-22 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#073B4C] bg-[#E8F2F5] border border-[#C7DFE6] px-4 py-1.5 rounded-full mb-4">
            Built-In Credibility &amp; Zero Friction
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#052B38] tracking-tight mb-4">
            Win customer trust before you even say hello.
          </h2>
          <p className="text-lg sm:text-xl text-[#3A5A66] leading-relaxed">
            Every first message Servton sends automatically attaches your branded Trust Profile
            Card — plus ironclad guarantees designed for busy owners.
          </p>
        </div>

        {/* Featured Trust Profile Card Showcase */}
        <div className="rounded-3xl bg-[#F4F8F9] border border-[#D4E3E8] p-6 sm:p-10 lg:p-12 mb-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#073B4C] bg-white border border-[#D4E3E8] px-3.5 py-1.5 rounded-full mb-4 shadow-xs">
                <ShieldCheck className="w-4 h-4 text-[#F24E29]" />
                Auto-attached to every missed-call reply
              </div>
              <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-[#052B38] mb-4">
                Your Trust Profile Card closes jobs 30% faster.
              </h3>
              <p className="text-[#3A5A66] text-base sm:text-lg leading-relaxed mb-6">
                Homeowners hesitate to hire strangers from a random text message. Servton
                immediately displays your license number, insurance carrier, years in business, live
                Google rating, and proof-of-work gallery — turning a missed call into an instant
                professional impression.
              </p>

              {/* Switcher */}
              <div className="mb-6">
                <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#4C6D79] mb-3">
                  Preview Trust Card by trade:
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {cardExamples.map((ex, idx) => (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => setExampleIdx(idx)}
                      className={`px-5 py-2.5 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
                        exampleIdx === idx
                          ? 'bg-[#F24E29] text-white border-[#F24E29] shadow-sm'
                          : 'bg-white text-[#284955] border-[#CBDCE2] hover:border-[#073B4C]'
                      }`}
                    >
                      {ex.label}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-sm text-[#4C6D79] italic">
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
                className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-7 shadow-2xl shadow-[#073B4C]/12 border border-[#D4E3E8]"
              >
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-[#073B4C] text-[#FF6A45] font-display font-extrabold text-2xl flex items-center justify-center shadow-md shrink-0">
                    {card.initials}
                  </div>
                  <div>
                    <div className="font-display font-extrabold text-xl text-[#052B38]">
                      {card.business}
                    </div>
                    <div className="flex items-center gap-1.5 text-sm sm:text-base text-[#3A5A66]">
                      <span className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400" />
                        ))}
                      </span>
                      <span className="font-bold text-[#052B38]">{card.rating}</span>
                      <span className="text-sm text-[#547480]">({card.reviews} Reviews)</span>
                    </div>
                  </div>
                </div>

                {/* Credential Badges */}
                <div className="flex flex-wrap gap-2 mb-5">
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold bg-[#E8F2F5] text-[#073B4C] border border-[#C7DFE6] px-3 py-1.5 rounded-full">
                    <ShieldCheck className="w-4 h-4 text-[#F24E29]" />
                    {card.license}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold bg-[#F24E29]/10 text-[#C93B1B] border border-[#F24E29]/25 px-3 py-1.5 rounded-full">
                    {card.insurance}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1.5 rounded-full">
                    {card.years}
                  </span>
                </div>

                {/* Proof-of-Work Gallery */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {card.photos.map((photoLabel) => {
                    const Icon = card.icon;
                    return (
                      <div
                        key={photoLabel}
                        className="aspect-square rounded-2xl bg-gradient-to-br from-[#F4F8F9] to-[#E3EEF1] border border-[#D4E3E8] flex flex-col items-center justify-center p-2 text-center"
                      >
                        <Icon className="w-7 h-7 text-[#073B4C] mb-1.5" />
                        <span className="text-xs font-bold text-[#284955] leading-tight">
                          {photoLabel}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="text-center text-xs text-[#547480] italic pt-3 border-t border-slate-100">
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
                className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between border ${
                  item.dark
                    ? 'bg-[#073B4C] text-white border-[#073B4C]'
                    : 'bg-[#F4F8F9] text-[#052B38] border-[#D4E3E8]'
                }`}
              >
                <div>
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${
                      item.dark
                        ? 'bg-[#F24E29]/20 text-[#FF7A59]'
                        : 'bg-[#073B4C] text-[#FF7A59]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div
                    className={`font-mono font-extrabold text-2xl sm:text-3xl mb-1.5 ${
                      item.dark ? 'text-[#FF7A59]' : 'text-[#052B38]'
                    }`}
                  >
                    {item.stat}
                  </div>
                  <h4 className="font-display font-bold text-lg mb-2">{item.title}</h4>
                  <p
                    className={`text-[15px] leading-relaxed ${
                      item.dark ? 'text-[#DCEAF0]' : 'text-[#3A5A66]'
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
