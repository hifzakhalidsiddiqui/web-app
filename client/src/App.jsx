import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import CartDrawer from './components/CartDrawer';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import OrderRequest from './pages/OrderRequest';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch product catalog from backend API
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/products');
      const data = await res.json();
      if (data.success && data.data) {
        setProducts(data.data);
      }
    } catch (err) {
      console.warn('Backend API connection warning. Falling back to built-in product seed.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Navigation helper
  const handleNavigate = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // View Product Details
  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setActivePage('product-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add Item to Order Cart & auto-open cart drawer
  const handleAddToCart = (product, variant, quantity = 1) => {
    const existingIndex = cart.findIndex(
      item => item.product_id === product.id && item.size === variant.size
    );

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += quantity;
      setCart(updated);
    } else {
      setCart([
        ...cart,
        {
          product_id: product.id,
          product_name: product.name,
          variant_id: variant.id || null,
          size: variant.size,
          price: variant.price,
          quantity
        }
      ]);
    }
    setIsCartOpen(true);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900 selection:bg-red-600 selection:text-white">
      {/* E-Commerce Sticky Navbar Header */}
      <Navbar
        activePage={activePage}
        setActivePage={handleNavigate}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onSearch={(query) => setSearchQuery(query)}
      />

      {/* Slide-over Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        setCart={setCart}
        setActivePage={handleNavigate}
      />

      {/* Main E-Commerce Page Content Body */}
      <main className="flex-grow">
        {activePage === 'home' && (
          <Home
            products={products}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            setActivePage={handleNavigate}
            onOpenCart={() => setIsCartOpen(true)}
          />
        )}

        {activePage === 'products' && (
          <Products
            products={products}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            initialSearchQuery={searchQuery}
          />
        )}

        {activePage === 'product-details' && (
          <ProductDetails
            product={selectedProduct || products[0]}
            onBack={() => handleNavigate('products')}
            onAddToCart={handleAddToCart}
            setActivePage={handleNavigate}
          />
        )}

        {activePage === 'about' && (
          <AboutUs setActivePage={handleNavigate} />
        )}

        {activePage === 'contact' && (
          <Contact />
        )}

        {activePage === 'order' && (
          <OrderRequest
            cart={cart}
            setCart={setCart}
            products={products}
            setActivePage={handleNavigate}
          />
        )}

        {activePage === 'admin' && (
          <AdminDashboard
            products={products}
            refreshProducts={fetchProducts}
          />
        )}
      </main>

      {/* Floating Action Button for Instant WhatsApp Order */}
      <WhatsAppFloat />

      {/* Footer */}
      <Footer setActivePage={handleNavigate} />
    </div>
  );
}
