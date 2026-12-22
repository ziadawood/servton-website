import React from 'react';
import { ArrowRight, Play, ShieldCheck } from 'lucide-react';

interface CTASectionProps {
  onOpenTrial: (plan?: 'starter' | 'pro') => void;
  onOpenDemo: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({
  onOpenTrial,
  onOpenDemo,
}) => {
  return (
    <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto rounded-[2rem] bg-gradient-to-br from-[#042530] via-[#073B4C] to-[#09475C] text-white p-8 sm:p-14 lg:p-16 text-center relative overflow-hidden shadow-2xl">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 bg-[#F24E29]/28 blur-[110px] rounded-full" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 bg-[#1794B8]/22 blur-[110px] rounded-full" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FFC8BA] bg-[#F24E29]/20 border border-[#F24E29]/45 px-4 py-1.5 rounded-full mb-5">
            Live in under 10 minutes
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-5">
            Turn every missed ring into backend revenue.
          </h2>
          <p className="text-lg sm:text-xl text-[#EAF4F7] mb-9 max-w-2xl mx-auto leading-relaxed">
            Catch your next missed call with Servton — 14 days free, zero credit card required,
            and zero changes to your phone number.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-7">
            <button
              type="button"
              onClick={() => onOpenTrial()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#D93815] hover:bg-[#BD2E0E] text-white font-extrabold text-base sm:text-lg px-8 py-4 rounded-xl shadow-xl shadow-[#F24E29]/30 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              Start Your 14-Day Free Trial
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={onOpenDemo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/12 hover:bg-white/18 border border-white/25 text-white font-bold text-base sm:text-lg px-7 py-4 rounded-xl transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current text-[#FF9578]" />
              Run Live Call Simulation
            </button>
          </div>

          <div className="inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[#D4E8EE]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#FF9578]" />
              No setup fees
            </span>
            <span>•</span>
            <span>No contracts</span>
            <span>•</span>
            <span>Stripe pass-through rates</span>
            <span>•</span>
            <span>Cancel anytime</span>
          </div>
        </div>
      </div>
    </section>
  );
};
