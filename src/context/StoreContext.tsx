import React, { createContext, useContext, useEffect, useState } from 'react';
import { PRODUCTS, Product } from '../data/products';

export type PageRoute = 'home' | 'products' | 'product-detail' | 'about' | 'cart' | 'contact';

export interface CartItem {
  id: string;
  productId: string;
  mode: 'b2b' | 'b2c';
  quantity: number; // units for b2c, kg for b2b
}

interface StoreContextValue {
  route: PageRoute;
  selectedProductId: string;
  selectedProduct: Product;
  cart: CartItem[];
  b2bItems: CartItem[];
  b2cItems: CartItem[];
  cartBadgeCount: number;
  b2bTotalUsd: number;
  b2cTotalVnd: number;
  contactPrefillNote: string;
  toastMessage: string | null;
  navigate: (nextRoute: PageRoute, options?: { productId?: string; prefillNote?: string }) => void;
  addToCart: (productId: string, mode: 'b2b' | 'b2c', quantity: number) => void;
  updateItemQuantity: (itemId: string, delta: number) => void;
  removeItem: (itemId: string) => void;
  clearB2cCart: () => void;
  clearToast: () => void;
  setContactPrefillNote: (note: string) => void;
}

const INITIAL_CART: CartItem[] = [
  { id: 'que-thanh-yen-bai::b2b', productId: 'que-thanh-yen-bai', mode: 'b2b', quantity: 500 },
  { id: 'hoa-hoi-lang-son::b2c', productId: 'hoa-hoi-lang-son', mode: 'b2c', quantity: 2 },
  { id: 'tieu-den-phu-quoc::b2c', productId: 'tieu-den-phu-quoc', mode: 'b2c', quantity: 1 },
];

const CART_STORAGE_KEY = 'moc_que_viet_cart_v1';

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<PageRoute>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('que-thanh-yen-bai');
  const [contactPrefillNote, setContactPrefillNote] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Fallback to initial Stitch cart items
    }
    return INITIAL_CART;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigate = (
    nextRoute: PageRoute,
    options?: { productId?: string; prefillNote?: string }
  ) => {
    if (options?.productId) {
      setSelectedProductId(options.productId);
    }
    if (options?.prefillNote !== undefined) {
      setContactPrefillNote(options.prefillNote);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (productId: string, mode: 'b2b' | 'b2c', quantity: number) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const id = `${productId}::${mode}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { id, productId, mode, quantity }];
    });
    const unitLabel = mode === 'b2b' ? `${quantity} kg (B2B FOB)` : `${quantity} × ${product.b2cUnit}`;
    setToastMessage(`Đã thêm ${product.shortName} · ${unitLabel} vào giỏ hàng`);
  };

  const updateItemQuantity = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id !== itemId) return item;
          const product = PRODUCTS.find((p) => p.id === item.productId);
          const minQty = item.mode === 'b2b' ? product?.b2bMoqKg ?? 50 : 1;
          const nextQty = item.quantity + delta;
          if (nextQty < minQty) {
            return { ...item, quantity: minQty };
          }
          return { ...item, quantity: nextQty };
        })
    );
  };

  const removeItem = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
  };

  const clearB2cCart = () => {
    setCart((prev) => prev.filter((item) => item.mode !== 'b2c'));
  };

  const b2bItems = cart.filter((item) => item.mode === 'b2b');
  const b2cItems = cart.filter((item) => item.mode === 'b2c');

  const cartBadgeCount = cart.length;

  const b2bTotalUsd = b2bItems.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    return sum + (product ? product.b2bPriceUsdPerKg * item.quantity : 0);
  }, 0);

  const b2cTotalVnd = b2cItems.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    return sum + (product ? product.b2cPriceVnd * item.quantity : 0);
  }, 0);

  const selectedProduct =
    PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  return (
    <StoreContext.Provider
      value={{
        route,
        selectedProductId,
        selectedProduct,
        cart,
        b2bItems,
        b2cItems,
        cartBadgeCount,
        b2bTotalUsd,
        b2cTotalVnd,
        contactPrefillNote,
        toastMessage,
        navigate,
        addToCart,
        updateItemQuantity,
        removeItem,
        clearB2cCart,
        clearToast: () => setToastMessage(null),
        setContactPrefillNote,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
