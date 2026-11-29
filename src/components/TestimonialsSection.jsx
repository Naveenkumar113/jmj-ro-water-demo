import React from 'react';
import { 
  Star, 
  ShieldCheck, 
  CheckCircle2, 
  MapPin, 
  Activity
} from 'lucide-react';
import { REVIEWS, BRAND } from '../data/roData';

export default function TestimonialsSection({ onOpenBooking }) {
  return (
    <section id="reviews" className="py-16 sm:py-28 bg-[#F8FAFC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] sm:text-xs font-bold tracking-wider uppercase mb-3 border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            Verified Customer Proof
          </div>
          <h2 className="text-2xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Real TDS Reductions &amp; Sweet Water Stories
          </h2>
          <p className="mt-3 sm:mt-4 text-xs sm:text-lg text-slate-600 px-2">
            See how <strong>{BRAND.name}</strong> restored pure, alkaline drinking water to families and corporate offices dealing with harsh borewells and tankers.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {REVIEWS.map((rev, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-md sm:shadow-lg shadow-slate-200/40 flex flex-col justify-between hover:border-sky-300 transition-all duration-300"
            >
              <div>
                {/* Rating stars & verified badge */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex text-amber-400 gap-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    Verified Client
                  </span>
                </div>

                {/* Source TDS Badge */}
                <div className="mb-3 inline-block text-[11px] sm:text-xs font-semibold text-sky-800 bg-sky-50 px-2.5 py-1 rounded-lg border border-sky-200/70">
                  💧 {rev.source}
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  "{rev.text}"
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                    {rev.name}
                  </h4>
                  <p className="text-[10px] sm:text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {rev.location}
                  </p>
                </div>
                <span className="text-[10px] sm:text-[11px] font-mono text-slate-400">
                  {rev.date}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Before vs After TDS Comparison Showcase */}
        <div className="mt-8 sm:mt-14 p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-lg">
          <div className="text-center max-w-xl mx-auto mb-5 sm:mb-6">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-sky-600">
              Lab Calibrated Meter Readings
            </span>
            <h3 className="text-lg sm:text-2xl font-bold text-slate-900 mt-1">
              Documented TDS Reductions by {BRAND.name}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-center">
            <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-[11px] sm:text-xs text-slate-500 font-semibold">Borewell Hard Water (Adyar)</span>
              <div className="flex items-center justify-center gap-2.5 mt-1.5">
                <span className="text-sm sm:text-base font-bold text-rose-500 line-through">1,840 PPM</span>
                <span className="text-slate-400">&rarr;</span>
                <span className="text-lg sm:text-xl font-black text-emerald-600">110 PPM</span>
              </div>
              <span className="text-[10px] sm:text-[11px] text-emerald-700 font-medium block mt-1">
                94% Heavy Metals Eliminated
              </span>
            </div>

            <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-[11px] sm:text-xs text-slate-500 font-semibold">Tanker Supply (Velachery)</span>
              <div className="flex items-center justify-center gap-2.5 mt-1.5">
                <span className="text-sm sm:text-base font-bold text-amber-500 line-through">850 PPM</span>
                <span className="text-slate-400">&rarr;</span>
                <span className="text-lg sm:text-xl font-black text-emerald-600">95 PPM</span>
              </div>
              <span className="text-[10px] sm:text-[11px] text-emerald-700 font-medium block mt-1">
                Sweet Alkaline pH 8.0 Restored
              </span>
            </div>

            <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-[11px] sm:text-xs text-slate-500 font-semibold">Corporation Pipe Tap</span>
              <div className="flex items-center justify-center gap-2.5 mt-1.5">
                <span className="text-sm sm:text-base font-bold text-orange-400 line-through">290 PPM</span>
                <span className="text-slate-400">&rarr;</span>
                <span className="text-lg sm:text-xl font-black text-emerald-600">65 PPM</span>
              </div>
              <span className="text-[10px] sm:text-[11px] text-emerald-700 font-medium block mt-1">
                100% Chlorine &amp; Rust Filtered
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
