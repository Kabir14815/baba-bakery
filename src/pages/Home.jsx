import React, { useState, useEffect, useContext } from 'react';
import { CheckCircle } from 'lucide-react';
import { ShopContext } from '../context/ShopContext';

// Components
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CategoryFilter from '../components/CategoryFilter';
import ProductGrid from '../components/ProductGrid';
import CartSidebar from '../components/CartSidebar';
import Footer from '../components/Footer';

const Home = () => {
  const { products, placeOrder } = useContext(ShopContext);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [orderSuccess, setOrderSuccess] = useState(false);

  // Prevent body scroll when cart is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isCartOpen]);

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'icecream', name: 'Ice Creams' },
    { id: 'sweets', name: 'Sweets' },
    { id: 'milk', name: 'Dairy' },
    { id: 'bakery', name: 'Bakery' },
  ];

  const addToCart = (product) => {
    if (product.stock <= 0) {
      alert("Sorry, this item is out of stock!");
      return;
    }
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        if (existingItem.quantity >= product.stock) {
          alert(`Only ${product.stock} items available in stock!`);
          return prevCart;
        }
        return prevCart.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, change) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.id === productId) {
          const product = products.find(p => p.id === productId);
          const newQuantity = item.quantity + change;
          
          if (newQuantity > product.stock) {
             alert(`Only ${product.stock} items available in stock!`);
             return item;
          }

          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      });
    });
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    const success = placeOrder(cart, cartTotal);
    if (success) {
      setCart([]);
      setIsCartOpen(false);
      setOrderSuccess(true);
      setTimeout(() => setOrderSuccess(false), 3000);
    }
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white font-sans text-black selection:bg-blue-100">
      {/* Success Modal */}
      {orderSuccess && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center pointer-events-none">
          <div className="bg-green-500 text-white px-8 py-4 rounded-full shadow-2xl flex items-center space-x-3 animate-bounce">
            <CheckCircle className="w-6 h-6" />
            <span className="font-bold text-lg">Order Placed Successfully!</span>
          </div>
        </div>
      )}

      <Navbar 
        cartItemCount={cartItemCount} 
        setIsCartOpen={setIsCartOpen} 
        menuOpen={menuOpen} 
        setMenuOpen={setMenuOpen} 
      />

      <Hero />

      <CategoryFilter 
        categories={categories} 
        selectedCategory={selectedCategory} 
        setSelectedCategory={setSelectedCategory} 
      />

      <ProductGrid 
        products={filteredProducts} 
        addToCart={addToCart} 
      />

      <CartSidebar 
        isOpen={isCartOpen} 
        setIsOpen={setIsCartOpen} 
        cart={cart} 
        removeFromCart={removeFromCart} 
        updateQuantity={updateQuantity} 
        cartTotal={cartTotal} 
        handleCheckout={handleCheckout} 
      />

      <Footer />
    </div>
  );
};

export default Home;
