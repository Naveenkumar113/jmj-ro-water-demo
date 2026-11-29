import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { 
  Sparkles, 
  ArrowUpRight, 
  Droplet, 
  Check, 
  Sliders, 
  ShieldCheck,
  Maximize2
} from 'lucide-react';
import { GALLERY_SCROLL_CARDS, BRAND } from '../data/roData';

function TiltedLandscapeCard({ item, index, onOpenBooking, isMobile }) {
  const cardRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001
  });

  const isEven = index % 2 === 0;
  
  // Scale down tilt/skew angles on mobile devices so there is zero layout clipping or horizontal jitter
  const initialRotateX = isMobile ? (isEven ? 2.5 : 3) : (isEven ? 8 : 10);
  const initialRotateY = isMobile ? (isEven ? -2 : 2) : (isEven ? -6 : 6);
  const initialRotateZ = isMobile ? (isEven ? -0.8 : 0.8) : (isEven ? -2 : 2);

  const rotateX = useTransform(smoothProgress, [0, 0.45, 0.55, 1], [initialRotateX, 0, 0, -initialRotateX]);
  const rotateY = useTransform(smoothProgress, [0, 0.45, 0.55, 1], [initialRotateY, 0, 0, -initialRotateY]);
  const rotateZ = useTransform(smoothProgress, [0, 0.45, 0.55, 1], [initialRotateZ, 0, 0, -initialRotateZ]);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [isMobile ? 0.97 : 0.93, isMobile ? 1.01 : 1.02, isMobile ? 0.98 : 0.94]);
  const translateY = useTransform(smoothProgress, [0, 0.5, 1], [isMobile ? 20 : 45, 0, isMobile ? -15 : -35]);

  return (
    <div 
      ref={cardRef}
      className="perspective-container py-4 sm:py-12 w-full overflow-hidden"
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          rotateZ,
          scale,
          translateY,
          transformStyle: 'preserve-3d',
        }}
        className="gpu-accelerated group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-slate-200/90 shadow-xl sm:shadow-2xl transition-shadow duration-500 hover:shadow-sky-500/15"
      >
        {/* Landscape Frame: 16:9 on mobile / 21:9 on larger screens */}
        <div className="relative aspect-[16/10] sm:aspect-[21/9] w-full overflow-hidden bg-slate-900">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-[0.92] group-hover:brightness-100"
            loading="lazy"
          />

          {/* Depth gradient overlay for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent opacity-90 group-hover:opacity-85 transition-opacity" />

          {/* Top Floating Badges */}
          <div className="absolute top-3 sm:top-6 left-3 sm:left-6 right-3 sm:right-6 flex items-center justify-between pointer-events-none">
            <span className="glass-panel-dark px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold text-sky-400 tracking-wide uppercase flex items-center gap-1.5 border border-sky-400/20">
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              {item.tag}
            </span>

            <span className="glass-panel-dark px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-mono text-slate-300">
              0{index + 1} / 0{GALLERY_SCROLL_CARDS.length}
            </span>
          </div>

          {/* Bottom Content within Widescreen Frame */}
          <div className="absolute bottom-3 sm:bottom-8 left-3 sm:left-8 right-3 sm:right-8 flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
            <div className="max-w-2xl">
              <span className="text-[11px] sm:text-sm font-semibold text-sky-400 tracking-wider uppercase">
                {item.subtitle}
              </span>
              <h3 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mt-0.5 sm:mt-1">
                {item.title}
              </h3>
              <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-slate-300 line-clamp-2 sm:line-clamp-none max-w-xl leading-relaxed">
                {item.desc}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => onOpenBooking(`Scroll Showcase: ${item.title}`)}
                className="w-full sm:w-auto px-4 py-2 sm:px-6 sm:py-3 rounded-xl bg-sky-500 hover:bg-sky-400 active:scale-95 text-white font-bold text-xs sm:text-sm shadow-lg shadow-sky-500/30 transition-all flex items-center justify-center gap-2"
              >
                <span>Book This Setup</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Technical Spec Strip */}
        <div className="px-3.5 sm:px-6 py-2.5 sm:py-3.5 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-400">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-400 shrink-0" />
            <span className="text-slate-300 font-medium">
              Tested with {BRAND.name} Quality Standards
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 text-[10px] sm:text-[11px]">
            <span className="text-emerald-400 font-semibold">✓ Food-Grade</span>
            <span className="text-slate-600">•</span>
            <span className="text-sky-300 font-semibold">✓ Micro-Filtration</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-300">✓ Pressure Calibrated</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ScrollTiltedGallery({ onOpenBooking }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section id="gallery" className="py-16 sm:py-28 bg-slate-950 text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-5 sm:left-10 w-72 sm:w-96 h-72 sm:h-96 bg-sky-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-5 sm:right-10 w-72 sm:w-96 h-72 sm:h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-sky-950/80 border border-sky-800/80 text-sky-400 text-[10px] sm:text-xs font-bold tracking-wider uppercase mb-3">
            <Sliders className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            Scroll-Driven Perspective Showcase
          </div>
          
          <h2 className="text-2xl sm:text-5xl font-black text-white tracking-tight">
            Depth &amp; Precision in Every Frame
          </h2>
          
          <p className="mt-3 sm:mt-4 text-xs sm:text-lg text-slate-400 px-2">
            Scroll smoothly to explore our pure water technology, multi-stage filter cartridges, modern kitchen installations, and commercial plants in dynamic perspective.
          </p>
        </div>

        {/* Gallery Cards Stack */}
        <div className="flex flex-col space-y-4 sm:space-y-10">
          {GALLERY_SCROLL_CARDS.map((card, idx) => (
            <TiltedLandscapeCard
              key={card.id}
              item={card}
              index={idx}
              onOpenBooking={onOpenBooking}
              isMobile={isMobile}
            />
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-10 sm:mt-16 p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-sky-900/40 via-sky-800/30 to-slate-900 border border-sky-700/40 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6">
          <div>
            <h3 className="text-lg sm:text-2xl font-bold text-white">
              Need a Custom RO System for Your Home or Business?
            </h3>
            <p className="text-xs sm:text-sm text-sky-200 mt-1">
              {BRAND.name} technicians test your source water TDS on-site and recommend the exact filter configuration.
            </p>
          </div>
          <button
            onClick={() => onOpenBooking('Gallery Bottom Banner Consultation')}
            className="w-full sm:w-auto whitespace-nowrap px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 active:scale-95 text-white font-bold text-xs sm:text-sm shadow-lg shadow-sky-500/25 transition-all"
          >
            Get Free Water Consultation
          </button>
        </div>

      </div>
    </section>
  );
}
