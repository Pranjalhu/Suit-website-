import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopView } from "./ShopView";

export const metadata: Metadata = { title: "Shop all suits", description: "Browse women's anarkali, sharara, palazzo, Pakistani and daily-wear suits. Filter by size, price and fabric." };
export default function Shop() { return <Suspense fallback={<div className="wrap min-h-[60vh] py-10" />}><ShopView /></Suspense>; }
