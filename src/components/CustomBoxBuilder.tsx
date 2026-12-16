import React, { useState } from 'react';
import { Check, Minus, Plus, PackageCheck, Leaf } from 'lucide-react';
import { useStore } from '../context/StoreContext';

type BoxCapacity = 14 | 28;

interface SlotSpec {
  id: 'light' | 'heavy' | 'overnight' | 'liners';
  name: string;
  length: string;
  flow: string;
  dotColor: string;
}

const SLOTS: SlotSpec[] = [
  {
    id: 'light',
    name: 'Light / Regular Cotton Pads',
    length: '240mm · Pure Unbleached',
    flow: 'Light to Medium Days',
    dotColor: 'bg-[#E5B3A4]',
  },
  {
    id: 'heavy',
    name: 'Heavy Flow XL Cotton Pads',
    length: '280mm · Quad-Lock Core',
    flow: 'Active Work & College Days',
    dotColor: 'bg-[#D6786B]',
  },
  {
    id: 'overnight',
    name: 'Overnight XXL Cotton Pads',
    length: '320mm · Extra-Wide Back',
    flow: '12-Hr Stain-Free Sleep',
    dotColor: 'bg-[#A83B48]',
  },
  {
    id: 'liners',
    name: 'Pure Cotton Panty Liners',
    length: '155mm · 1mm Breathable',
    flow: 'Humid Commutes & Spotting',
    dotColor: 'bg-[#5E8C75]',
  },
];

export const CustomBoxBuilder: React.FC = () => {
  const { addToCart } = useStore();
  const [capacity, setCapacity] = useState<BoxCapacity>(14);
  const [counts, setCounts] = useState<Record<SlotSpec['id'], number>>({
    light: 4,
    heavy: 6,
    overnight: 4,
    liners: 0,
  });

  const totalSelected = Object.values(counts).reduce((a, b) => a + b, 0);
  const remaining = capacity - totalSelected;

  const mrp = capacity === 14 ? 360 : 720;
  const price = capacity === 14 ? 289 : 519;
  const savings = mrp - price;

  const switchCapacity = (nextCap: BoxCapacity) => {
    setCapacity(nextCap);
    if (nextCap === 14) {
      setCounts({ light: 4, heavy: 6, overnight: 4, liners: 0 });
    } else {
      setCounts({ light: 6, heavy: 10, overnight: 8, liners: 4 });
    }
  };

  const adjust = (id: SlotSpec['id'], delta: number) => {
    setCounts((prev) => {
      const nextVal = prev[id] + delta;
      if (nextVal < 0) return prev;
      if (delta > 0 && totalSelected + delta > capacity) return prev;
      return { ...prev, [id]: nextVal };
    });
  };

  const applyPreset = (preset: 'balanced' | 'heavy' | 'travel') => {
    if (capacity === 14) {
      if (preset === 'balanced') setCounts({ light: 4, heavy: 6, overnight: 4, liners: 0 });
      if (preset === 'heavy') setCounts({ light: 0, heavy: 6, overnight: 8, liners: 0 });
      if (preset === 'travel') setCounts({ light: 6, heavy: 4, overnight: 0, liners: 4 });
    } else {
      if (preset === 'balanced') setCounts({ light: 6, heavy: 10, overnight: 8, liners: 4 });
      if (preset === 'heavy') setCounts({ light: 2, heavy: 12, overnight: 14, liners: 0 });
      if (preset === 'travel') setCounts({ light: 10, heavy: 6, overnight: 4, liners: 8 });
    }
  };

  const handleAddBox = () => {
    if (remaining !== 0) return;
    const summary = SLOTS.filter((s) => counts[s.id] > 0)
      .map((s) => `${counts[s.id]}× ${s.name.split(' ')[0]}`)
      .join(' · ');

    addToCart({
      key: `custom-box-${capacity}-${counts.light}-${counts.heavy}-${counts.overnight}-${counts.liners}`,
      productId: 'custom-pad-box',
      variantId: `${capacity}-pack`,
      name: `Custom ${capacity}-Pack Cotton Cycle Box`,
      variantLabel: `${capacity} Pads + Pouches`,
      price,
      mrp,
      image: '/images/prod-pads.jpg',
      customSummary: summary,
    });
  };

  return (
    <section id="build-box" className="py-16 sm:py-24 bg-[#FFFEFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[36px] bg-[#FBF7F2] border border-[#ECE0D6] p-6 sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Summary */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A83B48]">
                  Tailored To Your Flow
                </span>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#2B1B1E] leading-tight">
                  Build Your Custom Cycle Box
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] text-[#645054] leading-relaxed">
                  Every cycle is different. Combine your preferred mix of Light, Heavy XL, Overnight
                  XXL cotton pads &amp; daily liners in one discreet pastel box.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-[#EFE2D8] shadow-card space-y-4">
                <div className="flex items-center gap-4">
                  <img
                    src="/images/prod-pads.jpg"
                    alt="Custom Cotton Cycle Box"
                    className="w-24 h-24 rounded-2xl object-cover shrink-0 bg-[#F2E6DD]"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold uppercase tracking-wider text-[#A83B48]">
                        Your Box Mix
                      </span>
                      <span className="font-bold text-[#2B1B1E]">
                        {totalSelected} / {capacity}
                      </span>
                    </div>

                    <div className="mt-2.5 h-2.5 w-full rounded-full bg-[#F3E7DF] overflow-hidden flex">
                      {SLOTS.map((s) => {
                        const pct = (counts[s.id] / capacity) * 100;
                        if (pct <= 0) return null;
                        return (
                          <div
                            key={s.id}
                            style={{ width: `${pct}%` }}
                            className={`${s.dotColor} h-full transition-all duration-300`}
                          />
                        );
                      })}
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {SLOTS.filter((s) => counts[s.id] > 0).map((s) => (
                        <span
                          key={s.id}
                          className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FBF6F1] text-[#2B1B1E]"
                        >
                          <span className={`w-2 h-2 rounded-full ${s.dotColor}`} />
                          {counts[s.id]} {s.name.split(' ')[0]}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3.5 border-t border-[#F4EAE2] flex items-center justify-between text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 text-[#486F5B]">
                    <Leaf className="w-3.5 h-3.5" />
                    {capacity} Biodegradable Pouches Free
                  </span>
                  <span className="text-[#A83B48] font-bold">Save ₹{savings}</span>
                </div>
              </div>
            </div>

            {/* Right Clean Configurator */}
            <div className="lg:col-span-7 bg-white rounded-[28px] p-6 sm:p-8 border border-[#EFE2D8] shadow-card">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#F3E8E0]">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#9A7E82]">
                    Step 1 · Select Size
                  </span>
                  <h3 className="font-serif font-bold text-2xl text-[#2B1B1E]">
                    Choose Monthly Pack
                  </h3>
                </div>

                <div className="inline-flex p-1 rounded-full bg-[#FBF6F1] border border-[#EDE0D6]">
                  <button
                    onClick={() => switchCapacity(14)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                      capacity === 14 ? 'bg-[#2B1B1E] text-white' : 'text-[#645054]'
                    }`}
                  >
                    14 Pack · ₹289
                  </button>
                  <button
                    onClick={() => switchCapacity(28)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                      capacity === 28 ? 'bg-[#2B1B1E] text-white' : 'text-[#645054]'
                    }`}
                  >
                    28 Pack · ₹519
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#A83B48] text-white">
                      -28%
                    </span>
                  </button>
                </div>
              </div>

              {/* Indian Presets */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-[#8A767A]">Quick presets:</span>
                {(
                  [
                    { id: 'balanced', label: 'Balanced 5-Day' },
                    { id: 'heavy', label: 'Heavy Overnight' },
                    { id: 'travel', label: 'Humid & Travel Light' },
                  ] as const
                ).map((p) => (
                  <button
                    key={p.id}
                    onClick={() => applyPreset(p.id)}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-[#FBF7F2] border border-[#EADCD2] text-[#5A474B] hover:border-[#A83B48] hover:text-[#A83B48] transition-colors"
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <div className="mt-5 space-y-3">
                {SLOTS.map((slot) => (
                  <div
                    key={slot.id}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FFFEFC] border border-[#F1E6DE] hover:border-[#DFC7BA] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-3 h-3 rounded-full shrink-0 ${slot.dotColor}`} />
                      <div>
                        <div className="font-bold text-sm text-[#2B1B1E]">{slot.name}</div>
                        <div className="text-xs text-[#786569]">
                          {slot.length} · {slot.flow}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        onClick={() => adjust(slot.id, -2)}
                        disabled={counts[slot.id] === 0}
                        aria-label={`Remove ${slot.name}`}
                        className="w-8 h-8 rounded-full border border-[#E5D4C9] bg-white text-[#2B1B1E] hover:bg-[#2B1B1E] hover:text-white disabled:opacity-35 flex items-center justify-center transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>

                      <span className="w-7 text-center font-extrabold text-sm text-[#2B1B1E]">
                        {counts[slot.id]}
                      </span>

                      <button
                        onClick={() => adjust(slot.id, 2)}
                        disabled={remaining < 2}
                        aria-label={`Add ${slot.name}`}
                        className="w-8 h-8 rounded-full bg-[#2B1B1E] text-white hover:bg-[#A83B48] disabled:opacity-30 flex items-center justify-center transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-[#F3E8E0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-extrabold text-[#2B1B1E]">₹{price}</span>
                    <span className="text-sm text-[#9E8C90] line-through">₹{mrp}</span>
                  </div>
                  <p className="text-xs text-[#786569] mt-0.5">
                    {remaining === 0
                      ? 'Ready to pack in our discreet pastel box'
                      : `Add ${remaining} more item${remaining > 1 ? 's' : ''} to complete`}
                  </p>
                </div>

                <button
                  onClick={handleAddBox}
                  disabled={remaining !== 0}
                  className="px-7 py-3.5 rounded-full bg-[#A83B48] hover:bg-[#2B1B1E] disabled:bg-[#D8C6BE] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  {remaining === 0 ? (
                    <>
                      <PackageCheck className="w-4 h-4" />
                      Add Custom Box to Bag
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      Select {remaining} More
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
