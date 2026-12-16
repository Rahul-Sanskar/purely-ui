import React, { useState, useEffect } from 'react';
import {
  X,
  Star,
  Check,
  ShieldCheck,
  RefreshCw,
  ChevronDown,
  ShoppingBag,
  MapPin,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ProductQuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useStore();
  const [variantIdx, setVariantIdx] = useState(0);
  const [purchaseMode, setPurchaseMode] = useState<'once' | 'subscribe'>('once');
  const [openAccordion, setOpenAccordion] = useState<'ingredients' | 'usage' | null>('ingredients');
  const [pincode, setPincode] = useState('');
  const [pincodeMsg, setPincodeMsg] = useState<string | null>(null);

  useEffect(() => {
    setVariantIdx(0);
    setPurchaseMode('once');
    setOpenAccordion('ingredients');
    setPincode('');
    setPincodeMsg(null);
  }, [quickViewProduct?.id]);

  if (!quickViewProduct) return null;

  const variant = quickViewProduct.variants[variantIdx] ?? quickViewProduct.variants[0];
  const effectivePrice =
    purchaseMode === 'subscribe' ? Math.round(variant.price * 0.85) : variant.price;
  const discountPct = Math.round(((variant.mrp - effectivePrice) / variant.mrp) * 100);

  const handleCheckPincode = () => {
    if (!/^\d{6}$/.test(pincode.trim())) {
      setPincodeMsg('Please enter a valid 6-digit Indian pincode.');
      return;
    }
    setPincodeMsg(`Express delivery in 2–3 days to ${pincode.trim()} · COD & UPI available`);
  };

  const handleAdd = () => {
    addToCart({
      key: `${quickViewProduct.id}::${variant.id}${purchaseMode === 'subscribe' ? '::sub' : ''}`,
      productId: quickViewProduct.id,
      variantId: variant.id,
      name: quickViewProduct.name,
      variantLabel: variant.label,
      price: effectivePrice,
      mrp: variant.mrp,
      image: quickViewProduct.image,
      isSubscription: purchaseMode === 'subscribe',
    });
    setQuickViewProduct(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#2B1B1E]/55 backdrop-blur-xs"
        onClick={() => setQuickViewProduct(null)}
      />

      <div className="relative bg-[#FFFEFC] rounded-[30px] max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#EDE0D6] animate-fadeIn">
        <button
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 hover:bg-[#FBF4EE] border border-[#EDE0D6] flex items-center justify-center text-[#2B1B1E]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Studio Frame */}
          <div className="md:col-span-5 bg-[#F2E6DD] p-6 flex flex-col justify-between">
            <img
              src={quickViewProduct.image}
              alt={quickViewProduct.name}
              className="w-full aspect-[4/5] object-cover rounded-2xl"
            />
            <div className="mt-4 p-3.5 rounded-2xl bg-white/90 flex items-center gap-2.5 text-xs font-semibold text-[#2B1B1E]">
              <ShieldCheck className="w-5 h-5 text-[#486F5B] shrink-0" />
              <span>100% Rash-Free Guarantee · Gynecologist &amp; Dermat Tested</span>
            </div>
          </div>

          {/* Right Product Details */}
          <div className="md:col-span-7 p-6 sm:p-8 space-y-5">
            <div>
              <div className="flex items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FBF4EE] font-bold text-[#2B1B1E]">
                  <Star className="w-3.5 h-3.5 fill-[#C58A3A] text-[#C58A3A]" />
                  {quickViewProduct.rating.toFixed(1)}
                </span>
                <span className="text-[#786569]">
                  {quickViewProduct.reviewCount.toLocaleString()} verified reviews
                </span>
              </div>

              <h2 className="mt-2 font-serif text-3xl font-bold text-[#2B1B1E] leading-tight">
                {quickViewProduct.name}
              </h2>
              <p className="text-sm text-[#645054] mt-1.5 leading-relaxed">
                {quickViewProduct.description}
              </p>
            </div>

            <ul className="space-y-1.5">
              {quickViewProduct.highlights.map((hl) => (
                <li key={hl} className="flex items-start gap-2 text-xs sm:text-[13px] text-[#4A383C]">
                  <Check className="w-4 h-4 text-[#486F5B] shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>

            {/* Pack / Size Selector */}
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#8C787C]">
                Select Pack / Size
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {quickViewProduct.variants.map((v, idx) => (
                  <button
                    key={v.id}
                    onClick={() => setVariantIdx(idx)}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                      idx === variantIdx
                        ? 'bg-[#2B1B1E] text-white border-[#2B1B1E]'
                        : 'bg-[#FBF7F2] text-[#5A474B] border-[#E7D7CC] hover:border-[#A83B48]'
                    }`}
                  >
                    {v.label} · ₹{v.price}
                  </button>
                ))}
              </div>
            </div>

            {/* One-Time vs Monthly Subscribe */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                onClick={() => setPurchaseMode('once')}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  purchaseMode === 'once'
                    ? 'border-[#2B1B1E] bg-[#FBF7F2]'
                    : 'border-[#EDE0D6] hover:border-[#D6BEB1]'
                }`}
              >
                <div className="text-xs font-bold text-[#2B1B1E]">One-Time Purchase</div>
                <div className="text-sm font-extrabold text-[#2B1B1E] mt-0.5">₹{variant.price}</div>
              </button>

              <button
                onClick={() => setPurchaseMode('subscribe')}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  purchaseMode === 'subscribe'
                    ? 'border-[#A83B48] bg-[#FAF0EA]'
                    : 'border-[#EDE0D6] hover:border-[#A83B48]'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold text-[#A83B48]">
                  <span className="inline-flex items-center gap-1">
                    <RefreshCw className="w-3 h-3" /> Monthly Auto-Care
                  </span>
                  <span className="px-1.5 py-0.5 rounded-full bg-[#A83B48] text-white text-[10px]">
                    -15%
                  </span>
                </div>
                <div className="text-sm font-extrabold text-[#2B1B1E] mt-0.5">
                  ₹{Math.round(variant.price * 0.85)}{' '}
                  <span className="text-[11px] font-medium text-[#786569]">/ every 30 days</span>
                </div>
              </button>
            </div>

            {/* Indian Pincode Delivery Checker */}
            <div className="p-3.5 rounded-2xl bg-[#FBF7F2] border border-[#EDE0D6]">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6E5A5E] mb-2">
                <MapPin className="w-3.5 h-3.5 text-[#A83B48]" />
                Check Pan-India Delivery
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 6-digit Pincode (e.g. 560038)"
                  className="flex-1 h-9 px-3.5 rounded-full bg-white border border-[#E7D7CC] text-xs font-semibold focus:outline-none focus:border-[#A83B48]"
                />
                <button
                  type="button"
                  onClick={handleCheckPincode}
                  className="px-4 h-9 rounded-full bg-[#2B1B1E] hover:bg-[#A83B48] text-white text-xs font-bold transition-colors"
                >
                  Check
                </button>
              </div>
              {pincodeMsg && (
                <p className="mt-1.5 text-[11px] font-semibold text-[#486F5B]">{pincodeMsg}</p>
              )}
            </div>

            {/* Accordions */}
            <div className="divide-y divide-[#F0E4DC] border-y border-[#F0E4DC]">
              <div>
                <button
                  onClick={() =>
                    setOpenAccordion(openAccordion === 'ingredients' ? null : 'ingredients')
                  }
                  className="w-full py-3 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#2B1B1E]"
                >
                  <span>Clean Ingredients</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openAccordion === 'ingredients' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'ingredients' && (
                  <p className="pb-3 text-xs text-[#645054] leading-relaxed">
                    {quickViewProduct.ingredients}
                  </p>
                )}
              </div>

              <div>
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'usage' ? null : 'usage')}
                  className="w-full py-3 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#2B1B1E]"
                >
                  <span>How To Use</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openAccordion === 'usage' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'usage' && (
                  <p className="pb-3 text-xs text-[#645054] leading-relaxed">
                    {quickViewProduct.howToUse}
                  </p>
                )}
              </div>
            </div>

            {/* Price & CTA */}
            <div className="flex items-center justify-between gap-4 pt-1">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-[#2B1B1E]">₹{effectivePrice}</span>
                  <span className="text-sm text-[#9E8C90] line-through">₹{variant.mrp}</span>
                  <span className="text-xs font-bold text-[#A83B48]">{discountPct}% OFF</span>
                </div>
                <span className="text-[11px] text-[#786569]">Inclusive of GST</span>
              </div>

              <button
                onClick={handleAdd}
                className="flex-1 sm:flex-none px-8 py-3.5 rounded-full bg-[#2B1B1E] hover:bg-[#A83B48] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Bag
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
