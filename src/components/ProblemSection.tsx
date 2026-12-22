import React from 'react';
import { motion } from 'framer-motion';
import { PhoneOff, DollarSign, Clock, Star } from 'lucide-react';
import { problemCards } from '../data/servtonData';

const icons = [PhoneOff, DollarSign, Clock, Star];

export const ProblemSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#F7F9FC] border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-600 bg-red-50 border border-red-100 px-3.5 py-1.5 rounded-full mb-4">
            The Invisible Revenue Leak
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#071426] tracking-tight mb-4">
            You&apos;re losing jobs while you&apos;re doing jobs.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Every unanswered call is a ready-to-buy customer who immediately dials the next result
            on Google. Here is what voicemail and slow follow-ups actually cost your business.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problemCards.map((card, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ delay: i * 0.08, duration: 0.45 }}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:shadow-xl hover:shadow-slate-200/60 hover:-translate-y-1 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                      {card.tag}
                    </span>
                  </div>

                  <div className="font-mono font-extrabold text-4xl text-[#071426] mb-2">
                    {card.stat}
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#071426] mb-2.5">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">{card.body}</p>
                </div>

                {/* Data bar */}
                <div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${card.barPercent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.15 + i * 0.08 }}
                      className="h-full rounded-full bg-gradient-to-r from-red-500 to-amber-500"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
