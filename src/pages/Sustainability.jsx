import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Sustainability = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-black selection:bg-blue-100">
      <Navbar cartItemCount={0} setIsCartOpen={() => {}} menuOpen={false} setMenuOpen={() => {}} />
      
      <div className="pt-32 pb-20 px-6 container mx-auto">
        <h1 className="text-5xl font-black mb-8 tracking-tighter">SUSTAINABILITY</h1>
        <div className="max-w-3xl text-lg text-gray-600 space-y-6">
          <p>
            At Jas & Mey, sustainability isn't just a buzzword; it's the core of our business. We are committed to 
            practices that protect our planet and support our community.
          </p>
          <h2 className="text-2xl font-bold text-black mt-8">Eco-Friendly Packaging</h2>
          <p>
            We have eliminated single-use plastics from our packaging. Our tubs are biodegradable, and our spoons 
            are made from recycled materials.
          </p>
          <h2 className="text-2xl font-bold text-black mt-8">Ethical Sourcing</h2>
          <p>
            We source our milk from our own free-range cows who are treated with love and respect. Our other ingredients 
            come from local farmers who share our commitment to organic and sustainable farming practices.
          </p>
          <h2 className="text-2xl font-bold text-black mt-8">Zero Waste</h2>
          <p>
            We strive for a zero-waste production process. Any organic waste is composted and returned to the earth 
            to nourish our soil.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Sustainability;
