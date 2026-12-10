import React, { createContext, useContext, useCallback, useEffect, useMemo, useState } from "react";
import { PRODUCTS, type Product } from "./data/products";

export type LightMode = "morning" | "sunset" | "night";

export interface CartItem {
  key: string;
  productId: string;
  qty: number;
  finish?: string;
  custom?: {
    fabricName: string;
    fabricColor: string;
    baseName: string;
    baseColor: string;
    configName: string;
    unitPrice: number;
  };
  bundle?: string;
  priceOverride?: number;
}

interface Store {
  light: LightMode;
  setLight: (m: LightMode) => void;
  cart: CartItem[];
  addToCart: (
    productId: string,
    opts?: { finish?: string; qty?: number; custom?: CartItem["custom"]; bundle?: string; priceOverride?: number; silent?: boolean }
  ) => void;
  updateQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  moodboard: string[];
  toggleMood: (id: string) => void;
  clearMood: () => void;
  quickViewId: string | null;
  setQuickViewId: (id: string | null) => void;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  moodOpen: boolean;
  setMoodOpen: (v: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  checkoutOpen: boolean;
  setCheckoutOpen: (v: boolean) => void;
  toast: string | null;
  showToast: (msg: string) => void;
  productById: (id: string) => Product;
}

const Ctx = createContext<Store | null>(null);

export const productPrice = (item: CartItem): number => {
  if (typeof item.priceOverride === "number") return item.priceOverride;
  if (item.custom) return item.custom.unitPrice;
  const p = PRODUCTS.find((x) => x.id === item.productId);
  return p ? p.price : 0;
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [light, setLightState] = useState<LightMode>("morning");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [moodboard, setMoodboard] = useState<string[]>(["kura", "lumen"]);
  const [quickViewId, setQuickViewId] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [moodOpen, setMoodOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = React.useRef<number | null>(null);

  const setLight = useCallback((m: LightMode) => {
    setLightState(m);
    document.documentElement.setAttribute("data-theme", m === "morning" ? "morning" : m);
    document.documentElement.classList.add("theme-anim");
    window.setTimeout(() => document.documentElement.classList.remove("theme-anim"), 1000);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "morning");
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setQuickViewId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    // lock scroll when overlays open
    const lock = cartOpen || moodOpen || searchOpen || quickViewId !== null || checkoutOpen;
    document.body.style.overflow = lock ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, moodOpen, searchOpen, quickViewId, checkoutOpen]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const addToCart: Store["addToCart"] = useCallback(
    (productId, opts) => {
      const key =
        productId +
        "|" +
        (opts?.custom
          ? `${opts.custom.fabricName}-${opts.custom.baseName}-${opts.custom.configName}`
          : opts?.finish ?? "std") +
        (opts?.bundle ? `|${opts.bundle}` : "");
      setCart((prev) => {
        const found = prev.find((i) => i.key === key);
        if (found) {
          return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + (opts?.qty ?? 1) } : i));
        }
        return [
          ...prev,
          {
            key,
            productId,
            qty: opts?.qty ?? 1,
            finish: opts?.finish,
            custom: opts?.custom,
            bundle: opts?.bundle,
            priceOverride: opts?.priceOverride,
          },
        ];
      });
      if (opts?.silent) return;
      const p = PRODUCTS.find((x) => x.id === productId);
      showToast(opts?.custom ? `Кастомный ${p?.name} — в корзине` : `${p?.fullName ?? "Объект"} — в корзине`);
    },
    [showToast]
  );

  const updateQty = useCallback((key: string, qty: number) => {
    setCart((prev) =>
      qty <= 0 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, qty } : i))
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleMood = useCallback(
    (id: string) => {
      setMoodboard((prev) => {
        if (prev.includes(id)) return prev.filter((x) => x !== id);
        const p = PRODUCTS.find((x) => x.id === id);
        showToast(`${p?.name ?? "Объект"} — в мудборде`);
        return [...prev, id];
      });
    },
    [showToast]
  );

  const clearMood = useCallback(() => setMoodboard([]), []);

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((s, i) => s + productPrice(i) * i.qty, 0), [cart]);
  const productById = useCallback((id: string) => PRODUCTS.find((p) => p.id === id)!, []);

  const value: Store = {
    light,
    setLight,
    cart,
    addToCart,
    updateQty,
    removeItem,
    clearCart,
    cartCount,
    subtotal,
    moodboard,
    toggleMood,
    clearMood,
    quickViewId,
    setQuickViewId,
    cartOpen,
    setCartOpen,
    moodOpen,
    setMoodOpen,
    searchOpen,
    setSearchOpen,
    checkoutOpen,
    setCheckoutOpen,
    toast,
    showToast,
    productById,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useStore = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore outside provider");
  return s;
};
