import React from 'react';
import { 
  ShieldCheck, 
  Activity, 
  Clock, 
  Star, 
  Waves
} from 'lucide-react';
import { TRUST_METRICS, BRAND } from '../data/roData';

const iconMap = {
  ShieldCheck: ShieldCheck,
  Activity: Activity,
  Clock: Clock,
  Star: Star,
};

export default function TrustMetrics({ onOpenBooking }) {
  return (
    <section className="py-12 sm:py-16 bg-white border-y border-slate-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Top 4 Numbers Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {TRUST_METRICS.map((metric) => {
            const Icon = iconMap[metric.icon] || ShieldCheck;
            return (
              <div 
                key={metric.label}
                className="relative p-4 sm:p-6 rounded-2xl bg-slate-50/80 hover:bg-sky-50/50 border border-slate-200/70 hover:border-sky-300 transition-all duration-300 group"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 group-hover:bg-sky-600 group-hover:text-white transition-all">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
                </div>
                <div className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                  {metric.value}
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-800 mt-1 line-clamp-1">
                  {metric.label}
                </div>
                <div className="text-[11px] sm:text-xs text-slate-500 mt-0.5 sm:mt-1 leading-snug">
                  {metric.sub}
                </div>
              </div>
            );
          })}
        </div>

        {/* Source Compatibility Bar */}
        <div className="mt-8 sm:mt-12 p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-sky-900 via-slate-900 to-sky-950 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-6">
          <div className="space-y-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-sky-400 uppercase tracking-wider">
              <Waves className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Source Compatibility Guarantee
            </div>
            <h3 className="text-lg sm:text-2xl font-bold">
              Guaranteed Sweet &amp; Pure Water for All Three Water Sources
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Ground water varies drastically by region. <strong>{BRAND.name}</strong> tailors membrane rejection rates &amp; remineralization to your exact tap source.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 w-full lg:w-auto">
            <div className="flex-1 sm:flex-initial px-3 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
              <span className="whitespace-nowrap">Deep Borewell (up to 2500 TDS)</span>
            </div>
            <div className="flex-1 sm:flex-initial px-3 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sky-400 shrink-0" />
              <span className="whitespace-nowrap">Hard Tanker Water</span>
            </div>
            <div className="w-full sm:w-auto px-3 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-300 shrink-0" />
              <span className="whitespace-nowrap">Municipal Tap Supply</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
