import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CONCERNS } from '../data/products';

interface ConcernSectionProps {
  onSelectConcern: (concernId: string) => void;
}

export const ConcernSection: React.FC<ConcernSectionProps> = ({ onSelectConcern }) => {
  const handlePick = (id: string) => {
    onSelectConcern(id);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 sm:py-20 bg-[#FBF7F2] border-y border-[#EFE3DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A83B48]">
              Care That Listens
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2B1B1E] mt-1">
              Shop by Concern
            </h2>
          </div>
          <p className="text-sm text-[#6E5A5E] max-w-md">
            Thoughtfully formulated for humid Indian summers, sensitive skin, and peaceful overnight
            rest.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CONCERNS.map((item) => (
            <button
              key={item.id}
              onClick={() => handlePick(item.id)}
              className="group text-left rounded-[26px] bg-white p-5 border border-[#EFE2D8] hover:border-[#D8B8A8] hover:shadow-soft transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#FBF4EE] text-[11px] font-bold text-[#A83B48]">
                    {item.tag}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#FBF7F2] text-[#2B1B1E] group-hover:bg-[#2B1B1E] group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#F2E6DD] mb-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <h3 className="font-serif font-bold text-xl text-[#2B1B1E] group-hover:text-[#A83B48] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#6E5A5E] leading-relaxed">{item.subtitle}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#F4EAE2] text-xs font-bold text-[#2B1B1E] group-hover:text-[#A83B48]">
                View Recommended Care →
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
