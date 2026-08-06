import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-[#006ec7] font-bold text-xs sm:text-sm tracking-wider uppercase block">
            We Are Here To Help
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#07284a] tracking-tight">
            Contact CareWell Hospital
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Have questions about doctor availability, health packages, or billing? Get in touch with our patient assistance team.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-3 text-center hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center mx-auto">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-[#07284a] text-base">Hospital Address</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              123, Health Care Street, Medical City, India - 123456
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-3 text-center hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center mx-auto">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-[#07284a] text-base">24/7 Helpline</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              +91 98765 43210<br />+91 98765 43211
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-3 text-center hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center mx-auto">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-[#07284a] text-base">Email Support</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              support@carewellhospital.com<br />info@carewellhospital.com
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-3 text-center hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center mx-auto">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-[#07284a] text-base">Working Hours</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Emergency: 24/7 Open<br />OPD: 08:00 AM - 08:00 PM
            </p>
          </div>
        </div>

        {/* Form and Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Form */}
          <div className="lg:col-span-7 bg-slate-50/70 p-6 sm:p-10 rounded-3xl border border-slate-200">
            <h3 className="text-2xl font-bold text-[#07284a] mb-2">Send Us a Message</h3>
            <p className="text-xs sm:text-sm text-slate-500 mb-6">
              Our support team responds within 1 business hour.
            </p>

            {submitted ? (
              <div className="p-8 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-lg font-bold text-emerald-900">Message Received!</h4>
                <p className="text-xs text-emerald-700">
                  Thank you, {form.name}. Our patient desk will reply to your email shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Subject / Department"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>

                <textarea
                  rows="4"
                  required
                  placeholder="How can we assist you?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full p-4 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
                ></textarea>

                <button
                  type="submit"
                  className="w-full bg-[#0b3f6f] hover:bg-brand-700 text-white font-semibold py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

          {/* Department Phone Extension List */}
          <div className="lg:col-span-5 bg-[#07284a] text-white p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl">
            <h3 className="text-xl font-bold text-white">Direct Department Phone Extensions</h3>
            <div className="space-y-4 divide-y divide-white/10 text-xs sm:text-sm">
              <div className="flex justify-between items-center pt-2">
                <span className="text-slate-300">24/7 Emergency & Casualty</span>
                <span className="font-bold text-brand-300">Ext: 101</span>
              </div>
              <div className="flex justify-between items-center pt-3">
                <span className="text-slate-300">Outpatient Registration (OPD)</span>
                <span className="font-bold text-brand-300">Ext: 102</span>
              </div>
              <div className="flex justify-between items-center pt-3">
                <span className="text-slate-300">Diagnostic Imaging & Radiology</span>
                <span className="font-bold text-brand-300">Ext: 105</span>
              </div>
              <div className="flex justify-between items-center pt-3">
                <span className="text-slate-300">Admission & Cashless TPA Counter</span>
                <span className="font-bold text-brand-300">Ext: 110</span>
              </div>
              <div className="flex justify-between items-center pt-3">
                <span className="text-slate-300">24/7 Pharmacy</span>
                <span className="font-bold text-brand-300">Ext: 115</span>
              </div>
              <div className="flex justify-between items-center pt-3">
                <span className="text-slate-300">Ambulance Dispatch Control</span>
                <span className="font-bold text-brand-300">Ext: 999</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
