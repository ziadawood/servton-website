import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { howItWorksSteps, messagingRails } from '../data/servtonData';

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-22 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#073B4C] bg-[#E8F2F5] border border-[#C7DFE6] px-4 py-1.5 rounded-full mb-4">
            End-to-End Call-to-Revenue Loop
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#052B38] tracking-tight mb-4">
            From missed call ring to paid invoice &amp; 5-star review — automatically.
          </h2>
          <p className="text-lg sm:text-xl text-[#3A5A66] leading-relaxed">
            No extra phone numbers. No manual data entry. Servton runs quietly in the background
            while you focus on the job in front of you.
          </p>
        </div>

        {/* 5-Step Flow */}
        <div className="relative grid md:grid-cols-5 gap-5 mb-20">
          {/* Desktop connector line */}
          <div className="hidden md:block absolute top-10 left-10 right-10 h-0.5 bg-gradient-to-r from-[#F24E29]/50 via-[#073B4C]/35 to-[#F24E29]/50 pointer-events-none" />

          {howItWorksSteps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className="relative bg-[#F4F8F9] rounded-2xl border border-[#D4E3E8] p-6 flex flex-col hover:border-[#F24E29]/60 hover:bg-white hover:shadow-lg transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#073B4C] text-[#FF6A45] font-mono font-extrabold text-lg flex items-center justify-center shadow-md relative z-10">
                  {step.step}
                </div>
                {i < howItWorksSteps.length - 1 && (
                  <ArrowRight className="w-5 h-5 text-[#9BBAC5] md:hidden" />
                )}
              </div>

              <h3 className="font-display font-bold text-xl text-[#052B38] mb-2.5">
                {step.title}
              </h3>
              <p className="text-[15px] text-[#3A5A66] leading-relaxed mb-5 flex-1">
                {step.description}
              </p>

              <div
                className={`inline-flex w-fit items-center text-xs font-bold px-3 py-1 rounded-full border ${step.railColor}`}
              >
                {step.rail}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Smart 3-Rail Messaging Architecture */}
        <div className="rounded-3xl bg-gradient-to-br from-[#042530] via-[#073B4C] to-[#052B38] text-white p-7 sm:p-10 lg:p-12 relative overflow-hidden">
          <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-[#F24E29]/15 blur-[100px] rounded-full" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs sm:text-sm font-mono font-bold uppercase tracking-widest text-[#FF7A59] mb-2">
                Right-Channel Messaging Architecture
              </div>
              <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
                The right message, on the right rail, every time.
              </h3>
            </div>
            <p className="text-base text-[#C6DEE6] max-w-md leading-relaxed">
              We route each touchpoint over the channel customers trust most — eliminating spam
              flags, avoiding SMS payment hesitation, and cutting messaging waste.
            </p>
          </div>

          <div className="relative z-10 grid md:grid-cols-3 gap-6">
            {messagingRails.map((rail) => (
              <div
                key={rail.id}
                className={`rounded-2xl bg-[#042530]/75 border ${rail.accentBorder} p-6 sm:p-7 flex flex-col justify-between`}
              >
                <div>
                  <span
                    className={`inline-block text-xs sm:text-sm font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-4 ${rail.badgeClass}`}
                  >
                    {rail.badge}
                  </span>
                  <h4 className="font-display font-bold text-xl sm:text-2xl text-white mb-2">
                    {rail.title}
                  </h4>
                  <ul className="space-y-3 mt-4 mb-6">
                    {rail.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[15px] text-[#DCEAF0] leading-snug"
                      >
                        <Check className="w-5 h-5 text-[#FF6A45] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-white/12 text-sm text-[#A5C6D1] italic">
                  {rail.rule}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
