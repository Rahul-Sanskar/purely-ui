import React, { useState } from 'react';
import {
  X,
  Minus,
  Plus,
  Trash2,
  Truck,
  Tag,
  ShoppingBag,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS, UPSELL_PRODUCT_IDS } from '../data/products';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    updateQuantity,
    removeFromCart,
    addToCart,
    cartCount,
    subtotal,
    totalMrp,
    bundleDiscount,
    couponDiscount,
    shippingFee,
    finalTotal,
    freeShippingThreshold,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useStore();

  const [codeInput, setCodeInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  if (!isCartOpen) return null;

  const afterBundle = subtotal - bundleDiscount;
  const remainingForFreeShip = Math.max(0, freeShippingThreshold - afterBundle);
  const shippingProgress = Math.min(100, Math.round((afterBundle / freeShippingThreshold) * 100));
  const totalSavings = Math.max(0, totalMrp - subtotal) + bundleDiscount + couponDiscount;

  const upsells = PRODUCTS.filter(
    (p) => UPSELL_PRODUCT_IDS.includes(p.id) && !cart.some((c) => c.productId === p.id),
  );

  const handleApplyCoupon = (codeToUse?: string) => {
    const target = codeToUse ?? codeInput;
    if (!target.trim()) return;
    const res = applyCoupon(target);
    setCouponFeedback({ ok: res.ok, msg: res.message });
    if (res.ok) setCodeInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#2B1B1E]/45 backdrop-blur-xs"
        onClick={() => setIsCartOpen(false)}
      />

      <aside className="relative w-full max-w-md bg-[#FFFEFC] h-full shadow-2xl flex flex-col animate-slideInRight">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#EFE3DA] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#A83B48]" />
            <h2 className="font-serif font-bold text-2xl text-[#2B1B1E]">
              Your Bag ({cartCount})
            </h2>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            aria-label="Close bag"
            className="p-2 rounded-full hover:bg-[#F9EFE9] text-[#5A474B]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping + Bundle Progress */}
        <div className="px-5 py-3.5 bg-[#FBF7F2] border-b border-[#EFE2D8]">
          <div className="flex items-center justify-between text-xs font-semibold text-[#2B1B1E]">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#A83B48]" />
              {remainingForFreeShip === 0 ? (
                <span className="text-[#486F5B] font-bold">
                  FREE Express Pan-India Shipping unlocked!
                </span>
              ) : (
                <>
                  Add <strong className="text-[#A83B48]">₹{remainingForFreeShip}</strong> more for{' '}
                  <strong>FREE Shipping</strong>
                </>
              )}
            </span>
            <span className="text-[11px] font-bold text-[#786569]">{shippingProgress}%</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-[#EFE2D8] overflow-hidden">
            <div
              style={{ width: `${shippingProgress}%` }}
              className="h-full rounded-full bg-gradient-to-r from-[#D58C7D] to-[#A83B48] transition-all duration-500"
            />
          </div>

          {cartCount > 0 && cartCount < 3 && (
            <p className="mt-2 text-[11px] font-semibold text-[#645054] flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#C58A3A]" />
              Add {3 - cartCount} more item{3 - cartCount > 1 ? 's' : ''} for automatic{' '}
              <strong className="text-[#A83B48]">10% Bundle Savings</strong>!
            </p>
          )}
          {cartCount >= 3 && (
            <p className="mt-2 text-[11px] font-bold text-[#486F5B] flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Extra 10% Auto-Bundle Discount (₹{bundleDiscount}) applied!
            </p>
          )}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {cart.length === 0 ? (
            <div className="py-16 text-center">
              <div className="w-16 h-16 rounded-full bg-[#FBF4EE] text-[#A83B48] flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h3 className="font-serif font-bold text-2xl text-[#2B1B1E]">Your bag is empty</h3>
              <p className="text-sm text-[#786569] mt-1 max-w-xs mx-auto">
                Explore pure unbleached cotton pads, overnight period panties, and Indian botanical
                care.
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="mt-6 px-6 py-3 rounded-full bg-[#2B1B1E] hover:bg-[#A83B48] text-white text-xs font-bold transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3.5">
                {cart.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-3.5 p-3.5 rounded-2xl border border-[#EFE3DA] bg-white"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-xl object-cover shrink-0 bg-[#F2E6DD]"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-serif font-bold text-[16px] text-[#2B1B1E] leading-snug line-clamp-2">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.key)}
                          aria-label="Remove item"
                          className="text-[#9E8C90] hover:text-[#A83B48] p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 mt-1">
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#FBF4EE] text-[#645054]">
                          {item.variantLabel}
                        </span>
                        {item.isSubscription && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E7F2EC] text-[#35634D]">
                            Auto-Care -15%
                          </span>
                        )}
                      </div>

                      {item.customSummary && (
                        <p className="text-[11px] text-[#786569] mt-1">{item.customSummary}</p>
                      )}

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#E7D7CC] bg-white px-1.5 py-0.5">
                          <button
                            onClick={() => updateQuantity(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="w-6 h-6 rounded-full hover:bg-[#FBF4EE] flex items-center justify-center text-[#2B1B1E]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-extrabold w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.key, 1)}
                            aria-label="Increase quantity"
                            className="w-6 h-6 rounded-full hover:bg-[#FBF4EE] flex items-center justify-center text-[#2B1B1E]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="font-extrabold text-sm text-[#2B1B1E]">
                            ₹{item.price * item.quantity}
                          </span>
                          {item.mrp > item.price && (
                            <span className="ml-1.5 text-[11px] text-[#9E8C90] line-through">
                              ₹{item.mrp * item.quantity}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code Box */}
              <div className="p-3.5 rounded-2xl bg-[#FBF7F2] border border-[#EDE0D6]">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#2B1B1E] mb-2">
                  <Tag className="w-3.5 h-3.5 text-[#A83B48]" />
                  Apply Promo Code
                </div>

                {appliedCoupon ? (
                  <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#E7F2EC] text-[#2F6249] text-xs font-bold">
                    <span>
                      {appliedCoupon.code} · {appliedCoupon.label}
                    </span>
                    <button
                      onClick={removeCoupon}
                      className="text-[11px] underline hover:text-[#2B1B1E]"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={codeInput}
                        onChange={(e) => setCodeInput(e.target.value)}
                        placeholder="Enter code (e.g. PURE15)"
                        className="flex-1 h-9 px-3 rounded-xl bg-white border border-[#E7D7CC] text-xs font-semibold uppercase focus:outline-none focus:border-[#A83B48]"
                      />
                      <button
                        onClick={() => handleApplyCoupon()}
                        className="px-4 h-9 rounded-xl bg-[#2B1B1E] hover:bg-[#A83B48] text-white text-xs font-bold transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {['PURE15', 'FIRST20'].map((code) => (
                        <button
                          key={code}
                          onClick={() => handleApplyCoupon(code)}
                          className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white border border-dashed border-[#D8B4A6] text-[#A83B48] hover:bg-[#FAF0EA]"
                        >
                          Tap to apply: {code}
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {couponFeedback && !appliedCoupon && (
                  <p
                    className={`mt-1.5 text-[11px] font-semibold ${
                      couponFeedback.ok ? 'text-[#486F5B]' : 'text-[#A83B48]'
                    }`}
                  >
                    {couponFeedback.msg}
                  </p>
                )}
              </div>

              {/* Upsells */}
              {upsells.length > 0 && (
                <div className="pt-2">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#8C787C] mb-2.5">
                    Complete Your Ritual
                  </h4>
                  <div className="space-y-2.5">
                    {upsells.map((up) => (
                      <div
                        key={up.id}
                        className="flex items-center justify-between gap-3 p-2.5 rounded-2xl bg-[#FBF7F2] border border-[#EFE2D8]"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={up.image}
                            alt={up.name}
                            className="w-12 h-12 rounded-xl object-cover bg-[#F2E6DD] shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#2B1B1E] truncate">{up.name}</p>
                            <p className="text-xs font-extrabold text-[#A83B48]">
                              ₹{up.variants[0].price}{' '}
                              <span className="text-[10px] font-normal text-[#9E8C90] line-through">
                                ₹{up.variants[0].mrp}
                              </span>
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            addToCart(
                              {
                                key: `${up.id}::${up.variants[0].id}`,
                                productId: up.id,
                                variantId: up.variants[0].id,
                                name: up.name,
                                variantLabel: up.variants[0].label,
                                price: up.variants[0].price,
                                mrp: up.variants[0].mrp,
                                image: up.image,
                              },
                              true,
                            )
                          }
                          className="px-3.5 py-1.5 rounded-full bg-white border border-[#DFC6B9] hover:bg-[#2B1B1E] hover:text-white hover:border-[#2B1B1E] text-xs font-bold text-[#2B1B1E] transition-colors shrink-0"
                        >
                          + Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Sticky Footer */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-[#EFE3DA] bg-white space-y-3">
            <div className="space-y-1.5 text-xs text-[#645054]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-[#2B1B1E]">₹{subtotal}</span>
              </div>
              {bundleDiscount > 0 && (
                <div className="flex justify-between text-[#486F5B] font-semibold">
                  <span>Auto-Bundle 10% Savings</span>
                  <span>-₹{bundleDiscount}</span>
                </div>
              )}
              {couponDiscount > 0 && (
                <div className="flex justify-between text-[#486F5B] font-semibold">
                  <span>Promo ({appliedCoupon?.code})</span>
                  <span>-₹{couponDiscount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Express Shipping</span>
                <span className="font-bold text-[#486F5B]">
                  {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                </span>
              </div>
            </div>

            {totalSavings > 0 && (
              <div className="px-3 py-1.5 rounded-xl bg-[#FAF0EA] text-[#A83B48] text-xs font-bold text-center">
                You are saving ₹{totalSavings} on this order!
              </div>
            )}

            <button
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
              className="w-full py-3.5 px-6 rounded-full bg-[#2B1B1E] hover:bg-[#A83B48] text-white text-sm font-bold flex items-center justify-between transition-colors shadow-sm"
            >
              <span>Proceed to Checkout</span>
              <span className="inline-flex items-center gap-1.5">
                ₹{finalTotal}
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
