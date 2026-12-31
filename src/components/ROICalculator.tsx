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
  { label: 'Hair Salon', job: 145, missed: 6 },
];

export const ROICalculator: React.FC<ROICalculatorProps> = ({ onOpenTrial }) => {
  const [jobValue, setJobValue] = useState(320);
  const [missedCalls, setMissedCalls] = useState(4);
  const [winBackShare, setWinBackShare] = useState(20);

  const weeklyEstimate = Math.round(missedCalls * (winBackShare / 100) * jobValue);
  const monthlyEstimate = Math.round(weeklyEstimate * 4.33);

  return (
    <section id="roi" className="py-22 lg:py-28 bg-[#F4F8F9] border-y border-[#D9E6EA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#B82D0E] bg-[#FFF1ED] border border-[#F24E29]/25 px-4 py-1.5 rounded-full mb-4">
            <Calculator className="w-4 h-4" />
            Calculator
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#042530] tracking-tight mb-4">
            Estimate what missed calls could be worth
          </h2>
          <p className="text-lg sm:text-xl text-[#1F3B47] leading-relaxed">
            Move the sliders to fit your business. This is an estimate, not a promise.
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
                    : 'bg-white text-[#1F3B47] border-[#CBDCE2] hover:border-[#073B4C]'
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
                  className="font-display font-bold text-base sm:text-lg text-[#042530]"
                >
                  Typical job value
                </label>
                <span className="font-mono font-extrabold text-xl text-[#B82D0E] bg-[#FFF1ED] px-3.5 py-1 rounded-lg">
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
              <div className="flex justify-between text-xs sm:text-sm text-[#365663] mt-2 font-mono">
                <span>$60</span>
                <span>$1,000</span>
                <span>$2,000</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <label
                  htmlFor="roi-missed-calls"
                  className="font-display font-bold text-base sm:text-lg text-[#042530]"
                >
                  Missed calls per week
                </label>
                <span className="font-mono font-extrabold text-xl text-[#B82D0E] bg-[#FFF1ED] px-3.5 py-1 rounded-lg">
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
              <div className="flex justify-between text-xs sm:text-sm text-[#365663] mt-2 font-mono">
                <span>1 call</span>
                <span>12 calls</span>
                <span>25 calls</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <label
                  htmlFor="roi-recovery-rate"
                  className="font-display font-bold text-base sm:text-lg text-[#042530]"
                >
                  Share of missed calls you win back
                </label>
                <span className="font-mono font-extrabold text-xl text-[#B82D0E] bg-[#FFF1ED] px-3.5 py-1 rounded-lg">
                  {winBackShare}%
                </span>
              </div>
              <input
                id="roi-recovery-rate"
                type="range"
                min={10}
                max={90}
                step={5}
                value={winBackShare}
                onChange={(e) => setWinBackShare(Number(e.target.value))}
                className="w-full servton-range"
              />
              <div className="flex justify-between text-xs sm:text-sm text-[#365663] mt-2 font-mono">
                <span>10%</span>
                <span>50%</span>
                <span>90%</span>
              </div>
            </div>
          </div>

          {/* Right Output Panel */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#042530] to-[#073B4C] text-white p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="text-xs sm:text-sm font-mono font-bold uppercase tracking-widest text-[#FF9578] mb-3">
                Estimate
              </div>

              <div className="space-y-6">
                <div className="pb-6 border-b border-white/15">
                  <div className="text-base text-[#EAF4F7] mb-2 font-semibold">
                    Estimated value per month
                  </div>
                  <div className="font-mono font-extrabold text-5xl sm:text-6xl text-[#FF8A6B]">
                    ${monthlyEstimate.toLocaleString()}
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#D4E8EE] leading-relaxed">
                  Based on {missedCalls} missed calls a week, {winBackShare}% won back, and $
                  {jobValue} per job. Your real results depend on your callers and your business.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenTrial('starter')}
              className="mt-8 w-full py-4 px-5 rounded-xl bg-[#D93815] hover:bg-[#BD2E0E] text-white font-extrabold text-base inline-flex items-center justify-center gap-2 shadow-lg shadow-[#F24E29]/30 transition-all cursor-pointer"
            >
              Start free trial
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
