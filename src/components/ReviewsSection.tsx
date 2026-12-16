import React from 'react';
import { Star, BadgeCheck } from 'lucide-react';
import { PRESS_LOGOS, PRODUCTS, REVIEWS } from '../data/products';
import { useStore } from '../context/StoreContext';

export const ReviewsSection: React.FC = () => {
  const { setQuickViewProduct } = useStore();

  const openReviewedProduct = (productId: string) => {
    const match = PRODUCTS.find((p) => p.id === productId);
    if (match) setQuickViewProduct(match);
  };

  return (
    <section className="py-16 sm:py-24 bg-[#FBF7F2] border-t border-[#EFE3DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A83B48]">
              Voices Across India
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2B1B1E] mt-1">
              Loved by Our Community Across India
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white border border-[#EDE0D7] shadow-xs w-fit">
            <div className="flex items-center gap-0.5 text-[#C58A3A]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <div className="text-xs sm:text-sm">
              <strong className="font-extrabold text-[#2B1B1E]">4.9 / 5</strong>{' '}
              <span className="text-[#786569]">from 18,400+ verified reviews</span>
            </div>
          </div>
        </div>

        {/* Clean Airy 3-Column Editorial Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
          {REVIEWS.map((rev) => (
            <article
              key={rev.id}
              className="bg-white rounded-[26px] p-7 border border-[#EFE2D8] hover:shadow-card transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-[#C58A3A]">
                    {[...Array(rev.rating)].map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold px-3 py-0.5 rounded-full bg-[#FBF4EE] text-[#A83B48]">
                    {rev.concernTag}
                  </span>
                </div>

                <h3 className="mt-4 font-serif font-bold text-xl text-[#2B1B1E] leading-snug">
                  “{rev.title}”
                </h3>
                <p className="mt-2.5 text-xs sm:text-[13.5px] text-[#645054] leading-relaxed">
                  {rev.body}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F4EAE2]">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-[#2B1B1E]">
                    <span>{rev.author}</span>
                    {rev.verified && <BadgeCheck className="w-3.5 h-3.5 text-[#486F5B]" />}
                  </div>
                  <span className="text-[#8E7B7F]">{rev.city}</span>
                </div>
                <button
                  onClick={() => openReviewedProduct(rev.productId)}
                  className="mt-2 text-[11px] font-bold text-[#A83B48] hover:underline"
                >
                  Reviewed: {rev.productName} →
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Indian Editorial Press Strip */}
        <div className="mt-16 pt-10 border-t border-[#ECDDD2]">
          <p className="text-center text-[11px] font-bold uppercase tracking-[0.22em] text-[#9A8488] mb-6">
            Featured &amp; Celebrated In
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {PRESS_LOGOS.map((brand) => (
              <span
                key={brand}
                className="font-serif text-xl sm:text-2xl font-bold tracking-[0.14em] text-[#B59EA2] hover:text-[#2B1B1E] transition-colors select-none"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
