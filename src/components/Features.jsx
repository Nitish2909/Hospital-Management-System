import React from 'react';
import { Clock, UserCheck, Cpu, HeartHandshake } from 'lucide-react';

export default function Features() {
  const featureList = [
    {
      icon: Clock,
      title: '24/7 Emergency',
      description: 'Round-the-clock emergency care for you and your family.',
    },
    {
      icon: UserCheck,
      title: 'Expert Doctors',
      description: 'Highly qualified and experienced doctors across all specialties.',
    },
    {
      icon: Cpu,
      title: 'Advanced Technology',
      description: 'State-of-the-art technology for accurate diagnosis and treatment.',
    },
    {
      icon: HeartHandshake,
      title: 'Patient First',
      description: 'Compassionate care and personalized treatment.',
    },
  ];

  return (
    <section className="py-12 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featureList.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={index}
                className="bg-white border border-slate-100/80 rounded-2xl p-6 text-center shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
              >
                {/* Icon Circle */}
                <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-brand-50/80 border border-brand-100 flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white group-hover:scale-110 transition-all duration-300">
                  <IconComponent className="w-7 h-7 stroke-[2]" />
                </div>

                <h3 className="text-lg font-bold text-[#07284a] mb-2 group-hover:text-brand-600 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
