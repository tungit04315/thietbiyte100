"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Cart = Record<string, number>;
type Ctx = { cart: Cart; count: number; ready: boolean; add: (slug: string, qty?: number) => void; set: (slug: string, qty: number) => void; clear: () => void; toast: (m: string) => void };
const C = createContext<Ctx | null>(null);
export const useStore = () => useContext(C)!;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>({});
  const [ready, setReady] = useState(false);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    try { setCart(JSON.parse(localStorage.getItem("cart") || "{}")); } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem("cart", JSON.stringify(cart)); } catch {} }, [cart, ready]);
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(""), 3500); return () => clearTimeout(t); }, [msg]);

  const set = (slug: string, qty: number) => setCart((c) => {
    const next = { ...c };
    if (qty <= 0) delete next[slug]; else next[slug] = Math.min(9999, Math.floor(qty));
    return next;
  });
  const add = (slug: string, qty = 1) => { setCart((c) => ({ ...c, [slug]: Math.min(9999, (c[slug] || 0) + qty) })); setMsg("Đã thêm sản phẩm vào giỏ hàng"); };
  const count = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <C.Provider value={{ cart, count, ready, add, set, clear: () => setCart({}), toast: setMsg }}>
      {children}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex justify-center px-4 lg:bottom-8">
        {msg && <p className="drop-in pointer-events-auto rounded-xl bg-navy px-5 py-3 text-sm text-white shadow-lg">{msg}</p>}
      </div>
    </C.Provider>
  );
}
