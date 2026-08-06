import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero({ onBookClick }) {
  return (
    <section id="home" className="relative bg-gradient-to-b from-slate-50 via-blue-50/30 to-white overflow-hidden py-12 lg:py-20">
      
      {/* Background Subtle Shapes */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-brand-200/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-cyan-200/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content Column */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-xs font-semibold tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
              World-Class Healthcare Services
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#07284a] tracking-tight leading-[1.15]">
              Your Health, <br className="hidden sm:inline" />
              <span className="text-[#0c8de9] inline-block">Our Priority</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              We provide advanced medical care with compassion, expertise, and cutting-edge technology.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onBookClick}
                className="w-full sm:w-auto bg-[#0b3f6f] hover:bg-brand-700 text-white font-semibold px-7 py-3.5 rounded-lg shadow-lg shadow-brand-900/15 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Book Appointment
              </button>

              <a
                href="#services"
                className="w-full sm:w-auto bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 hover:text-brand-700 hover:border-brand-400 font-semibold px-6 py-3.5 rounded-lg transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Our Services</span>
                <ArrowRight className="w-4 h-4 text-brand-600" />
              </a>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative max-w-lg lg:max-w-none w-full">
              {/* Image Card Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-slate-200 border-4 border-white bg-white">
                <img
                  src="/assets/hero_doctors.jpg"
                  alt="CareWell Doctors Team"
                  className="w-full h-auto object-cover object-center max-h-[500px]"
                />
              </div>

              {/* Decorative Accent Badges */}
              <div className="absolute -bottom-4 -left-4 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-slate-100 hidden sm:flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center font-bold text-lg">
                  ★
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800">Top Rated Hospital</div>
                  <div className="text-[11px] text-slate-500">Certified Specialists</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
