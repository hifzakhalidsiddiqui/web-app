import React, { useState, useEffect } from 'react';
import { Lock, User, LogOut, Package, ShoppingBag, MessageSquare, DollarSign, Plus, Edit, Trash2, CheckCircle2, Clock, XCircle, AlertCircle, Eye, ShieldCheck, RefreshCw } from 'lucide-react';

export default function AdminDashboard({ products = [], refreshProducts }) {
  const [token, setToken] = useState(localStorage.getItem('sab_admin_token') || '');
  const [adminUser, setAdminUser] = useState(null);
  
  // Login credentials form
  const [loginEmail, setLoginEmail] = useState('admin@sabchemicals.com');
  const [loginPassword, setLoginPassword] = useState('adminpassword123');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Active Tab
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'products', 'orders', 'inquiries'

  // Dashboard Stats
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [orderStatusFilter, setOrderStatusFilter] = useState('All');

  // Product Modal (Add/Edit)
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    category: 'Toilet & Washroom',
    description: '',
    usage_instructions: '',
    safety_info: '',
    image_url: '/images/products/harpic.png',
    is_featured: false,
    variants: [
      { size: '250 ML', price: 150, stock: 100 }
    ]
  });

  // Verify JWT token on load
  useEffect(() => {
    if (token) {
      fetch('/api/admin/me', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setAdminUser(data.user);
            fetchDashboardData();
          } else {
            handleLogout();
          }
        })
        .catch(() => handleLogout());
    }
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword })
      });
      const data = await res.json();

      if (data.success) {
        localStorage.setItem('sab_admin_token', data.token);
        setToken(data.token);
        setAdminUser(data.user);
        fetchDashboardData();
      } else {
        setLoginError(data.message || 'Invalid admin login credentials.');
      }
    } catch (err) {
      setLoginError('Failed to connect to backend server.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('sab_admin_token');
    setToken('');
    setAdminUser(null);
  };

  const fetchDashboardData = () => {
    if (!token) return;

    // Fetch Stats
    fetch('/api/stats', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => { if (data.success) setStats(data.stats); });

    // Fetch Orders
    fetch('/api/orders', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => { if (data.success) setOrders(data.data); });

    // Fetch Inquiries
    fetch('/api/contact', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => { if (data.success) setInquiries(data.data); });
  };

  // Update order status
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (data.success) {
        fetchDashboardData();
      }
    } catch (err) {
      alert('Failed to update status.');
    }
  };

  // Delete product
  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product line?')) return;
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        refreshProducts && refreshProducts();
        fetchDashboardData();
      }
    } catch (err) {
      alert('Failed to delete product.');
    }
  };

  // Open Edit Product Modal
  const handleOpenEditProduct = (prod) => {
    setEditingProduct(prod);
    setProductForm({
      name: prod.name,
      category: prod.category,
      description: prod.description,
      usage_instructions: prod.usage_instructions || '',
      safety_info: prod.safety_info || '',
      image_url: prod.image_url || '',
      is_featured: Boolean(prod.is_featured),
      variants: prod.variants && prod.variants.length ? prod.variants.map(v => ({ size: v.size, price: v.price, stock: v.stock || 100 })) : [{ size: '500 ML', price: 250, stock: 100 }]
    });
    setShowProductModal(true);
  };

  // Open Create Product Modal
  const handleOpenCreateProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      category: 'Toilet & Washroom',
      description: '',
      usage_instructions: '',
      safety_info: '',
      image_url: '/images/products/default.png',
      is_featured: false,
      variants: [
        { size: '250 ML', price: 150, stock: 100 },
        { size: '500 ML', price: 250, stock: 100 }
      ]
    });
    setShowProductModal(true);
  };

  // Save Product (Create or Edit)
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      const url = editingProduct ? `/api/products/${editingProduct.id}` : '/api/products';
      const method = editingProduct ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(productForm)
      });

      const data = await res.json();
      if (data.success) {
        setShowProductModal(false);
        refreshProducts && refreshProducts();
        fetchDashboardData();
      } else {
        alert(data.message || 'Error saving product.');
      }
    } catch (err) {
      alert('Error connecting to backend server.');
    }
  };

  // Variant Helpers inside form
  const handleAddVariantRow = () => {
    setProductForm({
      ...productForm,
      variants: [...productForm.variants, { size: '1 Liter', price: 350, stock: 100 }]
    });
  };

  const handleRemoveVariantRow = (index) => {
    const updated = [...productForm.variants];
    updated.splice(index, 1);
    setProductForm({ ...productForm, variants: updated });
  };

  const handleVariantChange = (index, field, value) => {
    const updated = [...productForm.variants];
    updated[index][field] = value;
    setProductForm({ ...productForm, variants: updated });
  };

  // IF NOT AUTHENTICATED: Show Admin Login Screen
  if (!token || !adminUser) {
    return (
      <div className="min-h-screen bg-[#0B192C] flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 md:p-10 max-w-md w-full border border-slate-200 shadow-2xl space-y-6">
          <div className="text-center">
            <div className="w-14 h-14 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-red-200">
              <Lock size={28} />
            </div>
            <h2 className="text-2xl font-black text-[#0B192C]">SAB Admin Portal</h2>
            <p className="text-xs text-slate-500 font-semibold mt-1">Siddiqui &amp; Brothers Chemicals Management</p>
          </div>

          {loginError && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2 font-semibold">
              <AlertCircle size={16} className="text-red-600 shrink-0" />
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#0B192C] mb-1">Admin Email</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B192C] mb-1">Password</label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-red-600/30 transition text-sm flex items-center justify-center gap-2"
            >
              {loginLoading ? 'Authenticating...' : <>Login to Admin Portal <ShieldCheck size={18} /></>}
            </button>
          </form>

          <div className="p-3 bg-slate-50 rounded-xl text-[11px] text-slate-500 border border-slate-200 space-y-1">
            <p className="font-bold text-slate-700">Default Admin Credentials:</p>
            <p>Email: <code className="bg-slate-200 px-1 py-0.5 rounded text-slate-900">admin@sabchemicals.com</code></p>
            <p>Password: <code className="bg-slate-200 px-1 py-0.5 rounded text-slate-900">adminpassword123</code></p>
          </div>
        </div>
      </div>
    );
  }

  const filteredOrders = orders.filter(o => orderStatusFilter === 'All' || o.status === orderStatusFilter);

  // AUTHENTICATED ADMIN DASHBOARD VIEW
  return (
    <div className="min-h-screen bg-slate-100 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top Admin Bar */}
        <div className="bg-[#0B192C] text-white rounded-3xl p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 border-b-4 border-red-600 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-red-600 text-white rounded-2xl flex items-center justify-center font-extrabold text-lg">
              SAB
            </div>
            <div>
              <h1 className="text-xl font-extrabold">SAB CHEMICALS — Admin Control Center</h1>
              <p className="text-xs text-slate-400">Authenticated as {adminUser.name} ({adminUser.email})</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchDashboardData}
              className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition flex items-center gap-1.5"
            >
              <RefreshCw size={14} /> Refresh Data
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition flex items-center gap-1.5 shadow-sm"
            >
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>

        {/* Dashboard Analytics Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Total Revenue</span>
            <span className="text-2xl font-black text-[#0B192C]">
              Rs. {Number(stats?.totalRevenue || 0).toLocaleString()}
            </span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Total Orders</span>
            <span className="text-2xl font-black text-blue-700">
              {stats?.totalOrders || 0}
            </span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Pending Orders</span>
            <span className="text-2xl font-black text-amber-600">
              {stats?.pendingOrders || 0}
            </span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Active Products</span>
            <span className="text-2xl font-black text-emerald-700">
              {products.length}
            </span>
          </div>
        </div>

        {/* Admin Navigation Tabs */}
        <div className="flex border-b border-slate-300 mb-6 gap-2 overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview & Recent Orders', icon: ShoppingBag },
            { id: 'products', label: 'Manage Products & Variants', icon: Package },
            { id: 'orders', label: `Manage All Orders (${orders.length})`, icon: ShoppingBag },
            { id: 'inquiries', label: `Contact Inquiries (${inquiries.length})`, icon: MessageSquare }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 font-bold text-sm border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-red-600 text-red-600 bg-white rounded-t-xl shadow-sm'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon size={16} /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-extrabold text-[#0B192C] mb-4 border-l-4 border-red-600 pl-3">
                Recent Customer Orders
              </h3>
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Ref Number</th>
                      <th>Customer Name</th>
                      <th>Phone</th>
                      <th>Total Rs.</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 5).map(ord => (
                      <tr key={ord.id}>
                        <td className="font-extrabold text-slate-900 text-xs">{ord.order_number}</td>
                        <td className="font-bold text-xs">{ord.customer_name}</td>
                        <td className="text-xs">{ord.customer_phone}</td>
                        <td className="font-black text-xs text-red-600">Rs. {Number(ord.total_amount).toLocaleString()}</td>
                        <td>
                          <span className={`badge ${
                            ord.status === 'Completed' ? 'badge-success' :
                            ord.status === 'Pending' ? 'badge-warning' : 'badge-navy'
                          }`}>
                            {ord.status}
                          </span>
                        </td>
                        <td className="text-xs text-slate-500">{new Date(ord.created_at).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCTS MANAGEMENT */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div>
                <h3 className="text-lg font-extrabold text-[#0B192C]">Product Catalog &amp; Size Variants</h3>
                <p className="text-xs text-slate-500">Create, edit, or remove chemical cleaning products and prices.</p>
              </div>
              <button
                onClick={handleOpenCreateProduct}
                className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition flex items-center gap-1.5"
              >
                <Plus size={16} /> Add New Product
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(prod => (
                <div key={prod.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <span className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-100 uppercase">
                        {prod.category}
                      </span>
                      <h4 className="font-extrabold text-slate-900 text-base mt-1">{prod.name}</h4>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenEditProduct(prod)}
                        className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg"
                        title="Edit Product"
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(prod.id)}
                        className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg"
                        title="Delete Product"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2">{prod.description}</p>

                  <div className="border-t border-slate-100 pt-2 space-y-1">
                    <span className="text-[11px] font-bold text-slate-400 uppercase">Configured Variants:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {(prod.variants || []).map(v => (
                        <span key={v.id || v.size} className="text-xs bg-slate-100 text-slate-800 px-2 py-1 rounded font-semibold border border-slate-200">
                          {v.size}: <strong className="text-red-600">Rs. {v.price}</strong>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ORDERS MANAGEMENT */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4">
              <h3 className="text-lg font-extrabold text-[#0B192C]">Customer Orders Manager</h3>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500">Filter Status:</span>
                {['All', 'Pending', 'Processing', 'Completed', 'Cancelled'].map(st => (
                  <button
                    key={st}
                    onClick={() => setOrderStatusFilter(st)}
                    className={`text-xs px-3 py-1.5 rounded-lg font-bold transition ${
                      orderStatusFilter === st ? 'bg-[#0B192C] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Ref Number</th>
                      <th>Customer Details</th>
                      <th>Address</th>
                      <th>Ordered Items</th>
                      <th>Total Rs.</th>
                      <th>Status Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map(ord => (
                      <tr key={ord.id}>
                        <td className="font-extrabold text-xs text-slate-900">{ord.order_number}</td>
                        <td className="text-xs">
                          <strong className="block text-slate-900">{ord.customer_name}</strong>
                          <span className="text-slate-500">{ord.customer_phone}</span>
                        </td>
                        <td className="text-xs text-slate-600 max-w-xs">{ord.delivery_address}</td>
                        <td className="text-xs">
                          <ul className="space-y-0.5">
                            {(ord.items || []).map((it, idx) => (
                              <li key={idx} className="font-semibold text-slate-800">
                                • {it.product_name} ({it.size}) × {it.quantity}
                              </li>
                            ))}
                          </ul>
                        </td>
                        <td className="font-black text-xs text-red-600">Rs. {Number(ord.total_amount).toLocaleString()}</td>
                        <td>
                          <select
                            value={ord.status}
                            onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value)}
                            className="text-xs px-2.5 py-1 rounded border border-slate-300 font-bold bg-white focus:outline-none"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Processing">Processing</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: CONTACT INQUIRIES */}
        {activeTab === 'inquiries' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-extrabold text-[#0B192C] mb-4 border-l-4 border-red-600 pl-3">
                Customer Contact Form Submissions
              </h3>
              <div className="space-y-4">
                {inquiries.map(inq => (
                  <div key={inq.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-slate-900 text-sm">{inq.subject}</h4>
                      <span className="text-xs text-slate-400">{new Date(inq.created_at).toLocaleString()}</span>
                    </div>
                    <p className="text-xs text-slate-700 bg-white p-3 rounded-xl border border-slate-200">{inq.message}</p>
                    <div className="text-xs text-slate-500 font-medium">
                      From: <strong>{inq.name}</strong> ({inq.email} | {inq.phone || 'No phone'})
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CREATE / EDIT PRODUCT MODAL */}
        {showProductModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-2xl border border-slate-200 my-8">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                <h3 className="text-xl font-extrabold text-[#0B192C]">
                  {editingProduct ? 'Edit Product Line' : 'Add New Chemical Product'}
                </h3>
                <button onClick={() => setShowProductModal(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-800">
                  <XCircle size={22} />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0B192C] mb-1">Product Name *</label>
                    <input
                      type="text"
                      required
                      value={productForm.name}
                      onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                      placeholder="e.g. Disinfectant Cleaner"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0B192C] mb-1">Category *</label>
                    <select
                      value={productForm.category}
                      onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold"
                    >
                      <option value="Toilet & Washroom">Toilet &amp; Washroom</option>
                      <option value="Surface & Floor">Surface &amp; Floor</option>
                      <option value="Disinfectants">Disinfectants</option>
                      <option value="Kitchen Cleaning">Kitchen Cleaning</option>
                      <option value="Personal Hygiene">Personal Hygiene</option>
                      <option value="Specialty Cleaning">Specialty Cleaning</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0B192C] mb-1">Description *</label>
                  <textarea
                    rows="2"
                    required
                    value={productForm.description}
                    onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                    placeholder="Product summary and features..."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                  ></textarea>
                </div>

                {/* Size & Pricing Variants Section */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="block text-xs font-extrabold text-[#0B192C] uppercase">
                      Size &amp; Price Variants
                    </label>
                    <button
                      type="button"
                      onClick={handleAddVariantRow}
                      className="text-xs bg-red-600 text-white font-bold px-2.5 py-1 rounded-lg hover:bg-red-700 transition"
                    >
                      + Add Size Variant
                    </button>
                  </div>

                  {productForm.variants.map((v, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
                      <input
                        type="text"
                        placeholder="Size (e.g. 500 ML)"
                        value={v.size}
                        onChange={(e) => handleVariantChange(idx, 'size', e.target.value)}
                        className="w-1/3 px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-bold"
                      />
                      <span className="text-xs font-bold text-slate-400">Rs.</span>
                      <input
                        type="number"
                        placeholder="Price"
                        value={v.price}
                        onChange={(e) => handleVariantChange(idx, 'price', Number(e.target.value))}
                        className="w-1/3 px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-bold"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveVariantRow(idx)}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowProductModal(false)}
                    className="px-5 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-xs font-bold bg-red-600 hover:bg-red-700 text-white rounded-xl shadow-md"
                  >
                    Save Product
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
