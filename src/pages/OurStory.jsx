import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const OurStory = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-black selection:bg-blue-100">
      <Navbar cartItemCount={0} setIsCartOpen={() => {}} menuOpen={false} setMenuOpen={() => {}} />
      
      <div className="pt-32 pb-20 px-6 container mx-auto">
        <h1 className="text-5xl font-black mb-8 tracking-tighter">OUR STORY</h1>
        <div className="max-w-3xl text-lg text-gray-600 space-y-6">
          <p>
            Jas & Mey started with a simple vision: to create desserts that are as wholesome as they are delicious. 
            Born from a family tradition of dairy farming, we realized that the modern world had lost touch with the 
            purity of real ingredients.
          </p>
          <p>
            We believe that indulgence shouldn't come with a side of guilt. That's why every scoop of our ice cream 
            and every piece of our sweet is crafted from 100% natural ingredients, sourced directly from our own 
            sustainable farms.
          </p>
          <p>
            From our happy cows to your happy taste buds, we ensure quality at every step. No artificial flavors, 
            no preservatives, just pure, unadulterated joy.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default OurStory;
