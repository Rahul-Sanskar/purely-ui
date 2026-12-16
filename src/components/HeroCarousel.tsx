import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import { HERO_SLIDES } from '../data/products';
import { CategoryId } from '../types';

interface HeroCarouselProps {
  onSelectCategory: (cat: CategoryId) => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ onSelectCategory }) => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, []);

  const slide = HERO_SLIDES[active];

  const handlePrimary = () => {
    onSelectCategory(slide.ctaPrimaryCategory);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-[#FBF7F2] border-b border-[#EFE3DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column — Crisp, Uncluttered, Zero Overlap */}
          <div key={slide.id} className="lg:col-span-6 space-y-6 animate-fadeIn">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#EAD9CE] text-[11px] font-bold tracking-[0.14em] text-[#A83B48] uppercase shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C58A3A]" />
              <span>{slide.eyebrow}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[58px] font-bold text-[#2B1B1E] leading-[1.06] tracking-[-0.015em]">
              {slide.title}
            </h1>

            <p className="text-[15px] sm:text-[16px] text-[#5F4C50] leading-relaxed max-w-xl">
              {slide.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                onClick={handlePrimary}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#2B1B1E] hover:bg-[#A83B48] text-white text-sm font-bold transition-all shadow-sm hover:shadow-float active:scale-[0.98]"
              >
                {slide.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={slide.ctaSecondaryHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#F9EFE9] text-[#2B1B1E] border border-[#E5D3C7] text-sm font-bold transition-colors"
              >
                {slide.ctaSecondary}
              </a>
            </div>

            {/* Clean 3-Stat Bar */}
            <div className="pt-6 border-t border-[#EADBD0] grid grid-cols-3 gap-4 max-w-md">
              {slide.stats.map((st) => (
                <div key={st.label}>
                  <div className="font-serif text-2xl sm:text-[28px] font-bold text-[#2B1B1E] leading-none">
                    {st.value}
                  </div>
                  <div className="text-[11px] sm:text-xs font-medium text-[#766266] mt-1">
                    {st.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Studio Photography Frame — Balanced & Framed */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[32px] overflow-hidden bg-[#EFE3DA] border border-[#E8D7CB] aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4] shadow-soft">
              <img
                key={slide.image}
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover object-center transition-opacity duration-500"
              />

              {/* Single Refined Floating Guarantee Card */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-[#FFFEFC]/92 backdrop-blur-md rounded-2xl px-4 py-3 border border-[#EFE2D8] shadow-card flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#E9F2EC] text-[#486F5B] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#2B1B1E] truncate">
                    {slide.floatingBadge.title}
                  </div>
                  <div className="text-[11px] text-[#6E5A5E] truncate">
                    {slide.floatingBadge.sub}
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Slide Controls Beneath Frame */}
            <div className="mt-4 flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setActive(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === active ? 'w-8 bg-[#A83B48]' : 'w-2 bg-[#D8C5BA] hover:bg-[#BFA79A]'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActive((active - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                  aria-label="Previous hero slide"
                  className="w-9 h-9 rounded-full bg-white hover:bg-[#F5E8E0] border border-[#E8D8CE] text-[#2B1B1E] flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActive((active + 1) % HERO_SLIDES.length)}
                  aria-label="Next hero slide"
                  className="w-9 h-9 rounded-full bg-white hover:bg-[#F5E8E0] border border-[#E8D8CE] text-[#2B1B1E] flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
