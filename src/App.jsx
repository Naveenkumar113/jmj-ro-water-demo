import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ScrollTiltedGallery from './components/ScrollTiltedGallery';
import TrustMetrics from './components/TrustMetrics';
import ServicesSection from './components/ServicesSection';
import ProductCatalog from './components/ProductCatalog';
import TdsCalculator from './components/TdsCalculator';
import TestimonialsSection from './components/TestimonialsSection';
import FloatingActionBar from './components/FloatingActionBar';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const handleOpenBooking = (serviceName = '') => {
    setSelectedService(serviceName);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  const handleScrollToTds = () => {
    const el = document.getElementById('tds-checker');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      {/* Navigation Header */}
      <Navbar 
        onOpenBooking={handleOpenBooking} 
        onOpenTdsModal={handleScrollToTds} 
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero with 3D Tilted Showcase */}
        <Hero 
          onOpenBooking={handleOpenBooking}
          onScrollToTds={handleScrollToTds}
        />

        {/* Core Value & Trust Metrics Strip */}
        <TrustMetrics 
          onOpenBooking={handleOpenBooking}
        />

        {/* Scroll-Tilted Landscape Gallery / Highlights (Inspired by reference video) */}
        <ScrollTiltedGallery 
          onOpenBooking={handleOpenBooking}
        />

        {/* Numbered Services & Solutions (01 to 05) */}
        <ServicesSection 
          onOpenBooking={handleOpenBooking}
        />

        {/* Product Catalog / Flagship Purifiers */}
        <ProductCatalog 
          onOpenBooking={handleOpenBooking}
        />

        {/* Interactive TDS Water Quality & Hardness Calculator */}
        <TdsCalculator 
          onOpenBooking={handleOpenBooking}
        />

        {/* Customer Proof & Before/After Lab Readings */}
        <TestimonialsSection 
          onOpenBooking={handleOpenBooking}
        />
      </main>

      {/* Footer */}
      <Footer 
        onOpenBooking={handleOpenBooking}
      />

      {/* Bottom Floating Quick-Action Bar */}
      <FloatingActionBar 
        onOpenBooking={handleOpenBooking}
        onScrollToTds={handleScrollToTds}
      />

      {/* Interactive Service & Purifier Booking Modal (Multi-step flow) */}
      <BookingModal 
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        initialService={selectedService}
      />
    </div>
  );
}
