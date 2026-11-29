import React, { useState, useEffect } from 'react';
import { 
  PhoneCall, 
  MessageSquareText, 
  CalendarCheck, 
  Activity
} from 'lucide-react';
import { BRAND } from '../data/roData';

export default function FloatingActionBar({ onOpenBooking, onScrollToTds }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 120);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 w-[96%] max-w-xl sm:max-w-2xl animate-in slide-in-from-bottom-5 duration-300">
      <div className="p-2 sm:p-2.5 rounded-2xl bg-slate-900/95 text-white backdrop-blur-xl border border-slate-700/80 shadow-2xl shadow-sky-950/40 flex items-center justify-between gap-1.5 sm:gap-3">
        
        {/* Quick Phone Call Button */}
        <a
          href={`tel:${BRAND.phone}`}
          className="flex-1 sm:flex-initial px-3 sm:px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 sm:gap-2 border border-slate-700 transition-colors active:scale-95"
          title="Call Technician Now"
        >
          <PhoneCall className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="hidden sm:inline">Call Tech:</span>
          <span className="font-bold text-white whitespace-nowrap text-xs sm:text-sm">{BRAND.phone}</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href={`https://wa.me/${BRAND.whatsapp.replace(/[^0-9]/g, '')}?text=Hi%20JMJ%20New%20Aqua%20Tech,%20I%20need%20quick%20RO%20water%20service/installation.`}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-colors flex items-center justify-center shrink-0 active:scale-95"
          title="Instant WhatsApp"
        >
          <MessageSquareText className="w-4 h-4" />
        </a>

        {/* TDS Quick Button */}
        <button
          onClick={onScrollToTds}
          className="hidden md:flex px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 font-semibold text-xs items-center gap-1.5 border border-slate-700 transition-colors"
        >
          <Activity className="w-3.5 h-3.5 text-sky-400" />
          <span>TDS Meter</span>
        </button>

        {/* Primary Booking Trigger */}
        <button
          onClick={() => onOpenBooking('Floating Bar Booking')}
          className="flex-1 px-3 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 active:scale-95 text-white font-bold text-xs sm:text-sm shadow-md shadow-sky-600/30 flex items-center justify-center gap-1.5 sm:gap-2 transition-all"
        >
          <CalendarCheck className="w-4 h-4 shrink-0" />
          <span className="whitespace-nowrap">Book Service</span>
        </button>

      </div>
    </div>
  );
}
