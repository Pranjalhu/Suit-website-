"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { byId, STORE, type Product } from "@/lib/data";

export type Line = { id: string; size: string; qty: number };
export type Order = {
  id: string; at: string; items: (Line & { name: string; price: number })[];
  totals: Totals; addr: Record<string, string>; pay: string; status: string; paid: boolean;
};
export type Totals = { sub: number; mrp: number; save: number; ship: number; total: number };

const read = <T,>(k: string, d: T): T => { try { const v = localStorage.getItem("pvc_" + k); return v ? (JSON.parse(v) as T) : d; } catch { return d; } };
const write = (k: string, v: unknown) => { try { localStorage.setItem("pvc_" + k, JSON.stringify(v)); } catch { /* storage unavailable */ } };

export function totalsOf(lines: Line[]): Totals {
  let sub = 0, mrp = 0;
  for (const l of lines) { const p = byId(l.id); if (p) { sub += p.price * l.qty; mrp += p.mrp * l.qty; } }
  const ship = sub === 0 || sub >= STORE.freeShipAbove ? 0 : STORE.shipFee;
  return { sub, mrp, save: mrp - sub, ship, total: sub + ship };
}

type Ctx = {
  ready: boolean; cart: Line[]; wish: string[]; photos: Record<string, string[]>;
  add: (id: string, size: string, qty?: number) => void; setQty: (i: number, q: number) => void; remove: (i: number) => void; clear: () => void;
  toggleWish: (id: string) => void; toast: (msg: string, href?: string, cta?: string) => void;
  orders: () => Order[]; saveOrder: (o: Order) => void; photosOf: (p: Product) => string[];
};
const C = createContext<Ctx | null>(null);
export const useStore = () => { const c = useContext(C); if (!c) throw new Error("StoreProvider missing"); return c; };

export function StoreProvider({ children, photos }: { children: ReactNode; photos: Record<string, string[]> }) {
  const [ready, setReady] = useState(false);
  const [cart, setCart] = useState<Line[]>([]);
  const [wish, setWish] = useState<string[]>([]);
  const [t, setT] = useState<{ msg: string; href?: string; cta?: string; k: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    setCart(read<Line[]>("cart", []).filter((l) => byId(l.id)));
    setWish(read<string[]>("wish", []).filter((id) => byId(id)));
    setReady(true);
  }, []);
  useEffect(() => { if (ready) write("cart", cart); }, [cart, ready]);
  useEffect(() => { if (ready) write("wish", wish); }, [wish, ready]);

  const toast = useCallback((msg: string, href?: string, cta?: string) => {
    setT({ msg, href, cta, k: Date.now() }); clearTimeout(timer.current); timer.current = setTimeout(() => setT(null), 2800);
  }, []);
  const add = useCallback((id: string, size: string, qty = 1) => {
    setCart((c) => {
      const i = c.findIndex((l) => l.id === id && l.size === size);
      if (i < 0) return [...c, { id, size, qty }];
      const n = [...c]; n[i] = { ...n[i], qty: Math.min(10, n[i].qty + qty) }; return n;
    });
    toast("Added to bag", "/cart/", "View bag");
  }, [toast]);
  const value = useMemo<Ctx>(() => ({
    ready, cart, wish, photos, add, toast,
    setQty: (i, q) => setCart((c) => c.map((l, j) => (j === i ? { ...l, qty: Math.max(1, Math.min(10, q)) } : l))),
    remove: (i) => setCart((c) => c.filter((_, j) => j !== i)),
    clear: () => setCart([]),
    toggleWish: (id) => {
      const on = wish.includes(id);
      setWish((w) => (on ? w.filter((x) => x !== id) : w.includes(id) ? w : [...w, id]));
      if (on) toast("Removed from wishlist"); else toast("Saved to wishlist", "/wishlist/", "View");
    },
    orders: () => read<Order[]>("orders", []),
    saveOrder: (o) => write("orders", [o, ...read<Order[]>("orders", []).filter((x) => x.id !== o.id)].slice(0, 30)),
    photosOf: (p) => photos[p.id] ?? [],
  }), [ready, cart, wish, photos, add, toast]);

  return (
    <C.Provider value={value}>
      {children}
      <div role="status" aria-live="polite" className={`pointer-events-none fixed inset-x-0 bottom-20 z-[70] flex justify-center px-4 transition-all duration-300 md:bottom-8 ${t ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
        {t && (
          <div key={t.k} className="pointer-events-auto flex items-center gap-4 rounded-2xl bg-ink px-5 py-3.5 text-[14.5px] text-white shadow-2xl shadow-black/20">
            <span>{t.msg}</span>
            {t.href && <a href={t.href} className="font-semibold text-[#f3c6d4] underline-offset-4 hover:underline">{t.cta}</a>}
          </div>
        )}
      </div>
    </C.Provider>
  );
}
