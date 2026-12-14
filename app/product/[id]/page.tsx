import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, byId } from "@/lib/data";
import { ProductView } from "./ProductView";

export const dynamicParams = false;
export function generateStaticParams() { return PRODUCTS.map((p) => ({ id: p.id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = byId((await params).id);
  return p ? { title: p.name, description: `${p.name} — ${p.fabric}. ${p.desc}` } : {};
}
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const p = byId((await params).id);
  if (!p) notFound();
  return <ProductView id={p.id} />;
}
