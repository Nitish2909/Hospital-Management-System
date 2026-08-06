import React, { useState } from 'react';
import { ZoomIn, Filter } from 'lucide-react';
import { galleryItems } from '../data/galleryData';
import GalleryLightboxModal from '../components/GalleryLightboxModal';

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);

  const categories = ['All', 'Facilities', 'Technology', 'Team', 'ICU', 'Events'];

  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-[#006ec7] font-bold text-xs sm:text-sm tracking-wider uppercase block">
            Hospital Infrastructure & Life
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#07284a] tracking-tight">
            CareWell Photo Gallery
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Take a virtual tour of our modern operating theaters, diagnostic units, inpatient suites, and hospital events.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-[#0b3f6f] text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group relative rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all cursor-pointer bg-slate-950 aspect-4/3"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                <span className="text-[10px] font-bold text-brand-400 uppercase tracking-widest">
                  {item.category}
                </span>
                <h4 className="text-sm font-bold leading-tight">
                  {item.title}
                </h4>
                <div className="mt-2 flex items-center gap-1 text-xs text-brand-300 font-semibold">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Click to view</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <GalleryLightboxModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}
