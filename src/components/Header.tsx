import React, { useState } from 'react';
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  ChevronDown,
  PackageSearch,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CategoryId } from '../types';

interface HeaderProps {
  onSelectCategory: (cat: CategoryId) => void;
}

const LotusMark: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path d="M16 5C19.5 11.5 19.5 19.5 16 24C12.5 19.5 12.5 11.5 16 5Z" fill="#A83B48" />
    <path d="M6.5 14C11.5 12.5 14.5 17 16 24C10.5 23 7.5 19 6.5 14Z" fill="#D88A7E" />
    <path d="M25.5 14C20.5 12.5 17.5 17 16 24C21.5 23 24.5 19 25.5 14Z" fill="#D88A7E" />
    <circle cx="16" cy="2.5" r="1.6" fill="#C58A3A" />
  </svg>
);

const MEGA_MENUS: Record<
  string,
  {
    category: CategoryId;
    items: { name: string; desc: string; tag?: string }[];
    featured: { title: string; subtitle: string; image: string; cta: string };
  }
> = {
  'Period Care': {
    category: 'period-care',
    items: [
      { name: '100% Pure Cotton Pads', desc: 'Breathable XL & XXL pads made for Indian summers', tag: 'Bestseller' },
      { name: 'High-Waist Period Panties', desc: '360° leak-proof overnight comfort briefs', tag: 'Most Loved' },
      { name: 'Pure Cotton Panty Liners', desc: '155mm feather-thin daily liners for humid commutes' },
      { name: 'Build Your Cycle Box', desc: 'Mix pad sizes for your exact flow & save 28%', tag: 'Custom' },
    ],
    featured: {
      title: '100% Rash-Free Guarantee',
      subtitle: 'Unbleached cotton with zero chlorine, dyes, or plastic sweat.',
      image: '/images/prod-pads.jpg',
      cta: 'Shop Period Care',
    },
  },
  'Body & Intimate': {
    category: 'intimate-care',
    items: [
      { name: 'pH 3.5 Chamomile Intimate Wash', desc: 'Chamomile, tea tree & plant lactic cloud foam', tag: 'Gynec Tested' },
      { name: '5-Blade Sensitive Body Razor', desc: 'Swedish steel blades + soothing moisture strip', tag: 'Top Rated' },
      { name: 'Rosewater & Aloe Shave Duo', desc: 'Hydrating shave gel & cooling after-shave serum' },
      { name: '5% AHA Underarm Serum + Wipes', desc: 'Licorice root & lactic acid odor care for summers' },
    ],
    featured: {
      title: 'Clean Botanicals + Science',
      subtitle: 'Chamomile, rosewater & aloe paired with clinical dermatology.',
      image: '/images/prod-intimate-wash.svg',
      cta: 'Explore Wellness',
    },
  },
};

export const Header: React.FC<HeaderProps> = ({ onSelectCategory }) => {
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen, setIsTrackOrderOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);

  const navigateCategory = (cat: CategoryId) => {
    onSelectCategory(cat);
    setActiveMega(null);
    setMobileMenuOpen(false);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className="sticky top-0 z-40 bg-[#FFFEFC]/95 backdrop-blur-md border-b border-[#EFE3DA]"
      onMouseLeave={() => setActiveMega(null)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-6">
        {/* Mobile Triggers */}
        <div className="flex items-center gap-1 lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            className="p-2 -ml-2 text-[#2B1B1E] hover:bg-[#F9EFE9] rounded-full transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search"
            className="p-2 text-[#2B1B1E] hover:bg-[#F9EFE9] rounded-full transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>

        {/* Brand Wordmark */}
        <a href="#" className="flex items-center gap-2 group focus:outline-none">
          <LotusMark className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
          <div className="flex items-baseline gap-1">
            <span className="font-serif text-[32px] font-bold tracking-[-0.02em] text-[#2B1B1E] leading-none">
              purely
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#A83B48]" />
          </div>
        </a>

        {/* Clean Airy Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          <button
            onClick={() => navigateCategory('bestsellers')}
            onMouseEnter={() => setActiveMega(null)}
            className="text-[14px] font-semibold text-[#2B1B1E] hover:text-[#A83B48] transition-colors"
          >
            Bestsellers
          </button>

          {(['Period Care', 'Body & Intimate'] as const).map((label) => (
            <button
              key={label}
              onMouseEnter={() => setActiveMega(label)}
              onClick={() => navigateCategory(MEGA_MENUS[label].category)}
              className={`text-[14px] font-semibold flex items-center gap-1 transition-colors ${
                activeMega === label ? 'text-[#A83B48]' : 'text-[#2B1B1E] hover:text-[#A83B48]'
              }`}
            >
              {label}
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeMega === label ? 'rotate-180' : ''
                }`}
              />
            </button>
          ))}

          <button
            onClick={() => navigateCategory('combos')}
            onMouseEnter={() => setActiveMega(null)}
            className="text-[14px] font-semibold text-[#2B1B1E] hover:text-[#A83B48] transition-colors flex items-center gap-1.5"
          >
            Curated Kits
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F9EAE3] text-[#A83B48]">
              -30%
            </span>
          </button>

          <a
            href="#build-box"
            onMouseEnter={() => setActiveMega(null)}
            className="text-[14px] font-semibold text-[#2B1B1E] hover:text-[#A83B48] transition-colors"
          >
            Custom Box
          </a>

          <a
            href="#why-purely"
            onMouseEnter={() => setActiveMega(null)}
            className="text-[14px] font-medium text-[#6E5A5E] hover:text-[#A83B48] transition-colors"
          >
            Our Story
          </a>
        </nav>

        {/* Right Utility Icons */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <button
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search products"
            className="hidden lg:flex p-2.5 text-[#5A474B] hover:text-[#2B1B1E] hover:bg-[#F9EFE9] rounded-full transition-colors"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <button
            onClick={() => setIsTrackOrderOpen(true)}
            aria-label="Track Order"
            title="Track Order"
            className="hidden sm:flex p-2.5 text-[#5A474B] hover:text-[#2B1B1E] hover:bg-[#F9EFE9] rounded-full transition-colors"
          >
            <PackageSearch className="w-[18px] h-[18px]" />
          </button>

          <button
            onClick={() => navigateCategory('bestsellers')}
            aria-label="Wishlist"
            className="relative p-2.5 text-[#5A474B] hover:text-[#A83B48] hover:bg-[#F9EFE9] rounded-full transition-colors"
          >
            <Heart className="w-[18px] h-[18px]" />
            {wishlist.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#A83B48]" />
            )}
          </button>

          <button
            onClick={() => setIsCartOpen(true)}
            aria-label="Open bag"
            className="flex items-center gap-2 pl-3.5 pr-4 py-2 rounded-full bg-[#2B1B1E] hover:bg-[#A83B48] text-white transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="text-xs font-bold tracking-wide">Bag ({cartCount})</span>
          </button>
        </div>
      </div>

      {/* Clean Desktop Mega Menu */}
      {activeMega && MEGA_MENUS[activeMega] && (
        <div className="hidden lg:block absolute left-0 right-0 top-full bg-[#FFFEFC] border-b border-[#EFE3DA] shadow-soft animate-fadeIn">
          <div className="max-w-7xl mx-auto px-8 py-8 grid grid-cols-12 gap-8">
            <div className="col-span-7 grid grid-cols-2 gap-3">
              {MEGA_MENUS[activeMega].items.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    if (item.name.includes('Custom') || item.name.includes('Cycle Box')) {
                      setActiveMega(null);
                      document.getElementById('build-box')?.scrollIntoView({ behavior: 'smooth' });
                    } else if (item.name.includes('Razor') || item.name.includes('Shave')) {
                      navigateCategory('hair-removal');
                    } else {
                      navigateCategory(MEGA_MENUS[activeMega].category);
                    }
                  }}
                  className="text-left p-4 rounded-2xl hover:bg-[#FBF7F2] transition-colors group"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[14px] text-[#2B1B1E] group-hover:text-[#A83B48]">
                      {item.name}
                    </span>
                    {item.tag && (
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#F8EAE3] text-[#A83B48]">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#6E5A5E] mt-1 leading-relaxed">{item.desc}</p>
                </button>
              ))}
            </div>

            <div className="col-span-5 bg-[#FBF7F2] rounded-2xl p-5 border border-[#EFE2D8] flex items-center gap-5">
              <img
                src={MEGA_MENUS[activeMega].featured.image}
                alt={MEGA_MENUS[activeMega].featured.title}
                className="w-28 h-28 object-cover rounded-xl shrink-0 bg-[#EFE2D8]"
              />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A83B48]">
                  Our Promise
                </span>
                <h4 className="font-serif font-bold text-2xl text-[#2B1B1E] leading-tight mt-0.5">
                  {MEGA_MENUS[activeMega].featured.title}
                </h4>
                <p className="text-xs text-[#6E5A5E] mt-1.5 leading-relaxed">
                  {MEGA_MENUS[activeMega].featured.subtitle}
                </p>
                <button
                  onClick={() => navigateCategory(MEGA_MENUS[activeMega].category)}
                  className="mt-3 text-xs font-bold text-[#2B1B1E] underline underline-offset-4 hover:text-[#A83B48]"
                >
                  {MEGA_MENUS[activeMega].featured.cta} →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#2B1B1E]/45 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-[#FFFEFC] h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#EFE3DA]">
                <div className="flex items-center gap-2">
                  <LotusMark className="w-5 h-5" />
                  <span className="font-serif text-2xl font-bold text-[#2B1B1E]">purely</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A83B48] mt-1" />
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-full hover:bg-[#F9EFE9]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-5 flex flex-col gap-1">
                {(
                  [
                    { label: 'Bestsellers', cat: 'bestsellers' },
                    { label: 'Period Care', cat: 'period-care' },
                    { label: 'Hair Removal', cat: 'hair-removal' },
                    { label: 'Intimate Wellness', cat: 'intimate-care' },
                    { label: 'Curated Kits (-30%)', cat: 'combos' },
                  ] as { label: string; cat: CategoryId }[]
                ).map((item) => (
                  <button
                    key={item.label}
                    onClick={() => navigateCategory(item.cat)}
                    className="text-left px-3 py-3 rounded-xl font-semibold text-[15px] text-[#2B1B1E] hover:bg-[#F9EFE9] hover:text-[#A83B48]"
                  >
                    {item.label}
                  </button>
                ))}

                <a
                  href="#build-box"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-3 rounded-xl font-semibold text-[15px] text-[#A83B48] bg-[#F9EFE9] mt-2"
                >
                  Build Your Custom Cycle Box
                </a>
                <a
                  href="#why-purely"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-3 rounded-xl font-medium text-[15px] text-[#6E5A5E]"
                >
                  Our Indian Cotton Promise
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsTrackOrderOpen(true);
                  }}
                  className="text-left px-3 py-3 rounded-xl font-medium text-[15px] text-[#6E5A5E]"
                >
                  Track My Order
                </button>
              </div>
            </div>

            <div className="mt-8 p-4 rounded-2xl bg-[#FBF7F2] border border-[#EFE0D6]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#A83B48]">
                Welcome Gift
              </p>
              <p className="text-sm font-semibold text-[#2B1B1E] mt-1">
                Use code <span className="underline">PURE15</span> for flat 15% OFF your first box.
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
