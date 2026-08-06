import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { faqsData } from '../data/faqsData';

export default function FaqsPage({ onBookClick }) {
  const [openIdx, setOpenIdx] = useState('0-0');

  const toggleAccordion = (id) => {
    setOpenIdx(openIdx === id ? null : id);
  };

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-[#006ec7] font-bold text-xs sm:text-sm tracking-wider uppercase block">
            Got Questions?
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#07284a] tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Find quick answers to common questions about doctor appointments, emergency protocols, insurance cashless facility, and visitor policies.
          </p>
        </div>

        {/* FAQs Categories */}
        <div className="space-y-10">
          {faqsData.map((cat, catIdx) => (
            <div key={catIdx} className="space-y-4">
              <h2 className="text-xl font-bold text-[#07284a] border-b border-slate-200 pb-2 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-brand-600" />
                <span>{cat.category}</span>
              </h2>

              <div className="space-y-3">
                {cat.questions.map((qObj, qIdx) => {
                  const key = `${catIdx}-${qIdx}`;
                  const isOpen = openIdx === key;
                  return (
                    <div
                      key={qIdx}
                      className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden transition-all"
                    >
                      <button
                        onClick={() => toggleAccordion(key)}
                        className="w-full p-5 text-left font-bold text-slate-800 flex items-center justify-between gap-4 hover:text-brand-600 transition-colors"
                      >
                        <span className="text-sm sm:text-base">{qObj.q}</span>
                        <ChevronDown className={`w-5 h-5 text-brand-600 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      
                      {isOpen && (
                        <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 pt-3 bg-white">
                          {qObj.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Card */}
        <div className="bg-brand-50 border border-brand-200 rounded-3xl p-8 text-center space-y-4">
          <h3 className="text-xl font-bold text-[#07284a]">Still Have Questions?</h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
            Our 24/7 patient helpdesk is always available to assist you with appointments and information.
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={onBookClick}
              className="bg-[#0b3f6f] hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-all"
            >
              Book Appointment
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
