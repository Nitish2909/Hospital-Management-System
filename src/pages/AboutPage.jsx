import React from 'react';
import { Award, ShieldCheck, HeartPulse, Target, Eye, Users } from 'lucide-react';

export default function AboutPage({ onBookClick }) {
  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header Banner */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-[#006ec7] font-bold text-xs sm:text-sm tracking-wider uppercase block">
            About CareWell Hospital
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#07284a] tracking-tight">
            Pioneering Excellence in Healthcare Since 2010
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            CareWell Hospital is a premier multi-specialty tertiary care center dedicated to delivering advanced medical treatment with empathy, ethics, and cutting-edge technology.
          </p>
        </div>

        {/* Overview & Image Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-100">
              <img
                src="/assets/hospital_building.jpg"
                alt="CareWell Hospital Building"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[#07284a] text-white p-6 rounded-2xl shadow-xl hidden sm:block">
              <div className="text-3xl font-extrabold text-brand-400">15+ Years</div>
              <div className="text-xs text-slate-300">Of Trusted Clinical Excellence</div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#07284a]">
              Compassionate Care Powered by Modern Technology
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Founded with a vision to make world-class healthcare accessible to all, CareWell Hospital houses over 250 beds, state-of-the-art ICUs, 6 modular operating theaters, and 24/7 level-1 emergency care.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Our team of over 25+ board-certified senior consultants, surgeons, and dedicated nursing professionals work round-the-clock to ensure patient comfort and clinical outcomes.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="flex items-center gap-3 p-4 bg-brand-50/60 rounded-xl border border-brand-100">
                <ShieldCheck className="w-8 h-8 text-brand-600 shrink-0" />
                <div>
                  <div className="font-bold text-slate-800 text-sm">NABL & NABH</div>
                  <div className="text-xs text-slate-500">Accredited Hospital</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-brand-50/60 rounded-xl border border-brand-100">
                <Award className="w-8 h-8 text-brand-600 shrink-0" />
                <div>
                  <div className="font-bold text-slate-800 text-sm">Best Multi-Specialty</div>
                  <div className="text-xs text-slate-500">National Award 2025</div>
                </div>
              </div>
            </div>

            <div>
              <button
                onClick={onBookClick}
                className="bg-[#0b3f6f] hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition-all"
              >
                Schedule a Consultation
              </button>
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-8 space-y-4 hover:shadow-lg transition-all">
            <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#07284a]">Our Mission</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              To deliver compassionate, ethical, and high-quality healthcare using evidence-based clinical protocols and state-of-the-art medical technology.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-8 space-y-4 hover:shadow-lg transition-all">
            <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#07284a]">Our Vision</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              To be recognized globally as a trusted healthcare destination known for patient-centric care, medical innovation, and research excellence.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-8 space-y-4 hover:shadow-lg transition-all">
            <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center">
              <HeartPulse className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#07284a]">Core Values</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Integrity, Compassion, Innovation, Clinical Excellence, and Patient First philosophy in every step of treatment.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
