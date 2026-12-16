import React from 'react';
import { CATEGORIES } from '../data/products';
import { CategoryId } from '../types';

interface CategoryStripProps {
  onSelectCategory: (cat: CategoryId) => void;
}

export const CategoryStrip: React.FC<CategoryStripProps> = ({ onSelectCategory }) => {
  const handlePick = (cat: CategoryId) => {
    onSelectCategory(cat);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 sm:py-20 bg-[#FFFEFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A83B48]">
            Thoughtful Everyday Care
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2B1B1E] mt-1.5">
            Shop by Category
          </h2>
          <div className="mt-3 flex items-center justify-center gap-2">
            <span className="w-10 h-px bg-[#DFC8BA]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#C58A3A]" />
            <span className="w-10 h-px bg-[#DFC8BA]" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 sm:gap-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.title}
              onClick={() => handlePick(cat.id)}
              className="group text-center flex flex-col items-center focus:outline-none"
            >
              {/* Subtle Modern Indian Jharokha Arch Frame */}
              <div
                className={`w-full aspect-[4/5] indian-arch ${cat.tint} p-2 overflow-hidden border border-[#EDE0D7] group-hover:border-[#C88A7C] group-hover:shadow-soft transition-all duration-300`}
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover indian-arch group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="mt-3.5 font-serif font-bold text-lg text-[#2B1B1E] group-hover:text-[#A83B48] transition-colors">
                {cat.title}
              </h3>
              <span className="text-[11px] font-medium text-[#7A666A] mt-0.5">{cat.tagline}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
