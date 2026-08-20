import React, { useState } from 'react';
import { ArrowLeft, ShoppingCart, MessageSquare, ShieldAlert, CheckCircle2, Award, Info, Plus, Minus } from 'lucide-react';
import ProductImage from '../components/ProductImage';

export default function ProductDetails({ product, onBack, onAddToCart, setActivePage }) {
  if (!product) return null;

  const variants = product.variants || [];
  const [selectedVariant, setSelectedVariant] = useState(variants[0] || { size: 'Standard', price: product.min_price || 0, id: 1 });
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const totalPrice = Number(selectedVariant.price || 0) * quantity;

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product, selectedVariant, quantity);
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    }
  };

  const handleDirectWhatsApp = () => {
    const phone = "923001234567";
    const text = encodeURIComponent(
      `Hello SAB CHEMICALS, I would like to order:\n` +
      `Product: ${product.name}\n` +
      `Selected Size: ${selectedVariant.size}\n` +
      `Quantity: ${quantity}\n` +
      `Unit Price: Rs. ${selectedVariant.price}\n` +
      `Total Price: Rs. ${totalPrice.toLocaleString()}\n\n` +
      `Please confirm delivery timeline.`
    );
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-slate-700 hover:text-red-600 font-bold text-sm mb-6 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm transition"
        >
          <ArrowLeft size={16} /> Back to Catalog
        </button>

        {/* Product Details Card Container */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Left Col: Visual Image */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#0B192C] to-[#1E3A8A] p-8 flex items-center justify-center relative min-h-[380px]">
              <ProductImage
                slug={product.slug}
                name={product.name}
                category={product.category}
                className="h-80 w-full"
              />
              <div className="absolute bottom-4 left-4 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/20 text-white text-xs font-semibold">
                SAB Certified Formula
              </div>
            </div>

            {/* Right Col: Specifications & Order Form */}
            <div className="lg:col-span-7 p-8 md:p-10 flex flex-col justify-between">
              <div>
                {/* Category & Stock */}
                <div className="flex items-center justify-between gap-4 mb-2">
                  <span className="text-xs font-bold text-red-600 uppercase tracking-widest bg-red-50 border border-red-200 px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 flex items-center gap-1">
                    <CheckCircle2 size={13} /> In Stock &amp; Ready
                  </span>
                </div>

                <h1 className="text-3xl font-extrabold text-[#0B192C] mb-2">{product.name}</h1>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">{product.description}</p>

                {/* Size Variant Switcher */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 mb-6">
                  <label className="block text-xs font-bold text-[#0B192C] uppercase tracking-wider mb-2.5">
                    1. Select Bottle Size Variant:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {variants.map((v) => (
                      <button
                        key={v.id || v.size}
                        onClick={() => setSelectedVariant(v)}
                        className={`p-3 rounded-xl text-center font-bold text-sm transition-all border ${
                          selectedVariant.size === v.size
                            ? 'bg-[#0B192C] text-white border-[#0B192C] shadow-md ring-2 ring-red-500'
                            : 'bg-white text-slate-800 border-slate-200 hover:border-red-400'
                        }`}
                      >
                        <span className="block text-xs font-medium text-slate-400 mb-0.5">Size</span>
                        <span>{v.size}</span>
                        <span className="block text-xs text-red-400 font-extrabold mt-1">
                          Rs. {Number(v.price).toLocaleString()}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity & Dynamic Price Calculation */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-red-50/60 rounded-2xl border border-red-100 mb-6">
                  <div>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
                      2. Quantity:
                    </span>
                    <div className="flex items-center gap-2 bg-white border border-slate-300 rounded-xl p-1">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-8 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-100 rounded-lg font-bold"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-10 text-center font-extrabold text-slate-900 text-base">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-100 rounded-lg font-bold"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs text-slate-500 font-semibold block">Total Price:</span>
                    <span className="text-2xl font-black text-[#0B192C]">
                      Rs. {totalPrice.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-100">
                <button
                  onClick={handleAddToCart}
                  className={`py-3.5 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all ${
                    added
                      ? 'bg-emerald-600 text-white'
                      : 'bg-red-600 hover:bg-red-700 text-white'
                  }`}
                >
                  <ShoppingCart size={18} />
                  {added ? 'Added to Order Request!' : 'Add to Order Request'}
                </button>

                <button
                  onClick={handleDirectWhatsApp}
                  className="py-3.5 px-6 rounded-xl font-bold text-sm bg-[#25D366] hover:bg-[#128C7E] text-white flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <MessageSquare size={18} />
                  Instant WhatsApp Order
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Tabs: Usage Instructions & Chemical Safety */}
          <div className="bg-slate-50 border-t border-slate-200 p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-base font-bold text-[#0B192C] mb-3 flex items-center gap-2">
                <Info size={18} className="text-red-600" /> Usage &amp; Directions
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed bg-white p-4 rounded-xl border border-slate-200">
                {product.usage_instructions || 'Apply solution onto target surface, allow formulation to penetrate stains for 3-5 minutes, scrub gently, and rinse thoroughly with clean water.'}
              </p>
            </div>

            <div>
              <h3 className="text-base font-bold text-[#0B192C] mb-3 flex items-center gap-2">
                <ShieldAlert size={18} className="text-red-600" /> Chemical Safety Guidelines
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed bg-white p-4 rounded-xl border border-slate-200">
                {product.safety_info || 'Keep away from direct skin contact and eyes. Store in a cool dry area away from food. Keep out of reach of children.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
