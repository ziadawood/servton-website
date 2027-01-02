import React, { useState, useEffect } from 'react';
import { Menu, X, Play, ArrowRight } from 'lucide-react';
import { ServtonLogo } from './ServtonLogo';

interface NavbarProps {
  onOpenTrial: (plan?: 'starter' | 'pro') => void;
  onOpenDemo: () => void;
  onOpenLogin: () => void;
}

const navLinks = [
  { label: 'Industries', href: '/#industries' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Product', href: '/#platform' },
  { label: 'Calculator', href: '/#roi' },
  { label: 'Compare', href: '/compare' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'About', href: '/about' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenTrial,
  onOpenDemo,
  onOpenLogin,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#042530]/96 backdrop-blur-md border-b border-white/12 shadow-lg shadow-black/25'
          : 'bg-[#042530]/92 backdrop-blur-sm border-b border-white/8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[74px] flex items-center justify-between gap-4">
        <a href="/" className="focus:outline-none">
          <ServtonLogo variant="light" size="md" />
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-semibold text-[#EAF4F7] hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop & Tablet CTAs + Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden md:flex items-center gap-2 lg:gap-3">
            <button
              type="button"
              onClick={onOpenDemo}
              className="hidden xl:inline-flex items-center gap-1.5 text-[15px] font-bold text-[#FF9578] hover:text-[#FFA891] px-3.5 py-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              Example Walkthrough
            </button>
            <button
              type="button"
              onClick={onOpenLogin}
              className="text-[15px] font-semibold text-[#EAF4F7] hover:text-white px-3.5 py-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => onOpenTrial()}
              className="inline-flex items-center gap-1.5 bg-[#D93815] hover:bg-[#BD2E0E] text-white font-bold text-[15px] px-4 sm:px-5 py-2.5 rounded-xl transition-all shadow-md shadow-[#F24E29]/30 hover:-translate-y-0.5 cursor-pointer"
            >
              Start free trial
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile & Tablet menu trigger (visible on phones & iPad portrait <1024px) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-slate-100 hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Dropdown (<1024px) */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#042530] border-t border-white/12 px-5 pt-4 pb-6 space-y-4 shadow-2xl max-h-[calc(100dvh-74px)] overflow-y-auto overscroll-contain">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-lg font-semibold text-white hover:text-[#FF9578] py-2.5 border-b border-white/8"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDemo();
              }}
              className="w-full py-3.5 rounded-xl border-2 border-[#FF8A6B] bg-[#073B4C] text-white font-bold text-base flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              See Example Walkthrough
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenLogin();
              }}
              className="w-full py-3.5 rounded-xl border border-white/20 text-white font-semibold text-base cursor-pointer"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenTrial();
              }}
              className="w-full py-3.5 rounded-xl bg-[#D93815] text-white font-extrabold text-base cursor-pointer"
            >
              Start free trial →
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
