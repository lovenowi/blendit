"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { CartLine } from "./types";
import { track } from "./analytics";

/** Codes promo actifs — première commande via la lettre du comptoir */
const PROMO_CODES: Record<string, number> = {
  BIENVENUE10: 0.1,
};

interface CartContextValue {
  items: CartLine[];
  count: number;
  subtotal: number;
  /** Remise appliquée (€) */
  discount: number;
  /** Total après remise, hors livraison */
  total: number;
  promoCode: string | null;
  applyPromo: (code: string) => boolean;
  removePromo: () => void;
  /** Incrémenté à chaque ajout — ouvre le mini-panier */
  pulse: number;
  /** Dernière ligne ajoutée (pour le mini-panier) */
  lastAdded: CartLine | null;
  add: (line: Omit<CartLine, "quantity">, quantity?: number) => void;
  remove: (key: string) => void;
  setQuantity: (key: string, quantity: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "blendit-cart-v2";
const PROMO_KEY = "blendit-promo";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [pulse, setPulse] = useState(0);
  const [lastAdded, setLastAdded] = useState<CartLine | null>(null);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) setItems(JSON.parse(stored) as CartLine[]);
      const promo = window.localStorage.getItem(PROMO_KEY);
      if (promo && PROMO_CODES[promo]) setPromoCode(promo);
    } catch {
      /* localStorage indisponible : panier en mémoire seulement */
    }
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* noop */
    }
  }, [items]);

  const add = useCallback((line: Omit<CartLine, "quantity">, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.key === line.key);
      if (existing) {
        return prev.map((i) =>
          i.key === line.key ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { ...line, quantity }];
    });
    setLastAdded({ ...line, quantity });
    setPulse((p) => p + 1);
    track("add_to_cart", {
      value: line.unitPrice * quantity,
      items: [{ item_id: line.key, item_name: line.name, price: line.unitPrice, quantity }],
    });
  }, []);

  const remove = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const setQuantity = useCallback(
    (key: string, quantity: number) => {
      if (quantity <= 0) {
        remove(key);
        return;
      }
      setItems((prev) => prev.map((i) => (i.key === key ? { ...i, quantity } : i)));
    },
    [remove]
  );

  const clear = useCallback(() => {
    setItems([]);
    setPromoCode(null);
    try {
      window.localStorage.removeItem(PROMO_KEY);
    } catch {
      /* noop */
    }
  }, []);

  const applyPromo = useCallback((code: string) => {
    const normalized = code.trim().toUpperCase();
    if (!PROMO_CODES[normalized]) return false;
    setPromoCode(normalized);
    try {
      window.localStorage.setItem(PROMO_KEY, normalized);
    } catch {
      /* noop */
    }
    return true;
  }, []);

  const removePromo = useCallback(() => {
    setPromoCode(null);
    try {
      window.localStorage.removeItem(PROMO_KEY);
    } catch {
      /* noop */
    }
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const subtotal = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
    const count = items.reduce((s, i) => s + i.quantity, 0);
    const rate = promoCode ? (PROMO_CODES[promoCode] ?? 0) : 0;
    const discount = Math.round(subtotal * rate * 100) / 100;
    return {
      items,
      count,
      subtotal,
      discount,
      total: subtotal - discount,
      promoCode,
      applyPromo,
      removePromo,
      pulse,
      lastAdded,
      add,
      remove,
      setQuantity,
      clear,
    };
  }, [items, promoCode, pulse, lastAdded, add, remove, setQuantity, clear, applyPromo, removePromo]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart doit être utilisé dans <CartProvider>");
  return ctx;
}
