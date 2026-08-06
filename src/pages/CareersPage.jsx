import React, { useState } from 'react';
import { Briefcase, MapPin, Clock, ArrowRight } from 'lucide-react';
import { jobsList } from '../data/careersData';
import JobApplyModal from '../components/JobApplyModal';

export default function CareersPage() {
  const [selectedJob, setSelectedJob] = useState(null);

  return (
    <div className="py-12 bg-slate-50/60 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-[#006ec7] font-bold text-xs sm:text-sm tracking-wider uppercase block">
            Join Our Healthcare Team
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#07284a] tracking-tight">
            Careers at CareWell Hospital
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Build a rewarding clinical or administrative career with India’s leading patient care medical group.
          </p>
        </div>

        {/* Jobs List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jobsList.map((job) => (
            <div
              key={job.id}
              className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="bg-brand-50 text-brand-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {job.department}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {job.type}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#07284a]">
                  {job.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {job.description}
                </p>

                <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-500 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-brand-500" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-brand-500" />
                    <span>Experience: {job.experience}</span>
                  </div>
                </div>
              </div>

              <div>
                <button
                  onClick={() => setSelectedJob(job)}
                  className="w-full bg-[#0b3f6f] hover:bg-brand-700 text-white font-semibold py-3 rounded-xl text-xs sm:text-sm transition-all flex items-center justify-center gap-2"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Application Modal */}
      <JobApplyModal job={selectedJob} onClose={() => setSelectedJob(null)} />
    </div>
  );
}
