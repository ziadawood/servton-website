import React from 'react';
import { Mail, Globe } from 'lucide-react';
import { ServtonLogo } from './ServtonLogo';

export type LegalDocType = 'privacy' | 'terms' | 'messaging';

interface FooterProps {
  onOpenLegal: (doc: LegalDocType) => void;
  onOpenDemo: () => void;
  onOpenTrial: (plan?: 'starter' | 'pro') => void;
  onOpenLogin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenLegal,
  onOpenDemo,
  onOpenTrial,
  onOpenLogin,
}) => {
  return (
    <footer className="bg-[#042530] text-[#EAF4F7] pt-16 pb-10 border-t border-white/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <ServtonLogo variant="light" size="md" showDomain />
            <p className="text-base text-[#C8E0E8] leading-relaxed max-w-sm">
              From call ring to backend revenue. Launching across Dallas–Fort Worth, Plano, Frisco,
              Arlington, Irving &amp; surrounding North Texas communities — instant AI missed-call
              recovery, visual CRM, and zero-markup payments.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2 text-sm text-[#C8E0E8]">
              <a
                href="mailto:hello@servton.com"
                className="inline-flex items-center gap-2 hover:text-[#FF9578] transition-colors"
              >
                <Mail className="w-4 h-4" />
                hello@servton.com
              </a>
              <a
                href="https://servton.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#FF9578] transition-colors"
              >
                <Globe className="w-4 h-4" />
                servton.com
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Platform
            </h4>
            <ul className="space-y-3 text-[15px]">
              <li>
                <a href="#how-it-works" className="hover:text-[#FF9578] transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#platform" className="hover:text-[#FF9578] transition-colors">
                  Servton OS GUI
                </a>
              </li>
              <li>
                <a href="#roi" className="hover:text-[#FF9578] transition-colors">
                  ROI Calculator
                </a>
              </li>
              <li>
                <a href="#compare" className="hover:text-[#FF9578] transition-colors">
                  Compare Plans
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#FF9578] transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="hover:text-[#FF9578] transition-colors cursor-pointer"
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
            <ul className="space-y-3 text-[15px]">
              <li>
                <a href="#industries" className="hover:text-[#FF9578] transition-colors">
                  Plumbing &amp; Drain
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-[#FF9578] transition-colors">
                  HVAC &amp; Mechanical
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-[#FF9578] transition-colors">
                  Electrical Contractors
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-[#FF9578] transition-colors">
                  Roofing &amp; Exteriors
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-[#FF9578] transition-colors">
                  Auto Repair &amp; Detailing
                </a>
              </li>
            </ul>
          </div>

          {/* Track B: Appointments */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Track B · Services
            </h4>
            <ul className="space-y-3 text-[15px]">
              <li>
                <a href="#industries" className="hover:text-[#FF9578] transition-colors">
                  Hair Salons &amp; Barbers
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-[#FF9578] transition-colors">
                  Med Spas &amp; Aesthetics
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-[#FF9578] transition-colors">
                  Pet Grooming
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-[#FF9578] transition-colors">
                  Clinics &amp; Wellness
                </a>
              </li>
              <li className="pt-2 flex flex-col items-start gap-2">
                <button
                  type="button"
                  onClick={() => onOpenTrial()}
                  className="text-[#FF9578] font-bold hover:underline cursor-pointer"
                >
                  Start 14-day trial →
                </button>
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="text-white font-semibold hover:text-[#FFA891] hover:underline cursor-pointer"
                >
                  Member Sign In →
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#C8E0E8]">
          <div>© {new Date().getFullYear()} Servton Inc. (servton.com). All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('messaging')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              A2P / Messaging Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
