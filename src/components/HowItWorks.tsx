import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { howItWorksSteps, messagingRails } from '../data/servtonData';

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full mb-4">
            End-to-End Revenue Pipeline
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#071426] tracking-tight mb-4">
            From missed call to paid invoice & 5-star review — automatically.
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            No extra phone numbers. No manual data entry. Servton runs quietly in the background
            while you focus on the job in front of you.
          </p>
        </div>

        {/* 5-Step Flow */}
        <div className="relative grid md:grid-cols-5 gap-5 mb-20">
          {/* Desktop connector line */}
          <div className="hidden md:block absolute top-9 left-10 right-10 h-0.5 bg-gradient-to-r from-blue-500/30 via-[#00D084]/60 to-emerald-500/30 pointer-events-none" />

          {howItWorksSteps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className="relative bg-[#F7F9FC] rounded-2xl border border-slate-200/90 p-5 flex flex-col hover:border-[#00D084]/60 hover:bg-white hover:shadow-lg transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-[#071426] text-[#00D084] font-mono font-extrabold text-base flex items-center justify-center shadow-md relative z-10">
                  {step.step}
                </div>
                {i < howItWorksSteps.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-slate-300 md:hidden" />
                )}
              </div>

              <h3 className="font-display font-bold text-lg text-[#071426] mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-1">
                {step.description}
              </p>

              <div
                className={`inline-flex w-fit items-center text-[11px] font-bold px-2.5 py-1 rounded-full border ${step.railColor}`}
              >
                {step.rail}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Smart 3-Rail Messaging Architecture */}
        <div className="rounded-3xl bg-[#071426] text-white p-6 sm:p-10 lg:p-12 relative overflow-hidden">
          <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-[#00D084]/10 blur-[100px] rounded-full" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#00D084] mb-2">
                Right-Channel Messaging Architecture
              </div>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                The right message, on the right rail, every time.
              </h3>
            </div>
            <p className="text-sm text-slate-400 max-w-md">
              We route each touchpoint over the channel customers trust most — eliminating spam
              flags, avoiding SMS payment hesitation, and cutting messaging waste.
            </p>
          </div>

          <div className="relative z-10 grid md:grid-cols-3 gap-6">
            {messagingRails.map((rail) => (
              <div
                key={rail.id}
                className={`rounded-2xl bg-white/[0.04] border ${rail.accentBorder} p-6 flex flex-col justify-between`}
              >
                <div>
                  <span
                    className={`inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-4 ${rail.badgeClass}`}
                  >
                    {rail.badge}
                  </span>
                  <h4 className="font-display font-bold text-xl text-white mb-2">
                    {rail.title}
                  </h4>
                  <ul className="space-y-2.5 mt-4 mb-6">
                    {rail.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <Check className="w-4 h-4 text-[#00D084] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-white/10 text-xs text-slate-400 italic">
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
