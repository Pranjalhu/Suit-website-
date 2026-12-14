"use client";
import { suitArt } from "@/lib/art";
import type { Product } from "@/lib/data";
import { useStore } from "./store";

/** Shows the product's real photo if one exists in public/products/<id>/, otherwise a drawn illustration. */
export function ProductImage({ p, i = 0, className = "", dark = false, eager = false }: { p: Product; i?: number; className?: string; dark?: boolean; eager?: boolean }) {
  const photos = useStore().photosOf(p);
  if (photos.length) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={photos[i % photos.length]} alt={p.name} loading={eager ? "eager" : "lazy"} decoding="async" className={`h-full w-full object-cover ${className}`} />;
  }
  return <div className={`h-full w-full [&>svg]:h-full [&>svg]:w-full ${className}`} dangerouslySetInnerHTML={{ __html: suitArt(p, i % 5, { dark }) }} />;
}
export const viewCount = (photos: string[]) => (photos.length ? photos.length : 5);
export const VIEW_NAMES = ["Full look", "Embroidery detail", "Back view", "Dupatta", "Complete set"];
