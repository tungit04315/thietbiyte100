"use client";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { useShop } from "./shop-data";
import { Popup, type Notice } from "./popup";

type Cart = Record<string, number>;
type Ctx = { cart: Cart; count: number; ready: boolean; add: (slug: string, qty?: number, silent?: boolean) => void; set: (slug: string, qty: number) => void; clear: () => void; notify: (title: string, text?: string) => void };
const C = createContext<Ctx | null>(null);
export const useStore = () => useContext(C)!;

export function StoreProvider({ children }: { children: ReactNode }) {
  const { products } = useShop();
  const [cart, setCart] = useState<Cart>({});
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);
  useEffect(() => {
    try { setCart(JSON.parse(localStorage.getItem("cart") || "{}")); } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem("cart", JSON.stringify(cart)); } catch {} }, [cart, ready]);

  const notify = useCallback((title: string, text?: string) => setNotice((n) => ({ title, text, id: (n?.id ?? 0) + 1 })), []);
  const closeNotice = useCallback(() => setNotice(null), []);

  const set = (slug: string, qty: number) => setCart((c) => {
    const next = { ...c };
    if (qty <= 0) delete next[slug]; else next[slug] = Math.min(9999, Math.floor(qty));
    return next;
  });
  const add = (slug: string, qty = 1, silent = false) => {
    setCart((c) => ({ ...c, [slug]: Math.min(9999, (c[slug] || 0) + qty) }));
    if (!silent) notify("Đã thêm vào giỏ hàng", `${products.find((p) => p.slug === slug)?.name ?? "Sản phẩm"} × ${qty}`);
  };
  // Không đếm sản phẩm đã bị ẩn hoặc xóa trong CMS.
  const count = Object.entries(cart).reduce((a, [s, n]) => (products.some((p) => p.slug === s) ? a + n : a), 0);

  return (
    <C.Provider value={{ cart, count, ready, add, set, clear: () => setCart({}), notify }}>
      {children}
      <Popup notice={notice} onClose={closeNotice} />
    </C.Provider>
  );
}
