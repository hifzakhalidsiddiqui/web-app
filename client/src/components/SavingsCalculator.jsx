import React, { useState } from 'react';
import { DollarSign, TrendingDown, ArrowRight, ShieldCheck } from 'lucide-react';

export default function SavingsCalculator({ setActivePage }) {
  const [monthlyLiters, setMonthlyLiters] = useState(50);

  // Market average retail price per liter vs SAB CHEMICALS direct price
  const retailAvgPricePerLiter = 450;
  const sabDirectPricePerLiter = 280;

  const currentRetailCost = monthlyLiters * retailAvgPricePerLiter;
  const sabDirectCost = monthlyLiters * sabDirectPricePerLiter;
  const monthlySavings = currentRetailCost - sabDirectCost;
  const annualSavings = monthlySavings * 12;

  return (
    <div className="bg-gradient-to-br from-[#0B192C] via-[#1E3A8A] to-[#0B192C] text-white rounded-3xl p-8 border-2 border-red-600 shadow-2xl relative overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <span className="text-red-400 font-black text-xs uppercase tracking-widest bg-red-950/80 border border-red-800 px-3.5 py-1 rounded-full">
            Commercial Savings Calculator
          </span>
          <h3 className="text-2xl md:text-3xl font-black text-white">
            Calculate Your B2B Facility Savings
          </h3>
          <p className="text-xs text-slate-300">
            See how much your organization saves by procuring direct from Siddiqui &amp; Brothers Chemicals.
          </p>
        </div>

        {/* Interactive Slider */}
        <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-700 space-y-4">
          <div className="flex justify-between items-center text-sm">
            <span className="font-bold text-slate-300">Monthly Sanitation Volume:</span>
            <span className="text-xl font-black text-red-400 bg-red-950/60 px-3 py-1 rounded-lg border border-red-800">
              {monthlyLiters} Liters / Month
            </span>
          </div>

          <input
            type="range"
            min="10"
            max="500"
            step="10"
            value={monthlyLiters}
            onChange={(e) => setMonthlyLiters(Number(e.target.value))}
            className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-red-600"
          />

          <div className="flex justify-between text-[10px] text-slate-400 font-bold">
            <span>10 Liters (Small Office)</span>
            <span>250 Liters (Hospital/School)</span>
            <span>500 Liters (Factory Complex)</span>
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
          <div className="p-5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15">
            <span className="text-xs text-slate-300 font-semibold block mb-1">Estimated Monthly Savings</span>
            <span className="text-3xl font-black text-emerald-400">
              Rs. {monthlySavings.toLocaleString()}
            </span>
          </div>

          <div className="p-5 bg-red-600/30 backdrop-blur-md rounded-2xl border border-red-500/40">
            <span className="text-xs text-red-200 font-semibold block mb-1">Estimated Annual Savings</span>
            <span className="text-3xl font-black text-white">
              Rs. {annualSavings.toLocaleString()}
            </span>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-2">
          <button
            onClick={() => setActivePage('order')}
            className="bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm px-8 py-3.5 rounded-xl shadow-lg shadow-red-600/40 transition inline-flex items-center gap-2"
          >
            Lock In Commercial Contract Rates <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
