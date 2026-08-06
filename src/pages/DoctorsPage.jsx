import React, { useState } from 'react';
import { Search, Star, Calendar, Clock, Award, Filter } from 'lucide-react';
import { doctors } from '../data/doctorsData';

export default function DoctorsPage({ onBookClick }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');

  const specialties = ['All', ...new Set(doctors.map((d) => d.specialty))];

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doctor.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'All' || doctor.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-[#006ec7] font-bold text-xs sm:text-sm tracking-wider uppercase block">
            Meet Our Experts
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#07284a] tracking-tight">
            Find & Book Expert Doctors
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Our highly qualified medical specialists bring decades of clinical experience across all disciplines.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="bg-slate-50 p-4 sm:p-6 rounded-2xl border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Search Bar */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search doctor by name or specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          {/* Specialty Dropdown Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            <Filter className="w-4 h-4 text-slate-400 shrink-0 hidden sm:block" />
            {specialties.map((spec) => (
              <button
                key={spec}
                onClick={() => setSelectedSpecialty(spec)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedSpecialty === spec
                    ? 'bg-[#0b3f6f] text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {spec}
              </button>
            ))}
          </div>

        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doctor) => (
              <div
                key={doctor.id}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                {/* Doctor Image Container */}
                <div className="relative h-64 overflow-hidden bg-slate-100">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold text-slate-800 flex items-center gap-1 shadow-sm">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span>{doctor.rating}</span>
                    <span className="text-[10px] text-slate-400">({doctor.reviews})</span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-brand-600 tracking-wide uppercase">
                      {doctor.specialty}
                    </span>
                    <h3 className="text-lg font-bold text-[#07284a] group-hover:text-brand-600 transition-colors">
                      {doctor.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      {doctor.title}
                    </p>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-2">
                      <Award className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                      <span>{doctor.qualification}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                      <span>{doctor.availableDays}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                      <span>{doctor.time}</span>
                    </div>
                  </div>

                  <button
                    onClick={onBookClick}
                    className="w-full bg-[#0b3f6f] hover:bg-brand-700 text-white font-semibold py-2.5 rounded-xl text-xs transition-all shadow-sm"
                  >
                    Book Consultation
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-12 text-center text-slate-500">
              No doctors found matching your search. Try adjusting filters.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
