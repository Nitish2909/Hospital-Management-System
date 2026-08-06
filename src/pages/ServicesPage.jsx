import React from 'react';
import { ArrowRight, CheckCircle2, PhoneCall } from 'lucide-react';
import { services } from '../data/servicesData';

export default function ServicesPage({ onBookClick }) {
  return (
    <div className="py-12 bg-slate-50/60 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-[#006ec7] font-bold text-xs sm:text-sm tracking-wider uppercase block">
            Comprehensive Healthcare
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#07284a] tracking-tight">
            Our Medical Services
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            From emergency trauma response to specialized surgeries and diagnostic packages, we provide round-the-clock medical care.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
            >
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                />
                <div className="absolute top-3 left-3 bg-brand-600 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md">
                  {service.badge}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    {service.category}
                  </span>
                  <h3 className="text-xl font-bold text-[#07284a] group-hover:text-brand-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-100">
                  {service.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={onBookClick}
                  className="w-full bg-[#0b3f6f] hover:bg-brand-700 text-white font-semibold py-3 rounded-xl text-xs sm:text-sm transition-all flex items-center justify-center gap-2"
                >
                  <span>Inquire / Book Service</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Emergency Callout Card */}
        <div className="bg-gradient-to-r from-[#07284a] to-[#0c8de9] text-white p-8 sm:p-10 rounded-3xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-2xl font-extrabold">Need Urgent Emergency Care?</h3>
            <p className="text-sm text-brand-100 max-w-xl">
              Our 24/7 Mobile ICU Ambulance is equipped with life-support ventilators and critical paramedics.
            </p>
          </div>
          <a
            href="tel:+919876543210"
            className="bg-white text-[#07284a] hover:bg-slate-100 font-extrabold px-6 py-3.5 rounded-xl shadow-lg flex items-center gap-3 shrink-0 transition-transform transform hover:scale-105"
          >
            <PhoneCall className="w-5 h-5 text-brand-600" />
            <span>Call +91 98765 43210</span>
          </a>
        </div>

      </div>
    </div>
  );
}
