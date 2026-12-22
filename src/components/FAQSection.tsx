import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../data/servtonData';

export const FAQSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-22 lg:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#073B4C] bg-[#E8F2F5] border border-[#C7DFE6] px-4 py-1.5 rounded-full mb-4">
            Common Questions
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#042530] tracking-tight mb-3">
            Everything you need to know before starting.
          </h2>
          <p className="text-lg text-[#1F3B47]">
            Plain-English answers — no fine print, no hidden fees.
          </p>
        </div>

        <div className="space-y-3.5">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border transition-all ${
                  isOpen
                    ? 'border-[#073B4C]/35 bg-[#F4F8F9] shadow-sm'
                    : 'border-[#D4E3E8] bg-white hover:border-[#073B4C]/40'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display font-bold text-lg sm:text-xl text-[#042530]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#365663] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#B82D0E]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-base sm:text-[17px] text-[#1F3B47] leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
