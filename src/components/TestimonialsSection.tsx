import React from 'react';
import { ArrowRight } from 'lucide-react';

interface TestimonialsSectionProps {
  onOpenTrial: (plan?: 'starter' | 'pro') => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onOpenTrial }) => {
  return (
    <section
      id="launch"
      className="py-22 lg:py-24 bg-[#04232E] text-white relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-5">
          Be one of our first shops in Dallas–Fort Worth
        </h2>
        <p className="text-lg sm:text-xl text-[#EAF4F7] leading-relaxed mb-9 max-w-2xl mx-auto">
          Servton is new. Try it free for 14 days and tell us what works and what doesn&apos;t.
        </p>
        <button
          type="button"
          onClick={() => onOpenTrial('starter')}
          className="inline-flex items-center justify-center gap-2 bg-[#D93815] hover:bg-[#BD2E0E] text-white font-extrabold text-base sm:text-lg px-8 py-4 rounded-xl shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          Start free trial
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};
