import React, { useState, useEffect } from 'react';
import { Menu, X, Play, ArrowRight } from 'lucide-react';
import { ServtonLogo } from './ServtonLogo';

interface NavbarProps {
  onOpenTrial: (plan?: 'starter' | 'pro') => void;
  onOpenDemo: () => void;
  onOpenLogin: () => void;
}

const navLinks = [
  { label: 'Industries', href: '#industries' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Platform GUI', href: '#platform' },
  { label: 'ROI Calculator', href: '#roi' },
  { label: 'Compare', href: '#compare' },
  { label: 'Pricing', href: '#pricing' },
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
          ? 'bg-[#071426]/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20'
          : 'bg-[#071426]/80 backdrop-blur-sm border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="focus:outline-none">
          <ServtonLogo variant="light" size="md" />
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onOpenDemo}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 hover:text-emerald-300 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Live Demo
          </button>
          <button
            onClick={onOpenLogin}
            className="text-sm font-medium text-slate-200 hover:text-white px-3 py-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
          >
            Log in
          </button>
          <button
            onClick={() => onOpenTrial()}
            className="inline-flex items-center gap-1.5 bg-[#00D084] hover:bg-[#00E896] text-[#071426] font-bold text-sm px-4 py-2.5 rounded-xl transition-all shadow-md shadow-emerald-500/20 hover:-translate-y-0.5 cursor-pointer"
          >
            Start Free Trial
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="md:hidden p-2 rounded-lg text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-[#071426] border-t border-white/10 px-4 pt-4 pb-6 space-y-4 shadow-2xl">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-slate-200 hover:text-[#00D084] py-2 border-b border-white/5"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-2.5 pt-2">
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenDemo();
              }}
              className="w-full py-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              Try 90-Second Live Demo
            </button>
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenLogin();
              }}
              className="w-full py-3 rounded-xl border border-white/15 text-white font-semibold text-sm cursor-pointer"
            >
              Log in
            </button>
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenTrial();
              }}
              className="w-full py-3 rounded-xl bg-[#00D084] text-[#071426] font-extrabold text-sm cursor-pointer"
            >
              Start 14-Day Free Trial →
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
