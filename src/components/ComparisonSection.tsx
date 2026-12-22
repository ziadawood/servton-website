import React from 'react';
import { CheckCircle2, XCircle, Minus } from 'lucide-react';
import { comparisonRows } from '../data/servtonData';

const renderCell = (val: string | boolean, isServton = false) => {
  if (val === true) {
    return (
      <span className="inline-flex items-center justify-center">
        <CheckCircle2
          className={`w-5 h-5 ${isServton ? 'text-[#00D084]' : 'text-emerald-600'}`}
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
      className={`text-xs sm:text-sm ${
        isServton ? 'font-bold text-[#071426]' : 'text-slate-600 font-medium'
      }`}
    >
      {val}
    </span>
  );
};

export const ComparisonSection: React.FC = () => {
  return (
    <section id="compare" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full mb-4">
            How Servton Compares
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#071426] tracking-tight mb-4">
            Built for revenue recovery — without the $250/mo bloat.
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Legacy field-service suites lock essential automation behind expensive upper tiers and
            take weeks to learn. Servton gives you instant AI call capture, Trust Cards, and
            zero-markup payments from day one.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 overflow-hidden shadow-xl shadow-slate-200/40 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="py-5 px-6 text-xs font-bold uppercase tracking-wider text-slate-500 w-[34%]">
                    Capability
                  </th>
                  <th className="py-5 px-5 text-center bg-[#071426] text-white w-[18%]">
                    <div className="font-display font-extrabold text-base text-white">
                      Serv<span className="text-[#00D084]">ton</span>
                    </div>
                    <div className="text-[11px] font-mono text-emerald-300 mt-0.5">
                      From $45/mo
                    </div>
                  </th>
                  <th className="py-5 px-5 text-center text-slate-700 w-[16%]">
                    <div className="font-display font-bold text-sm">Housecall Pro</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">$79–$299+/mo</div>
                  </th>
                  <th className="py-5 px-5 text-center text-slate-700 w-[16%]">
                    <div className="font-display font-bold text-sm">Jobber</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">$49–$399+/mo</div>
                  </th>
                  <th className="py-5 px-5 text-center text-slate-700 w-[16%]">
                    <div className="font-display font-bold text-sm">Voicemail</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Manual callbacks</div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comparisonRows.map((row) => (
                  <tr
                    key={row.feature}
                    className={row.highlight ? 'bg-emerald-50/35' : 'bg-white'}
                  >
                    <td className="py-4 px-6 text-sm font-semibold text-[#071426]">
                      {row.feature}
                    </td>
                    <td className="py-4 px-5 text-center bg-emerald-50/70 border-x border-emerald-200/60">
                      {renderCell(row.servton, true)}
                    </td>
                    <td className="py-4 px-5 text-center">{renderCell(row.housecallPro)}</td>
                    <td className="py-4 px-5 text-center">{renderCell(row.jobber)}</td>
                    <td className="py-4 px-5 text-center">{renderCell(row.voicemail)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-slate-50 border-t border-slate-200 px-6 py-3 text-[11px] text-slate-500">
            * Competitor pricing and plan features reflect publicly listed US rates and standard
            plan tiers. All trademarks belong to their respective owners.
          </div>
        </div>
      </div>
    </section>
  );
};
