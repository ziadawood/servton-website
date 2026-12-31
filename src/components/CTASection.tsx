import React from 'react';
import { ArrowRight, Play, ShieldCheck } from 'lucide-react';

interface CTASectionProps {
  onOpenTrial: (plan?: 'starter' | 'pro') => void;
  onOpenDemo: () => void;
  onOpenLogin: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({
  onOpenTrial,
  onOpenDemo,
  onOpenLogin,
}) => {
  return (
    <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto rounded-[2rem] bg-[#04232E] text-white p-8 sm:p-14 lg:p-16 text-center relative overflow-hidden shadow-2xl border-2 border-[#073B4C]">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-5">
            Stop missing calls while you&apos;re on the job.
          </h2>
          <p className="text-lg sm:text-xl text-white mb-9 max-w-2xl mx-auto leading-relaxed">
            Try Servton free for 14 days. No credit card required, and you keep your existing phone
            number.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-7">
            <button
              type="button"
              onClick={() => onOpenTrial()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#D93815] hover:bg-[#BD2E0E] text-white font-extrabold text-base sm:text-lg px-8 py-4 rounded-xl shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              Start free trial
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={onOpenDemo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#073B4C] hover:bg-[#0B4F66] border-2 border-white/30 text-white font-bold text-base sm:text-lg px-7 py-4 rounded-xl transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current text-[#FF8A6B]" />
              See example walkthrough
            </button>
          </div>

          <div className="inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[#EAF4F7] font-medium">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#FF8A6B]" />
              No setup fees
            </span>
            <span>•</span>
            <span>No long contracts</span>
            <span>•</span>
            <span>No Servton markup on Stripe</span>
            <span>•</span>
            <span>Cancel any time</span>
            <span>•</span>
            <button
              type="button"
              onClick={onOpenLogin}
              className="text-[#FFA891] hover:text-white font-bold underline underline-offset-4 cursor-pointer"
            >
              Log in →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
