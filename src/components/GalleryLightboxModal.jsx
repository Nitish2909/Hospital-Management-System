import React from 'react';
import { X, ZoomIn } from 'lucide-react';

export default function GalleryLightboxModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-700">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white transition-colors"
          aria-label="Close Preview"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative bg-slate-950 flex items-center justify-center max-h-[70vh] overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-auto max-h-[70vh] object-contain"
          />
        </div>

        <div className="p-6 bg-white space-y-2">
          <div className="inline-block px-3 py-1 bg-brand-50 text-brand-600 rounded-full text-xs font-bold uppercase tracking-wider">
            {item.category}
          </div>
          <h3 className="text-xl font-extrabold text-[#07284a]">
            {item.title}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {item.description}
          </p>
        </div>

      </div>
    </div>
  );
}
