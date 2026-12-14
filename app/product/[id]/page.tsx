import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, STORE, byId } from "@/lib/data";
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
  const ld = {
    "@context": "https://schema.org", "@type": "Product", name: p.name, sku: p.id.toUpperCase(), description: p.desc, material: p.fabric,
    brand: { "@type": "Brand", name: STORE.name },
    offers: { "@type": "Offer", priceCurrency: "INR", price: p.price, availability: "https://schema.org/InStock", url: `https://${STORE.domain}/product/${p.id}/`, seller: { "@type": "Organization", name: STORE.name } },
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} /><ProductView id={p.id} /></>;
}
