import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { departments } from '../data/departmentsData';

export default function DepartmentsPage({ onBookClick }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  return (
    <div className="py-12 bg-slate-50/60 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-[#006ec7] font-bold text-xs sm:text-sm tracking-wider uppercase block">
            Specialized Medical Centers
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#07284a] tracking-tight">
            Our Medical Departments
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Explore our specialized departments equipped with state-of-the-art diagnostic and therapeutic technologies.
          </p>
        </div>

        {/* Detailed Department Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {departments.map((dept) => (
            <div
              key={dept.id}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col sm:flex-row group"
            >
              <div className="sm:w-2/5 relative min-h-[220px] bg-slate-900 overflow-hidden">
                <img
                  src={dept.image}
                  alt={dept.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="sm:w-3/5 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">
                    Speciality Center
                  </span>
                  <h3 className="text-xl font-bold text-[#07284a]">
                    {dept.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {dept.description}
                  </p>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                    <span>24/7 Specialized OPD & IPD Consultations</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                    <span>Advanced Diagnostic & Surgical Unit</span>
                  </div>
                </div>

                <div>
                  <button
                    onClick={onBookClick}
                    className="w-full bg-[#0b3f6f] hover:bg-brand-700 text-white font-semibold py-2.5 rounded-xl text-xs sm:text-sm transition-all flex items-center justify-center gap-2"
                  >
                    <span>Book Specialist</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
