export type ProductCategory =
  | 'All'
  | 'Signature Cakes'
  | 'Artisan Brownies'
  | 'Entremets & Tarts'
  | 'Cheesecakes'
  | 'Celebration Boxes';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, 'All'>;
  price: number;
  originalPrice?: number;
  weight: string;
  servings: string;
  description: string;
  tastingNotes: string[];
  ingredients: string[];
  allergens: string[];
  image: string;
  badge?: string;
  featured?: boolean;
  bestSeller?: boolean;
  rating: number;
  reviewCount: number;
  egglessAvailable?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  isEggless?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  occasion: string;
  rating: number;
  quote: string;
  orderedItem: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'info' | 'error';
}
