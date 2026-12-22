import React from 'react';
import { motion } from 'framer-motion';
import { Star, TrendingUp } from 'lucide-react';
import { testimonials } from '../data/servtonData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#071426] text-white relative overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-1/3 w-[560px] h-[360px] bg-emerald-500/10 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#00D084] bg-emerald-500/10 border border-emerald-500/25 px-3.5 py-1.5 rounded-full mb-4">
            Results From the Field
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight mb-4">
            Real owners who stopped losing jobs to voicemail.
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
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
              className="rounded-3xl bg-[#0D213D]/80 border border-white/10 p-7 flex flex-col justify-between hover:border-[#00D084]/40 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(t.stars)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 text-slate-200">
                    {t.track}
                  </span>
                </div>

                <p className="text-slate-100 text-sm sm:text-base leading-relaxed mb-7">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div>
                <div className="flex items-center gap-3.5 mb-5">
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center font-display font-extrabold text-sm shrink-0 ${t.accent}`}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-white">{t.name}</div>
                    <div className="text-xs text-slate-400">{t.role}</div>
                  </div>
                </div>

                <div className="rounded-xl bg-emerald-500/15 border border-emerald-500/30 px-4 py-2.5 flex items-center justify-center gap-2 text-xs font-bold text-[#00D084]">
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
