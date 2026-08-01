"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  qty: number;
};

type ToastItem = {
  id: number;
  message: string;
  type: "success" | "info" | "error";
};

type AppContextType = {
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (item: Omit<CartItem, "qty">) => void;
  removeFromCart: (id: string) => void;
  changeQty: (id: string, delta: number) => void;
  clearCart: () => void;
  toast: (message: string, type?: ToastItem["type"]) => void;
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastId = useRef(0);

  const toast = useCallback(
    (message: string, type: ToastItem["type"] = "success") => {
      const id = ++toastId.current;
      setToasts((prev) => [...prev, { id, message, type }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    },
    []
  );

  const addToCart = useCallback(
    (item: Omit<CartItem, "qty">) => {
      setCart((prev) => {
        const existing = prev.find((c) => c.id === item.id);
        if (existing) {
          return prev.map((c) =>
            c.id === item.id ? { ...c, qty: c.qty + 1 } : c
          );
        }
        return [...prev, { ...item, qty: 1 }];
      });
      toast(`${item.name} added to cart`, "success");
    },
    [toast]
  );

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const changeQty = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const value = useMemo<AppContextType>(() => {
    const cartCount = cart.reduce((n, c) => n + c.qty, 0);
    const cartTotal = cart.reduce((n, c) => n + c.qty * c.price, 0);
    return {
      cart,
      cartCount,
      cartTotal,
      addToCart,
      removeFromCart,
      changeQty,
      clearCart,
      toast,
    };
  }, [cart, addToCart, removeFromCart, changeQty, clearCart, toast]);

  return (
    <AppContext.Provider value={value}>
      {children}
      {/* Toast container */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed bottom-24 right-4 z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3 sm:right-6 sm:bottom-6"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className="toast-in glass flex items-center gap-3 rounded-2xl border-l-4 border-l-accent bg-charcoal/90 px-4 py-3 shadow-2xl shadow-black/50"
            role="status"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent">
              {t.type === "success" && <span aria-hidden>✓</span>}
              {t.type === "info" && <span aria-hidden>i</span>}
              {t.type === "error" && <span aria-hidden>!</span>}
            </span>
            <p className="text-sm text-white">{t.message}</p>
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
