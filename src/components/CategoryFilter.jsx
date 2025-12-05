import React from 'react';

const CategoryFilter = ({ categories, selectedCategory, setSelectedCategory }) => {
  return (
    <section className="py-12 border-y border-gray-100 sticky top-20 z-30 bg-white/95 backdrop-blur">
      <div className="container mx-auto px-6 overflow-x-auto">
        <div className="flex space-x-4 md:justify-center min-w-max">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition border-2 ${
                selectedCategory === cat.id 
                  ? 'bg-black text-white border-black' 
                  : 'bg-transparent text-gray-500 border-gray-200 hover:border-black hover:text-black'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryFilter;
