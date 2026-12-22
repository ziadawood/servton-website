import React from 'react';
import { motion } from 'framer-motion';
import { Star, TrendingUp } from 'lucide-react';
import { testimonials } from '../data/servtonData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="reviews"
      className="py-22 lg:py-28 bg-[#04232E] text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-white bg-[#D93815] px-4 py-1.5 rounded-full mb-4 shadow-sm">
            Results From the Field
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            Real owners who stopped losing jobs to voicemail.
          </h2>
          <p className="text-lg sm:text-xl text-white leading-relaxed">
            From solo tradespeople to busy multi-chair salons, Servton turns missed calls into
            booked, paid customers within 48 hours of going live.
          </p>
        </div>

        {/* Crisp Pure-White Review Cards on Deep Petrol — 17:1 contrast! */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: i * 0.1, duration: 0.45 }}
              className="rounded-3xl bg-white text-[#04232E] border-2 border-white shadow-2xl p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex gap-1 text-[#D97706]">
                    {[...Array(t.stars)].map((_, idx) => (
                      <Star key={idx} className="w-5 h-5 fill-[#F59E0B] text-[#D97706]" />
                    ))}
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#E8F2F5] text-[#073B4C]">
                    {t.track}
                  </span>
                </div>

                <p className="text-[#04232E] text-base sm:text-[17px] leading-relaxed font-medium mb-7">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div>
                <div className="flex items-center gap-3.5 mb-5 pt-4 border-t border-[#E6EFF2]">
                  <div className="w-12 h-12 rounded-full bg-[#073B4C] text-white flex items-center justify-center font-display font-extrabold text-base shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-extrabold text-base text-[#04232E]">{t.name}</div>
                    <div className="text-sm text-[#365663] font-medium">{t.role}</div>
                  </div>
                </div>

                <div className="rounded-xl bg-[#D93815] px-4 py-3 flex items-center justify-center gap-2 text-sm font-extrabold text-white shadow-sm">
                  <TrendingUp className="w-4 h-4 shrink-0" />
                  {t.metric}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
