// Build-time: finds product photos in public/products/<product-id>/ (jpg, jpeg, png, webp).
// Files are shown in name order, e.g. 1.jpg, 2.jpg, 3.jpg.
import { readdirSync, existsSync } from "node:fs";
import path from "node:path";
import { PRODUCTS } from "./data";

export function getPhotos(): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const p of PRODUCTS) {
    const dir = path.join(process.cwd(), "public", "products", p.id);
    if (!existsSync(dir)) continue;
    const files = readdirSync(dir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    if (files.length) out[p.id] = files.map((f) => `/products/${p.id}/${encodeURIComponent(f)}`);
  }
  return out;
}
