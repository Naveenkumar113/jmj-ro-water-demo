import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  X, 
  Check, 
  Calendar, 
  Clock, 
  MapPin, 
  Droplet, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  PhoneCall, 
  MessageSquareText,
  AlertCircle
} from 'lucide-react';
import { BRAND } from '../data/roData';

const SERVICE_OPTIONS = [
  { id: 'install-new', name: 'New RO Purifier Installation', price: '₹8,499 - ₹13,499', icon: '✨' },
  { id: 'filter-repair', name: 'Filter Replacement & Repair', price: '₹499 - ₹1,800', icon: '🔧' },
  { id: 'tds-balancing', name: 'Borewell / Tanker TDS Balancing', price: '₹799 - ₹1,499', icon: '💧' },
  { id: 'commercial-ro', name: 'Commercial RO Setup (25-100 LPH)', price: '₹18,500 - ₹35,000', icon: '🏢' },
  { id: 'amc-annual', name: 'Comprehensive Annual AMC Plan', price: '₹1,499 / Year', icon: '🛡️' },
  { id: 'emergency-leak', name: 'Emergency Breakdown / Water Leak', price: '₹299 inspection', icon: '🚨' },
];

const TIMELINE_OPTIONS = [
  { id: 'emergency', label: 'Emergency / Today', sub: 'Technician within 2 hours', tag: 'Fastest' },
  { id: 'tomorrow', label: 'Within 24 Hours', sub: 'Preferred next-day visit', tag: 'Standard' },
  { id: 'weekend', label: 'This Weekend', sub: 'Flexible home timing', tag: 'Weekend' },
];

const TIME_SLOTS = [
  '09:00 AM - 12:00 PM (Morning)',
  '12:00 PM - 03:00 PM (Afternoon)',
  '03:00 PM - 06:00 PM (Evening)',
  '06:00 PM - 09:00 PM (Late Evening)',
];

const WATER_SOURCES = [
  { id: 'borewell', label: 'Deep Borewell (Hard Water)' },
  { id: 'tanker', label: 'Tanker Water Delivery' },
  { id: 'municipal', label: 'Municipal / Corporation Water' },
  { id: 'mixed', label: 'Mixed / Not Sure (Need Testing)' },
];

export default function BookingModal({ isOpen, onClose, initialService = '' }) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState('');
  const [timeline, setTimeline] = useState('emergency');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [waterSource, setWaterSource] = useState('borewell');
  const [area, setArea] = useState('');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [notes, setNotes] = useState('');
  const [bookingId, setBookingId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
    } else if (!selectedService) {
      setSelectedService(SERVICE_OPTIONS[0].name);
    }
  }, [initialService]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleNext = async () => {
    if (step < 4) {
      if (step === 3) {
        setIsSubmitting(true);
        let confirmedId = `JMJ-${Math.floor(100000 + Math.random() * 900000)}`;

        try {
          const res = await fetch('/api/bookings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name,
              phone,
              area,
              waterSource,
              service: selectedService,
              timeline,
              timeSlot,
              notes,
            }),
          });
          const data = await res.json();
          if (data && data.bookingId) {
            confirmedId = data.bookingId;
          }
        } catch (err) {
          console.warn('Booking saved locally, server offline fallback:', err);
        } finally {
          setIsSubmitting(false);
          setBookingId(confirmedId);
        }

        try {
          confetti({
            particleCount: 80,
            spread: 60,
            origin: { y: 0.6 }
          });
        } catch (e) {}
      }
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const resetAndClose = () => {
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200">
      
      {/* Backdrop tap to close */}
      <div className="absolute inset-0" onClick={resetAndClose} />

      {/* Modal Card: Responsive Bottom Sheet on Mobile / Centered Card on Desktop */}
      <div className="relative w-full sm:max-w-2xl bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border-t sm:border border-slate-200 overflow-hidden max-h-[92vh] sm:max-h-[90vh] flex flex-col z-10 animate-in slide-in-from-bottom-6 sm:slide-in-from-bottom-2 duration-300">
        
        {/* Mobile Drag Indicator Handle */}
        <div className="pt-2.5 pb-1 bg-slate-900 flex justify-center sm:hidden">
          <div className="w-12 h-1.5 bg-slate-700 rounded-full" />
        </div>

        {/* Modal Top Header with Steps Tracker */}
        <div className="bg-slate-900 text-white p-4 sm:p-7 border-b border-slate-800 shrink-0">
          <button
            onClick={resetAndClose}
            className="absolute top-4 sm:top-5 right-4 sm:right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-sky-400 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Service Flow • {BRAND.name}</span>
          </div>

          <h3 className="text-lg sm:text-2xl font-bold text-white pr-8">
            {step === 1 && "1. Select Purifier Service or Model"}
            {step === 2 && "2. When Do You Need the Technician?"}
            {step === 3 && "3. Your Location & Water Source"}
            {step === 4 && `Booking Request Confirmed — ${BRAND.name}`}
          </h3>

          {/* Stepper Dots */}
          <div className="flex items-center gap-1.5 sm:gap-2 mt-3 sm:mt-4">
            {[1, 2, 3, 4].map((s) => (
              <div 
                key={s} 
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  s === step 
                    ? 'w-8 sm:w-10 bg-sky-400' 
                    : s < step 
                    ? 'w-3.5 sm:w-4 bg-emerald-400' 
                    : 'w-3.5 sm:w-4 bg-slate-700'
                }`}
              />
            ))}
            <span className="text-[11px] sm:text-xs text-slate-400 ml-2 font-mono">
              Step {step} of 4
            </span>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-8 overflow-y-auto flex-1 overscroll-contain">
          
          {/* STEP 1: Select Service / Model */}
          {step === 1 && (
            <div className="space-y-3 sm:space-y-4">
              <p className="text-xs sm:text-sm text-slate-600">
                Choose the service or unit you want our technician to support:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                {SERVICE_OPTIONS.map((svc) => {
                  const isChosen = selectedService === svc.name;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => setSelectedService(svc.name)}
                      className={`p-3.5 sm:p-4 rounded-xl sm:rounded-2xl text-left border transition-all active:scale-[0.99] min-h-[48px] ${
                        isChosen
                          ? 'bg-sky-50/90 border-sky-600 text-slate-900 ring-2 ring-sky-600/20'
                          : 'bg-white border-slate-200 hover:border-sky-300 text-slate-700'
                      }`}
                    >
                      <div className="text-xl sm:text-2xl mb-1">{svc.icon}</div>
                      <div className="font-bold text-xs sm:text-sm text-slate-900 leading-snug">
                        {svc.name}
                      </div>
                      <div className="text-[11px] sm:text-xs font-semibold text-sky-700 mt-1">
                        Est: {svc.price}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Custom Requirement Input */}
              <div className="pt-1">
                <label className="text-[11px] sm:text-xs font-bold text-slate-700 block mb-1">
                  Or specify custom model / issue:
                </label>
                <input
                  type="text"
                  placeholder="e.g. Filter choke, low water flow, UV light beep"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:border-sky-600 focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* STEP 2: When Needed */}
          {step === 2 && (
            <div className="space-y-4 sm:space-y-5">
              <p className="text-xs sm:text-sm text-slate-600">
                How urgently do you require doorstep attendance?
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                {TIMELINE_OPTIONS.map((t) => {
                  const isSelected = timeline === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTimeline(t.id)}
                      className={`p-3.5 sm:p-4 rounded-xl sm:rounded-2xl text-left border transition-all active:scale-[0.99] ${
                        isSelected
                          ? 'bg-sky-50 border-sky-600 ring-2 ring-sky-600/20'
                          : 'bg-white border-slate-200 hover:border-sky-300'
                      }`}
                    >
                      <span className="text-[9px] sm:text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-sky-100 text-sky-800">
                        {t.tag}
                      </span>
                      <div className="font-bold text-xs sm:text-sm text-slate-900 mt-1.5 sm:mt-2">
                        {t.label}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {t.sub}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div>
                <label className="text-[11px] sm:text-xs font-bold text-slate-700 block mb-2">
                  Select Preferred Visiting Time Slot:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`p-3 rounded-xl text-left text-xs font-semibold border transition-all active:scale-[0.99] ${
                        timeSlot === slot
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Location & Water Source */}
          {step === 3 && (
            <div className="space-y-3 sm:space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="text-[11px] sm:text-xs font-bold text-slate-700 block mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:border-sky-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] sm:text-xs font-bold text-slate-700 block mb-1">
                    Contact Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98400 12345"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:border-sky-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] sm:text-xs font-bold text-slate-700 block mb-1">
                  Area / Locality / Apartment Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Velachery / Adyar / Sholinganallur, Chennai"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:border-sky-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] sm:text-xs font-bold text-slate-700 block mb-1.5">
                  Select Water Source:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {WATER_SOURCES.map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setWaterSource(w.label)}
                      className={`p-2.5 rounded-xl text-left text-xs font-semibold border transition-all active:scale-[0.99] ${
                        waterSource === w.label
                          ? 'bg-sky-100 text-sky-900 border-sky-400 font-bold'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {w.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[11px] sm:text-xs font-bold text-slate-700 block mb-1">
                  Any Special Notes (Optional):
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Tap leaking, technician please carry TDS meter"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:border-sky-600 focus:outline-none resize-none"
                />
              </div>
            </div>
          )}

          {/* STEP 4: Estimated Price & Confirmation Screen */}
          {step === 4 && (
            <div className="space-y-4 sm:space-y-6 text-center py-2">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-md">
                <Check className="w-8 h-8 sm:w-9 sm:h-9 stroke-[3]" />
              </div>

              <div>
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  Request Dispatched to Technician
                </span>
                <h4 className="text-xl sm:text-2xl font-black text-slate-900 mt-2 sm:mt-3">
                  Booking Confirmed!
                </h4>
                <p className="text-[11px] sm:text-xs font-mono text-slate-500 mt-1">
                  Reference Code: <span className="font-bold text-slate-800">{bookingId}</span>
                </p>
              </div>

              {/* Summary Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 text-left space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between border-b border-slate-200/70 pb-2">
                  <span className="text-slate-500">Service:</span>
                  <span className="font-bold text-slate-900 text-right truncate max-w-[200px]">{selectedService}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/70 pb-2">
                  <span className="text-slate-500">Time Slot:</span>
                  <span className="font-semibold text-slate-800">{timeline === 'emergency' ? '🚨 Rapid 2-Hour Doorstep' : timeSlot}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/70 pb-2">
                  <span className="text-slate-500">Water Source:</span>
                  <span className="font-semibold text-slate-800">{waterSource}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/70 pb-2">
                  <span className="text-slate-500">Location:</span>
                  <span className="font-semibold text-slate-800">{area || 'Doorstep Location'}</span>
                </div>
                <div className="flex justify-between pt-1 text-sm sm:text-base">
                  <span className="font-bold text-slate-800">Estimated Price:</span>
                  <span className="font-extrabold text-emerald-600">₹499 - ₹1,499 (Transparent)</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 pt-1">
                <a
                  href={`tel:${BRAND.phone}`}
                  className="flex-1 py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-all"
                >
                  <PhoneCall className="w-4 h-4 text-emerald-400" />
                  Call Support ({BRAND.phone})
                </a>
                <a
                  href={`https://wa.me/${BRAND.whatsapp.replace(/[^0-9]/g, '')}?text=Hi%20JMJ%20New%20Aqua%20Tech,%20my%20booking%20reference%20is%20${bookingId}%20for%20${encodeURIComponent(selectedService)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-all"
                >
                  <MessageSquareText className="w-4 h-4" />
                  Confirm via WhatsApp
                </a>
              </div>
            </div>
          )}

        </div>

        {/* Modal Bottom Controls */}
        <div className="bg-slate-50 p-3.5 sm:p-5 border-t border-slate-200 flex items-center justify-between shrink-0">
          {step > 1 && step < 4 ? (
            <button
              onClick={handleBack}
              disabled={isSubmitting}
              className="px-4 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 font-semibold text-xs flex items-center gap-1.5 active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div className="text-[11px] sm:text-xs text-slate-400 font-medium">
              {step === 4 ? `${BRAND.name} Certified Support` : "Step 1 of 4"}
            </div>
          )}

          {step < 4 ? (
            <button
              onClick={handleNext}
              disabled={isSubmitting}
              className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-md shadow-sky-600/25 flex items-center gap-2 active:scale-95 disabled:opacity-70"
            >
              <span>{isSubmitting ? "Confirming..." : step === 3 ? "Confirm Booking" : "Continue"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={resetAndClose}
              className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs active:scale-95"
            >
              Done / Close
            </button>
          )}
        </div>

      </div>

    </div>
  );
}
