import React from 'react';
import { ArrowRight, Heart, Brain, Activity, Baby, UserCheck, Stethoscope, Wind, Shield } from 'lucide-react';
import { departments } from '../data/departmentsData';

const iconMap = {
  Heart: Heart,
  Brain: Brain,
  Activity: Activity,
  Baby: Baby,
  UserCheck: UserCheck,
  Stethoscope: Stethoscope,
  Wind: Wind,
  Shield: Shield
};

export default function Departments({ onBookClick }) {
  return (
    <section id="departments" className="py-16 bg-slate-50/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-[#006ec7] font-bold text-sm tracking-wider uppercase block">
            Our Departments
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#07284a] tracking-tight">
            Comprehensive Care, Specialized for You
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            We offer a wide range of medical departments to meet all your healthcare needs under one roof.
          </p>
        </div>

        {/* Department Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {departments.map((dept) => {
            const IconComponent = iconMap[dept.icon] || Heart;
            return (
              <div
                key={dept.id}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col group"
              >
                {/* Department Image Container with Overlay Icon */}
                <div className="relative h-44 overflow-hidden bg-slate-900">
                  <img
                    src={dept.image}
                    alt={dept.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
                  
                  {/* Floating Department Icon Badge */}
                  <div className="absolute bottom-3 left-3 w-10 h-10 rounded-full bg-brand-600 border-2 border-white text-white flex items-center justify-center shadow-lg group-hover:bg-brand-500 group-hover:scale-110 transition-all">
                    <IconComponent className="w-5 h-5" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <h3 className="text-lg font-bold text-[#07284a] group-hover:text-brand-600 transition-colors">
                      {dept.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mt-1">
                      {dept.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Departments Button */}
        <div className="text-center">
          <button
            onClick={onBookClick}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 hover:text-brand-700 hover:border-brand-400 font-semibold text-sm transition-all shadow-sm"
          >
            <span>View All Departments</span>
            <ArrowRight className="w-4 h-4 text-brand-600" />
          </button>
        </div>

      </div>
    </section>
  );
}
