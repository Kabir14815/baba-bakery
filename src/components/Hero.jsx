import React from 'react';
import icecreamChocolate from '../assets/icecream-chocolate.png';

const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h1 className="text-6xl md:text-8xl font-black leading-none mb-8 tracking-tighter">
              GUILT<br/>
              FREE<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">INDULGENCE</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-md font-medium">
              Premium handcrafted ice creams and traditional sweets. Zero compromise on taste.
            </p>
            <button className="bg-black text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-blue-600 transition transform hover:-translate-y-1 shadow-xl">
              Shop Now
            </button>
          </div>
          <div className="order-1 md:order-2 relative">
            <div className="absolute inset-0 bg-blue-100 rounded-full filter blur-3xl opacity-50 transform scale-75"></div>
            <img 
              src={icecreamChocolate} 
              alt="Hero Ice Cream" 
              className="relative z-10 w-full max-w-lg mx-auto transform hover:scale-105 transition duration-700 drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
