import React, { useState } from 'react';
import { 
  Activity, 
  ArrowRight,
} from 'lucide-react';
import { BRAND } from '../data/roData';

export default function TdsCalculator({ onOpenBooking }) {
  const [tdsValue, setTdsValue] = useState(650);

  const getTdsDetails = (val) => {
    if (val < 150) {
      return {
        label: "Excellent / Sweet Spring Taste",
        color: "text-emerald-600",
        bg: "bg-emerald-50 border-emerald-200",
        meterBg: "bg-emerald-500",
        desc: "Ideal drinking range. Retains optimal dissolved minerals like calcium and magnesium without heavy metals.",
        recommendation: "Minimal filtration needed or simple carbon + UV disinfection.",
      };
    } else if (val <= 300) {
      return {
        label: "Good / Standard Potable",
        color: "text-sky-600",
        bg: "bg-sky-50 border-sky-200",
        meterBg: "bg-sky-500",
        desc: "Safe for regular drinking. Common in treated municipal tap supplies.",
        recommendation: "Compact RO or Carbon + UV to remove chlorine, aging pipe rust, and micro-plastics.",
      };
    } else if (val <= 600) {
      return {
        label: "Fair to Hard / Needs Care",
        color: "text-amber-600",
        bg: "bg-amber-50 border-amber-200",
        meterBg: "bg-amber-500",
        desc: "Noticeable hardness. Leaves white scaling in boiling pots. May cause dryness in sensitive throats.",
        recommendation: "Multi-stage RO + UV + TDS Controller calibrated to 100-120 ppm.",
      };
    } else if (val <= 1200) {
      return {
        label: "High Contaminants / Hard Water",
        color: "text-orange-600",
        bg: "bg-orange-50 border-orange-200",
        meterBg: "bg-orange-500",
        desc: "Not recommended for raw consumption. Common in tanker water deliveries and shallow borewells.",
        recommendation: "High-Rejection RO Membrane (80 GPD) + Booster Pump + Copper Mineraliser.",
      };
    } else {
      return {
        label: "Critical / Hazardous Hard Borewell",
        color: "text-rose-600",
        bg: "bg-rose-50 border-rose-200",
        meterBg: "bg-rose-600",
        desc: "Extremely hard, saline, and loaded with heavy dissolved solids. Long-term raw intake risks kidney stones and digestion distress.",
        recommendation: "Heavy-duty 100 GPD RO + Dual Pre-Sediment Filter + Descaling Membrane + Alkaline Balancer.",
      };
    }
  };

  const status = getTdsDetails(tdsValue);

  return (
    <section id="tds-checker" className="py-16 sm:py-28 bg-slate-900 text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-sky-950/80 border border-sky-800 text-sky-400 text-[10px] sm:text-xs font-bold tracking-wider uppercase mb-3">
            <Activity className="w-3.5 h-3.5" />
            Interactive Water Quality &amp; Hardness Gauge
          </div>
          <h2 className="text-2xl sm:text-5xl font-black text-white tracking-tight">
            What is the TDS of Your Drinking Water?
          </h2>
          <p className="mt-3 sm:mt-4 text-xs sm:text-lg text-slate-300 px-2">
            Slide the gauge or select your water source to understand health implications and recommended purification configurations.
          </p>
        </div>

        {/* Main Calculator Box */}
        <div className="max-w-4xl mx-auto rounded-2xl sm:rounded-3xl bg-slate-800/90 border border-slate-700 p-4 sm:p-10 shadow-2xl backdrop-blur-md">
          
          {/* Quick presets */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-6 sm:mb-8">
            <span className="text-[11px] sm:text-xs text-slate-400 font-semibold mr-1 w-full sm:w-auto text-center sm:text-left mb-1 sm:mb-0">
              Quick Source Presets:
            </span>
            <button
              onClick={() => setTdsValue(180)}
              className="px-2.5 sm:px-3.5 py-1.5 rounded-xl bg-slate-700/80 hover:bg-slate-700 text-[11px] sm:text-xs font-semibold text-sky-300 border border-slate-600 transition-all active:scale-95"
            >
              Municipal Tap (180 ppm)
            </button>
            <button
              onClick={() => setTdsValue(750)}
              className="px-2.5 sm:px-3.5 py-1.5 rounded-xl bg-slate-700/80 hover:bg-slate-700 text-[11px] sm:text-xs font-semibold text-amber-300 border border-slate-600 transition-all active:scale-95"
            >
              Tanker Supply (750 ppm)
            </button>
            <button
              onClick={() => setTdsValue(1650)}
              className="px-2.5 sm:px-3.5 py-1.5 rounded-xl bg-slate-700/80 hover:bg-slate-700 text-[11px] sm:text-xs font-semibold text-rose-300 border border-slate-600 transition-all active:scale-95"
            >
              Deep Borewell (1650 ppm)
            </button>
          </div>

          {/* Large Live Counter Display */}
          <div className="text-center py-4 sm:py-6">
            <div className="text-5xl sm:text-7xl font-black font-display tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-sky-200 to-white">
              {tdsValue} <span className="text-xl sm:text-3xl font-semibold text-slate-400">PPM</span>
            </div>
            
            <div className={`mt-2.5 sm:mt-3 inline-block px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-bold border ${status.bg} ${status.color}`}>
              {status.label}
            </div>
          </div>

          {/* Interactive Range Slider */}
          <div className="mt-4 sm:mt-6 px-1 sm:px-8">
            <input
              type="range"
              min="50"
              max="2400"
              step="10"
              value={tdsValue}
              onChange={(e) => setTdsValue(Number(e.target.value))}
              className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-500 focus:outline-none"
            />

            {/* Scale markers */}
            <div className="flex justify-between text-[10px] sm:text-[11px] font-mono text-slate-400 mt-2">
              <span>50 ppm</span>
              <span>300 (Metro)</span>
              <span>800 (Tanker)</span>
              <span>1500 (Borewell)</span>
              <span>2400+</span>
            </div>
          </div>

          {/* Assessment & Recommendation Box */}
          <div className="mt-6 sm:mt-10 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-slate-900/90 border border-slate-700/80 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Health &amp; Taste Diagnosis:
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {status.desc}
              </p>
            </div>

            <div className="border-t md:border-t-0 md:border-l border-slate-700/80 pt-3 md:pt-0 md:pl-6 flex flex-col justify-between">
              <div>
                <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-sky-400 mb-1">
                  {BRAND.name} Recommendation:
                </div>
                <p className="text-xs sm:text-sm text-sky-100 font-semibold leading-snug">
                  {status.recommendation}
                </p>
              </div>

              <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-slate-800 flex items-center justify-between">
                <span className="text-[10px] sm:text-xs text-slate-400">
                  Free On-Site Testing
                </span>
                <button
                  onClick={() => onOpenBooking(`TDS Test Request (${tdsValue} PPM)`)}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-[11px] sm:text-xs transition-colors flex items-center gap-1 active:scale-95"
                >
                  <span>Book Free TDS Test</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
