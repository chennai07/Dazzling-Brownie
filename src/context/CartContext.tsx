import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem, Product } from '../types';
import { clampQuantity } from '../utils/format';

const CART_STORAGE_KEY = 'dazzling_brownie_cart_v1';

interface CartContextValue {
  items: CartItem[];
  isCartOpen: boolean;
  totalItems: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addToCart: (product: Product, quantity?: number, isEggless?: boolean) => void;
  removeFromCart: (productId: string, isEggless?: boolean) => void;
  updateQuantity: (productId: string, quantity: number, isEggless?: boolean) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [items]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const toggleCart = useCallback(() => setIsCartOpen((prev) => !prev), []);

  const addToCart = useCallback(
    (product: Product, quantity = 1, isEggless = false) => {
      const safeQty = clampQuantity(quantity);
      setItems((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.product.id === product.id && Boolean(item.isEggless) === isEggless
        );
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: clampQuantity(updated[existingIndex].quantity + safeQty),
          };
          return updated;
        }
        return [...prev, { product, quantity: safeQty, isEggless }];
      });
    },
    []
  );

  const removeFromCart = useCallback((productId: string, isEggless = false) => {
    setItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && Boolean(item.isEggless) === isEggless)
      )
    );
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number, isEggless = false) => {
      if (quantity <= 0) {
        removeFromCart(productId, isEggless);
        return;
      }
      const safeQty = clampQuantity(quantity);
      setItems((prev) =>
        prev.map((item) =>
          item.product.id === productId && Boolean(item.isEggless) === isEggless
            ? { ...item, quantity: safeQty }
            : item
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  // Complimentary insulated delivery above ₹1,999
  const deliveryFee = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal >= 1999 ? 0 : 120;
  }, [subtotal]);

  const total = subtotal + deliveryFee;

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        totalItems,
        subtotal,
        deliveryFee,
        total,
        openCart,
        closeCart,
        toggleCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
