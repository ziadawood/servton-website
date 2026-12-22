import React, { useState } from 'react';
import { Check, Lock, Globe, ArrowRight, ShieldCheck } from 'lucide-react';
import { pricingPlans } from '../data/servtonData';

interface PricingSectionProps {
  onOpenTrial: (plan?: 'starter' | 'pro') => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenTrial }) => {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-20 lg:py-28 bg-[#F7F9FC] border-t border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full mb-4">
            Simple, Honest Pricing
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#071426] tracking-tight mb-4">
            One clear price. Zero hidden cuts.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mb-8">
            14-day free trial on every plan. No credit card required. No setup fees. Stripe&apos;s
            standard fees pass through at cost — zero markup from Servton.
          </p>

          {/* Monthly / Annual Billing Toggle */}
          <div className="inline-flex items-center gap-2 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                !annual ? 'bg-[#071426] text-white shadow' : 'text-slate-600 hover:text-[#071426]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all inline-flex items-center gap-2 cursor-pointer ${
                annual ? 'bg-[#071426] text-white shadow' : 'text-slate-600 hover:text-[#071426]'
              }`}
            >
              Annual
              <span className="text-[11px] font-extrabold bg-[#00D084] text-[#071426] px-2 py-0.5 rounded-full">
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
                    ? 'bg-[#071426] text-white border-2 border-[#00D084] shadow-2xl shadow-emerald-900/15'
                    : 'bg-white text-[#071426] border border-slate-200 shadow-lg shadow-slate-200/50'
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#00D084] text-[#071426] text-xs font-extrabold uppercase tracking-wider px-4 py-1 rounded-full shadow-md">
                    {plan.badge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-xs font-extrabold uppercase tracking-widest ${
                        isPro ? 'text-[#00D084]' : 'text-blue-600'
                      }`}
                    >
                      {plan.name} Plan
                    </span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        isPro
                          ? 'bg-white/10 text-slate-300'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      14-day free trial
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1.5 mb-3">
                    <span className="font-display font-extrabold text-5xl tracking-tight">
                      ${displayPrice}
                    </span>
                    <span className={`text-base font-semibold ${isPro ? 'text-slate-400' : 'text-slate-500'}`}>
                      /month
                    </span>
                    {annual && (
                      <span className="ml-2 text-xs font-mono line-through text-slate-400">
                        ${plan.monthlyPrice}/mo
                      </span>
                    )}
                  </div>

                  <p
                    className={`text-sm leading-relaxed mb-7 ${
                      isPro ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  <button
                    type="button"
                    onClick={() => onOpenTrial(plan.id)}
                    className={`w-full py-3.5 px-5 rounded-xl font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-all mb-8 cursor-pointer ${
                      isPro
                        ? 'bg-[#00D084] hover:bg-[#00E896] text-[#071426] shadow-lg shadow-emerald-500/25'
                        : 'bg-[#071426] hover:bg-[#132C4E] text-white'
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="space-y-3.5">
                    {plan.features.map((feat) => (
                      <div key={feat.label} className="flex items-start gap-3">
                        {feat.included ? (
                          <div
                            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                              isPro
                                ? 'bg-emerald-500/20 text-[#00D084]'
                                : 'bg-emerald-100 text-emerald-700'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Lock className="w-3 h-3" />
                          </div>
                        )}
                        <span
                          className={`text-sm leading-snug ${
                            feat.included
                              ? isPro
                                ? 'text-slate-100'
                                : 'text-slate-800 font-medium'
                              : 'text-slate-400'
                          }`}
                        >
                          {feat.label}
                          {feat.tag && (
                            <span className="ml-1.5 text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">
                              {feat.tag}
                            </span>
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={`mt-8 pt-5 border-t text-xs text-center ${
                    isPro
                      ? 'border-white/10 text-slate-400'
                      : 'border-slate-100 text-slate-500'
                  }`}
                >
                  Stripe pass-through: 2.9% + $0.30 cards · 0.8% ACH (max $5) · Zero Servton markup
                </div>
              </div>
            );
          })}
        </div>

        {/* Optional Website + Local SEO Add-on Banner */}
        <div className="max-w-5xl mx-auto rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-700 uppercase tracking-wider mb-1">
                Optional Add-On · Done-For-You Presence
              </div>
              <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#071426]">
                Mobile-First Website + Local &quot;Near Me&quot; SEO Engine
              </h3>
              <p className="text-sm text-slate-600 mt-1 max-w-2xl">
                Includes live Google reviews, services & FAQ pages, click-to-call tracking, AI chat
                widget, custom domain SSL, and structured local SEO markup.
              </p>
            </div>
          </div>
          <div className="shrink-0 text-left md:text-right">
            <div className="font-mono font-extrabold text-2xl text-[#071426]">
              $149 <span className="text-xs font-sans font-semibold text-slate-500">one-time</span>
            </div>
            <div className="text-xs font-semibold text-emerald-700">+ $5/mo managed hosting</div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          Cancel anytime in two clicks · Month-to-month · No setup fees
        </div>
      </div>
    </section>
  );
};
