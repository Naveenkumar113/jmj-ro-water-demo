import React from 'react';
import { 
  Droplets, 
  PhoneCall, 
  Mail, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  ChevronRight
} from 'lucide-react';
import { BRAND, SERVICES } from '../data/roData';

export default function Footer({ onOpenBooking }) {
  return (
    <footer id="contact" className="bg-slate-950 text-slate-300 pt-12 sm:pt-16 pb-28 border-t border-slate-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-slate-800/80">
          
          {/* Brand Info Column */}
          <div className="lg:col-span-2 space-y-3 sm:space-y-4">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-cyan-400 flex items-center justify-center text-white shadow-md shadow-sky-600/30 shrink-0">
                <Droplets className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-xl sm:text-2xl font-black text-white tracking-tight">
                {BRAND.name}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Your trusted partner for certified multi-brand domestic and commercial RO water purifiers, membrane replacements, water hardness TDS balancing, and doorstep AMC care.
            </p>

            <div className="pt-1 text-[11px] sm:text-xs text-sky-400 font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{BRAND.badge}</span>
            </div>
          </div>

          {/* Quick Service Links */}
          <div>
            <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white mb-3 sm:mb-4">
              Services &amp; Care
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => onOpenBooking(`Footer Link: ${s.title}`)}
                    className="hover:text-sky-400 transition-colors text-left flex items-center gap-1.5"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                    <span>{s.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Water Sources Served */}
          <div>
            <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white mb-3 sm:mb-4">
              Water Sources Served
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                <span>Deep Borewells (&gt;1500 TDS)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                <span>Private &amp; Metro Tankers</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                <span>Corporation Water Tap lines</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                <span>Under-Sink Modern Kitchens</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                <span>Offices &amp; Commercial Plants</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white mb-3 sm:mb-4">
              Contact &amp; Support
            </h4>
            <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm">
              <a 
                href={`tel:${BRAND.phone}`}
                className="flex items-start gap-2.5 text-white hover:text-sky-400 transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{BRAND.phone}</span>
              </a>

              <a 
                href={`mailto:${BRAND.email}`}
                className="flex items-start gap-2.5 text-slate-400 hover:text-sky-400 transition-colors"
              >
                <Mail className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>{BRAND.email}</span>
              </a>

              <div className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{BRAND.address}</span>
              </div>

              <div className="flex items-start gap-2.5 text-slate-400">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{BRAND.hours}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Demo Disclaimer & Copyright Notice */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} <strong className="text-slate-300">{BRAND.name}</strong>. All rights reserved.
          </div>

          {/* Demo Disclaimer */}
          <div className="p-2 sm:p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-[10px] sm:text-[11px] text-slate-400 text-center sm:text-right max-w-lg">
            <span className="font-semibold text-sky-400">Demo Application:</span> Built for showcase and client review. All brand trademarks, logos, and product model references belong to their respective holders.
          </div>
        </div>

      </div>
    </footer>
  );
}
