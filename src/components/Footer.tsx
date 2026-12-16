import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Instagram, Mail, ShieldCheck, Phone } from 'lucide-react';
import { CategoryId } from '../types';
import { useStore } from '../context/StoreContext';

interface FooterProps {
  onSelectCategory: (cat: CategoryId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory }) => {
  const { setIsTrackOrderOpen } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  const jumpCategory = (cat: CategoryId) => {
    onSelectCategory(cat);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F6EDE5] border-t border-[#EBDAD0] text-[#2B1B1E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Club Invitation Banner */}
        <div className="rounded-[28px] bg-[#FFFEFC] border border-[#EDE0D6] p-7 sm:p-10 mb-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xs">
          <div className="max-w-xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A83B48]">
              Join The Purely Club
            </span>
            <h3 className="font-serif text-3xl sm:text-[34px] font-bold text-[#2B1B1E] mt-1 leading-tight">
              Get Flat 15% Off Your First Hygiene Box
            </h3>
            <p className="text-sm text-[#6E5A5E] mt-1.5">
              Zero spam — receive honest wellness guides, menstrual health notes from Indian
              gynecologists, and early festive access.
            </p>
          </div>

          <div className="w-full lg:w-auto lg:min-w-[410px]">
            {subscribed ? (
              <div className="flex items-center gap-2.5 p-4 rounded-2xl bg-[#E7F2EC] text-[#2F6249] text-sm font-bold">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                Welcome to the club! Use code <span className="underline">PURE15</span> at checkout.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 h-12 px-5 rounded-full bg-[#FBF7F2] border border-[#E7D7CC] text-sm text-[#2B1B1E] placeholder:text-[#9A8589] focus:outline-none focus:border-[#A83B48]"
                />
                <button
                  type="submit"
                  className="h-12 px-6 rounded-full bg-[#2B1B1E] hover:bg-[#A83B48] text-white text-xs font-bold tracking-wide inline-flex items-center justify-center gap-2 transition-colors shrink-0"
                >
                  Unlock 15% Off
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-8 pb-12 border-b border-[#E7D6CA]">
          <div className="col-span-2 lg:col-span-4 pr-4">
            <div className="flex items-baseline gap-1">
              <span className="font-serif text-4xl font-bold text-[#2B1B1E] leading-none">
                purely
              </span>
              <span className="w-2 h-2 rounded-full bg-[#A83B48]" />
            </div>
            <p className="mt-3.5 text-sm text-[#645054] leading-relaxed max-w-sm">
              An Indian feminine hygiene &amp; period wellness brand crafted with 100% unbleached
              cotton and clean dermatologist-tested botanicals.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#catalog"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white border border-[#E7D6CA] flex items-center justify-center text-[#2B1B1E] hover:bg-[#A83B48] hover:text-white hover:border-[#A83B48] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="mailto:care@purelyindia.com"
                aria-label="Email support"
                className="w-9 h-9 rounded-full bg-white border border-[#E7D6CA] flex items-center justify-center text-[#2B1B1E] hover:bg-[#A83B48] hover:text-white hover:border-[#A83B48] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="tel:+9118001204455"
                aria-label="Phone support"
                className="w-9 h-9 rounded-full bg-white border border-[#E7D6CA] flex items-center justify-center text-[#2B1B1E] hover:bg-[#A83B48] hover:text-white hover:border-[#A83B48] transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2B1B1E] mb-4">
              Shop
            </h4>
            <ul className="space-y-2.5 text-sm text-[#645054]">
              <li>
                <button onClick={() => jumpCategory('period-care')} className="hover:text-[#A83B48]">
                  Period Care &amp; Cotton Pads
                </button>
              </li>
              <li>
                <button onClick={() => jumpCategory('hair-removal')} className="hover:text-[#A83B48]">
                  Hair Removal &amp; Razors
                </button>
              </li>
              <li>
                <button onClick={() => jumpCategory('intimate-care')} className="hover:text-[#A83B48]">
                  Intimate Wellness
                </button>
              </li>
              <li>
                <button onClick={() => jumpCategory('combos')} className="hover:text-[#A83B48]">
                  Curated Kits &amp; Value Combos
                </button>
              </li>
              <li>
                <a href="#build-box" className="hover:text-[#A83B48]">
                  Build Your Custom Box
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2B1B1E] mb-4">
              Our Craft
            </h4>
            <ul className="space-y-2.5 text-sm text-[#645054]">
              <li>
                <a href="#why-purely" className="hover:text-[#A83B48]">
                  Why Unbleached Cotton
                </a>
              </li>
              <li>
                <a href="#why-purely" className="hover:text-[#A83B48]">
                  Rash-Free Guarantee
                </a>
              </li>
              <li>
                <a href="#why-purely" className="hover:text-[#A83B48]">
                  Made in India Standards
                </a>
              </li>
              <li>
                <a href="#why-purely" className="hover:text-[#A83B48]">
                  Botanical Glossary
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2B1B1E] mb-4">
              Customer Care
            </h4>
            <ul className="space-y-2.5 text-sm text-[#645054]">
              <li>
                <button
                  onClick={() => setIsTrackOrderOpen(true)}
                  className="hover:text-[#A83B48] font-semibold"
                >
                  Track My Order
                </button>
              </li>
              <li>care@purelyindia.com</li>
              <li>Mon – Sat · 10:00 AM – 7:00 PM IST</li>
              <li className="pt-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#486F5B]">
                  <ShieldCheck className="w-4 h-4" />
                  100% Discreet Pan-India Delivery
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#786569]">
          <p>
            © {new Date().getFullYear()} Purely Wellness India Pvt. Ltd. · Made in India.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {['UPI / GPay', 'PhonePe', 'RuPay', 'Visa / Mastercard', 'Cash on Delivery'].map(
              (pay) => (
                <span
                  key={pay}
                  className="px-2.5 py-1 rounded-md bg-white border border-[#EAE0D7] text-[11px] font-bold text-[#5A474B]"
                >
                  {pay}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
