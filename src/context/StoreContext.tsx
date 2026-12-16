import React, { createContext, useContext, useState, useMemo } from 'react';
import { CartItem, Product } from '../types';
import { PRODUCTS } from '../data/products';

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  isTrackOrderOpen: boolean;
  setIsTrackOrderOpen: (open: boolean) => void;
  couponCode: string;
  appliedCoupon: { code: string; discountPercent: number; label: string } | null;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  addToCart: (item: Omit<CartItem, 'quantity'>, openDrawer?: boolean) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  cartCount: number;
  subtotal: number;
  totalMrp: number;
  bundleDiscount: number;
  couponDiscount: number;
  shippingFee: number;
  finalTotal: number;
  freeShippingThreshold: number;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const FREE_SHIPPING_THRESHOLD = 499;

const VALID_COUPONS: Record<string, { discountPercent: number; label: string }> = {
  PURE15: { discountPercent: 15, label: '15% First-Order Club Discount' },
  FIRST20: { discountPercent: 20, label: '20% Welcome Offer' },
  PURE3: { discountPercent: 20, label: '20% Bundle Savings' },
};

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Pre-seed 1 bestseller so the user can immediately inspect a rich cart drawer if they click the bag, or add more seamlessly
  const [cart, setCart] = useState<CartItem[]>([
    {
      key: `${PRODUCTS[0].id}::${PRODUCTS[0].variants[0].id}`,
      productId: PRODUCTS[0].id,
      variantId: PRODUCTS[0].variants[0].id,
      name: PRODUCTS[0].name,
      variantLabel: PRODUCTS[0].variants[0].label,
      price: PRODUCTS[0].variants[0].price,
      mrp: PRODUCTS[0].variants[0].mrp,
      image: PRODUCTS[0].image,
      quantity: 1,
    },
  ]);
  const [wishlist, setWishlist] = useState<string[]>(['period-panties-high-waist']);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isTrackOrderOpen, setIsTrackOrderOpen] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discountPercent: number;
    label: string;
  } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const addToCart = (item: Omit<CartItem, 'quantity'>, openDrawer = true) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.key === item.key);
      if (existing) {
        return prev.map((c) => (c.key === item.key ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    if (openDrawer) {
      setIsCartOpen(true);
    } else {
      showToast(`Added "${item.name}" to your bag`);
    }
  };

  const updateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    setCouponCode('');
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? 'Removed from wishlist' : 'Saved to your wishlist');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const applyCoupon = (rawCode: string) => {
    const normalized = rawCode.trim().toUpperCase();
    const match = VALID_COUPONS[normalized];
    if (!match) {
      return { ok: false, message: 'Try code PURE15 or FIRST20' };
    }
    setCouponCode(normalized);
    setAppliedCoupon({ code: normalized, ...match });
    return { ok: true, message: `${normalized} applied — ${match.label}!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
  };

  const totals = useMemo(() => {
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const totalMrp = cart.reduce((acc, item) => acc + item.mrp * item.quantity, 0);
    // Automatic Plush-style tiered bundle discount: Buy 3+ items -> extra 10% auto-bundle bonus
    const bundleDiscount = cartCount >= 3 ? Math.round(subtotal * 0.1) : 0;
    const afterBundle = subtotal - bundleDiscount;
    const couponDiscount = appliedCoupon
      ? Math.round((afterBundle * appliedCoupon.discountPercent) / 100)
      : 0;
    const afterDiscounts = Math.max(0, afterBundle - couponDiscount);
    const shippingFee = afterDiscounts === 0 || afterDiscounts >= FREE_SHIPPING_THRESHOLD ? 0 : 49;
    const finalTotal = afterDiscounts + shippingFee;

    return {
      cartCount,
      subtotal,
      totalMrp,
      bundleDiscount,
      couponDiscount,
      shippingFee,
      finalTotal,
    };
  }, [cart, appliedCoupon]);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        isCartOpen,
        setIsCartOpen,
        quickViewProduct,
        setQuickViewProduct,
        isSearchOpen,
        setIsSearchOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isTrackOrderOpen,
        setIsTrackOrderOpen,
        couponCode,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        toastMessage,
        showToast,
        ...totals,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
};
