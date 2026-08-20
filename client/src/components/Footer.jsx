import React from 'react';
import { Phone, Mail, MapPin, Shield, Award, Clock } from 'lucide-react';
import sabLogo from '../assets/sab_logo.svg';

export default function Footer({ setActivePage }) {
  return (
    <footer className="bg-[#0B192C] text-slate-300 border-t-4 border-red-600">
      {/* Top Corporate Assurance Strip */}
      <div className="bg-[#070F1B] py-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="p-3 bg-red-600/20 text-red-500 rounded-xl border border-red-600/30">
              <Award size={28} />
            </div>
            <div>
              <h4 className="text-white font-bold text-base">Premium Formulation</h4>
              <p className="text-xs text-slate-400">High chemical efficiency & stain deletion</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="p-3 bg-red-600/20 text-red-500 rounded-xl border border-red-600/30">
              <Shield size={28} />
            </div>
            <div>
              <h4 className="text-white font-bold text-base">ISO Standard Quality</h4>
              <p className="text-xs text-slate-400">Strict industrial safety compliance</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="p-3 bg-red-600/20 text-red-500 rounded-xl border border-red-600/30">
              <Clock size={28} />
            </div>
            <div>
              <h4 className="text-white font-bold text-base">Commercial Bulk Supply</h4>
              <p className="text-xs text-slate-400">Fast delivery for offices & factories</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Col 1: Brand Info */}
        <div>
          <img src={sabLogo} alt="SAB CHEMICALS" className="h-14 w-auto mb-4 filter brightness-200 contrast-125" />
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            SAB CHEMICALS is a premier chemical manufacturing and distribution brand operating under parent enterprise <strong className="text-slate-200">Siddiqui &amp; Brothers Chemicals</strong>. Dedicated to providing top-grade janitorial and cleaning solutions.
          </p>
          <div className="inline-block bg-red-950/60 border border-red-800/50 text-red-300 text-xs px-3 py-1.5 rounded-md font-semibold">
            Parent: Siddiqui &amp; Brothers Chemicals
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h3 className="text-white font-bold text-base mb-4 border-l-4 border-red-600 pl-3">Navigation</h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <button onClick={() => setActivePage('home')} className="hover:text-red-400 transition">
                Home Overview
              </button>
            </li>
            <li>
              <button onClick={() => setActivePage('products')} className="hover:text-red-400 transition">
                Products Catalog &amp; Variants
              </button>
            </li>
            <li>
              <button onClick={() => setActivePage('about')} className="hover:text-red-400 transition">
                About Siddiqui &amp; Brothers
              </button>
            </li>
            <li>
              <button onClick={() => setActivePage('order')} className="hover:text-red-400 transition">
                Order Request Cart
              </button>
            </li>
            <li>
              <button onClick={() => setActivePage('contact')} className="hover:text-red-400 transition">
                Contact &amp; Inquiries
              </button>
            </li>
            <li>
              <button onClick={() => setActivePage('admin')} className="hover:text-red-400 transition">
                Admin Portal Login
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Product Categories */}
        <div>
          <h3 className="text-white font-bold text-base mb-4 border-l-4 border-red-600 pl-3">Product Lines</h3>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>• Harpic Toilet Cleaner (250ml - 1000ml)</li>
            <li>• Washroom Cleaner (250ml &amp; 500ml)</li>
            <li>• Sweep Floor Disinfectant (600ml &amp; 1000ml)</li>
            <li>• Heavy Phynyle Disinfectant (3 Liter)</li>
            <li>• Streak-Free Glass Cleaner (500ml)</li>
            <li>• Sodium Hypochlorite Bleach (250ml &amp; 500ml)</li>
            <li>• Antibacterial Hand Wash &amp; Dishwash Gel</li>
            <li>• Surface Cleaner, Insect Spray &amp; Furniture Polish</li>
          </ul>
        </div>

        {/* Col 4: Corporate Contact */}
        <div>
          <h3 className="text-white font-bold text-base mb-4 border-l-4 border-red-600 pl-3">Contact Information</h3>
          <ul className="space-y-3 text-xs text-slate-300">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="text-red-500 shrink-0 mt-0.5" />
              <span>SAB Industrial Complex, Plot 42-B, Chemical Zone, Pakistan</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="text-red-500 shrink-0" />
              <span>+92 300 123 4567</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="text-red-500 shrink-0" />
              <span>info@sabchemicals.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-[#050B14] py-4 text-center text-xs text-slate-500 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>© {new Date().getFullYear()} SAB CHEMICALS — Siddiqui &amp; Brothers Chemicals. All Rights Reserved.</p>
          <p className="text-slate-400">High Efficiency Janitorial &amp; Sanitation Solutions</p>
        </div>
      </div>
    </footer>
  );
}
