import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, Sparkles, Truck, Award, ChevronRight, Flame, Zap, Gift, HelpCircle } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import LiveSalesToast from '../components/LiveSalesToast';
import SolutionFinderModal from '../components/SolutionFinderModal';
import SavingsCalculator from '../components/SavingsCalculator';

export default function Home({ products = [], onSelectProduct, onAddToCart, setActivePage, onOpenCart }) {
  const [quizOpen, setQuizOpen] = useState(false);
  const [copiedCoupon, setCopiedCoupon] = useState(false);

  const featuredProducts = products.slice(0, 8);

  const categoryCards = [
    { title: 'Toilet & Washroom', count: 'Harpic & Tile Cleaners', icon: '🚽', bg: 'from-blue-600 to-indigo-900' },
    { title: 'Surface & Floor', count: 'Sweep & Phynyle', icon: '✨', bg: 'from-emerald-600 to-teal-900' },
    { title: 'Disinfectants', count: 'Bleach & Sanitizers', icon: '🛡️', bg: 'from-purple-600 to-slate-900' },
    { title: 'Specialty Cleaning', count: 'Glass Cleaner & Insect Spray', icon: '🪟', bg: 'from-amber-600 to-red-900' }
  ];

  const handleCopyCoupon = () => {
    navigator.clipboard.writeText('SAB10');
    setCopiedCoupon(true);
    setTimeout(() => setCopiedCoupon(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 relative">
      {/* Live Recent Sales Toast Notification */}
      <LiveSalesToast />

      {/* Chemical Solution Quiz Modal */}
      <SolutionFinderModal
        isOpen={quizOpen}
        onClose={() => setQuizOpen(false)}
        products={products}
        onAddToCart={onAddToCart}
        setActivePage={setActivePage}
      />

      {/* 0. Fun Coupon Banner */}
      <div className="bg-gradient-to-r from-red-600 via-red-500 to-amber-500 text-white text-xs font-black py-2.5 px-4 text-center shadow-md flex items-center justify-center gap-3">
        <span className="flex items-center gap-1">
          <Gift size={16} className="animate-bounce" /> SPECIAL OFFER: Get 10% OFF Your First Order!
        </span>
        <button
          onClick={handleCopyCoupon}
          className="bg-white text-red-600 px-3 py-1 rounded-lg text-[11px] font-black hover:bg-slate-100 transition shadow-sm"
        >
          {copiedCoupon ? 'COPIED! 🎉' : 'Use Code: SAB10'}
        </button>
      </div>

      {/* 1. Ultra E-Commerce Hero Banner */}
      <section className="relative bg-[#0B192C] text-white py-16 lg:py-24 overflow-hidden border-b-4 border-red-600">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C] via-[#1E3A8A] to-[#0B192C] opacity-95"></div>
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-red-600/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Pitch */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/40 text-red-400 text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-widest">
              <Flame size={14} className="text-red-500 animate-pulse" />
              Siddiqui &amp; Brothers Official Store
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
              SAB CHEMICALS <br />
              <span className="text-red-500 bg-clip-text">Janitorial &amp; Cleaning</span> Store
            </h1>

            <p className="text-base md:text-lg text-slate-300 max-w-xl font-medium leading-relaxed">
              Buy industrial-strength janitorial solutions direct from manufacturer. Formulated for max stain removal, 99.9% germ deletion, and streak-free brilliance.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => setActivePage('products')}
                className="btn-ecommerce-primary text-base px-8 py-4 shadow-xl flex items-center gap-2"
              >
                Shop All Products <ArrowRight size={18} />
              </button>

              <button
                onClick={() => setQuizOpen(true)}
                className="bg-red-950/80 hover:bg-red-900 text-red-300 font-extrabold text-base px-7 py-4 rounded-xl border border-red-700/60 backdrop-blur-md transition flex items-center gap-2 shadow-lg"
              >
                <HelpCircle size={18} className="text-red-400" /> Find My Solution Quiz
              </button>
            </div>

            {/* Value Guarantees */}
            <div className="pt-6 border-t border-slate-800 grid grid-cols-3 gap-4 text-xs text-slate-300 font-semibold">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-red-500 shrink-0" />
                <span>100% Lab Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck size={18} className="text-red-500 shrink-0" />
                <span>Fast Dispatch</span>
              </div>
              <div className="flex items-center gap-2">
                <Award size={18} className="text-red-500 shrink-0" />
                <span>Multi-Size Pricing</span>
              </div>
            </div>
          </div>

          {/* Right Visual Highlight */}
          <div className="lg:col-span-5">
            <div className="glass-dark rounded-3xl p-6 border border-slate-700 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></span>
                  <span className="font-extrabold text-sm text-white">Top Product Matrix</span>
                </div>
                <span className="text-[10px] bg-red-600 text-white px-2 py-0.5 rounded font-black uppercase">
                  Multi-Variant
                </span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between p-3 bg-slate-900/80 rounded-xl border border-slate-800 hover:border-red-500/50 transition">
                  <div>
                    <strong className="block text-slate-200 text-sm">Harpic Toilet Cleaner</strong>
                    <span className="text-slate-400">250 ML / 500 ML / 750 ML / 1000 ML</span>
                  </div>
                  <span className="text-red-400 font-black text-sm">From Rs. 150</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-900/80 rounded-xl border border-slate-800 hover:border-red-500/50 transition">
                  <div>
                    <strong className="block text-slate-200 text-sm">Sweep Floor Disinfectant</strong>
                    <span className="text-slate-400">600 ML / 1000 ML</span>
                  </div>
                  <span className="text-red-400 font-black text-sm">From Rs. 80</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-900/80 rounded-xl border border-slate-800 hover:border-red-500/50 transition">
                  <div>
                    <strong className="block text-slate-200 text-sm">Phynyle Heavy Commercial</strong>
                    <span className="text-slate-400">3 Liter Jug</span>
                  </div>
                  <span className="text-red-400 font-black text-sm">Rs. 180</span>
                </div>
              </div>

              <div className="pt-2 text-center">
                <button
                  onClick={() => setActivePage('products')}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs py-3 rounded-xl transition"
                >
                  Explore Complete Store
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Savings Calculator Section */}
      <section className="py-16 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <SavingsCalculator setActivePage={setActivePage} />
        </div>
      </section>

      {/* 3. Category Cards */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-red-600 font-black text-xs uppercase tracking-widest">Categories</span>
              <h2 className="text-2xl font-black text-[#0B192C]">Shop By Cleaning Category</h2>
            </div>
            <button
              onClick={() => setActivePage('products')}
              className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1"
            >
              View All Categories <ChevronRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categoryCards.map((cat, idx) => (
              <div
                key={idx}
                onClick={() => setActivePage('products')}
                className={`cursor-pointer rounded-2xl p-6 bg-gradient-to-br ${cat.bg} text-white shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 relative overflow-hidden group`}
              >
                <span className="text-4xl mb-3 block transform group-hover:scale-110 transition-transform">{cat.icon}</span>
                <h3 className="font-extrabold text-lg text-white mb-1">{cat.title}</h3>
                <p className="text-xs text-slate-200">{cat.count}</p>
                <div className="mt-4 inline-flex items-center text-xs font-extrabold text-red-300 group-hover:text-white transition">
                  Shop Category <ArrowRight size={14} className="ml-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Products Grid */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-red-600 font-extrabold text-xs uppercase tracking-widest bg-red-50 border border-red-200 px-3 py-1 rounded-full">
                Bestsellers
              </span>
              <h2 className="text-3xl font-black text-[#0B192C] mt-2">Bestselling Janitorial Products</h2>
              <p className="text-slate-600 text-sm mt-1">Select size variants and add to cart instantly.</p>
            </div>

            <button
              onClick={() => setActivePage('products')}
              className="bg-[#0B192C] hover:bg-[#1E3A8A] text-white font-bold text-xs px-5 py-3 rounded-xl transition inline-flex items-center gap-1.5 shrink-0"
            >
              Browse Complete Catalog ({products.length}) <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
