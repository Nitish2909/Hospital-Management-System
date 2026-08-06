import React from 'react';
import { Users, Heart, Calendar, Award } from 'lucide-react';

export default function StatsBanner() {
  const stats = [
    {
      icon: Users,
      value: '25+',
      label: 'Expert Doctors',
    },
    {
      icon: Heart,
      value: '15K+',
      label: 'Happy Patients',
    },
    {
      icon: Calendar,
      value: '10+',
      label: 'Years of Experience',
    },
    {
      icon: Award,
      value: '98%',
      label: 'Patient Satisfaction',
    },
  ];

  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#07284a] via-[#093566] to-[#07284a] rounded-2xl shadow-xl p-8 sm:p-10 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {stats.map((stat, idx) => {
              const IconComp = stat.icon;
              return (
                <div key={idx} className={`flex items-center justify-center gap-4 ${idx !== 0 ? 'pt-6 sm:pt-0 sm:pl-6' : ''}`}>
                  <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-brand-300 shrink-0">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-brand-200 mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
