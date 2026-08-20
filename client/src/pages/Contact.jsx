import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageSquare, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ loading: false, success: null, error: null });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: null, error: null });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();

      if (data.success) {
        setStatus({ loading: false, success: data.message, error: null });
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        setStatus({ loading: false, success: null, error: data.message || 'Submission failed.' });
      }
    } catch (err) {
      setStatus({ loading: false, success: null, error: 'Network error. Please try sending via WhatsApp.' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-red-600 font-extrabold text-xs uppercase tracking-widest bg-red-50 border border-red-200 px-3 py-1 rounded-full">
            Get In Touch
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#0B192C] mt-2">
            Contact SAB CHEMICALS
          </h1>
          <p className="text-slate-600 text-sm mt-1">
            Have questions about our chemical product formulations, bulk pricing, or distribution opportunities? Contact our technical team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Contact Cards & Details */}
          <div className="lg:col-span-5 space-y-6">
            {/* Contact Info Card */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
              <h3 className="text-xl font-extrabold text-[#0B192C] border-l-4 border-red-600 pl-3">
                Corporate Office
              </h3>

              <ul className="space-y-5 text-sm">
                <li className="flex items-start gap-4">
                  <div className="p-3 bg-red-50 text-red-600 rounded-xl shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Headquarters &amp; Plant</h4>
                    <p className="text-xs text-slate-600">SAB Chemical Zone, Plot 42-B, Industrial Estate, Pakistan</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="p-3 bg-blue-50 text-blue-700 rounded-xl shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Phone Hotline</h4>
                    <p className="text-xs text-slate-600">+92 300 123 4567</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="p-3 bg-emerald-50 text-emerald-700 rounded-xl shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Email Address</h4>
                    <p className="text-xs text-slate-600">info@sabchemicals.com</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="p-3 bg-amber-50 text-amber-700 rounded-xl shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Business Hours</h4>
                    <p className="text-xs text-slate-600">Monday - Saturday: 9:00 AM - 7:00 PM</p>
                  </div>
                </li>
              </ul>

              {/* Direct WhatsApp Action */}
              <div className="pt-4 border-t border-slate-100">
                <a
                  href="https://wa.me/923001234567?text=Hello%20SAB%20CHEMICALS%2C%20I%20would%20like%20to%20inquire%20about%20janitorial%20products."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md transition"
                >
                  <MessageSquare size={18} /> Instant WhatsApp Contact
                </a>
              </div>
            </div>

            {/* Embedded Location Map Representation */}
            <div className="bg-[#0B192C] text-white rounded-3xl p-6 border border-slate-800 shadow-sm relative overflow-hidden">
              <h4 className="font-bold text-sm mb-2 flex items-center gap-2 text-red-400">
                <MapPin size={16} /> Industrial Complex Map
              </h4>
              <div className="h-40 bg-slate-900 rounded-xl border border-slate-700 flex flex-col items-center justify-center p-4 text-center">
                <span className="text-xs text-slate-400 font-semibold mb-1">SAB CHEMICALS Manufacturing Facility</span>
                <span className="text-xs text-slate-300 font-extrabold">Siddiqui &amp; Brothers Complex Zone</span>
                <span className="mt-2 text-[10px] bg-red-600 text-white px-2 py-0.5 rounded font-bold">GPS: 31.5204° N, 74.3587° E</span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-sm">
              <h3 className="text-2xl font-extrabold text-[#0B192C] mb-6 border-l-4 border-red-600 pl-3">
                Send Us an Inquiry
              </h3>

              {status.success && (
                <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-sm flex items-center gap-2 font-semibold">
                  <CheckCircle2 size={18} className="text-emerald-600" />
                  {status.success}
                </div>
              )}

              {status.error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 rounded-xl text-sm flex items-center gap-2 font-semibold">
                  <AlertCircle size={18} className="text-red-600" />
                  {status.error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0B192C] mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Tariq Siddiqui"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0B192C] mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="tariq@example.com"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0B192C] mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+92 300 1234567"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0B192C] mb-1.5">Subject *</label>
                    <input
                      type="text"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Bulk Supply / Product Inquiry"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0B192C] mb-1.5">Your Message *</label>
                  <textarea
                    name="message"
                    rows="5"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your cleaning product requirement or question..."
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A] focus:bg-white"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={status.loading}
                  className="w-full bg-[#0B192C] hover:bg-[#1E3A8A] text-white font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 shadow-md transition"
                >
                  {status.loading ? 'Submitting...' : <>Submit Inquiry <Send size={16} /></>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
