import React from 'react';
import { ShieldCheck, Award, Users, Factory, CheckCircle, ArrowRight, Building, Truck } from 'lucide-react';

export default function AboutUs({ setActivePage }) {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      {/* 1. Header Banner */}
      <section className="max-w-7xl mx-auto px-4 mb-12">
        <div className="bg-[#0B192C] text-white rounded-3xl p-8 md:p-12 border-b-4 border-red-600 relative overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="text-red-500 font-extrabold text-xs uppercase tracking-widest bg-red-950/60 border border-red-800 px-3 py-1 rounded-full">
              Corporate Heritage
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
              Siddiqui &amp; Brothers Chemicals
            </h1>
            <p className="text-slate-300 text-base leading-relaxed">
              Operating under the flagship brand <strong className="text-white">SAB CHEMICALS</strong>, we are a leading manufacturer and supplier of high-grade industrial, commercial, and household cleaning solutions.
            </p>
          </div>
          <div className="absolute right-[-40px] bottom-[-40px] opacity-10 text-white pointer-events-none">
            <Factory size={320} />
          </div>
        </div>
      </section>

      {/* 2. Company Story & Vision */}
      <section className="max-w-7xl mx-auto px-4 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-red-600 font-bold text-xs uppercase tracking-wider">Our History &amp; Mission</span>
            <h2 className="text-3xl font-extrabold text-[#0B192C]">
              Engineered for Maximum Hygiene &amp; Chemical Efficiency
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              For years, Siddiqui &amp; Brothers Chemicals has provided reliable sanitation solutions tailored to the rigorous demands of healthcare facilities, educational institutions, hospitality centers, and modern homes.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              Every formula bearing the <strong className="text-slate-900">SAB CHEMICALS</strong> label undergoes stringent quality control testing to ensure exact chemical concentration, stain deletion performance, and safety compliance.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-white rounded-xl border border-slate-200">
                <span className="block text-2xl font-extrabold text-[#0B192C]">100%</span>
                <span className="text-xs text-slate-500 font-semibold">Active Stain Erasure</span>
              </div>
              <div className="p-4 bg-white rounded-xl border border-slate-200">
                <span className="block text-2xl font-extrabold text-red-600">ISO</span>
                <span className="text-xs text-slate-500 font-semibold">Industrial Standard</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md space-y-6">
              <h3 className="text-xl font-extrabold text-[#0B192C] border-l-4 border-red-600 pl-3">
                Core Brand Commitments
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="p-2 bg-red-50 text-red-600 rounded-lg shrink-0 mt-0.5">
                    <CheckCircle size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Consistent Active Concentrations</h4>
                    <p className="text-xs text-slate-600">We never compromise on active ingredient density, ensuring fast-acting performance.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2 bg-red-50 text-red-600 rounded-lg shrink-0 mt-0.5">
                    <CheckCircle size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Multi-Variant Size Options</h4>
                    <p className="text-xs text-slate-600">From 250ml retail bottles to 3-Liter commercial jugs for bulk sanitation economy.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2 bg-red-50 text-red-600 rounded-lg shrink-0 mt-0.5">
                    <CheckCircle size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Transparent Pricing &amp; Order Routing</h4>
                    <p className="text-xs text-slate-600">Clear price structure, instant WhatsApp order dispatch, and direct invoice tracking.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. B2B Commercial Wholesale Supply Section */}
      <section className="max-w-7xl mx-auto px-4 mb-16">
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-sm text-center md:text-left grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-red-600 font-extrabold text-xs uppercase tracking-wider">Commercial Supply</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#0B192C]">
              B2B Janitorial Contracts &amp; Wholesale Supply
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              We provide recurring scheduled deliveries and wholesale rates for janitorial staff, facility management companies, and corporate offices across Pakistan.
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-center md:justify-end">
            <button
              onClick={() => setActivePage('order')}
              className="bg-[#0B192C] hover:bg-[#1E3A8A] text-white font-bold px-7 py-3.5 rounded-xl shadow-md transition flex items-center gap-2"
            >
              Request Bulk Order <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
