import React, { useState } from 'react';
import { ShoppingBag, Trash2, Plus, Minus, Send, MessageSquare, CheckCircle2, AlertCircle, ShoppingCart, ArrowRight } from 'lucide-react';

export default function OrderRequest({ cart = [], setCart, products = [], setActivePage }) {
  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    payment_method: 'Cash on Delivery',
    notes: ''
  });

  const [status, setStatus] = useState({ loading: false, success: null, error: null, orderRef: null, whatsappUrl: null });

  // Calculate cart subtotal
  const cartSubtotal = cart.reduce((sum, item) => sum + (Number(item.price) * item.quantity), 0);
  const deliveryFee = cartSubtotal > 0 ? (cartSubtotal >= 3000 ? 0 : 250) : 0;
  const grandTotal = cartSubtotal + deliveryFee;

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

  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    if (!cart.length) {
      setStatus({ loading: false, success: null, error: 'Your cart is empty. Please add products first.', orderRef: null, whatsappUrl: null });
      return;
    }

    setStatus({ loading: true, success: null, error: null, orderRef: null, whatsappUrl: null });

    try {
      const orderPayload = {
        customer_name: customer.name,
        customer_email: customer.email,
        customer_phone: customer.phone,
        delivery_address: customer.address,
        payment_method: customer.payment_method,
        notes: customer.notes,
        items: cart.map(item => ({
          product_id: item.product_id,
          variant_id: item.variant_id,
          product_name: item.product_name,
          size: item.size,
          quantity: item.quantity,
          price: item.price
        }))
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });

      const data = await res.json();

      if (data.success) {
        setStatus({
          loading: false,
          success: 'Order request submitted & saved to relational database successfully!',
          error: null,
          orderRef: data.order.order_number,
          whatsappUrl: data.whatsappUrl
        });

        // Clear cart
        setCart([]);

        // Automatically open WhatsApp direct checkout in new tab
        if (data.whatsappUrl) {
          setTimeout(() => {
            window.open(data.whatsappUrl, '_blank');
          }, 800);
        }
      } else {
        setStatus({ loading: false, success: null, error: data.message || 'Order submission failed.', orderRef: null, whatsappUrl: null });
      }
    } catch (err) {
      setStatus({ loading: false, success: null, error: 'Failed to connect to server. Please try submitting via direct WhatsApp.', orderRef: null, whatsappUrl: null });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-red-600 font-extrabold text-xs uppercase tracking-widest bg-red-50 border border-red-200 px-3 py-1 rounded-full">
            Order Request Form
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#0B192C] mt-2">
            Submit Your Order Request
          </h1>
          <p className="text-slate-600 text-sm mt-1">
            Review your selected product variants, fill in your delivery details, and submit directly to our database and WhatsApp hotline.
          </p>
        </div>

        {/* Order Success State Banner */}
        {status.success && (
          <div className="bg-white rounded-3xl p-8 border-2 border-emerald-500 shadow-xl mb-12 text-center max-w-3xl mx-auto">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={36} />
            </div>
            <h2 className="text-2xl font-black text-slate-900 mb-1">Order Placed Successfully!</h2>
            <p className="text-sm font-bold text-red-600 mb-3">Order Reference: {status.orderRef}</p>
            <p className="text-xs text-slate-600 mb-6 leading-relaxed">
              Your order has been recorded in the database. Our team is launching your pre-filled WhatsApp confirmation message.
            </p>

            {status.whatsappUrl && (
              <a
                href={status.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-base px-8 py-3.5 rounded-xl shadow-lg transition"
              >
                <MessageSquare size={20} /> Open WhatsApp Confirmation Now
              </a>
            )}

            <div className="mt-6">
              <button
                onClick={() => { setStatus({ loading: false, success: null, error: null, orderRef: null, whatsappUrl: null }); setActivePage('products'); }}
                className="text-xs font-bold text-slate-500 hover:text-slate-800 underline"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}

        {!status.success && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Cart Items List */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                  <h3 className="text-lg font-extrabold text-[#0B192C] flex items-center gap-2">
                    <ShoppingBag size={20} className="text-red-600" /> Cart Items ({cart.length})
                  </h3>
                  {cart.length > 0 && (
                    <button
                      onClick={() => setCart([])}
                      className="text-xs text-red-600 font-semibold hover:underline"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                {cart.length > 0 ? (
                  <div className="space-y-4">
                    {cart.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200"
                      >
                        <div className="flex items-center gap-3.5 w-full sm:w-auto">
                          <div className="w-12 h-12 bg-[#0B192C] rounded-xl flex items-center justify-center text-white font-bold text-xs shrink-0">
                            SAB
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-900 text-sm">{item.product_name}</h4>
                            <span className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 px-2 py-0.5 rounded">
                              Size: {item.size}
                            </span>
                            <span className="text-xs text-slate-500 block mt-0.5">
                              Rs. {Number(item.price).toLocaleString()} / unit
                            </span>
                          </div>
                        </div>

                        {/* Quantity controls & Line subtotal */}
                        <div className="flex items-center justify-between w-full sm:w-auto gap-4 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200">
                          <div className="flex items-center gap-1.5 bg-white border border-slate-300 rounded-lg p-1">
                            <button
                              onClick={() => updateQuantity(idx, -1)}
                              className="w-7 h-7 flex items-center justify-center text-slate-700 hover:bg-slate-100 rounded"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-8 text-center text-xs font-extrabold text-slate-900">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(idx, 1)}
                              className="w-7 h-7 flex items-center justify-center text-slate-700 hover:bg-slate-100 rounded"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          <div className="text-right">
                            <span className="text-xs text-slate-400 font-semibold block">Subtotal</span>
                            <span className="text-sm font-black text-[#0B192C]">
                              Rs. {(Number(item.price) * item.quantity).toLocaleString()}
                            </span>
                          </div>

                          <button
                            onClick={() => removeItem(idx)}
                            className="p-1.5 text-slate-400 hover:text-red-600 transition"
                            title="Remove product"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center">
                    <ShoppingCart size={44} className="mx-auto text-slate-300 mb-3" />
                    <h4 className="font-bold text-slate-800 text-base">Your Cart is Empty</h4>
                    <p className="text-xs text-slate-500 mt-1 mb-4">Please select cleaning products from our catalog to request an order.</p>
                    <button
                      onClick={() => setActivePage('products')}
                      className="bg-[#0B192C] text-white font-bold text-xs px-5 py-2.5 rounded-xl hover:bg-[#1E3A8A] transition inline-flex items-center gap-1.5"
                    >
                      Browse Products Catalog <ArrowRight size={14} />
                    </button>
                  </div>
                )}
              </div>

              {/* Pricing Summary Box */}
              {cart.length > 0 && (
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
                  <div className="flex justify-between text-sm text-slate-600">
                    <span>Items Subtotal:</span>
                    <span className="font-bold text-slate-900">Rs. {cartSubtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-600">
                    <span>Delivery Charge:</span>
                    <span className="font-bold text-slate-900">
                      {deliveryFee === 0 ? <span className="text-emerald-600 font-extrabold">FREE (Order &gt; Rs.3,000)</span> : `Rs. ${deliveryFee}`}
                    </span>
                  </div>
                  <div className="border-t border-slate-200 pt-3 flex justify-between text-base font-extrabold text-[#0B192C]">
                    <span>Grand Total:</span>
                    <span className="text-2xl text-red-600">Rs. {grandTotal.toLocaleString()}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Customer Details Form */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm">
                <h3 className="text-xl font-extrabold text-[#0B192C] mb-6 border-l-4 border-red-600 pl-3">
                  Customer &amp; Delivery Details
                </h3>

                {status.error && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 rounded-xl text-xs flex items-center gap-2 font-semibold">
                    <AlertCircle size={16} className="text-red-600 shrink-0" />
                    {status.error}
                  </div>
                )}

                <form onSubmit={handleSubmitOrder} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0B192C] mb-1">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={customer.name}
                      onChange={handleChange}
                      placeholder="e.g. Tariq Siddiqui"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A] focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#0B192C] mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={customer.phone}
                        onChange={handleChange}
                        placeholder="0300 1234567"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0B192C] mb-1">Email (Optional)</label>
                      <input
                        type="email"
                        name="email"
                        value={customer.email}
                        onChange={handleChange}
                        placeholder="email@example.com"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0B192C] mb-1">Complete Delivery Address *</label>
                    <textarea
                      name="address"
                      rows="3"
                      required
                      value={customer.address}
                      onChange={handleChange}
                      placeholder="House/Office No, Street, Commercial Area, City..."
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A] focus:bg-white"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0B192C] mb-1">Payment Method</label>
                    <select
                      name="payment_method"
                      value={customer.payment_method}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A] focus:bg-white font-semibold"
                    >
                      <option value="Cash on Delivery">Cash on Delivery (COD)</option>
                      <option value="Direct Bank Transfer">Direct Bank Transfer</option>
                      <option value="Corporate Account Billing">Corporate Account Billing</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0B192C] mb-1">Order Notes (Optional)</label>
                    <input
                      type="text"
                      name="notes"
                      value={customer.notes}
                      onChange={handleChange}
                      placeholder="Special delivery instructions..."
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A] focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status.loading || cart.length === 0}
                    className={`w-full py-4 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all ${
                      cart.length === 0
                        ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                        : 'bg-red-600 hover:bg-red-700 text-white shadow-red-600/30'
                    }`}
                  >
                    {status.loading ? 'Processing Order...' : <>Submit Order &amp; Launch WhatsApp <Send size={16} /></>}
                  </button>

                  <p className="text-[11px] text-center text-slate-400">
                    🔒 Orders are securely stored in our relational database and routed to WhatsApp for instant confirmation.
                  </p>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
