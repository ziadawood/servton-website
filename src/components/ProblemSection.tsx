import React from 'react';
import { motion } from 'framer-motion';
import { PhoneOff, DollarSign, Clock, Star } from 'lucide-react';
import { problemCards } from '../data/servtonData';

const icons = [PhoneOff, DollarSign, Clock, Star];

export const ProblemSection: React.FC = () => {
  return (
    <section className="py-22 lg:py-28 bg-[#F4F8F9] border-y border-[#D9E6EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#C93B1B] bg-[#F24E29]/10 border border-[#F24E29]/25 px-4 py-1.5 rounded-full mb-4">
            The Invisible Revenue Leak
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#052B38] tracking-tight mb-4">
            You&apos;re losing jobs while you&apos;re doing jobs.
          </h2>
          <p className="text-lg sm:text-xl text-[#3A5A66] leading-relaxed">
            Every unanswered ring is a ready-to-buy customer who immediately dials the next result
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
                className="bg-white rounded-2xl border border-[#D4E3E8] p-7 flex flex-col justify-between hover:shadow-xl hover:shadow-[#073B4C]/10 hover:-translate-y-1 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#F24E29]/12 text-[#F24E29] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#3A5A66] bg-[#EDF4F6] px-3 py-1 rounded-full">
                      {card.tag}
                    </span>
                  </div>

                  <div className="font-mono font-extrabold text-4xl sm:text-[42px] text-[#052B38] mb-2">
                    {card.stat}
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#052B38] mb-3">
                    {card.title}
                  </h3>
                  <p className="text-base text-[#3A5A66] leading-relaxed mb-6">{card.body}</p>
                </div>

                {/* Data bar */}
                <div>
                  <div className="h-2 w-full rounded-full bg-[#E6EFF2] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${card.barPercent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.15 + i * 0.08 }}
                      className="h-full rounded-full bg-gradient-to-r from-[#F24E29] to-[#FF8A6B]"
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
