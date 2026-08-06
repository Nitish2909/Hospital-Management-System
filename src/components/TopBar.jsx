import React from 'react';
import { Clock, Phone, Mail } from 'lucide-react';
import { FacebookIcon, InstagramIcon, LinkedinIcon } from './SocialIcons';

export default function TopBar({ onNavigate }) {
  return (
    <div className="bg-[#07284a] text-slate-200 text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-navy-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
        {/* Left Side Info */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6 text-slate-300">
          <div className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
            <Clock className="w-3.5 h-3.5 text-brand-400" />
            <span>24/7 Emergency Services</span>
          </div>
          <a href="tel:+919876543210" className="flex items-center gap-1.5 hover:text-white transition-colors">
            <Phone className="w-3.5 h-3.5 text-brand-400" />
            <span>+91 98765 43210</span>
          </a>
          <a href="mailto:support@carewellhospital.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
            <Mail className="w-3.5 h-3.5 text-brand-400" />
            <span>support@carewellhospital.com</span>
          </a>
        </div>

        {/* Right Side Links & Social */}
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-4 text-slate-300">
            <button onClick={() => onNavigate('location')} className="hover:text-white transition-colors">Location</button>
            <button onClick={() => onNavigate('faqs')} className="hover:text-white transition-colors">FAQs</button>
            <button onClick={() => onNavigate('careers')} className="hover:text-white transition-colors">Careers</button>
          </div>
          
          <div className="flex items-center gap-3 border-l border-slate-700 pl-4">
            <a href="#" aria-label="Facebook" className="text-slate-300 hover:text-brand-400 transition-colors">
              <FacebookIcon className="w-3.5 h-3.5" />
            </a>
            <a href="#" aria-label="Instagram" className="text-slate-300 hover:text-brand-400 transition-colors">
              <InstagramIcon className="w-3.5 h-3.5" />
            </a>
            <a href="#" aria-label="LinkedIn" className="text-slate-300 hover:text-brand-400 transition-colors">
              <LinkedinIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
