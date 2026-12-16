import React, { useMemo, useState } from 'react';
import { Search, X, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';

const TRENDING_TERMS = ['Cotton Pads', 'Period Panties', 'Chamomile', 'Razor', 'Liners', 'Combo'];

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, setQuickViewProduct, addToCart } = useStore();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    );
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
      <div
        className="fixed inset-0 bg-[#2B1B1E]/45 backdrop-blur-xs"
        onClick={() => setIsSearchOpen(false)}
      />

      <div className="relative bg-[#FFFEFC] rounded-[28px] w-full max-w-2xl shadow-2xl border border-[#EDE0D6] overflow-hidden animate-fadeIn">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#EFE3DA]">
          <Search className="w-5 h-5 text-[#A83B48]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cotton pads, period panties, chamomile wash, body razor..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#2B1B1E] placeholder:text-[#9A8589] focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs font-bold text-[#8E7B7F] hover:text-[#2B1B1E]"
            >
              Clear
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
            className="p-1.5 rounded-full hover:bg-[#F9EFE9]"
          >
            <X className="w-5 h-5 text-[#2B1B1E]" />
          </button>
        </div>

        <div className="px-5 py-3 bg-[#FBF7F2] border-b border-[#EFE3DA] flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#9A8488]">
            Popular:
          </span>
          {TRENDING_TERMS.map((term) => (
            <button
              key={term}
              onClick={() => setQuery(term)}
              className="px-3 py-1 rounded-full bg-white border border-[#E9DCD2] text-xs font-semibold text-[#5A474B] hover:border-[#A83B48] hover:text-[#A83B48] transition-colors"
            >
              {term}
            </button>
          ))}
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-4 divide-y divide-[#F3E8E0]">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#786569]">
              No products matched “{query}”. Try searching for cotton pads or chamomile!
            </div>
          ) : (
            results.map((prod) => (
              <div
                key={prod.id}
                className="py-3 flex items-center justify-between gap-4 hover:bg-[#FBF7F2] px-2.5 rounded-2xl transition-colors"
              >
                <button
                  onClick={() => {
                    setIsSearchOpen(false);
                    setQuickViewProduct(prod);
                  }}
                  className="flex items-center gap-3.5 text-left flex-1 min-w-0"
                >
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-14 h-14 rounded-xl object-cover bg-[#F2E6DD] shrink-0"
                  />
                  <div className="min-w-0">
                    <h4 className="font-serif font-bold text-base text-[#2B1B1E] truncate">
                      {prod.name}
                    </h4>
                    <p className="text-xs text-[#786569] truncate">{prod.subtitle}</p>
                    <div className="text-xs font-extrabold text-[#A83B48] mt-0.5">
                      ₹{prod.variants[0].price}{' '}
                      <span className="text-[#9E8C90] font-normal line-through">
                        ₹{prod.variants[0].mrp}
                      </span>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => {
                    addToCart({
                      key: `${prod.id}::${prod.variants[0].id}`,
                      productId: prod.id,
                      variantId: prod.variants[0].id,
                      name: prod.name,
                      variantLabel: prod.variants[0].label,
                      price: prod.variants[0].price,
                      mrp: prod.variants[0].mrp,
                      image: prod.image,
                    });
                    setIsSearchOpen(false);
                  }}
                  className="px-3.5 py-2 rounded-full bg-[#2B1B1E] hover:bg-[#A83B48] text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Add
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
