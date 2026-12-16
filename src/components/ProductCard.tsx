import React, { useState } from 'react';
import { Heart, Star, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
}

const BADGE_STYLES: Record<NonNullable<Product['badgeTone']>, string> = {
  rose: 'bg-[#A83B48] text-white',
  peach: 'bg-[#F8EAE3] text-[#A83B48]',
  sage: 'bg-[#E7F2EC] text-[#35634D]',
  plum: 'bg-[#2B1B1E] text-white',
};

const CATEGORY_LABELS: Record<Product['category'], string> = {
  'period-care': 'Period Care',
  'hair-removal': 'Hair Removal',
  'intimate-care': 'Intimate Care',
  combos: 'Curated Kit',
};

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { cart, wishlist, addToCart, updateQuantity, toggleWishlist, setQuickViewProduct } =
    useStore();

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const variant = product.variants[selectedVariantIdx];
  const cartKey = `${product.id}::${variant.id}`;
  const cartEntry = cart.find((item) => item.key === cartKey);
  const isWishlisted = wishlist.includes(product.id);
  const discountPercent = Math.round(((variant.mrp - variant.price) / variant.mrp) * 100);

  const handleAdd = () => {
    addToCart({
      key: cartKey,
      productId: product.id,
      variantId: variant.id,
      name: product.name,
      variantLabel: variant.label,
      price: variant.price,
      mrp: variant.mrp,
      image: product.image,
    });
  };

  return (
    <article className="group bg-white rounded-[24px] border border-[#EFE3DA] hover:border-[#DEC5B8] hover:shadow-soft transition-all duration-300 flex flex-col overflow-hidden">
      {/* Clean Taller 4:5 Studio Image Frame */}
      <div className="relative aspect-[4/5] bg-[#F2E6DD] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          onClick={() => setQuickViewProduct(product)}
          className="w-full h-full object-cover cursor-pointer group-hover:scale-105 transition-transform duration-500"
        />

        {product.badge && (
          <span
            className={`absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
              BADGE_STYLES[product.badgeTone ?? 'rose']
            }`}
          >
            {product.badge}
          </span>
        )}

        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
          className={`absolute top-3.5 right-3.5 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition-all ${
            isWishlisted
              ? 'bg-[#A83B48] text-white'
              : 'bg-white/85 text-[#2B1B1E] hover:bg-white hover:text-[#A83B48]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        <button
          onClick={() => setQuickViewProduct(product)}
          className="hidden sm:block absolute bottom-3.5 left-1/2 -translate-x-1/2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200 px-4 py-1.5 rounded-full bg-[#FFFEFC]/95 text-[#2B1B1E] text-xs font-bold shadow-md hover:bg-[#2B1B1E] hover:text-white whitespace-nowrap"
        >
          Quick View
        </button>
      </div>

      {/* Airy, Structured Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          {/* Micro Category + Rating Row */}
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold uppercase tracking-[0.12em] text-[#9A7E82]">
              {CATEGORY_LABELS[product.category]}
            </span>
            <span className="inline-flex items-center gap-1 font-bold text-[#2B1B1E]">
              <Star className="w-3 h-3 fill-[#C58A3A] text-[#C58A3A]" />
              {product.rating.toFixed(1)}
              <span className="font-normal text-[#8E7A7E]">
                ({product.reviewCount.toLocaleString()})
              </span>
            </span>
          </div>

          {/* Title & Clean 1-Line Subtitle */}
          <h3
            onClick={() => setQuickViewProduct(product)}
            className="mt-2 font-serif font-bold text-[19px] text-[#2B1B1E] leading-snug cursor-pointer hover:text-[#A83B48] transition-colors line-clamp-2"
          >
            {product.name}
          </h3>
          <p className="mt-1 text-xs text-[#725F63] line-clamp-1">{product.subtitle}</p>

          {/* Compact Variant Switcher */}
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {product.variants.slice(0, 2).map((v, idx) => (
              <button
                key={v.id}
                onClick={() => setSelectedVariantIdx(idx)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all ${
                  idx === selectedVariantIdx
                    ? 'bg-[#FBF4EE] text-[#2B1B1E] border-[#2B1B1E]'
                    : 'bg-white text-[#766266] border-[#EAE0D8] hover:border-[#A83B48]'
                }`}
              >
                {v.label}
              </button>
            ))}
            {product.variants.length > 2 && (
              <button
                onClick={() => setQuickViewProduct(product)}
                className="px-2 py-1 rounded-full text-[11px] font-semibold text-[#A83B48] hover:underline"
              >
                +{product.variants.length - 2} more
              </button>
            )}
          </div>
        </div>

        {/* Unified Price & Action Footer */}
        <div className="pt-3.5 border-t border-[#F4EAE3] space-y-3">
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-extrabold text-[#2B1B1E]">₹{variant.price}</span>
              <span className="text-xs text-[#9E8C90] line-through">₹{variant.mrp}</span>
            </div>
            {discountPercent > 0 && (
              <span className="text-[11px] font-bold text-[#A83B48]">{discountPercent}% OFF</span>
            )}
          </div>

          {cartEntry ? (
            <div className="w-full h-11 rounded-full bg-[#FBF4EE] border border-[#E6CFC2] flex items-center justify-between px-2">
              <button
                onClick={() => updateQuantity(cartKey, -1)}
                aria-label="Decrease quantity"
                className="w-8 h-8 rounded-full bg-white text-[#2B1B1E] hover:bg-[#2B1B1E] hover:text-white flex items-center justify-center transition-colors"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-bold text-[#2B1B1E]">{cartEntry.quantity} in Bag</span>
              <button
                onClick={() => updateQuantity(cartKey, 1)}
                aria-label="Increase quantity"
                className="w-8 h-8 rounded-full bg-[#2B1B1E] text-white hover:bg-[#A83B48] flex items-center justify-center transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAdd}
              className="w-full h-11 rounded-full bg-[#2B1B1E] hover:bg-[#A83B48] text-white text-xs font-bold tracking-wide flex items-center justify-center gap-2 transition-colors active:scale-[0.98]"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Add to Bag
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
