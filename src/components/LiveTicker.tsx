import React from 'react';
import { PhoneCall } from 'lucide-react';
import { tickerItems } from '../data/servtonData';

export const LiveTicker: React.FC = () => {
  return (
    <div className="pt-[74px] bg-[#042530]">
      <div className="border-y border-[#F24E29]/25 bg-[#F24E29]/[0.1] py-3 overflow-hidden">
        <div className="animate-marquee">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <div
              key={idx}
              className="inline-flex items-center gap-2.5 px-7 text-sm sm:text-[15px] font-semibold text-[#FFE6DF] whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4 text-[#FF6A47] shrink-0" />
              <span>{item}</span>
              <span className="ml-5 text-white/20">•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
