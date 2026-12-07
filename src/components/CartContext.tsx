"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type CartItem = {
  slug: string;
  nom: string;
  couleur: string;
  prix: number;
  qty: number;
};

type Ctx = {
  items: CartItem[];
  add: (i: Omit<CartItem, "qty">) => void;
  setQty: (slug: string, couleur: string, qty: number) => void;
  clear: () => void;
  count: number;
  total: number;
};

const CartContext = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [pret, setPret] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("panier");
      if (saved) setItems(JSON.parse(saved));
    } catch {}
    setPret(true);
  }, []);

  useEffect(() => {
    if (!pret) return;
    try {
      localStorage.setItem("panier", JSON.stringify(items));
    } catch {}
  }, [items, pret]);

  const add: Ctx["add"] = (i) =>
    setItems((prev) => {
      const ex = prev.find((x) => x.slug === i.slug && x.couleur === i.couleur);
      if (ex)
        return prev.map((x) => (x === ex ? { ...x, qty: x.qty + 1 } : x));
      return [...prev, { ...i, qty: 1 }];
    });

  const setQty: Ctx["setQty"] = (slug, couleur, qty) =>
    setItems((prev) =>
      prev
        .map((x) => (x.slug === slug && x.couleur === couleur ? { ...x, qty } : x))
        .filter((x) => x.qty > 0)
    );

  const clear = () => setItems([]);
  const count = items.reduce((n, x) => n + x.qty, 0);
  const total = items.reduce((n, x) => n + x.qty * x.prix, 0);

  return (
    <CartContext.Provider value={{ items, add, setQty, clear, count, total }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart doit être dans CartProvider");
  return ctx;
}