import React, { useState } from 'react';
import { ShoppingBag, Eye, Check, Star, Zap, ShieldCheck } from 'lucide-react';
import ProductImage from './ProductImage';

export default function ProductCard({ product, onSelectProduct, onAddToCart }) {
  const variants = product.variants || [];
  const [selectedVariant, setSelectedVariant] = useState(variants[0] || { size: 'Standard', price: product.min_price || 0 });
  const [added, setAdded] = useState(false);

  // Fake MRP calculation for strikethrough savings
  const currentPrice = Number(selectedVariant.price || 0);
  const originalPrice = Math.round(currentPrice * 1.18); // 18% strike discount

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(product, selectedVariant);
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    }
  };

  return (
    <div className="ecommerce-card group flex flex-col justify-between h-full bg-white relative overflow-hidden">
      <div>
        {/* Product Visual Container */}
        <div 
          onClick={() => onSelectProduct && onSelectProduct(product)}
          className="cursor-pointer relative overflow-hidden bg-slate-100"
        >
          {/* Top Badges */}
          <div className="absolute top-2.5 left-2.5 z-20 flex flex-col gap-1">
            <span className="bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded shadow-md uppercase tracking-wider">
              {product.is_featured ? 'Bestseller' : 'SAB Grade'}
            </span>
            <span className="bg-[#0B192C] text-white text-[9px] font-bold px-1.5 py-0.5 rounded opacity-90">
              Save 18%
            </span>
          </div>

          <ProductImage 
            slug={product.slug} 
            name={product.name} 
            category={product.category} 
            className="h-52 w-full transform group-hover:scale-105 transition-transform duration-300"
          />

          {/* Quick View Floating Overlay */}
          <div className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-4">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelectProduct && onSelectProduct(product);
              }}
              className="bg-white text-[#0B192C] font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-1.5 hover:bg-red-600 hover:text-white transition"
            >
              <Eye size={15} /> Quick Details
            </button>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-4">
          <div className="flex items-center justify-between gap-1 mb-1">
            <span className="text-[10px] font-extrabold text-red-600 uppercase tracking-widest bg-red-50 px-2 py-0.5 rounded border border-red-100">
              {product.category}
            </span>

            {/* Ratings */}
            <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
              <Star size={12} fill="currentColor" />
              <span>4.9</span>
              <span className="text-slate-400 font-normal text-[10px]">(42)</span>
            </div>
          </div>

          <h3 
            onClick={() => onSelectProduct && onSelectProduct(product)}
            className="font-extrabold text-base text-slate-900 hover:text-red-600 cursor-pointer transition line-clamp-1 mb-1"
          >
            {product.name}
          </h3>

          <p className="text-xs text-slate-500 line-clamp-2 mb-3 min-h-[32px]">
            {product.description}
          </p>

          {/* Size Variant Chips Switcher */}
          {variants.length > 0 && (
            <div className="mb-3">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">
                Size Option:
              </label>
              <div className="flex flex-wrap gap-1">
                {variants.map((v) => (
                  <button
                    key={v.id || v.size}
                    type="button"
                    onClick={() => setSelectedVariant(v)}
                    className={`text-xs px-2.5 py-1 rounded-lg font-bold transition-all ${
                      selectedVariant.size === v.size
                        ? 'bg-[#0B192C] text-white shadow-sm ring-2 ring-red-500'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {v.size}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Pricing & Add to Cart Footer */}
      <div className="p-4 pt-0 border-t border-slate-100 mt-1 flex items-center justify-between gap-2">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-black text-[#0B192C]">
              Rs. {currentPrice.toLocaleString()}
            </span>
            <span className="text-xs text-slate-400 line-through font-semibold">
              Rs. {originalPrice.toLocaleString()}
            </span>
          </div>
          <span className="text-[10px] text-emerald-600 font-extrabold block">In Stock • Fast Delivery</span>
        </div>

        <button
          onClick={handleAddToCart}
          className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition-all shadow-sm ${
            added
              ? 'bg-emerald-600 text-white'
              : 'bg-red-600 hover:bg-red-700 text-white shadow-red-600/30 transform active:scale-95'
          }`}
        >
          {added ? (
            <>
              <Check size={15} /> Added!
            </>
          ) : (
            <>
              <ShoppingBag size={15} /> Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
}
