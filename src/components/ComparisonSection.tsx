import React from 'react';
import { CheckCircle2, XCircle, Minus } from 'lucide-react';
import { comparisonRows } from '../data/servtonData';

const renderCell = (val: string | boolean, isServton = false) => {
  if (val === true) {
    return (
      <span className="inline-flex items-center justify-center">
        <CheckCircle2
          className={`w-5 h-5 ${isServton ? 'text-[#B82D0E]' : 'text-[#073B4C]'}`}
        />
      </span>
    );
  }
  if (val === false) {
    return (
      <span className="inline-flex items-center justify-center">
        <XCircle className="w-5 h-5 text-slate-300" />
      </span>
    );
  }
  if (val === '-') {
    return <Minus className="w-4 h-4 text-slate-300 mx-auto" />;
  }
  return (
    <span
      className={`text-sm sm:text-[15px] ${
        isServton ? 'font-extrabold text-[#042530]' : 'text-[#1F3B47] font-medium'
      }`}
    >
      {val}
    </span>
  );
};

export const ComparisonSection: React.FC = () => {
  return (
    <section id="compare" className="py-22 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#073B4C] bg-[#E8F2F5] border border-[#C7DFE6] px-4 py-1.5 rounded-full mb-4">
            How Servton Compares
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#042530] tracking-tight mb-4">
            Built for revenue recovery — without the $250/mo bloat.
          </h2>
          <p className="text-lg sm:text-xl text-[#1F3B47] leading-relaxed">
            Legacy field-service suites lock essential automation behind expensive upper tiers and
            take weeks to learn. Servton gives you instant AI call capture, Trust Cards, and
            zero-markup payments from day one.
          </p>
        </div>

        <div className="rounded-3xl border border-[#D4E3E8] overflow-hidden shadow-xl shadow-[#073B4C]/10 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[740px]">
              <thead>
                <tr className="border-b border-[#D4E3E8] bg-[#F4F8F9]">
                  <th className="py-5 px-6 text-sm font-bold uppercase tracking-wider text-[#365663] w-[34%]">
                    Capability
                  </th>
                  <th className="py-5 px-5 text-center bg-[#073B4C] text-white w-[18%]">
                    <div className="font-display font-extrabold text-lg text-white">
                      Serv<span className="text-[#FF8A6B]">ton</span>
                    </div>
                    <div className="text-xs font-mono text-[#FFC8BA] mt-0.5">From $45/mo</div>
                  </th>
                  <th className="py-5 px-5 text-center text-[#042530] w-[16%]">
                    <div className="font-display font-bold text-base">Housecall Pro</div>
                    <div className="text-xs text-[#365663] mt-0.5">$79–$299+/mo</div>
                  </th>
                  <th className="py-5 px-5 text-center text-[#042530] w-[16%]">
                    <div className="font-display font-bold text-base">Jobber</div>
                    <div className="text-xs text-[#365663] mt-0.5">$49–$399+/mo</div>
                  </th>
                  <th className="py-5 px-5 text-center text-[#042530] w-[16%]">
                    <div className="font-display font-bold text-base">Voicemail</div>
                    <div className="text-xs text-[#365663] mt-0.5">Manual callbacks</div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7F0F3]">
                {comparisonRows.map((row) => (
                  <tr
                    key={row.feature}
                    className={row.highlight ? 'bg-[#FFF5F2]/70' : 'bg-white'}
                  >
                    <td className="py-4.5 px-6 text-base font-bold text-[#042530]">
                      {row.feature}
                    </td>
                    <td className="py-4.5 px-5 text-center bg-[#FFF2EE] border-x border-[#F24E29]/20">
                      {renderCell(row.servton, true)}
                    </td>
                    <td className="py-4.5 px-5 text-center">{renderCell(row.housecallPro)}</td>
                    <td className="py-4.5 px-5 text-center">{renderCell(row.jobber)}</td>
                    <td className="py-4.5 px-5 text-center">{renderCell(row.voicemail)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-[#F4F8F9] border-t border-[#D4E3E8] px-6 py-3.5 text-xs sm:text-sm text-[#365663]">
            * Competitor pricing and plan features reflect publicly listed US rates and standard
            plan tiers. All trademarks belong to their respective owners.
          </div>
        </div>
      </div>
    </section>
  );
};
