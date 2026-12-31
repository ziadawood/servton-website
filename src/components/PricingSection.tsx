import React from 'react';
import { Check, Globe, ArrowRight } from 'lucide-react';
import { pricingPlans } from '../data/servtonData';

interface PricingSectionProps {
  onOpenTrial: (plan?: 'starter' | 'pro') => void;
  onOpenLogin: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onOpenTrial,
  onOpenLogin,
}) => {
  return (
    <section id="pricing" className="py-22 lg:py-28 bg-[#F4F8F9] border-t border-[#D9E6EA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* W-24 link above pricing section */}
        <div className="text-center mb-8">
          <a
            href="/compare"
            className="inline-flex items-center gap-2 text-base font-bold text-[#B82D0E] hover:text-[#8E2209] underline underline-offset-4 transition-colors"
          >
            See how Servton compares with other tools.
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#042530] tracking-tight mb-4">
            Two simple plans
          </h2>
          <p className="text-lg sm:text-xl text-[#1F3B47] leading-relaxed">
            Try either plan free for 14 days. No card needed.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-8">
          {pricingPlans.map((plan) => {
            const isPro = plan.id === 'pro';

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-7 sm:p-9 flex flex-col justify-between transition-all ${
                  isPro
                    ? 'bg-gradient-to-br from-[#042530] to-[#073B4C] text-white border-2 border-[#073B4C] shadow-2xl shadow-[#073B4C]/25'
                    : 'bg-white text-[#042530] border border-[#D4E3E8] shadow-lg shadow-[#073B4C]/10'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-sm font-extrabold uppercase tracking-widest ${
                        isPro ? 'text-[#FF9578]' : 'text-[#073B4C]'
                      }`}
                    >
                      {plan.name}
                    </span>
                    <span
                      className={`text-xs sm:text-sm font-semibold px-3 py-1 rounded-full ${
                        isPro
                          ? 'bg-white/12 text-[#EAF4F7]'
                          : 'bg-[#EBF2F4] text-[#1F3B47]'
                      }`}
                    >
                      14 days, no card needed
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="font-display font-extrabold text-5xl sm:text-6xl tracking-tight">
                      ${plan.monthlyPrice}
                    </span>
                    <span
                      className={`text-lg font-semibold ${
                        isPro ? 'text-[#C8E0E8]' : 'text-[#365663]'
                      }`}
                    >
                      a month
                    </span>
                  </div>

                  <p
                    className={`text-base leading-relaxed mb-7 ${
                      isPro ? 'text-[#EAF4F7]' : 'text-[#1F3B47]'
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  <button
                    type="button"
                    onClick={() => onOpenTrial(plan.id)}
                    className={`w-full py-4 px-5 rounded-xl font-extrabold text-base inline-flex items-center justify-center gap-2 transition-all mb-8 cursor-pointer ${
                      isPro
                        ? 'bg-[#D93815] hover:bg-[#BD2E0E] text-white shadow-lg shadow-[#F24E29]/30'
                        : 'bg-[#073B4C] hover:bg-[#0B4F66] text-white'
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="w-5 h-5" />
                  </button>

                  <ul className="space-y-3.5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3">
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-1 ${
                            isPro
                              ? 'bg-[#D93815] text-white'
                              : 'bg-[#FFF1ED] text-[#B82D0E]'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                        <span
                          className={`text-[15px] leading-snug ${
                            isPro ? 'text-white' : 'text-[#14303B] font-medium'
                          }`}
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* W-28: Notes under the plans */}
        <div className="max-w-5xl mx-auto rounded-2xl bg-white border border-[#D4E3E8] p-6 mb-8 space-y-2.5 text-sm sm:text-base text-[#1F3B47] leading-relaxed">
          <p>
            Stripe&apos;s standard fees apply: 2.9% + $0.30 for cards. Membership billing adds
            Stripe&apos;s 0.7%. Servton adds no markup.
          </p>
          <p>
            Texting starts after mobile carriers approve your business, which can take several
            weeks. Call answering and app alerts can work before then.
          </p>
        </div>

        {/* W-29: Website and Google setup add-on */}
        <div className="max-w-5xl mx-auto rounded-2xl bg-white border border-[#D4E3E8] p-7 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-13 h-13 rounded-2xl bg-[#073B4C] text-[#FF9578] flex items-center justify-center shrink-0">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#B82D0E] uppercase tracking-wider mb-1">
                Optional Add-On
              </div>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#042530]">
                Website and Google setup
              </h3>
              <p className="text-base text-[#1F3B47] mt-1.5 max-w-2xl leading-relaxed">
                We build you a simple website and set up your Google profile, with your chat and
                booking link in place.
              </p>
            </div>
          </div>
          <div className="shrink-0 text-left md:text-right">
            <div className="font-mono font-extrabold text-2xl sm:text-3xl text-[#042530]">
              $149 once,
            </div>
            <div className="text-base font-bold text-[#B82D0E]">then $5 a month</div>
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-[#1F3B47] font-medium">
          <button
            type="button"
            onClick={onOpenLogin}
            className="text-[#B82D0E] font-bold hover:underline cursor-pointer"
          >
            Already have an account? Sign in →
          </button>
        </div>
      </div>
    </section>
  );
};
