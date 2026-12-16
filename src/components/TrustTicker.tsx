import React from 'react';
import { ShieldCheck, Leaf, Sun, Truck } from 'lucide-react';

const PILLARS = [
  {
    icon: Leaf,
    title: '100% Unbleached Cotton',
    sub: 'Zero plastic, chlorine or synthetic scent',
  },
  {
    icon: Sun,
    title: 'Built for Indian Summers',
    sub: 'Air-permeable layers stop sweat rashes',
  },
  {
    icon: ShieldCheck,
    title: 'Gynecologist Approved',
    sub: 'Rash-free or 100% money-back promise',
  },
  {
    icon: Truck,
    title: '19,000+ Indian Pincodes',
    sub: 'Discreet eco-box · Express UPI & COD',
  },
];

export const TrustTicker: React.FC = () => {
  return (
    <section className="bg-white border-b border-[#F2E7DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FBF4EE] border border-[#EFE0D5] text-[#A83B48] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-[13px] font-bold text-[#2B1B1E]">{item.title}</h3>
                  <p className="text-[11px] sm:text-xs text-[#766266] mt-0.5 leading-snug">
                    {item.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
