import React, { useMemo, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { CategoryId } from '../types';
import { ProductCard } from './ProductCard';

interface ProductCatalogProps {
  activeCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  activeConcern: string | null;
  onClearConcern: () => void;
}

const TABS: { id: CategoryId; label: string }[] = [
  { id: 'bestsellers', label: 'Bestsellers' },
  { id: 'all', label: 'Shop All' },
  { id: 'period-care', label: 'Period Care' },
  { id: 'hair-removal', label: 'Hair Removal' },
  { id: 'intimate-care', label: 'Intimate Care' },
  { id: 'combos', label: 'Curated Kits' },
];

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  activeCategory,
  onSelectCategory,
  activeConcern,
  onClearConcern,
}) => {
  const [sortBy, setSortBy] = useState<SortKey>('featured');

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (activeConcern) {
      list = list.filter((p) => p.concerns.includes(activeConcern));
    } else if (activeCategory === 'bestsellers') {
      list = list.filter((p) => p.isBestseller);
    } else if (activeCategory !== 'all') {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.variants[0].price - b.variants[0].price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.variants[0].price - a.variants[0].price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    }

    return list;
  }, [activeCategory, activeConcern, sortBy]);

  return (
    <section id="catalog" className="py-16 sm:py-20 bg-[#FBF7F2] border-y border-[#EFE3DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Centered / Balanced Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A83B48]">
              Most Loved Across India
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2B1B1E] mt-1">
              {activeConcern
                ? 'Curated For Your Concern'
                : TABS.find((t) => t.id === activeCategory)?.label ?? 'Bestsellers'}
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            {activeConcern && (
              <button
                onClick={onClearConcern}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F8E5DF] text-[#A83B48] text-xs font-bold hover:bg-[#F2D5CC] transition-colors"
              >
                Concern filter active
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E9DCD2] text-xs font-semibold text-[#5A474B]">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#A83B48]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                aria-label="Sort products"
                className="bg-transparent focus:outline-none cursor-pointer font-semibold text-[#2B1B1E]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="rating">Top Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Sleek Horizontal Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-5 mb-6 border-b border-[#EFE2D8]">
          {TABS.map((tab) => {
            const active = !activeConcern && activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  onClearConcern();
                  onSelectCategory(tab.id);
                }}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-[13px] font-bold whitespace-nowrap transition-all ${
                  active
                    ? 'bg-[#2B1B1E] text-white'
                    : 'bg-white text-[#645054] border border-[#EAE0D7] hover:border-[#A83B48] hover:text-[#A83B48]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Generously Spaced 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
