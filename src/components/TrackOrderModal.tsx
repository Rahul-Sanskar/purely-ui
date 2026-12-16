import React, { useState } from 'react';
import { X, Package, Truck, CheckCircle2, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const TrackOrderModal: React.FC = () => {
  const { isTrackOrderOpen, setIsTrackOrderOpen } = useStore();
  const [orderInput, setOrderInput] = useState('PUR-849210');
  const [tracked, setTracked] = useState(false);

  if (!isTrackOrderOpen) return null;

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderInput.trim()) return;
    setTracked(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#2B1B1E]/50 backdrop-blur-xs"
        onClick={() => setIsTrackOrderOpen(false)}
      />

      <div className="relative bg-[#FFFEFC] rounded-[28px] max-w-md w-full p-6 sm:p-7 shadow-2xl border border-[#EDE0D6] animate-fadeIn">
        <button
          onClick={() => setIsTrackOrderOpen(false)}
          aria-label="Close track order"
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-[#FBF4EE]"
        >
          <X className="w-5 h-5 text-[#2B1B1E]" />
        </button>

        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A83B48]">
          Live Pan-India Tracking
        </span>
        <h2 className="font-serif text-3xl font-bold text-[#2B1B1E] mt-0.5">
          Track Your Order
        </h2>

        <form onSubmit={handleTrack} className="mt-4 flex gap-2">
          <input
            type="text"
            value={orderInput}
            onChange={(e) => setOrderInput(e.target.value)}
            placeholder="Order ID (e.g. PUR-849210)"
            className="flex-1 h-11 px-4 rounded-full bg-[#FBF7F2] border border-[#E7D7CC] text-sm font-semibold focus:outline-none focus:border-[#A83B48]"
          />
          <button
            type="submit"
            className="px-5 h-11 rounded-full bg-[#2B1B1E] hover:bg-[#A83B48] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
          >
            <Search className="w-3.5 h-3.5" />
            Track
          </button>
        </form>

        {tracked && (
          <div className="mt-6 p-4 rounded-2xl bg-[#FBF7F2] border border-[#EDE0D6] space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#2B1B1E]">Order #{orderInput.toUpperCase()}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#E7F2EC] text-[#35634D] font-bold">
                In Transit
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#486F5B] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#2B1B1E]">Order Confirmed</div>
                  <div className="text-[#786569]">Yesterday · 10:15 AM · Mumbai Hub</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Package className="w-4 h-4 text-[#486F5B] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#2B1B1E]">Packed in Discreet Eco-Box</div>
                  <div className="text-[#786569]">Yesterday · 4:40 PM</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Truck className="w-4 h-4 text-[#A83B48] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#2B1B1E]">Out for Express Delivery</div>
                  <div className="text-[#786569]">Expected today by 6:00 PM</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
