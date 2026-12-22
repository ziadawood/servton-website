import React from 'react';
import { Zap } from 'lucide-react';
import { tickerItems } from '../data/servtonData';

export const LiveTicker: React.FC = () => {
  return (
    <div className="pt-16 bg-[#071426]">
      <div className="border-y border-emerald-500/15 bg-emerald-500/[0.06] py-2.5 overflow-hidden">
        <div className="animate-marquee">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <div
              key={idx}
              className="inline-flex items-center gap-2 px-7 text-xs sm:text-sm font-medium text-emerald-300 whitespace-nowrap"
            >
              <Zap className="w-3.5 h-3.5 text-[#00D084] fill-[#00D084] shrink-0" />
              <span>{item}</span>
              <span className="ml-5 text-white/15">•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
