import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { ServtonLogo } from './ServtonLogo';

interface FooterProps {
  onOpenDemo: () => void;
  onOpenTrial: (plan?: 'starter' | 'pro') => void;
  onOpenLogin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenDemo,
  onOpenTrial,
  onOpenLogin,
}) => {
  return (
    <footer className="bg-[#042530] text-[#EAF4F7] pt-16 pb-[max(2.5rem,env(safe-area-inset-bottom))] border-t border-white/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <ServtonLogo variant="light" size="md" showDomain />
            <p className="text-base text-[#C8E0E8] leading-relaxed max-w-sm">
              Servton helps home-service businesses catch missed calls, organize leads and get
              paid. Launching in Dallas–Fort Worth.
            </p>
            <div className="space-y-2 pt-2 text-sm text-[#C8E0E8]">
              <div className="inline-flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#FF9578]" />
                <span>15950 N Dallas Pkwy, Ste 401, Dallas, TX 75248</span>
              </div>
              <div>
                <a
                  href="tel:+19452896980"
                  className="inline-flex items-center gap-2 hover:text-[#FF9578] transition-colors font-semibold text-white"
                >
                  <Phone className="w-4 h-4 text-[#FF9578]" />
                  (945) 289-6980
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-5 pt-1">
                <a
                  href="mailto:support@servton.com"
                  className="inline-flex items-center gap-2 hover:text-[#FF9578] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  support@servton.com
                </a>
                <a
                  href="mailto:privacy@servton.com"
                  className="inline-flex items-center gap-2 hover:text-[#FF9578] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  privacy@servton.com
                </a>
              </div>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Platform
            </h4>
            <ul className="space-y-3 text-[15px]">
              <li>
                <a href="/#how-it-works" className="hover:text-[#FF9578] transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="/#platform" className="hover:text-[#FF9578] transition-colors">
                  See How It Works
                </a>
              </li>
              <li>
                <a href="/#roi" className="hover:text-[#FF9578] transition-colors">
                  Calculator
                </a>
              </li>
              <li>
                <a href="/compare" className="hover:text-[#FF9578] transition-colors">
                  Compare
                </a>
              </li>
              <li>
                <a href="/#pricing" className="hover:text-[#FF9578] transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-[#FF9578] transition-colors">
                  About
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="hover:text-[#FF9578] transition-colors cursor-pointer"
                >
                  Example Walkthrough
                </button>
              </li>
            </ul>
          </div>

          {/* Trades */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Trades
            </h4>
            <ul className="space-y-3 text-[15px]">
              <li>
                <a href="/#industries" className="hover:text-[#FF9578] transition-colors">
                  Plumbing
                </a>
              </li>
              <li>
                <a href="/#industries" className="hover:text-[#FF9578] transition-colors">
                  HVAC
                </a>
              </li>
              <li>
                <a href="/#industries" className="hover:text-[#FF9578] transition-colors">
                  Electrical
                </a>
              </li>
              <li>
                <a href="/#industries" className="hover:text-[#FF9578] transition-colors">
                  Roofing &amp; Exteriors
                </a>
              </li>
              <li>
                <a href="/#industries" className="hover:text-[#FF9578] transition-colors">
                  Auto Repair
                </a>
              </li>
            </ul>
          </div>

          {/* Appointments */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Appointments
            </h4>
            <ul className="space-y-3 text-[15px]">
              <li>
                <a href="/#industries" className="hover:text-[#FF9578] transition-colors">
                  Hair Salons &amp; Barbers
                </a>
              </li>
              <li>
                <a href="/#industries" className="hover:text-[#FF9578] transition-colors">
                  Pet Grooming
                </a>
              </li>
              <li>
                <a href="/#industries" className="hover:text-[#FF9578] transition-colors">
                  Foundation Problems
                </a>
              </li>
              <li>
                <a href="/#industries" className="hover:text-[#FF9578] transition-colors">
                  Free Roofing Evaluation
                </a>
              </li>
              <li>
                <a href="/#industries" className="hover:text-[#FF9578] transition-colors">
                  Free Window Inspections
                </a>
              </li>
              <li className="pt-2 flex flex-col items-start gap-2">
                <button
                  type="button"
                  onClick={() => onOpenTrial()}
                  className="text-[#FF9578] font-bold hover:underline cursor-pointer"
                >
                  Start free trial →
                </button>
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="text-white font-semibold hover:text-[#FFA891] hover:underline cursor-pointer"
                >
                  Log in →
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#C8E0E8]">
          <div>© 2026 Lucid Dynamics Inc. Servton is a service of Lucid Dynamics Inc.</div>
          <nav aria-label="Legal pages" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="/about" className="py-1 hover:text-white transition-colors">
              About
            </a>
            <a
              href="/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/sms-terms"
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 hover:text-white transition-colors"
            >
              SMS Terms
            </a>
            <a
              href="/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 hover:text-white transition-colors"
            >
              Terms and Conditions
            </a>
            <a
              href="/acceptable-use"
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 hover:text-white transition-colors"
            >
              Acceptable Use Policy
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};
