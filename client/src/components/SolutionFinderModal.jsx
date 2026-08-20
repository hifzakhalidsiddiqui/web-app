import React, { useState } from 'react';
import { Sparkles, X, CheckCircle2, ArrowRight, RefreshCw, ShoppingBag } from 'lucide-react';

export default function SolutionFinderModal({ isOpen, onClose, products = [], onAddToCart, setActivePage }) {
  if (!isOpen) return null;

  const [step, setStep] = useState(1);
  const [selectedTarget, setSelectedTarget] = useState(null);

  const targets = [
    { id: 'toilet', label: 'Toilet Bowl & Washroom Tiles', icon: '🚽', category: 'Toilet & Washroom', slug: 'harpic' },
    { id: 'floor', label: 'Marble, Tile & Hard Floors', icon: '🧹', category: 'Surface & Floor', slug: 'sweep' },
    { id: 'phynyle', label: 'Drains & Heavy Outdoor Corridors', icon: '☣️', category: 'Surface & Floor', slug: 'phynyle' },
    { id: 'glass', label: 'Glass, Windows & Mirrors', icon: '🪟', category: 'Specialty Cleaning', slug: 'glass-cleaner' },
    { id: 'kitchen', label: 'Oily Dishes & Kitchen Grease', icon: '🍳', category: 'Kitchen Cleaning', slug: 'dishwash' },
    { id: 'hands', label: 'Moisturizing Antibacterial Hand Wash', icon: '🧼', category: 'Personal Hygiene', slug: 'hand-wash' }
  ];

  const handleSelect = (target) => {
    setSelectedTarget(target);
    setStep(2);
  };

  const matchedProduct = selectedTarget
    ? products.find(p => p.slug === selectedTarget.slug || p.category === selectedTarget.category) || products[0]
    : null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 bg-slate-900/75 backdrop-blur-md animate-fade-in" />

      {/* Modal Container */}
      <div className="relative bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl border-2 border-red-500 z-10 animate-slide-down">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-red-600 text-white rounded-xl">
              <Sparkles size={20} />
            </div>
            <div>
              <h3 className="text-lg font-black text-[#0B192C]">Instant Chemical Solution Finder</h3>
              <p className="text-xs text-slate-500 font-semibold">Find the exact cleaning formulation in 2 seconds</p>
            </div>
          </div>

          <button onClick={onClose} className="p-1.5 rounded-full text-slate-400 hover:text-slate-800">
            <X size={20} />
          </button>
        </div>

        {/* STEP 1: Select Surface */}
        {step === 1 && (
          <div className="space-y-4">
            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest text-center mb-2">
              Question 1 of 1: What surface are you cleaning today?
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {targets.map((t) => (
                <button
                  key={t.id}
                  onClick={() => handleSelect(t)}
                  className="p-4 bg-slate-50 hover:bg-red-50 border border-slate-200 hover:border-red-400 rounded-2xl text-left transition transform hover:-translate-y-0.5 group"
                >
                  <span className="text-3xl mb-1 block group-hover:scale-110 transition-transform">{t.icon}</span>
                  <span className="font-extrabold text-xs text-slate-900 group-hover:text-red-600 block">{t.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Recommended Product */}
        {step === 2 && matchedProduct && (
          <div className="space-y-6 text-center">
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-800 text-xs font-bold flex items-center justify-center gap-2">
              <CheckCircle2 size={18} className="text-emerald-600" />
              Optimal Formula Identified! Use Coupon Code <code className="bg-emerald-200 px-2 py-0.5 rounded font-black text-emerald-900">SAB10</code>
            </div>

            <div className="bg-[#0B192C] text-white p-6 rounded-3xl border border-slate-800 space-y-3">
              <span className="text-[10px] font-black text-red-400 bg-red-950/80 border border-red-800 px-3 py-1 rounded-full uppercase tracking-wider">
                Recommended Solution
              </span>
              <h4 className="text-2xl font-black text-white">{matchedProduct.name}</h4>
              <p className="text-xs text-slate-300 line-clamp-2">{matchedProduct.description}</p>

              {matchedProduct.variants && matchedProduct.variants[0] && (
                <div className="pt-2">
                  <span className="text-xs text-slate-400 block">Recommended Bottle Size:</span>
                  <span className="text-xl font-black text-red-400">
                    {matchedProduct.variants[0].size} — Rs. {matchedProduct.variants[0].price}
                  </span>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="w-1/3 py-3 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-100 transition flex items-center justify-center gap-1"
              >
                <RefreshCw size={14} /> Start Over
              </button>

              <button
                onClick={() => {
                  onAddToCart(matchedProduct, matchedProduct.variants[0]);
                  onClose();
                }}
                className="w-2/3 py-3 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-red-600/30 transition flex items-center justify-center gap-2"
              >
                <ShoppingBag size={16} /> Add Recommended to Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
