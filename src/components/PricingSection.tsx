import React, { useState } from 'react';
import { Check, Lock, Globe, ArrowRight, ShieldCheck } from 'lucide-react';
import { pricingPlans } from '../data/servtonData';

interface PricingSectionProps {
  onOpenTrial: (plan?: 'starter' | 'pro') => void;
  onOpenLogin: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onOpenTrial,
  onOpenLogin,
}) => {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-22 lg:py-28 bg-[#F4F8F9] border-t border-[#D9E6EA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#B82D0E] bg-[#FFF1ED] border border-[#F24E29]/25 px-4 py-1.5 rounded-full mb-4">
            Simple, Honest Pricing
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#042530] tracking-tight mb-4">
            One clear price. Zero hidden cuts.
          </h2>
          <p className="text-lg sm:text-xl text-[#1F3B47] mb-8 leading-relaxed">
            14-day free trial on every plan. No credit card required. No setup fees. Stripe&apos;s
            standard fees pass through at cost — zero markup from Servton.
          </p>

          {/* Monthly / Annual Billing Toggle */}
          <div className="inline-flex items-center gap-2 p-1.5 rounded-2xl bg-white border border-[#D4E3E8] shadow-xs">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`px-6 py-3 rounded-xl text-sm sm:text-base font-bold transition-all cursor-pointer ${
                !annual ? 'bg-[#073B4C] text-white shadow' : 'text-[#1F3B47] hover:text-[#042530]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`px-6 py-3 rounded-xl text-sm sm:text-base font-bold transition-all inline-flex items-center gap-2 cursor-pointer ${
                annual ? 'bg-[#073B4C] text-white shadow' : 'text-[#1F3B47] hover:text-[#042530]'
              }`}
            >
              Annual
              <span className="text-xs font-extrabold bg-[#D93815] text-white px-2.5 py-0.5 rounded-full">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-10">
          {pricingPlans.map((plan) => {
            const isPro = plan.id === 'pro';
            const displayPrice = annual ? plan.annualPrice : plan.monthlyPrice;

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-7 sm:p-9 flex flex-col justify-between transition-all ${
                  isPro
                    ? 'bg-gradient-to-br from-[#042530] to-[#073B4C] text-white border-2 border-[#D93815] shadow-2xl shadow-[#073B4C]/25'
                    : 'bg-white text-[#042530] border border-[#D4E3E8] shadow-lg shadow-[#073B4C]/10'
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#D93815] text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider px-5 py-1.5 rounded-full shadow-md">
                    {plan.badge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-sm font-extrabold uppercase tracking-widest ${
                        isPro ? 'text-[#FF9578]' : 'text-[#073B4C]'
                      }`}
                    >
                      {plan.name} Plan
                    </span>
                    <span
                      className={`text-xs sm:text-sm font-semibold px-3 py-1 rounded-full ${
                        isPro
                          ? 'bg-white/12 text-[#EAF4F7]'
                          : 'bg-[#EBF2F4] text-[#1F3B47]'
                      }`}
                    >
                      14-day free trial
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1.5 mb-3">
                    <span className="font-display font-extrabold text-5xl sm:text-6xl tracking-tight">
                      ${displayPrice}
                    </span>
                    <span
                      className={`text-lg font-semibold ${
                        isPro ? 'text-[#C8E0E8]' : 'text-[#365663]'
                      }`}
                    >
                      /month
                    </span>
                    {annual && (
                      <span
                        className={`ml-2 text-sm font-mono line-through ${
                          isPro ? 'text-[#C8E0E8]' : 'text-[#526E7A]'
                        }`}
                      >
                        ${plan.monthlyPrice}/mo
                      </span>
                    )}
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

                  <div className="space-y-4">
                    {plan.features.map((feat) => (
                      <div key={feat.label} className="flex items-start gap-3">
                        {feat.included ? (
                          <div
                            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-1 ${
                              isPro
                                ? 'bg-[#D93815] text-white'
                                : 'bg-[#FFF1ED] text-[#B82D0E]'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-slate-100 text-[#526E7A] flex items-center justify-center shrink-0 mt-1">
                            <Lock className="w-3 h-3" />
                          </div>
                        )}
                        <span
                          className={`text-[15px] leading-snug ${
                            feat.included
                              ? isPro
                                ? 'text-white'
                                : 'text-[#14303B] font-medium'
                              : 'text-[#526E7A]'
                          }`}
                        >
                          {feat.label}
                          {feat.tag && (
                            <span className="ml-2 text-xs font-bold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-500">
                              {feat.tag}
                            </span>
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={`mt-8 pt-5 border-t text-xs sm:text-sm text-center ${
                    isPro
                      ? 'border-white/15 text-[#C8E0E8]'
                      : 'border-[#E6EFF2] text-[#365663]'
                  }`}
                >
                  Stripe pass-through: 2.9% + $0.30 cards · 0.8% ACH (max $5) · Zero Servton markup
                </div>
              </div>
            );
          })}
        </div>

        {/* Optional Website + Local SEO Add-on Banner */}
        <div className="max-w-5xl mx-auto rounded-2xl bg-white border border-[#D4E3E8] p-7 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-13 h-13 rounded-2xl bg-[#073B4C] text-[#FF9578] flex items-center justify-center shrink-0">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#B82D0E] uppercase tracking-wider mb-1">
                Optional Add-On · Done-For-You Presence
              </div>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#042530]">
                Mobile-First Website + Local &quot;Near Me&quot; SEO Engine
              </h3>
              <p className="text-base text-[#1F3B47] mt-1.5 max-w-2xl leading-relaxed">
                Includes live Google reviews, services &amp; FAQ pages, click-to-call tracking, AI
                chat widget, custom domain SSL, and structured local SEO markup.
              </p>
            </div>
          </div>
          <div className="shrink-0 text-left md:text-right">
            <div className="font-mono font-extrabold text-3xl text-[#042530]">
              $149{' '}
              <span className="text-sm font-sans font-semibold text-[#365663]">one-time</span>
            </div>
            <div className="text-sm font-bold text-[#B82D0E]">+ $5/mo managed hosting</div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-[#1F3B47] font-medium">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#B82D0E]" />
            Cancel anytime in two clicks · Month-to-month · No setup fees
          </span>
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
