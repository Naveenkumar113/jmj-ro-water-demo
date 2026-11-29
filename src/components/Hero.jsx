import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Droplet, 
  PhoneCall, 
  Activity,
  Layers,
  Zap
} from 'lucide-react';
import { BRAND, IMAGES } from '../data/roData';

export default function Hero({ onOpenBooking, onScrollToTds }) {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Scroll driven transforms for the 3D tilted showcase
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 20,
    restDelta: 0.001
  });

  // Scale down tilt angles on mobile (max 3-4 deg on mobile vs 14 deg on desktop)
  // to avoid horizontal overflow and layout shifts during touch scrolling
  const rotateX = useTransform(smoothProgress, [0, 0.8], [isMobile ? 4 : 14, 0]);
  const rotateY = useTransform(smoothProgress, [0, 0.8], [isMobile ? -2 : -8, 0]);
  const scale = useTransform(smoothProgress, [0, 0.8], [isMobile ? 0.98 : 0.96, 1.01]);
  const translateY = useTransform(smoothProgress, [0, 0.8], [0, isMobile ? 15 : 40]);
  const opacity = useTransform(smoothProgress, [0.8, 1], [1, 0.65]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[88vh] pt-6 sm:pt-10 pb-16 sm:pb-24 overflow-hidden bg-gradient-to-b from-sky-50/70 via-white to-slate-50 bg-grid-pattern"
    >
      {/* Decorative ambient glowing orbs */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-[320px] sm:w-[700px] h-[200px] sm:h-[350px] bg-sky-200/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-48 right-4 sm:right-10 w-[200px] sm:w-[350px] h-[200px] sm:h-[350px] bg-cyan-200/30 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Top Eyebrow Pill */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center"
        >
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-sky-100/90 border border-sky-200 text-sky-800 text-[11px] sm:text-sm font-semibold shadow-sm backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-sky-500 animate-ping shrink-0" />
            <span className="font-bold">{BRAND.name}</span>
            <span className="text-slate-300">|</span>
            <span className="text-sky-700 font-medium truncate max-w-[180px] sm:max-w-none">
              Borewell, Tanker &amp; Municipal RO Care
            </span>
          </div>
        </motion.div>

        {/* Hero Typography */}
        <div className="text-center mt-5 sm:mt-7 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.12] sm:leading-[1.08]"
          >
            PURE WATER.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-500 block sm:inline">
              EVERY SINGLE DROP.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 sm:mt-6 text-sm sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-normal px-2"
          >
            Precision Multi-Stage RO, UV, UF &amp; Alkaline purification engineered by <strong>JMJ New Aqua Tech</strong> for high TDS borewells and hard tanker water. Rapid doorstep installation, filter replacements, and AMC service within 2 hours.
          </motion.p>

          {/* Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto"
          >
            <button
              onClick={() => onOpenBooking('Hero Main CTA - Installation / Service')}
              className="w-full sm:w-auto px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl bg-gradient-to-r from-sky-600 via-sky-500 to-sky-600 hover:from-sky-500 hover:to-sky-700 text-white font-bold text-sm sm:text-base shadow-xl shadow-sky-600/30 hover:shadow-sky-600/40 hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-2 group"
            >
              <span>Book Installation / Service</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onScrollToTds}
              className="w-full sm:w-auto px-5 py-3 sm:px-7 sm:py-4 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm sm:text-base border border-slate-200/90 shadow-sm hover:shadow transition-all flex items-center justify-center gap-2"
            >
              <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-sky-600" />
              <span>Check My Water TDS</span>
            </button>
          </motion.div>

          {/* Trust Highlights Checklist */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600 font-medium px-2"
          >
            <span className="flex items-center gap-1.5 text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 stroke-[2.5] shrink-0" />
              Borewell Ready (Up to 2500+ PPM)
            </span>
            <span className="flex items-center gap-1.5 text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 stroke-[2.5] shrink-0" />
              100% Genuine Sealed Spares
            </span>
            <span className="flex items-center gap-1.5 text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 stroke-[2.5] shrink-0" />
              Same-Day Rapid Visit
            </span>
          </motion.div>
        </div>

        {/* -------------------------------------------------------------
            SCROLL-DRIVEN TILTED WIDESCREEN SHOWCASE (GPU-ACCELERATED)
            ------------------------------------------------------------- */}
        <div className="mt-10 sm:mt-16 perspective-container max-w-6xl mx-auto overflow-hidden">
          <motion.div
            style={{
              rotateX,
              rotateY,
              scale,
              translateY,
              opacity,
              transformStyle: 'preserve-3d',
            }}
            className="gpu-accelerated relative rounded-2xl sm:rounded-3xl p-1.5 sm:p-3 bg-gradient-to-b from-sky-300/40 via-white/80 to-slate-200/50 shadow-2xl shadow-sky-950/15 border border-white/80 backdrop-blur-md"
          >
            {/* Top status bar */}
            <div className="bg-slate-900 rounded-xl sm:rounded-2xl overflow-hidden border border-slate-800">
              <div className="px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-900/95 flex items-center justify-between border-b border-slate-800 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <span className="font-mono text-slate-400 pl-1.5 text-[10px] sm:text-xs">
                    jmj-aqua://purification-matrix-live
                  </span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="flex items-center gap-1 text-emerald-400 font-bold text-[10px] sm:text-[11px]">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 animate-pulse" />
                    ACTIVE TDS BALANCING
                  </span>
                  <span className="text-slate-400 hidden sm:inline font-mono text-[11px]">
                    FLOW: 15.4 L/HR
                  </span>
                </div>
              </div>

              {/* Main Widescreen Hero Split Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px] sm:min-h-[500px] bg-slate-950">
                
                {/* Left Visual: Kitchen Installation Scene */}
                <div className="lg:col-span-7 relative overflow-hidden group min-h-[240px] sm:min-h-[340px] lg:min-h-full">
                  <img
                    src={IMAGES.kitchenInstallation}
                    alt="JMJ New Aqua Tech RO Purifier in Modern Kitchen"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  
                  {/* Floating Badges */}
                  <div className="absolute bottom-3 sm:bottom-6 left-3 sm:left-6 right-3 sm:right-6 flex flex-wrap items-center justify-between gap-2">
                    <div className="glass-panel-dark px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl border border-white/15 text-white">
                      <div className="text-[9px] sm:text-[11px] text-sky-400 font-bold uppercase tracking-wider">
                        Kitchen Installation
                      </div>
                      <div className="text-xs sm:text-base font-bold text-white flex items-center gap-1.5">
                        Wall-Mounted Sleek Mineral RO
                      </div>
                    </div>

                    <div className="glass-panel-dark px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl border border-emerald-500/30 text-emerald-300 text-[10px] sm:text-xs font-semibold flex items-center gap-1">
                      <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400" />
                      Sweet Tasting Water
                    </div>
                  </div>
                </div>

                {/* Right Visual: Purifier Hardware & Live Filtration Stages */}
                <div className="lg:col-span-5 p-4 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-sky-400 bg-sky-950/80 px-2.5 py-1 rounded-md border border-sky-800/60 mb-2 sm:mb-3">
                      <Layers className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      Multi-Stage Defense System
                    </div>
                    <h3 className="text-lg sm:text-2xl font-bold text-white leading-snug">
                      Next-Gen Mineral &amp; TDS Guard
                    </h3>
                    <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Every purifier configured by <strong>JMJ New Aqua Tech</strong> includes automated auto-flushing, dual pre-sediment protection, and post-alkaline mineral balance.
                    </p>
                  </div>

                  {/* Micro Purifier Hardware Preview */}
                  <div className="my-4 sm:my-6 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-3 sm:gap-4">
                    <img
                      src={IMAGES.kentGrandPlus}
                      alt="Aqua Grand+ Copper RO"
                      className="w-16 h-20 sm:w-20 sm:h-24 object-contain rounded-lg bg-white/5 p-1 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-[9px] sm:text-[10px] font-bold uppercase text-sky-400 tracking-wider">
                        Featured Home Model
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                        Aqua Grand+ Copper RO
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                        RO + UV + UF + Alkaline + TDS
                      </p>
                      <div className="mt-1.5 flex items-center justify-between">
                        <span className="text-xs sm:text-sm font-extrabold text-emerald-400">
                          From ₹8,999
                        </span>
                        <button
                          onClick={() => onOpenBooking('Aqua Grand+ Copper RO')}
                          className="text-[11px] sm:text-xs font-semibold text-sky-300 hover:text-white underline underline-offset-2"
                        >
                          Book Unit &rarr;
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Live TDS Health Badge */}
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-3 border-t border-slate-800 text-center">
                    <div className="p-2 sm:p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                      <div className="text-[10px] sm:text-[11px] text-slate-400">Raw Borewell TDS</div>
                      <div className="text-base sm:text-lg font-bold text-rose-400">1,850 ppm</div>
                    </div>
                    <div className="p-2 sm:p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-800/40">
                      <div className="text-[10px] sm:text-[11px] text-emerald-400">Purified Drink TDS</div>
                      <div className="text-base sm:text-lg font-bold text-emerald-300">95 ppm ✨</div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
