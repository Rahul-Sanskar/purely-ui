import React from 'react';
import { Check, X, ArrowRight } from 'lucide-react';
import { CategoryId } from '../types';

interface WhyPurelyProps {
  onSelectCategory: (cat: CategoryId) => void;
}

const COMPARISON_ROWS = [
  {
    feature: 'Top Sheet Fiber',
    purely: '100% Pure Unbleached Cotton',
    regular: 'Synthetic Plastic / Perforated Film',
  },
  {
    feature: 'Indian Summer Comfort',
    purely: 'Air-Permeable · Zero Sweat Rashes',
    regular: 'Traps Heat & Moisture · Chafing',
  },
  {
    feature: 'Chemicals & Fragrance',
    purely: '0% Chlorine, Dyes & Perfume',
    regular: 'Chlorine Bleached & Scented',
  },
  {
    feature: 'Hygienic Disposal',
    purely: 'Free Biodegradable Pouch Per Pad',
    regular: 'Newspaper / Plastic Wrappers',
  },
  {
    feature: 'Botanical Skin Care',
    purely: 'Chamomile, Aloe & Plant Lactic Acid',
    regular: 'Harsh Sulfates & Synthetic Fillers',
  },
];

export const WhyPurely: React.FC<WhyPurelyProps> = ({ onSelectCategory }) => {
  return (
    <section id="why-purely" className="py-16 sm:py-24 bg-[#FFFEFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="combos" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Clean Editorial Comparison Table */}
          <div className="lg:col-span-7 rounded-[32px] bg-[#FBF7F2] border border-[#EFE2D8] p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A83B48]">
                Honest Ingredient Transparency
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2B1B1E] mt-1.5">
                Why 5,00,000+ Women Across India Switched to Purely
              </h2>
              <p className="mt-2.5 text-sm text-[#685458] leading-relaxed">
                Most mainstream pads use plastic topsheets that trap heat during warm Indian days.
                We crafted a cleaner, gentler alternative rooted in pure cotton and honest care.
              </p>

              <div className="mt-7 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E8D8CC] text-[11px] uppercase tracking-wider">
                      <th className="py-3 pr-3 text-[#826D71] font-bold">What Matters</th>
                      <th className="py-3 px-3 text-[#A83B48] font-extrabold">purely.</th>
                      <th className="py-3 pl-3 text-[#927E82] font-bold">Regular Pads</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFE2D8] text-xs sm:text-[13px]">
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.feature}>
                        <td className="py-3.5 pr-3 font-bold text-[#2B1B1E]">{row.feature}</td>
                        <td className="py-3.5 px-3 font-semibold text-[#2B1B1E]">
                          <span className="inline-flex items-start gap-1.5">
                            <Check className="w-4 h-4 text-[#486F5B] shrink-0 mt-0.5" />
                            <span>{row.purely}</span>
                          </span>
                        </td>
                        <td className="py-3.5 pl-3 text-[#88767A]">
                          <span className="inline-flex items-start gap-1.5">
                            <X className="w-4 h-4 text-[#C97C7C] shrink-0 mt-0.5" />
                            <span>{row.regular}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right: Warm Bundle Card */}
          <div className="lg:col-span-5 rounded-[32px] bg-[#2B1B1E] text-[#FFF9F5] p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            {/* Subtle Gold Architectural Corner Border */}
            <div className="absolute inset-4 rounded-[24px] border border-[#E5B873]/20 pointer-events-none" />
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-[#A83B48]/30 blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E5B873]/15 border border-[#E5B873]/35 text-[#F4D5A1] text-[11px] font-bold uppercase tracking-[0.14em]">
                Curated Bundles · Save Up to 32%
              </span>

              <h3 className="mt-5 font-serif text-3xl sm:text-[38px] font-bold leading-[1.1]">
                Build Your Monthly Ritual &amp; Save Up to 32%.
              </h3>

              <p className="mt-3.5 text-sm text-[#DFCFD2] leading-relaxed">
                Add any 3 essentials to unlock an automatic 10% bundle bonus, and stack code{' '}
                <strong className="text-[#F4D5A1]">PURE15</strong> at checkout for first-order
                savings.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3.5">
                <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                  <div className="font-serif text-2xl font-bold text-[#F4D5A1]">₹499+</div>
                  <div className="text-xs text-[#DFCFD2] mt-1">Free Express Pan-India Delivery</div>
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                  <div className="font-serif text-2xl font-bold text-[#F4D5A1]">Buy 3+</div>
                  <div className="text-xs text-[#DFCFD2] mt-1">Extra 10% Auto-Bundle Discount</div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-8">
              <button
                onClick={() => {
                  onSelectCategory('combos');
                  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-3.5 px-6 rounded-full bg-[#F4D5A1] hover:bg-white text-[#2B1B1E] text-sm font-extrabold flex items-center justify-center gap-2 transition-colors"
              >
                Explore Curated Kits
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
