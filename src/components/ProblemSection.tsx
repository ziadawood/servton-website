import React from 'react';
import { motion } from 'framer-motion';
import { PhoneOff, Clock, StickyNote } from 'lucide-react';
import { problemCards } from '../data/servtonData';

const icons = [PhoneOff, Clock, StickyNote];

export const ProblemSection: React.FC = () => {
  return (
    <section className="py-22 lg:py-28 bg-[#F4F8F9] border-y border-[#D9E6EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#042530] tracking-tight mb-4">
            You&apos;re losing jobs while you&apos;re doing jobs.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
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
                  <div className="w-12 h-12 rounded-xl bg-[#FFF1ED] text-[#B82D0E] flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#042530] mb-3">
                    {card.title}
                  </h3>
                  <p className="text-base sm:text-[17px] text-[#1F3B47] leading-relaxed">
                    {card.body}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
