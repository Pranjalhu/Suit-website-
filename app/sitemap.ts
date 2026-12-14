import type { MetadataRoute } from "next";
import { PRODUCTS, STORE } from "@/lib/data";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => ({ url: `https://${STORE.domain}/${p}` });
  return ["", "shop/", "about/", "contact/", "faq/", "size-guide/", "track-order/", "privacy-policy/", "terms-and-conditions/", "refund-policy/", "shipping-policy/", "cancellation-policy/", ...PRODUCTS.map((p) => `product/${p.id}/`)].map(u);
}
