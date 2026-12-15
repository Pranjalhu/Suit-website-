"use client";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { STORE_SHOW_DISCOUNTS, byId, inr } from "@/lib/data";
import { ProductImage } from "@/components/ProductImage";
import { Summary } from "@/components/Summary";
import { totalsOf, useStore } from "@/components/store";

export default function Cart() {
  const { ready, cart, setQty, remove } = useStore();
  if (!ready) return <div className="wrap min-h-[60vh]" />;
  if (!cart.length) return (
    <div className="wrap grid min-h-[60vh] place-items-center py-16 text-center">
      <div><span className="mx-auto grid size-20 place-items-center rounded-full bg-brand-soft text-brand"><ShoppingBag className="size-9" /></span>
        <h1 className="h-display mt-6 text-3xl">Your bag is empty</h1><p className="mt-2 text-muted">Explore our latest suits and add your favourites.</p><Link href="/shop/" className="btn btn-brand mt-7 px-8">Start shopping</Link></div>
    </div>
  );
  const t = totalsOf(cart);
  return (
    <div className="wrap pb-24 pt-6 md:pt-10">
      <h1 className="h-display text-[32px] md:text-[44px]">Shopping bag <span className="text-muted">({cart.reduce((a, l) => a + l.qty, 0)})</span></h1>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div className="divide-y divide-line border-y border-line">
          {cart.map((l, i) => { const p = byId(l.id)!; return (
            <div key={`${l.id}-${l.size}`} className="flex gap-4 py-5">
              <Link href={`/product/${p.id}/`} className="aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-2xl bg-surface md:w-28"><ProductImage p={p} /></Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex justify-between gap-3"><Link href={`/product/${p.id}/`} className="font-semibold leading-snug">{p.name}</Link><b className="shrink-0">{inr(p.price * l.qty)}</b></div>
                <p className="mt-1 text-[13.5px] text-muted">Size {l.size} · {p.fabric} {STORE_SHOW_DISCOUNTS && <>· <s>{inr(p.mrp * l.qty)}</s></>}</p>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex items-center rounded-full border border-line">
                    <button onClick={() => setQty(i, l.qty - 1)} className="grid size-10 place-items-center" aria-label="Decrease"><Minus className="size-4" /></button><span className="w-7 text-center text-sm font-semibold">{l.qty}</span><button onClick={() => setQty(i, l.qty + 1)} className="grid size-10 place-items-center" aria-label="Increase"><Plus className="size-4" /></button>
                  </div>
                  <button onClick={() => remove(i)} className="flex h-10 items-center gap-1.5 rounded-full px-3 text-[13.5px] font-medium text-muted hover:bg-surface hover:text-bad"><Trash2 className="size-4" /> Remove</button>
                </div>
              </div>
            </div>); })}
        </div>
        <div className="lg:sticky lg:top-36"><Summary t={t}><Link href="/checkout/" className="btn btn-brand mt-5 h-14 w-full">Proceed to checkout</Link></Summary></div>
      </div>
    </div>
  );
}
