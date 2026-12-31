import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageSquare, MessageCircle, Mail } from 'lucide-react';
import { howItWorksSteps, messagingRails } from '../data/servtonData';

const railIcons = [MessageSquare, MessageCircle, Mail];

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-22 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#042530] tracking-tight mb-4">
            From missed call to paid job
          </h2>
          <p className="text-lg sm:text-xl text-[#1F3B47] leading-relaxed">
            Set up call forwarding once. Servton handles the first conversation and keeps the
            details in one place.
          </p>
        </div>

        {/* 5-Step Flow */}
        <div className="relative grid sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-20">
          {/* Desktop connector line */}
          <div className="hidden lg:block absolute top-10 left-10 right-10 h-0.5 bg-gradient-to-r from-[#F24E29]/50 via-[#073B4C]/35 to-[#F24E29]/50 pointer-events-none" />

          {howItWorksSteps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className="relative bg-[#F4F8F9] rounded-2xl border border-[#D4E3E8] p-6 flex flex-col hover:border-[#F24E29]/60 hover:bg-white hover:shadow-lg transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#073B4C] text-[#FF8A6B] font-mono font-extrabold text-lg flex items-center justify-center shadow-md relative z-10">
                  {step.step}
                </div>
                {i < howItWorksSteps.length - 1 && (
                  <ArrowRight className="w-5 h-5 text-[#9BBAC5] lg:hidden" />
                )}
              </div>

              <h3 className="font-display font-bold text-xl text-[#042530] mb-2.5">
                {step.title}
              </h3>
              <p className="text-[15px] text-[#1F3B47] leading-relaxed flex-1">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Messaging Section */}
        <div className="rounded-3xl bg-[#04232E] text-white p-7 sm:p-10 lg:p-12 relative overflow-hidden">
          <div className="relative z-10 max-w-3xl mb-10">
            <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              Reach customers the way they prefer
            </h3>
          </div>

          <div className="relative z-10 grid md:grid-cols-3 gap-6">
            {messagingRails.map((rail, idx) => {
              const Icon = railIcons[idx];
              return (
                <div
                  key={rail.id}
                  className="rounded-2xl bg-[#02151C] border border-white/18 p-6 sm:p-7 flex flex-col"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#D93815] text-white flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-display font-bold text-xl sm:text-2xl text-white mb-2.5">
                    {rail.title}
                  </h4>
                  <p className="text-base text-[#EAF4F7] leading-relaxed">{rail.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
