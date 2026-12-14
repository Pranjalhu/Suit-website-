// Store details and product catalogue. Edit here, then `npm run build`.

export const STORE = {
  name: "Premium VIP Collections",
  domain: "premiumvipcollections.com",
  owner: "Uma",
  whatsapp: "916353144262",
  phone: "+91 63531 44262",
  email: "", // e.g. support@premiumvipcollections.com
  address: "", // full business address with PIN code
  city: "", // city for legal jurisdiction
  hours: "Monday to Saturday, 10:00 AM – 7:00 PM",
  freeShipAbove: 999,
  shipFee: 79,
  dispatch: "1–2 business days",
  delivery: "4–7 business days",
  returnDays: 7,
  refundDays: "5–7 business days",
  cod: false,
  updated: "14 December 2026",
};

export const ADDRESS = STORE.address || "Business address — to be added";
export const EMAIL = STORE.email || "Email — to be added";

export type CatKey = "anarkali" | "straight" | "sharara" | "palazzo" | "pakistani" | "daily";
export const CATS: { key: CatKey; label: string }[] = [
  { key: "anarkali", label: "Anarkali" },
  { key: "straight", label: "Straight Suits" },
  { key: "sharara", label: "Sharara Sets" },
  { key: "palazzo", label: "Palazzo Suits" },
  { key: "pakistani", label: "Pakistani Suits" },
  { key: "daily", label: "Daily Wear" },
];
export const catLabel = (k: string) => CATS.find((c) => c.key === k)?.label ?? k;

export type Product = {
  id: string; name: string; cat: CatKey;
  cut: "anarkali" | "aline" | "straight" | "long" | "short";
  bottom: "churidar" | "pant" | "sharara" | "palazzo";
  work: "zari" | "chikan" | "bandhani" | "mirror" | "buta" | "floral" | "gota";
  fabric: string; colors: { base: string; accent: string; dupatta: string; bottom: string };
  price: number; mrp: number; tag?: "Trending" | "New" | "Festive"; occasion: string; desc: string; sizes: string[];
};

const SIZES = ["S", "M", "L", "XL", "XXL", "3XL"];
const p = (
  n: number, name: string, cat: CatKey, cut: Product["cut"], bottom: Product["bottom"], work: Product["work"], fabric: string,
  c: [string, string, string, string], price: number, mrp: number, tag: Product["tag"], occasion: string, desc: string,
): Product => ({ id: `pvc-${String(n).padStart(3, "0")}`, name, cat, cut, bottom, work, fabric,
  colors: { base: c[0], accent: c[1], dupatta: c[2], bottom: c[3] }, price, mrp, tag, occasion, desc, sizes: SIZES });

export const PRODUCTS: Product[] = [
  p(1, "Powder Blue Chikan Straight Suit", "straight", "straight", "pant", "chikan", "Cotton", ["#a9cdeb", "#ffffff", "#eef6fc", "#a9cdeb"], 749, 1699, "New", "Day events, office", "Soft powder blue cotton kurta with white floral embroidery, matching pants and a light net dupatta with scalloped edges."),
  p(2, "Baby Pink Buta Straight Suit", "straight", "straight", "pant", "buta", "Cotton", ["#f7b6c8", "#d6336c", "#fde2ea", "#f7b6c8"], 649, 1499, undefined, "Daily, puja, day events", "Baby pink straight kurta with pink diamond buta embroidery and a scalloped hem, paired with matching pants."),
  p(3, "Lemon Floral Straight Suit", "straight", "straight", "pant", "floral", "Cotton", ["#fbf0a0", "#e07a9c", "#f8c9d8", "#fbf0a0"], 699, 1599, "Trending", "Haldi, mehendi, day events", "Lemon yellow straight kurta with multicolour floral embroidery and a pink floral printed dupatta."),
  p(4, "Rose Pink Gota Anarkali Set", "anarkali", "anarkali", "churidar", "gota", "Net", ["#f5a6c0", "#e83e8c", "#fcd5e2", "#f5a6c0"], 949, 2399, "Trending", "Wedding, sangeet, festive", "Rose pink anarkali with all-over gota-style floral work, a churidar and a sheer pink dupatta with embroidered border."),
  p(5, "Ivory Pink Floral Anarkali", "anarkali", "anarkali", "churidar", "floral", "Georgette", ["#fbf7f2", "#e46b8f", "#ffffff", "#fbf7f2"], 899, 2199, "New", "Eid, day weddings", "Ivory anarkali with pink and green floral print, a churidar and a white dupatta with lace edges."),
  p(6, "Teal Zari Yoke Straight Suit", "straight", "straight", "pant", "zari", "Rayon", ["#4f8c8a", "#d4af37", "#f3e7c9", "#4f8c8a"], 849, 1999, undefined, "Festive, day functions", "Teal straight kurta with gold zari yoke and border, matching pants and a floral printed chiffon dupatta."),
  p(7, "Deep Teal Buta Straight Suit", "straight", "straight", "pant", "buta", "Cotton", ["#1f5560", "#b5452c", "#c9a227", "#1f5560"], 699, 1699, undefined, "Daily, office, day events", "Deep teal straight kurta with red and gold buta embroidery, matching pants and a bordered dupatta."),
  p(8, "Mulberry Patiala Set", "sharara", "short", "sharara", "zari", "Georgette", ["#7a1f3d", "#d4af37", "#e8a6b8", "#7a1f3d"], 899, 2199, "Festive", "Festive, puja, wedding guest", "Mulberry short kurta with gold zari neckline and hem, patiala-style bottoms and a pink net dupatta with floral embroidery."),
  p(9, "Lilac Embroidered Long Suit", "pakistani", "long", "pant", "floral", "Georgette", ["#b8a1d9", "#ffffff", "#e6dcf3", "#b8a1d9"], 899, 2199, "New", "Day functions, Eid", "Lilac long kurta with white thread embroidery, straight pants and a matching embroidered dupatta with scalloped edges."),
  p(10, "Lilac Pearl Organza Suit", "pakistani", "long", "pant", "floral", "Organza", ["#c7a6e0", "#fff8f0", "#d9c3ee", "#c7a6e0"], 949, 2399, "Trending", "Mehendi, festive, Eid", "Lilac long kurta with pearl and thread work at the neck and hem, straight pants and a floral organza dupatta."),
  p(11, "Teal Printed Palazzo Suit", "palazzo", "aline", "palazzo", "buta", "Cotton", ["#2a7f80", "#e8d5b0", "#e0e8e6", "#2a7f80"], 649, 1599, undefined, "Daily, office", "Teal printed A-line kurta with cream motifs and matching wide palazzos."),
  p(12, "Sage Zari Long Suit", "pakistani", "long", "pant", "zari", "Georgette", ["#9fb8a8", "#e26e8a", "#f2c4d2", "#9fb8a8"], 999, 2599, "Festive", "Evening, reception", "Sage green long kurta with dense zari and thread work, straight pants and a pink net dupatta with a gold border."),
  p(13, "Sage Sequin Mirror Suit", "pakistani", "long", "pant", "mirror", "Georgette", ["#a7bfb6", "#d4af37", "#eac3c9", "#a7bfb6"], 949, 2399, "Trending", "Sangeet, party", "Sage green long kurta with sequin and mirror work, matching pants and a blush pink dupatta with embroidered border."),
  p(14, "Dusty Blue Zari Straight Suit", "straight", "straight", "pant", "zari", "Georgette", ["#9fc2d6", "#c9a227", "#e9b3c4", "#9fc2d6"], 899, 2199, undefined, "Festive, mehendi", "Dusty blue straight kurta with gold zari work at the yoke and hem, matching pants and a pink chiffon dupatta."),
  p(15, "Mauve Beaded Patiala Set", "sharara", "short", "sharara", "gota", "Georgette", ["#c79aa9", "#f5e6d3", "#e3bfca", "#c79aa9"], 849, 2099, "New", "Wedding guest, festive", "Mauve short kurta with beaded fringe and gota-style hem, patiala-style bottoms and a matching dupatta."),
  p(16, "Mint Floral Palazzo Suit", "palazzo", "aline", "palazzo", "floral", "Cotton", ["#b9d6a3", "#c2185b", "#e7f2dc", "#ffffff"], 699, 1699, "New", "Day functions, brunch", "Mint green printed kurta with magenta rose motifs, white palazzos with embroidered hem and a tasselled dupatta."),
  p(17, "Mustard Floral Daily Suit", "daily", "straight", "pant", "floral", "Cotton", ["#c8902f", "#6b4f3a", "#7a3d4f", "#6b4f3a"], 499, 1199, undefined, "Daily, office", "Mustard printed straight kurta with brown floral print, matching pants and a maroon dupatta."),
  p(18, "Cream Buta Daily Suit", "daily", "straight", "pant", "buta", "Cotton", ["#efe4d0", "#2b2b2b", "#2b2b2b", "#2b2b2b"], 549, 1299, undefined, "Daily, office, college", "Cream printed straight kurta with black buta print, black pants and a matching printed dupatta."),
  p(19, "Black & White Floral Palazzo Set", "palazzo", "aline", "palazzo", "floral", "Cotton", ["#f1ece2", "#1f1f1f", "#f1ece2", "#f1ece2"], 599, 1499, "Trending", "Daily, cafe, office", "Cream kurta with black floral print, white palazzos and a matching printed dupatta. Easy to style."),
  p(20, "Multicolour Printed Daily Suit", "daily", "straight", "pant", "floral", "Lawn", ["#e7d9b8", "#f0932b", "#e0457b", "#8fbf8f"], 449, 1099, "New", "Daily, college", "Printed straight kurta in beige with orange and pink florals, sage green pants and a multicolour dupatta."),
  p(21, "Sea Blue Organza Embroidered Suit Set", "straight", "straight", "pant", "floral", "Organza & silk blend", ["#7fb3b8", "#d98fa6", "#c9e4e6", "#7fb3b8"], 949, 2499, "Trending", "Festive, wedding guest, day functions", "Sea blue straight kurta with pink rose and silver-thread embroidery, matching pants and a scalloped organza dupatta. A complete ready-to-wear set."),
];

export const byId = (id: string) => PRODUCTS.find((x) => x.id === id);
export const off = (x: Product) => Math.round((1 - x.price / x.mrp) * 100);
export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
export const waLink = (text?: string) => `https://wa.me/${STORE.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;

export const WORK: Record<Product["work"], string> = { zari: "Zari work", chikan: "Chikankari-style embroidery", bandhani: "Bandhani print", mirror: "Mirror work", buta: "Buta print", floral: "Floral embroidery", gota: "Gota patti work" };
export const SET: Record<Product["bottom"], string> = { sharara: "Kurti + Sharara + Dupatta", palazzo: "Kurta + Palazzo + Dupatta", churidar: "Kurta + Churidar + Dupatta", pant: "Kurta + Pants + Dupatta" };
export const CUT: Record<Product["cut"], string> = { anarkali: "Anarkali, floor length", aline: "A-line, calf length", straight: "Straight, calf length", long: "Long straight, ankle length", short: "Short kurti, hip length" };
