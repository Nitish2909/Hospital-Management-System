import React from 'react';
import { MapPin, Phone, Navigation, Car, Bus, Train } from 'lucide-react';

export default function LocationPage({ onBookClick }) {
  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-[#006ec7] font-bold text-xs sm:text-sm tracking-wider uppercase block">
            Hospital Directions & Campus Map
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#07284a] tracking-tight">
            How To Reach CareWell Hospital
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Located in central Medical City with easy access via metro, bus, and major highways. Dedicated 24/7 emergency ambulance entrance.
          </p>
        </div>

        {/* Interactive Map Box + Campus Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Simulated Map Visual */}
          <div className="lg:col-span-8 bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-700 relative min-h-[420px] flex items-center justify-center p-6 text-center text-white">
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
            
            <div className="relative z-10 space-y-4 max-w-md bg-slate-950/80 backdrop-blur-md p-6 rounded-2xl border border-slate-700 shadow-2xl">
              <div className="w-12 h-12 rounded-full bg-brand-600 text-white flex items-center justify-center mx-auto shadow-lg animate-bounce">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">CareWell Hospital Campus</h3>
              <p className="text-xs text-slate-300">
                123, Health Care Street, Medical City, India - 123456
              </p>
              <div className="pt-2 flex justify-center gap-3">
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs px-5 py-2.5 rounded-xl flex items-center gap-1.5 shadow-md"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          {/* Transport Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-3">
              <div className="flex items-center gap-3 text-[#07284a] font-bold">
                <Car className="w-5 h-5 text-brand-600" />
                <span>By Private Vehicle / Taxi</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Take Highway Exit 14 towards Medical City Ring Road. Free 4-level basement parking available for patients & visitors.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-3">
              <div className="flex items-center gap-3 text-[#07284a] font-bold">
                <Train className="w-5 h-5 text-brand-600" />
                <span>Nearest Metro Station</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Medical City Central Metro Station (Blue Line) - 500 meters walk from Exit Gate 2.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-3">
              <div className="flex items-center gap-3 text-[#07284a] font-bold">
                <Bus className="w-5 h-5 text-brand-600" />
                <span>By City Bus</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Bus Routes 42, 108, and 312 stop directly in front of the CareWell Main Gate bus stop.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
