import React, { useState } from 'react';
import { 
  ArrowRight, 
  Check, 
  Wrench, 
  CalendarCheck
} from 'lucide-react';
import { SERVICES, BRAND } from '../data/roData';

export default function ServicesSection({ onOpenBooking }) {
  const [activeTab, setActiveTab] = useState(SERVICES[0].id);

  const activeService = SERVICES.find(s => s.id === activeTab) || SERVICES[0];

  return (
    <section id="services" className="py-16 sm:py-28 bg-[#F8FAFC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-sky-100 text-sky-800 text-[10px] sm:text-xs font-bold tracking-wider uppercase mb-3 border border-sky-200">
            <Wrench className="w-3.5 h-3.5 text-sky-600" />
            Complete Water Treatment Solutions
          </div>
          <h2 className="text-2xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Numbered Services &amp; Solutions
          </h2>
          <p className="mt-3 sm:mt-4 text-xs sm:text-lg text-slate-600 px-2">
            From new domestic installations to critical membrane replacements and corporate AMC support, <strong>{BRAND.name}</strong> delivers certified doorstep care.
          </p>
        </div>

        {/* Numbered Selector Tabs: Scrollable on mobile, Grid on desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3 mb-8 sm:mb-10">
          {SERVICES.map((s) => {
            const isSelected = s.id === activeTab;
            return (
              <button
                key={s.id}
                onClick={() => setActiveTab(s.id)}
                className={`p-3.5 sm:p-5 rounded-xl sm:rounded-2xl text-left transition-all duration-300 border flex flex-col justify-between active:scale-[0.98] ${
                  isSelected 
                    ? 'bg-sky-600 text-white border-sky-600 shadow-xl shadow-sky-600/25 sm:scale-[1.02]' 
                    : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300 hover:bg-sky-50/50'
                }`}
              >
                <div>
                  <span className={`text-xl sm:text-3xl font-black block tracking-tighter ${
                    isSelected ? 'text-sky-200' : 'text-slate-300'
                  }`}>
                    {s.id}
                  </span>
                  <div className="text-[10px] uppercase font-bold tracking-wider mt-0.5 sm:mt-1 opacity-80">
                    {s.tag}
                  </div>
                  <div className="text-xs sm:text-sm font-bold mt-1 line-clamp-2 leading-snug">
                    {s.title}
                  </div>
                </div>

                <div className={`mt-3 sm:mt-4 text-[11px] sm:text-xs font-semibold pt-2 sm:pt-3 border-t flex items-center justify-between ${
                  isSelected ? 'border-sky-400/40 text-sky-100' : 'border-slate-100 text-slate-500'
                }`}>
                  <span>From {s.startingPrice}</span>
                  <span className="text-sm sm:text-base">&rarr;</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Service Detailed Card */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 border border-slate-200/90 shadow-xl shadow-slate-200/60 transition-all">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6">
              
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="text-3xl sm:text-5xl font-black text-sky-600 tracking-tighter font-display">
                  {activeService.id}
                </span>
                <span className="px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-sky-100 text-sky-800 border border-sky-200">
                  {activeService.badge}
                </span>
                <span className="text-[11px] sm:text-xs text-slate-400 font-semibold">
                  {activeService.category}
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {activeService.title}
                </h3>
                <p className="mt-2 sm:mt-3 text-xs sm:text-base text-slate-600 leading-relaxed">
                  {activeService.description}
                </p>
              </div>

              {/* Highlights checklist */}
              <div className="space-y-2 pt-1 sm:pt-2">
                <h4 className="text-[10px] sm:text-xs font-bold uppercase text-slate-400 tracking-wider">
                  Key Deliverables &amp; Warranty:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
                  {activeService.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[2.5]" />
                      </div>
                      <span className="leading-snug">{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing & Booking Actions */}
              <div className="pt-4 sm:pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                <div>
                  <span className="text-[11px] sm:text-xs text-slate-400 font-medium block">
                    Starting Transparent Rate
                  </span>
                  <span className="text-2xl sm:text-3xl font-black text-slate-900">
                    {activeService.startingPrice}
                  </span>
                  <span className="text-[11px] sm:text-xs text-slate-500 ml-1">
                    (includes on-site check)
                  </span>
                </div>

                <div className="w-full sm:w-auto">
                  <button
                    onClick={() => onOpenBooking(`Service ${activeService.id}: ${activeService.title}`)}
                    className="w-full sm:w-auto px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-sky-600/25 transition-all flex items-center justify-center gap-2 active:scale-95"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>Book Service Now</span>
                  </button>
                </div>
              </div>

            </div>

            {/* Right Image Preview Column */}
            <div className="lg:col-span-5">
              <div className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-slate-950 aspect-[4/3] shadow-lg group">
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 text-white">
                  <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-sky-400">
                    Service Focus
                  </span>
                  <div className="text-xs sm:text-sm font-bold">
                    {activeService.shortDesc}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
