import React from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Truck, MessageSquare } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cart = [], setCart, setActivePage }) {
  if (!isOpen) return null;

  const cartSubtotal = cart.reduce((sum, item) => sum + (Number(item.price) * item.quantity), 0);
  const freeShippingThreshold = 3000;
  const progressPercent = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = freeShippingThreshold - cartSubtotal;

  const updateQuantity = (index, delta) => {
    const updated = [...cart];
    const newQty = updated[index].quantity + delta;
    if (newQty <= 0) {
      updated.splice(index, 1);
    } else {
      updated[index].quantity = newQty;
    }
    setCart(updated);
  };

  const removeItem = (index) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
  };

  const handleCheckoutClick = () => {
    onClose();
    setActivePage('order');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop overlay */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
      />

      {/* Slide-over Panel */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between animate-slide-left border-l border-slate-200">
          
          {/* Header */}
          <div className="p-6 bg-[#0B192C] text-white border-b border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-600 rounded-xl text-white">
                  <ShoppingBag size={22} />
                </div>
                <div>
                  <h2 className="text-lg font-black tracking-tight">Your Shopping Cart</h2>
                  <p className="text-xs text-slate-300 font-medium">{cart.length} Product Line(s)</p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition"
              >
                <X size={22} />
              </button>
            </div>

            {/* Free Shipping Progress Bar */}
            <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
              <div className="flex items-center justify-between text-xs mb-1.5 font-bold">
                <span className="flex items-center gap-1 text-slate-200">
                  <Truck size={14} className="text-red-500" /> Free Shipping Threshold
                </span>
                <span className="text-red-400">
                  {cartSubtotal >= freeShippingThreshold ? 'UNLOCKED! 🎉' : `Rs. ${remainingForFreeShipping.toLocaleString()} away`}
                </span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-red-600 to-amber-500 h-full transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length > 0 ? (
              cart.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-200 hover:border-slate-300 transition"
                >
                  <div className="w-12 h-12 bg-[#0B192C] text-white rounded-xl flex items-center justify-center font-extrabold text-xs shrink-0 shadow-sm">
                    SAB
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-slate-900 text-sm truncate">{item.product_name}</h4>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] font-bold text-red-600 bg-red-50 border border-red-200 px-2 py-0.5 rounded">
                        {item.size}
                      </span>
                      <span className="text-xs text-slate-500 font-semibold">
                        Rs. {Number(item.price).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="flex items-center border border-slate-300 rounded-lg bg-white p-0.5">
                      <button
                        onClick={() => updateQuantity(idx, -1)}
                        className="w-6 h-6 flex items-center justify-center text-slate-600 hover:bg-slate-100 rounded text-xs"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-6 text-center text-xs font-black text-slate-900">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(idx, 1)}
                        className="w-6 h-6 flex items-center justify-center text-slate-600 hover:bg-slate-100 rounded text-xs"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(idx)}
                      className="text-slate-400 hover:text-red-600 transition p-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-16 text-center">
                <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-3">
                  <ShoppingBag size={32} />
                </div>
                <h3 className="font-extrabold text-slate-800 text-base">Your Cart is Empty</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                  Add high-grade janitorial cleaning supplies to your cart to prepare an order request.
                </p>
              </div>
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cart.length > 0 && (
            <div className="p-6 bg-slate-50 border-t border-slate-200 space-y-4">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal:</span>
                  <span className="font-bold text-slate-900">Rs. {cartSubtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Estimated Delivery:</span>
                  <span className="font-bold text-emerald-600">
                    {cartSubtotal >= freeShippingThreshold ? 'FREE' : 'Rs. 250'}
                  </span>
                </div>
                <div className="flex justify-between text-base font-black text-[#0B192C] pt-2 border-t border-slate-200">
                  <span>Total Amount:</span>
                  <span className="text-red-600">
                    Rs. {(cartSubtotal + (cartSubtotal >= freeShippingThreshold ? 0 : 250)).toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckoutClick}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold py-3.5 px-6 rounded-xl shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 transition"
              >
                Proceed to Checkout <ArrowRight size={18} />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                <ShieldCheck size={14} className="text-red-500" />
                <span>Supports Cash on Delivery &amp; Instant WhatsApp Dispatch</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
