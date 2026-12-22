import React from 'react';
import { PhoneCall } from 'lucide-react';
import { tickerItems } from '../data/servtonData';

export const LiveTicker: React.FC = () => {
  return (
    <div className="pt-[74px] bg-[#02161E]">
      <div className="border-y border-white/15 bg-[#02161E] py-3 overflow-hidden">
        <div className="animate-marquee">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <div
              key={idx}
              className="inline-flex items-center gap-2.5 px-7 text-sm sm:text-[15px] font-semibold text-white whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4 text-[#FF8566] shrink-0" />
              <span>{item}</span>
              <span className="ml-5 text-white/30">•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
