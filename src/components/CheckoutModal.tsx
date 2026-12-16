import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, CreditCard, Smartphone, Banknote } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CheckoutModal: React.FC = () => {
  const { isCheckoutOpen, setIsCheckoutOpen, cart, finalTotal, clearCart } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [cityPin, setCityPin] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);

  if (!isCheckoutOpen) return null;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const randomId = `PUR-${Math.floor(100000 + Math.random() * 900000)}`;
    setPlacedOrderId(randomId);
    clearCart();
  };

  const handleClose = () => {
    setPlacedOrderId(null);
    setIsCheckoutOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-[#2B1B1E]/55 backdrop-blur-xs" onClick={handleClose} />

      <div className="relative bg-[#FFFEFC] rounded-[30px] max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#EDE0D6] p-6 sm:p-8 animate-fadeIn">
        <button
          onClick={handleClose}
          aria-label="Close checkout"
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-[#FBF4EE]"
        >
          <X className="w-5 h-5 text-[#2B1B1E]" />
        </button>

        {placedOrderId ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#E7F2EC] text-[#35634D] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#FBF4EE] text-[#A83B48] text-xs font-extrabold uppercase tracking-wider">
              Order Confirmed
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#2B1B1E]">
              Thank you for your order!
            </h2>
            <p className="text-sm text-[#645054] max-w-sm mx-auto">
              Your discreet eco-box is being packed with care. Order ID:{' '}
              <strong className="text-[#2B1B1E]">{placedOrderId}</strong>
            </p>
            <div className="pt-2">
              <button
                onClick={handleClose}
                className="px-8 py-3.5 rounded-full bg-[#2B1B1E] hover:bg-[#A83B48] text-white text-sm font-bold transition-colors"
              >
                Continue Exploring
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} className="space-y-5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A83B48]">
                Express Pan-India Checkout
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#2B1B1E] mt-0.5">
                Delivery &amp; Payment
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="h-11 px-4 rounded-xl bg-[#FBF7F2] border border-[#E7D7CC] text-sm focus:outline-none focus:border-[#A83B48]"
              />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Mobile Number (+91)"
                className="h-11 px-4 rounded-xl bg-[#FBF7F2] border border-[#E7D7CC] text-sm focus:outline-none focus:border-[#A83B48]"
              />
            </div>

            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House / Flat No., Building, Street, Landmark"
              className="w-full h-11 px-4 rounded-xl bg-[#FBF7F2] border border-[#E7D7CC] text-sm focus:outline-none focus:border-[#A83B48]"
            />

            <input
              type="text"
              required
              value={cityPin}
              onChange={(e) => setCityPin(e.target.value)}
              placeholder="City, State & 6-Digit Pincode (e.g. Pune, MH - 411001)"
              className="w-full h-11 px-4 rounded-xl bg-[#FBF7F2] border border-[#E7D7CC] text-sm focus:outline-none focus:border-[#A83B48]"
            />

            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#8C787C]">
                Payment Method
              </label>
              <div className="mt-2 grid grid-cols-3 gap-2.5">
                {(
                  [
                    { id: 'upi', label: 'UPI / GPay / PhonePe', icon: Smartphone },
                    { id: 'card', label: 'RuPay / Card', icon: CreditCard },
                    { id: 'cod', label: 'Cash on Delivery', icon: Banknote },
                  ] as const
                ).map((pm) => {
                  const Icon = pm.icon;
                  return (
                    <button
                      type="button"
                      key={pm.id}
                      onClick={() => setPaymentMethod(pm.id)}
                      className={`p-3 rounded-2xl border text-center flex flex-col items-center gap-1.5 transition-all ${
                        paymentMethod === pm.id
                          ? 'border-[#A83B48] bg-[#FAF0EA] text-[#2B1B1E]'
                          : 'border-[#EDE0D6] text-[#645054] hover:border-[#D6BEB1]'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-[#A83B48]" />
                      <span className="text-[11px] font-bold">{pm.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FBF7F2] border border-[#EDE0D6] flex items-center justify-between">
              <div>
                <div className="text-xs text-[#645054]">
                  {cart.reduce((s, i) => s + i.quantity, 0)} items · Discreet Eco-Friendly Box
                </div>
                <div className="text-xs font-semibold text-[#486F5B] inline-flex items-center gap-1 mt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  100% Secure Payment
                </div>
              </div>
              <div className="text-xl font-extrabold text-[#2B1B1E]">₹{finalTotal}</div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#A83B48] hover:bg-[#2B1B1E] text-white text-sm font-bold transition-colors shadow-sm"
            >
              Pay &amp; Place Order · ₹{finalTotal}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
