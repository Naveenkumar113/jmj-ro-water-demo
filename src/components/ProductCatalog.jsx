import React, { useState } from 'react';
import { 
  Check, 
  ArrowRight, 
  Filter, 
  Droplet
} from 'lucide-react';
import { PURIFIER_MODELS } from '../data/roData';

export default function ProductCatalog({ onOpenBooking }) {
  const [filterType, setFilterType] = useState('all');

  const filtered = PURIFIER_MODELS.filter(p => {
    if (filterType === 'all') return true;
    if (filterType === 'domestic') return p.id !== 'aqua-commercial-50';
    if (filterType === 'commercial') return p.id === 'aqua-commercial-50';
    return true;
  });

  return (
    <section id="purifiers" className="py-16 sm:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-sky-100 text-sky-800 text-[10px] sm:text-xs font-bold tracking-wider uppercase mb-3 border border-sky-200">
              <Filter className="w-3.5 h-3.5 text-sky-600" />
              Engineered Purifier Lineup
            </div>
            <h2 className="text-2xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Pure Water Systems for Every Need
            </h2>
            <p className="mt-2 sm:mt-3 text-xs sm:text-base text-slate-600 max-w-2xl">
              Choose from compact kitchen units, metallic designer cabinets, and heavy-duty 50 LPH commercial water plants.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 sm:p-1.5 rounded-xl sm:rounded-2xl self-start md:self-auto overflow-x-auto max-w-full">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                filterType === 'all'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Systems
            </button>
            <button
              onClick={() => setFilterType('domestic')}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                filterType === 'domestic'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Domestic / Home
            </button>
            <button
              onClick={() => setFilterType('commercial')}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                filterType === 'commercial'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Commercial 50 LPH
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {filtered.map((prod) => (
            <div
              key={prod.id}
              className="group rounded-2xl sm:rounded-3xl bg-slate-50/70 hover:bg-white border border-slate-200/80 hover:border-sky-300 p-4 sm:p-5 flex flex-col justify-between shadow-sm hover:shadow-xl hover:shadow-sky-500/10 transition-all duration-300"
            >
              <div>
                {/* Product Image Frame */}
                <div className="relative aspect-[4/3] rounded-xl sm:rounded-2xl bg-white p-3 flex items-center justify-center overflow-hidden border border-slate-100 group-hover:scale-[1.02] transition-transform">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-bold bg-sky-600 text-white shadow-sm">
                    {prod.tag}
                  </span>
                </div>

                {/* Details */}
                <div className="mt-4 sm:mt-5">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                    {prod.name}
                  </h3>
                  <div className="text-[11px] sm:text-xs font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 sm:py-1 rounded-md mt-1 inline-block">
                    {prod.stages}
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-500 mt-1.5 font-medium">
                    {prod.capacity}
                  </p>
                  <p className="text-[11px] sm:text-xs text-slate-600 mt-1 font-semibold flex items-center gap-1">
                    <Droplet className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                    <span>{prod.bestFor}</span>
                  </p>

                  {/* Key feature bullets */}
                  <ul className="mt-3.5 space-y-1.5 border-t border-slate-200/70 pt-2.5">
                    {prod.features.slice(0, 3).map((feat, i) => (
                      <li key={i} className="text-[11px] sm:text-xs text-slate-600 flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Price & Booking Trigger */}
              <div className="mt-5 pt-3.5 border-t border-slate-200/70">
                <div className="flex items-baseline justify-between mb-2.5">
                  <div>
                    <span className="text-lg sm:text-xl font-black text-slate-900">
                      {prod.price}
                    </span>
                    <span className="text-[11px] sm:text-xs text-slate-400 line-through ml-1.5">
                      {prod.originalPrice}
                    </span>
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    Free Install
                  </span>
                </div>

                <button
                  onClick={() => onOpenBooking(`Purifier Purchase / Demo: ${prod.name}`)}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-sky-600 active:scale-95 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Book Demo / Buy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
