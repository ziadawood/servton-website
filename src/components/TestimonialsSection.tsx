import React from 'react';
import { motion } from 'framer-motion';
import { Star, TrendingUp } from 'lucide-react';
import { testimonials } from '../data/servtonData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-22 lg:py-28 bg-gradient-to-br from-[#042530] via-[#073B4C] to-[#042530] text-white relative overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-1/3 w-[560px] h-[360px] bg-[#F24E29]/12 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FFB8A5] bg-[#F24E29]/15 border border-[#F24E29]/40 px-4 py-1.5 rounded-full mb-4">
            Results From the Field
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            Real owners who stopped losing jobs to voicemail.
          </h2>
          <p className="text-lg sm:text-xl text-[#EAF4F7] leading-relaxed">
            From solo tradespeople to busy multi-chair salons, Servton turns missed calls into
            booked, paid customers within 48 hours of going live.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: i * 0.1, duration: 0.45 }}
              className="rounded-3xl bg-[#042530]/85 border border-white/15 p-7 sm:p-8 flex flex-col justify-between hover:border-[#F24E29]/55 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(t.stars)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/12 text-white">
                    {t.track}
                  </span>
                </div>

                <p className="text-white/95 text-base sm:text-[17px] leading-relaxed mb-7">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div>
                <div className="flex items-center gap-3.5 mb-5">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-display font-extrabold text-base shrink-0 ${t.accent}`}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-bold text-base text-white">{t.name}</div>
                    <div className="text-sm text-[#C8E0E8]">{t.role}</div>
                  </div>
                </div>

                <div className="rounded-xl bg-[#F24E29]/18 border border-[#F24E29]/40 px-4 py-3 flex items-center justify-center gap-2 text-sm font-bold text-[#FFC2B3]">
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
