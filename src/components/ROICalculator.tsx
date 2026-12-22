import React, { useState } from 'react';
import { Calculator, ArrowRight } from 'lucide-react';

interface ROICalculatorProps {
  onOpenTrial: (plan?: 'starter' | 'pro') => void;
}

const presets = [
  { label: 'Plumber', job: 320, missed: 4 },
  { label: 'HVAC', job: 460, missed: 5 },
  { label: 'Electrician', job: 380, missed: 4 },
  { label: 'Auto Shop', job: 410, missed: 5 },
  { label: 'Salon', job: 145, missed: 6 },
  { label: 'Med Spa', job: 390, missed: 5 },
];

export const ROICalculator: React.FC<ROICalculatorProps> = ({ onOpenTrial }) => {
  const [jobValue, setJobValue] = useState(320);
  const [missedCalls, setMissedCalls] = useState(4);
  const [recoveryRate, setRecoveryRate] = useState(60);

  const weeklyRecovered = Math.round(missedCalls * (recoveryRate / 100) * jobValue);
  const monthlyRecovered = Math.round(weeklyRecovered * 4.33);
  const annualRecovered = Math.round(weeklyRecovered * 52);
  const roiMultiplier = Math.max(1, Math.round(monthlyRecovered / 45));
  const breakevenJobs = (45 / jobValue).toFixed(2);

  return (
    <section id="roi" className="py-22 lg:py-28 bg-[#F4F8F9] border-y border-[#D9E6EA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#C93B1B] bg-[#F24E29]/10 border border-[#F24E29]/25 px-4 py-1.5 rounded-full mb-4">
            <Calculator className="w-4 h-4" />
            Interactive Revenue Calculator
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#052B38] tracking-tight mb-4">
            What are missed calls costing your business?
          </h2>
          <p className="text-lg sm:text-xl text-[#3A5A66] leading-relaxed">
            Pick your trade preset or slide the numbers below to calculate how much revenue
            Servton returns directly to your bank account.
          </p>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-8">
          {presets.map((p) => {
            const active = jobValue === p.job && missedCalls === p.missed;
            return (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setJobValue(p.job);
                  setMissedCalls(p.missed);
                }}
                className={`px-5 py-2.5 rounded-full text-sm sm:text-base font-bold border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#073B4C] text-white border-[#073B4C] shadow-sm'
                    : 'bg-white text-[#284955] border-[#CBDCE2] hover:border-[#073B4C]'
                }`}
              >
                {p.label} (${p.job})
              </button>
            );
          })}
        </div>

        <div className="rounded-3xl bg-white border border-[#D4E3E8] shadow-xl shadow-[#073B4C]/10 overflow-hidden grid lg:grid-cols-12">
          {/* Left Sliders */}
          <div className="lg:col-span-7 p-7 sm:p-10 space-y-8">
            <div>
              <div className="flex justify-between items-center mb-3">
                <label
                  htmlFor="roi-job-value"
                  className="font-display font-bold text-base sm:text-lg text-[#052B38]"
                >
                  Average job or appointment value
                </label>
                <span className="font-mono font-extrabold text-xl text-[#C93B1B] bg-[#F24E29]/10 px-3.5 py-1 rounded-lg">
                  ${jobValue}
                </span>
              </div>
              <input
                id="roi-job-value"
                type="range"
                min={60}
                max={2000}
                step={10}
                value={jobValue}
                onChange={(e) => setJobValue(Number(e.target.value))}
                className="w-full servton-range"
              />
              <div className="flex justify-between text-xs sm:text-sm text-[#547480] mt-2 font-mono">
                <span>$60</span>
                <span>$1,000</span>
                <span>$2,000</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <label
                  htmlFor="roi-missed-calls"
                  className="font-display font-bold text-base sm:text-lg text-[#052B38]"
                >
                  Missed calls per week
                </label>
                <span className="font-mono font-extrabold text-xl text-[#C93B1B] bg-[#F24E29]/10 px-3.5 py-1 rounded-lg">
                  {missedCalls} calls/wk
                </span>
              </div>
              <input
                id="roi-missed-calls"
                type="range"
                min={1}
                max={25}
                step={1}
                value={missedCalls}
                onChange={(e) => setMissedCalls(Number(e.target.value))}
                className="w-full servton-range"
              />
              <div className="flex justify-between text-xs sm:text-sm text-[#547480] mt-2 font-mono">
                <span>1 call</span>
                <span>12 calls</span>
                <span>25 calls</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <label
                  htmlFor="roi-recovery-rate"
                  className="font-display font-bold text-base sm:text-lg text-[#052B38]"
                >
                  Estimated recovery rate with sub-30s AI reply
                </label>
                <span className="font-mono font-extrabold text-xl text-[#C93B1B] bg-[#F24E29]/10 px-3.5 py-1 rounded-lg">
                  {recoveryRate}%
                </span>
              </div>
              <input
                id="roi-recovery-rate"
                type="range"
                min={20}
                max={90}
                step={5}
                value={recoveryRate}
                onChange={(e) => setRecoveryRate(Number(e.target.value))}
                className="w-full servton-range"
              />
              <div className="flex justify-between text-xs sm:text-sm text-[#547480] mt-2 font-mono">
                <span>20% (Conservative)</span>
                <span>60% (Typical)</span>
                <span>90% (High urgency)</span>
              </div>
            </div>

            <div className="rounded-xl bg-[#F4F8F9] border border-[#D4E3E8] p-4 text-sm sm:text-base text-[#284955]">
              At <strong className="text-[#052B38]">$45/mo</strong> (Starter), your breakeven is
              just <strong className="text-[#F24E29] font-mono">{breakevenJobs}</strong> recovered
              jobs per month. Everything above that is pure recovered profit.
            </div>
          </div>

          {/* Right Output Panel */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#042530] to-[#073B4C] text-white p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="text-xs sm:text-sm font-mono font-bold uppercase tracking-widest text-[#FF7A59] mb-2">
                Projected Servton Recovery
              </div>
              <div className="text-base text-[#C6DEE6] mb-6">
                Revenue reclaimed without spending an extra dollar on ads
              </div>

              <div className="space-y-5">
                <div className="pb-5 border-b border-white/15">
                  <div className="text-sm text-[#B8D4DE] mb-1">Recovered per week</div>
                  <div className="font-mono font-extrabold text-3xl sm:text-4xl text-white">
                    ${weeklyRecovered.toLocaleString()}
                  </div>
                </div>

                <div className="pb-5 border-b border-white/15">
                  <div className="text-sm text-[#B8D4DE] mb-1">Recovered per month</div>
                  <div className="font-mono font-extrabold text-4xl sm:text-5xl text-[#FF6A45]">
                    ${monthlyRecovered.toLocaleString()}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-white/[0.07] border border-white/12 p-4">
                    <div className="text-xs text-[#B8D4DE] mb-1">Annualized</div>
                    <div className="font-mono font-bold text-xl text-white">
                      ${annualRecovered.toLocaleString()}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#F24E29]/20 border border-[#F24E29]/45 p-4">
                    <div className="text-xs text-[#FFD6CB] mb-1">ROI vs $45/mo</div>
                    <div className="font-mono font-bold text-xl text-white">
                      {roiMultiplier}× return
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenTrial('starter')}
              className="mt-8 w-full py-4 px-5 rounded-xl bg-[#F24E29] hover:bg-[#FF623D] text-white font-extrabold text-base inline-flex items-center justify-center gap-2 shadow-lg shadow-[#F24E29]/30 transition-all cursor-pointer"
            >
              Reclaim ${monthlyRecovered.toLocaleString()}/mo Now
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
