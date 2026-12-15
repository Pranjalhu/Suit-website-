"use client";
import Link from "next/link";
import { Heart } from "lucide-react";
import { STORE_SHOW_DISCOUNTS, catLabel, inr, off, type Product } from "@/lib/data";
import { ProductImage } from "./ProductImage";
import { useStore } from "./store";

export function ProductCard({ p, eager }: { p: Product; eager?: boolean }) {
  const { wish, toggleWish } = useStore();
  const on = wish.includes(p.id);
  return (
    <div className="group relative">
      <Link href={`/product/${p.id}/`} className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-surface" aria-label={p.name}>
        <ProductImage p={p} eager={eager} className="transition duration-700 group-hover:scale-[1.04]" />
        <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 max-md:hidden"><ProductImage p={p} i={1} /></div>
        {p.tag && <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide ${p.tag === "Festive" ? "bg-gold text-white" : p.tag === "New" ? "bg-white text-ink" : "bg-brand text-white"}`}>{p.tag}</span>}
        {STORE_SHOW_DISCOUNTS && <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-ok backdrop-blur">{off(p)}% OFF</span>}
      </Link>
      <button onClick={() => toggleWish(p.id)} aria-label={on ? "Remove from wishlist" : "Add to wishlist"} aria-pressed={on}
        className="absolute right-2.5 top-2.5 grid size-10 place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur transition hover:scale-105 active:scale-95">
        <Heart className={`size-[18px] transition ${on ? "fill-brand text-brand" : "text-ink"}`} strokeWidth={1.8} />
      </button>
      <Link href={`/product/${p.id}/`} className="block px-0.5 pt-3">
        <p className="text-xs font-medium text-muted">{catLabel(p.cat)}</p>
        <h3 className="mt-0.5 line-clamp-1 text-[14.5px] font-semibold text-ink">{p.name}</h3>
        <p className="mt-1 flex items-baseline gap-2"><b className="text-[15.5px]">{inr(p.price)}</b>{STORE_SHOW_DISCOUNTS && <s className="text-[13px] text-muted">{inr(p.mrp)}</s>}</p>
      </Link>
    </div>
  );
}
