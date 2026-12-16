export type CategoryId =
  | 'all'
  | 'bestsellers'
  | 'period-care'
  | 'hair-removal'
  | 'intimate-care'
  | 'combos';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  mrp: number;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryId, 'all' | 'bestsellers'>;
  isBestseller?: boolean;
  badge?: string;
  badgeTone?: 'rose' | 'peach' | 'sage' | 'plum';
  rating: number;
  reviewCount: number;
  image: string;
  variants: ProductVariant[];
  concerns: string[];
  highlights: string[];
  description: string;
  ingredients: string;
  howToUse: string;
}

export interface CartItem {
  key: string; // productId::variantId or custom-box-...
  productId: string;
  variantId: string;
  name: string;
  variantLabel: string;
  price: number;
  mrp: number;
  image: string;
  quantity: number;
  isSubscription?: boolean;
  customSummary?: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  city: string;
  verified: boolean;
  rating: number;
  title: string;
  body: string;
  productId: string;
  productName: string;
  concernTag: string;
  date: string;
}
