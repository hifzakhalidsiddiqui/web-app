import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, Phone, Mail, ShieldCheck, User, Truck, Sparkles, ChevronDown } from 'lucide-react';
import sabLogo from '../assets/sab_logo.svg';

export default function Navbar({ activePage, setActivePage, cartCount = 0, onOpenCart, onSearch }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'toilet', label: 'Toilet & Washroom' },
    { id: 'surface', label: 'Surface & Floor' },
    { id: 'disinfectant', label: 'Disinfectants' },
    { id: 'kitchen', label: 'Kitchen Care' },
    { id: 'personal', label: 'Personal Hygiene' },
    { id: 'specialty', label: 'Specialty Cleaning' }
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(searchInput);
    setActivePage('products');
  };

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      {/* 1. Top E-Commerce Ticker Announcement Bar */}
      <div className="bg-[#0B192C] text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2 font-semibold">
            <span className="bg-red-600 text-white font-extrabold px-2 py-0.5 rounded text-[10px] uppercase">PROMO</span>
            <span className="flex items-center gap-1 text-slate-200">
              <Truck size={13} className="text-red-400" /> Free Nationwide Shipping on Orders Over Rs. 3,000!
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-300">
            <a href="tel:+923001234567" className="flex items-center gap-1 hover:text-white transition">
              <Phone size={12} className="text-red-500" /> +92 300 123 4567
            </a>
            <span className="hidden md:inline border-l border-slate-700 pl-4 font-semibold text-slate-400">
              Siddiqui &amp; Brothers Enterprise
            </span>
          </div>
        </div>
      </div>

      {/* 2. Main E-Commerce Header */}
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Identity Logo */}
        <button 
          onClick={() => handleNavClick('home')}
          className="flex items-center focus:outline-none shrink-0"
        >
          <img src={sabLogo} alt="SAB CHEMICALS" className="h-12 md:h-14 w-auto object-contain" />
        </button>

        {/* E-Commerce Search Bar */}
        <form 
          onSubmit={handleSearchSubmit} 
          className="hidden md:flex flex-1 max-w-xl relative"
        >
          <input
            type="text"
            placeholder="Search Harpic, Bleach, Phynyle, Dishwash, Glass Cleaner..."
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              if (onSearch) onSearch(e.target.value);
            }}
            className="w-full pl-4 pr-12 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:outline-none focus:border-[#1E3A8A] focus:bg-white transition"
          />
          <button 
            type="submit"
            className="absolute right-1.5 top-1.5 bottom-1.5 px-3.5 bg-[#0B192C] hover:bg-[#1E3A8A] text-white rounded-lg transition flex items-center justify-center"
          >
            <Search size={16} />
          </button>
        </form>

        {/* Actions Header (Cart & Admin) */}
        <div className="flex items-center gap-3">
          {/* Admin Login Trigger */}
          <button
            onClick={() => handleNavClick('admin')}
            className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-red-600 px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition"
          >
            <User size={15} className="text-red-600" /> Admin Portal
          </button>

          {/* Cart Drawer Trigger */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-xl font-extrabold text-sm shadow-md shadow-red-600/30 transition transform active:scale-95"
          >
            <ShoppingBag size={18} />
            <span className="hidden sm:inline">Cart</span>
            <span className="bg-white text-red-600 text-xs font-black px-2 py-0.5 rounded-full shadow-sm">
              {cartCount}
            </span>
          </button>

          {/* Mobile Drawer Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* 3. Category Navigation Bar */}
      <div className="bg-slate-100 border-t border-slate-200 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs font-bold text-slate-700">
          <div className="flex items-center gap-1 overflow-x-auto py-2.5 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  if (onSearch) onSearch('');
                  setActivePage('products');
                }}
                className="px-3.5 py-1 rounded-md hover:bg-white hover:text-red-600 transition whitespace-nowrap"
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 text-slate-600 shrink-0">
            <button onClick={() => handleNavClick('about')} className="hover:text-red-600 transition">About Us</button>
            <button onClick={() => handleNavClick('contact')} className="hover:text-red-600 transition">Contact Us</button>
            <button onClick={() => handleNavClick('order')} className="hover:text-red-600 transition text-red-600">Bulk Order Request</button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-3 shadow-xl animate-fade-in">
          {/* Mobile Search */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-4 pr-10 py-2 bg-slate-100 border border-slate-300 rounded-lg text-sm"
            />
            <button type="submit" className="absolute right-2 top-2 text-slate-600">
              <Search size={18} />
            </button>
          </form>

          <div className="grid grid-cols-2 gap-2 pt-2">
            <button onClick={() => handleNavClick('home')} className="p-2.5 bg-slate-50 text-left font-bold text-sm rounded-lg">Home</button>
            <button onClick={() => handleNavClick('products')} className="p-2.5 bg-slate-50 text-left font-bold text-sm rounded-lg">All Products</button>
            <button onClick={() => handleNavClick('about')} className="p-2.5 bg-slate-50 text-left font-bold text-sm rounded-lg">About Us</button>
            <button onClick={() => handleNavClick('contact')} className="p-2.5 bg-slate-50 text-left font-bold text-sm rounded-lg">Contact</button>
            <button onClick={() => handleNavClick('order')} className="p-2.5 bg-red-50 text-red-600 text-left font-bold text-sm rounded-lg">Order Request</button>
            <button onClick={() => handleNavClick('admin')} className="p-2.5 bg-slate-100 text-left font-bold text-sm rounded-lg">Admin Login</button>
          </div>
        </div>
      )}
    </header>
  );
}
