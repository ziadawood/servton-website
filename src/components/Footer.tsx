import React from 'react';
import { Mail, Globe } from 'lucide-react';
import { ServtonLogo } from './ServtonLogo';

export type LegalDocType = 'privacy' | 'terms' | 'messaging';

interface FooterProps {
  onOpenLegal: (doc: LegalDocType) => void;
  onOpenDemo: () => void;
  onOpenTrial: (plan?: 'starter' | 'pro') => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenLegal,
  onOpenDemo,
  onOpenTrial,
}) => {
  return (
    <footer className="bg-[#071426] text-slate-300 pt-16 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <ServtonLogo variant="light" size="md" showDomain />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              The Revenue Automation OS for US small service businesses. Intercept every missed
              call, reply with AI in under 30 seconds, manage leads cleanly, and get paid with zero
              markup.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-400">
              <a
                href="mailto:hello@servton.com"
                className="inline-flex items-center gap-1.5 hover:text-[#00D084] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                hello@servton.com
              </a>
              <a
                href="https://servton.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#00D084] transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                servton.com
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#how-it-works" className="hover:text-[#00D084] transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#platform" className="hover:text-[#00D084] transition-colors">
                  Servton OS GUI
                </a>
              </li>
              <li>
                <a href="#roi" className="hover:text-[#00D084] transition-colors">
                  ROI Calculator
                </a>
              </li>
              <li>
                <a href="#compare" className="hover:text-[#00D084] transition-colors">
                  Compare Plans
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#00D084] transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="hover:text-[#00D084] transition-colors cursor-pointer"
                >
                  Interactive Demo
                </button>
              </li>
            </ul>
          </div>

          {/* Track A: Trades */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Track A · Trades
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#industries" className="hover:text-[#00D084] transition-colors">
                  Plumbing & Drain
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-[#00D084] transition-colors">
                  HVAC & Mechanical
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-[#00D084] transition-colors">
                  Electrical Contractors
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-[#00D084] transition-colors">
                  Roofing & Exteriors
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-[#00D084] transition-colors">
                  Auto Repair & Detailing
                </a>
              </li>
            </ul>
          </div>

          {/* Track B: Appointments */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Track B · Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#industries" className="hover:text-[#00D084] transition-colors">
                  Hair Salons & Barbers
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-[#00D084] transition-colors">
                  Med Spas & Aesthetics
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-[#00D084] transition-colors">
                  Pet Grooming
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-[#00D084] transition-colors">
                  Clinics & Wellness
                </a>
              </li>
              <li className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenTrial()}
                  className="text-[#00D084] font-bold hover:underline cursor-pointer"
                >
                  Start 14-day trial →
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>© {new Date().getFullYear()} Servton Inc. (servton.com). All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('messaging')}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              A2P / Messaging Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
