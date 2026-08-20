import React, { useState } from 'react';
import { Search, Filter, RefreshCw, Layers } from 'lucide-react';
import ProductCard from '../components/ProductCard';

export default function Products({ products = [], onSelectProduct, onAddToCart }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'Toilet & Washroom',
    'Surface & Floor',
    'Disinfectants',
    'Kitchen Cleaning',
    'Personal Hygiene',
    'Specialty Cleaning'
  ];

  // Filter products by search and category
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Page Header */}
        <div className="mb-10 text-center md:text-left border-b border-slate-200 pb-8">
          <span className="text-red-600 font-extrabold text-xs uppercase tracking-widest bg-red-50 border border-red-200 px-3 py-1 rounded-full">
            Janitorial Catalog
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#0B192C] mt-2">
            SAB CHEMICALS Product Range
          </h1>
          <p className="text-slate-600 text-sm mt-1 max-w-2xl">
            Select high-performance cleaning solutions available in multiple bottle sizes and commercial volume packaging.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            {/* Search Box */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3.5 top-3 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search Harpic, Bleach, Phynyle, Dishwash..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A] focus:bg-white transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3 text-xs text-slate-400 hover:text-slate-600 font-bold"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Product Counter */}
            <div className="text-xs font-semibold text-slate-500 flex items-center gap-2">
              <Layers size={16} className="text-red-600" />
              Showing <span className="text-[#0B192C] font-extrabold">{filteredProducts.length}</span> of {products.length} Products
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pt-2 pb-1 scrollbar-none">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
              <Filter size={12} /> Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs px-3.5 py-2 rounded-xl font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#0B192C] text-white shadow-md ring-2 ring-red-500'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
            <RefreshCw size={40} className="mx-auto text-slate-300 mb-3 animate-spin" />
            <h3 className="text-lg font-bold text-slate-800">No Products Matched Your Criteria</h3>
            <p className="text-xs text-slate-500 mt-1">Try adjusting your search terms or selecting 'All' categories.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="mt-4 bg-red-600 text-white font-bold text-xs px-4 py-2 rounded-lg hover:bg-red-700 transition"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
