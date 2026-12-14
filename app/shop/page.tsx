import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopView } from "./ShopView";
import { PRODUCTS } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";

export const metadata: Metadata = { title: "Shop all suits", description: "Browse women's anarkali, sharara, palazzo, Pakistani and daily-wear suits. Filter by size, price and fabric." };
export default function Shop() { return <Suspense fallback={<div className="wrap pb-20 pt-6 md:pt-10"><h1 className="h-display text-[32px] md:text-[44px]">All suits</h1><p className="mt-1 text-sm text-muted">{PRODUCTS.length} products</p><div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4 lg:gap-x-5">{PRODUCTS.map((p) => <ProductCard key={p.id} p={p} />)}</div></div>}><ShopView /></Suspense>; }
