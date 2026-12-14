"use client";
import Link from "next/link";
import { Heart } from "lucide-react";
import { byId } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/components/store";

export default function Wishlist() {
  const { ready, wish } = useStore();
  const list = wish.map(byId).filter((p) => !!p);
  if (!ready) return <div className="min-h-[60vh]" />;
  return (
    <div className="wrap pb-24 pt-6 md:pt-10">
      <h1 className="h-display text-[32px] md:text-[44px]">Wishlist <span className="text-muted">({list.length})</span></h1>
      {list.length ? <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-5">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div> : (
        <div className="grid min-h-[45vh] place-items-center text-center"><div><span className="mx-auto grid size-20 place-items-center rounded-full bg-brand-soft text-brand"><Heart className="size-9" /></span><h2 className="h-display mt-6 text-2xl">Your wishlist is empty</h2><p className="mt-2 text-muted">Tap the heart on any suit to save it here.</p><Link href="/shop/" className="btn btn-brand mt-6">Browse suits</Link></div></div>
      )}
    </div>
  );
}
