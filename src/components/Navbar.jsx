import React, { useState, useEffect } from 'react';
import { 
  Droplets, 
  PhoneCall, 
  Menu, 
  X, 
  CalendarCheck, 
  MessageSquareText,
  Clock,
  MapPin,
  ChevronRight
} from 'lucide-react';
import { BRAND } from '../data/roData';

export default function Navbar({ onOpenBooking, onOpenTdsModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Purifiers', href: '#purifiers' },
    { label: 'Filtration', href: '#gallery' },
    { label: 'Services', href: '#services' },
    { label: 'TDS Checker', href: '#tds-checker' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top emergency announcement ticker */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-3 sm:px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="flex items-center gap-1.5 font-medium text-sky-400 text-[11px] sm:text-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              2-Hr Doorstep Service
            </span>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span className="hidden md:flex text-slate-400 items-center gap-1 text-xs">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              8:00 AM – 9:30 PM (All 7 Days)
            </span>
          </div>

          <div className="flex items-center gap-3 text-slate-300">
            <span className="hidden lg:flex items-center gap-1 text-slate-400 text-xs">
              <MapPin className="w-3.5 h-3.5 text-sky-400" />
              Borewell / Tanker / Metro Water Specialist
            </span>
            <a 
              href={`tel:${BRAND.phone}`}
              className="flex items-center gap-1.5 font-semibold text-white hover:text-sky-300 transition-colors text-xs"
            >
              <PhoneCall className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>{BRAND.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header 
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'glass-panel shadow-md shadow-sky-950/5 py-2.5 sm:py-3' 
            : 'bg-white/95 backdrop-blur-md py-3 sm:py-4 border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo with JMJ New Aqua Tech */}
          <a href="#" className="flex items-center gap-2.5 sm:gap-3 group">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-tr from-sky-600 via-sky-500 to-cyan-400 flex items-center justify-center text-white shadow-md shadow-sky-500/25 group-hover:scale-105 transition-transform shrink-0">
              <Droplets className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg sm:text-2xl font-black tracking-tight text-slate-900 group-hover:text-sky-600 transition-colors">
                  JMJ New Aqua Tech
                </span>
                <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-sky-100 text-sky-700 border border-sky-200">
                  Certified
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] font-medium text-slate-500 tracking-wide uppercase">
                Water Purifiers &amp; Treatment
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-2 text-sm font-semibold text-slate-600 hover:text-sky-600 hover:bg-sky-50/80 rounded-lg transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`https://wa.me/${BRAND.whatsapp.replace(/[^0-9]/g, '')}?text=Hi%20JMJ%20New%20Aqua%20Tech,%20I%20need%20RO%20purifier%20service/installation.`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors border border-slate-200/80"
              title="Chat on WhatsApp"
            >
              <MessageSquareText className="w-5 h-5 text-emerald-600" />
            </a>

            <button
              onClick={() => onOpenBooking('General Service / Installation')}
              className="relative group overflow-hidden bg-gradient-to-r from-sky-600 to-sky-500 hover:from-sky-500 hover:to-sky-600 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-md shadow-sky-600/20 hover:shadow-lg hover:shadow-sky-600/30 transition-all flex items-center gap-2 active:scale-95"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book Service</span>
            </button>
          </div>

          {/* Mobile Right Controls: Compact Book CTA + Hamburger */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => onOpenBooking('Mobile Nav Quick Book')}
              className="bg-sky-600 active:bg-sky-700 text-white text-xs font-bold px-3 py-2 rounded-lg shadow-sm"
            >
              Book Service
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-sky-600 rounded-lg focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Fullscreen / Slide-Down Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-[102px] bottom-0 z-50 bg-slate-950/60 backdrop-blur-md animate-in fade-in duration-200">
            <div className="bg-white border-b border-slate-200 px-5 pt-3 pb-8 shadow-2xl max-h-[85vh] overflow-y-auto">
              <div className="space-y-1.5">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3.5 py-3 text-base font-bold text-slate-800 hover:text-sky-600 hover:bg-sky-50 rounded-xl transition-colors"
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </a>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col gap-3">
                <a
                  href={`tel:${BRAND.phone}`}
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl bg-slate-900 text-white font-bold text-sm active:scale-[0.99] transition-transform"
                >
                  <PhoneCall className="w-4 h-4 text-emerald-400" />
                  Call Support: {BRAND.phone}
                </a>

                <a
                  href={`https://wa.me/${BRAND.whatsapp.replace(/[^0-9]/g, '')}?text=Hi%20JMJ%20New%20Aqua%20Tech,%20I%20need%20RO%20purifier%20service.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl bg-emerald-600 text-white font-bold text-sm active:scale-[0.99] transition-transform"
                >
                  <MessageSquareText className="w-4 h-4" />
                  WhatsApp Direct Enquiry
                </a>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking('Mobile Nav Drawer');
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-sky-600 text-white font-bold text-sm shadow-lg shadow-sky-600/30 active:scale-[0.99] transition-transform"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Book Doorstep Installation
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
