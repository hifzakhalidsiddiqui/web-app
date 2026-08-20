import React, { useState, useEffect } from 'react';
import { ShoppingBag, Flame, Sparkles, X } from 'lucide-react';

const mockSales = [
  { city: 'Lahore', item: 'Harpic Toilet Cleaner (1000 ML)', time: '2 mins ago' },
  { city: 'Karachi', item: 'Sweep Floor Cleaner (1000 ML)', time: '4 mins ago' },
  { city: 'Islamabad', item: 'Phynyle Disinfectant (3 Liter)', time: '7 mins ago' },
  { city: 'Faisalabad', item: 'Bleach & Sanitizer (500 ML)', time: '11 mins ago' },
  { city: 'Rawalpindi', item: 'Dishwash Gel (500 ML)', time: '15 mins ago' }
];

export default function LiveSalesToast() {
  const [currentSale, setCurrentSale] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showRandomToast = () => {
      const randomItem = mockSales[Math.floor(Math.random() * mockSales.length)];
      setCurrentSale(randomItem);
      setVisible(true);

      setTimeout(() => {
        setVisible(false);
      }, 5000);
    };

    // First toast after 3 sec
    const initialTimer = setTimeout(showRandomToast, 3000);

    // Repeat every 14 sec
    const interval = setInterval(showRandomToast, 14000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  if (!visible || !currentSale) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50 animate-slide-down max-w-xs w-full">
      <div className="bg-[#0B192C] text-white p-3.5 rounded-2xl border-2 border-red-600 shadow-2xl flex items-center justify-between gap-3 relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute top-0 right-0 w-16 h-16 bg-red-600/20 rounded-full blur-xl pointer-events-none"></div>

        <div className="w-10 h-10 bg-red-600 text-white rounded-xl flex items-center justify-center shrink-0 shadow-md">
          <Flame size={20} className="animate-pulse" />
        </div>

        <div className="flex-1 min-w-0 text-left">
          <div className="flex items-center gap-1 text-[10px] font-black text-red-400 uppercase tracking-wider">
            <span>Recent Order</span> • <span>{currentSale.city}</span>
          </div>
          <p className="font-extrabold text-xs text-white truncate">{currentSale.item}</p>
          <span className="text-[10px] text-slate-400 font-medium">{currentSale.time}</span>
        </div>

        <button
          onClick={() => setVisible(false)}
          className="text-slate-400 hover:text-white p-1"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
