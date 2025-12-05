import React from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = ({ cartItemCount, setIsCartOpen, menuOpen, setMenuOpen }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div className="text-2xl font-black tracking-tighter uppercase">
          Jas<span className="text-blue-600">&</span>Mey
        </div>

        <nav className="hidden md:flex space-x-8">
          <Link to="/" className="text-sm font-bold uppercase tracking-wider hover:text-blue-600 transition">Shop</Link>
          <Link to="/our-story" className="text-sm font-bold uppercase tracking-wider hover:text-blue-600 transition">Our Story</Link>
          <Link to="/sustainability" className="text-sm font-bold uppercase tracking-wider hover:text-blue-600 transition">Sustainability</Link>
          <Link to="/contact" className="text-sm font-bold uppercase tracking-wider hover:text-blue-600 transition">Contact</Link>
          <Link to="/admin" className="text-sm font-bold uppercase tracking-wider text-gray-400 hover:text-black transition">
            Admin
          </Link>
        </nav>

        <div className="flex items-center space-x-6">
          <button onClick={() => setIsCartOpen(true)} className="relative group">
            <ShoppingCart className="w-6 h-6 group-hover:text-blue-600 transition" />
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartItemCount}
              </span>
            )}
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
