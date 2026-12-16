import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ANNOUNCEMENTS } from '../data/products';

export const AnnouncementBar: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const prev = () => setIndex((i) => (i - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length);
  const next = () => setIndex((i) => (i + 1) % ANNOUNCEMENTS.length);

  return (
    <div className="bg-[#8F2D3A] text-[#FFF9F5] text-xs font-medium tracking-wide">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
        <button
          onClick={prev}
          aria-label="Previous announcement"
          className="p-1 rounded-full hover:bg-white/10 transition-colors"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center justify-center gap-2 text-center truncate">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E5B873] shrink-0" />
          <span key={index} className="truncate animate-fadeIn">
            {ANNOUNCEMENTS[index]}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#E5B873] shrink-0 hidden sm:inline-block" />
        </div>

        <button
          onClick={next}
          aria-label="Next announcement"
          className="p-1 rounded-full hover:bg-white/10 transition-colors"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
