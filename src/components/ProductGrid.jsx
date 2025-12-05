import React from 'react';
import { Plus } from 'lucide-react';

const ProductGrid = ({ products, addToCart }) => {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map(product => (
            <div key={product.id} className="group bg-white rounded-3xl p-6 hover:shadow-2xl transition duration-500 relative overflow-hidden">
              <div className="absolute top-6 right-6 bg-black text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                {product.calories}
              </div>
              {product.stock < 5 && product.stock > 0 && (
                 <div className="absolute top-6 left-6 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                  Only {product.stock} left
                </div>
              )}
              {product.stock === 0 && (
                 <div className="absolute top-6 left-6 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                  Out of Stock
                </div>
              )}
              <div className="h-64 flex items-center justify-center mb-6 relative">
                <div className="absolute inset-0 bg-gray-100 rounded-2xl transform rotate-3 group-hover:rotate-0 transition duration-500"></div>
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className={`relative z-10 w-48 h-48 object-contain transform group-hover:scale-110 transition duration-500 drop-shadow-lg ${product.stock === 0 ? 'grayscale opacity-50' : ''}`}
                />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black">₹{product.price}</span>
                  <button 
                    onClick={() => addToCart(product)}
                    disabled={product.stock === 0}
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition ${product.stock === 0 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-gray-100 hover:bg-black hover:text-white'}`}
                  >
                    <Plus className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
