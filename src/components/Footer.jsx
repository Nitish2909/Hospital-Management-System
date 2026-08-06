import React from 'react';
import { Plus, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { FacebookIcon, TwitterIcon, InstagramIcon, LinkedinIcon } from './SocialIcons';

export default function Footer({ onNavigate }) {
  return (
    <footer id="contact" className="bg-[#041a38] text-slate-300 pt-16 pb-8 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Logo & About */}
          <div className="lg:col-span-4 space-y-5">
            <button onClick={() => onNavigate('home')} className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-cyan-500 to-brand-400 flex items-center justify-center text-white shadow-md">
                <Plus className="w-6 h-6 stroke-[3]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold text-white tracking-tight leading-none">
                  CareWell
                </span>
                <span className="text-[10px] font-bold text-brand-400 tracking-[0.2em] leading-tight uppercase">
                  Hospital
                </span>
              </div>
            </button>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              We are committed to providing world-class healthcare services with compassion and excellence.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-600 text-white flex items-center justify-center transition-all hover:scale-110">
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-600 text-white flex items-center justify-center transition-all hover:scale-110">
                <TwitterIcon className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-600 text-white flex items-center justify-center transition-all hover:scale-110">
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a href="#" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-600 text-white flex items-center justify-center transition-all hover:scale-110">
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-bold text-sm tracking-wide">Quick Links</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li><button onClick={() => onNavigate('home')} className="hover:text-brand-400 transition-colors">Home</button></li>
              <li><button onClick={() => onNavigate('about')} className="hover:text-brand-400 transition-colors">About Us</button></li>
              <li><button onClick={() => onNavigate('departments')} className="hover:text-brand-400 transition-colors">Departments</button></li>
              <li><button onClick={() => onNavigate('doctors')} className="hover:text-brand-400 transition-colors">Doctors</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-brand-400 transition-colors">Services</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-brand-400 transition-colors">Contact Us</button></li>
            </ul>
          </div>

          {/* Col 3: Our Services */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-bold text-sm tracking-wide">Our Services</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li><button onClick={() => onNavigate('services')} className="hover:text-brand-400 transition-colors">Health Checkup</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-brand-400 transition-colors">Emergency Care</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-brand-400 transition-colors">OPD Services</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-brand-400 transition-colors">Diagnostic Services</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-brand-400 transition-colors">Pharmacy</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-brand-400 transition-colors">Ambulance Service</button></li>
            </ul>
          </div>

          {/* Col 4: Contact Us */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-bold text-sm tracking-wide">Contact Us</h4>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                <span>123, Health Care Street, Medical City, India - 123456</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-400 shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-400 shrink-0" />
                <a href="mailto:support@carewellhospital.com" className="hover:text-white transition-colors">support@carewellhospital.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-brand-400 shrink-0" />
                <span>Mon - Sun: 24/7 Open</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © 2026 CareWell Hospital. All Rights Reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms & Conditions</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
