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
  p(1, "Wine Zari Anarkali Suit Set", "anarkali", "anarkali", "churidar", "zari", "Georgette", ["#6d1031", "#d4af37", "#e9c46a", "#6d1031"], 899, 2199, "Trending", "Festive, wedding", "Floor-length wine anarkali with zari-woven body, gold neckline work and a contrast gold dupatta. Comes with a matching churidar."),
  p(2, "Ivory Chikankari Straight Suit", "straight", "straight", "pant", "chikan", "Cotton", ["#f3eee3", "#b59a6a", "#fffaf0", "#efe7d6"], 749, 1799, "New", "Day events, office", "Soft ivory cotton with all-over chikankari-style embroidery, straight pants and a light mulmul dupatta."),
  p(3, "Rani Pink Bandhani Anarkali", "anarkali", "anarkali", "churidar", "bandhani", "Rayon", ["#c2185b", "#f5c518", "#ffd166", "#c2185b"], 799, 1999, "Trending", "Haldi, mehendi, festive", "Bright rani pink bandhani print anarkali with gold neckline and a marigold dupatta."),
  p(4, "Emerald Mirror Work Sharara Set", "sharara", "short", "sharara", "mirror", "Georgette", ["#0f5e4b", "#e0c068", "#a8d5c2", "#0f5e4b"], 949, 2399, "Trending", "Sangeet, festive", "Short emerald kurti with mirror work, a flared sharara and a mint dupatta."),
  p(5, "Powder Blue Palazzo Suit", "palazzo", "aline", "palazzo", "mirror", "Rayon", ["#9cc3e0", "#e8e8e8", "#dbe9f4", "#9cc3e0"], 649, 1599, undefined, "Day events, gifting", "Breezy powder blue A-line kurta with silver-tone detailing and wide palazzos."),
  p(6, "Mustard Block Print Cotton Suit", "daily", "straight", "pant", "buta", "Cotton", ["#e1a83a", "#7a3e1d", "#f6e3b4", "#f6e3b4"], 499, 1199, undefined, "Daily, office", "Block-print inspired mustard cotton suit with buta motifs. Breathable for everyday wear."),
  p(7, "Black Embroidered Pakistani Suit", "pakistani", "long", "pant", "floral", "Georgette", ["#1c1c1f", "#c9a227", "#2b2b30", "#1c1c1f"], 999, 2499, "Trending", "Evening, parties", "Long black Pakistani-style kurta with gold floral embroidery, straight pants and a sheer dupatta."),
  p(8, "Lavender Floral Pakistani Suit", "pakistani", "long", "pant", "floral", "Georgette", ["#b8a1d9", "#ffffff", "#e6dcf3", "#b8a1d9"], 899, 2199, "New", "Day functions, Eid", "Lavender long kurta with white floral threadwork, matching pants and a soft chiffon dupatta."),
  p(9, "Peach Gota Patti Sharara Set", "sharara", "short", "sharara", "gota", "Georgette", ["#f4b393", "#d4af37", "#fde2d2", "#f4b393"], 849, 2099, undefined, "Wedding guest, festive", "Peach kurti with gota-patti accents, a flared sharara and a scalloped dupatta."),
  p(10, "Maroon Zari Festive Anarkali", "anarkali", "anarkali", "churidar", "zari", "Silk blend", ["#5c0a1e", "#d4af37", "#7d1a33", "#5c0a1e"], 999, 2599, "Festive", "Weddings, receptions", "Rich maroon anarkali with zari detailing — made for weddings and receptions."),
  p(11, "Mint Chanderi Straight Suit", "straight", "straight", "pant", "buta", "Chanderi blend", ["#a8d8b9", "#d4af37", "#e3f3e8", "#e3f3e8"], 699, 1699, undefined, "Pujas, day events", "Mint chanderi-blend straight suit with gold buta motifs and a light dupatta."),
  p(12, "Royal Blue Zari Palazzo Suit", "palazzo", "aline", "palazzo", "zari", "Art silk", ["#1f3c88", "#e0c068", "#3a5bb0", "#1f3c88"], 799, 1899, undefined, "Festive, parties", "Royal blue art-silk A-line kurta with zari work and flowing palazzos."),
  p(13, "White Chikankari Anarkali", "anarkali", "anarkali", "churidar", "chikan", "Georgette", ["#fafafa", "#bfb39a", "#ffffff", "#f1ede4"], 949, 2299, "Trending", "Day weddings, Eid", "All-white anarkali with fine chikankari-style work, a churidar and a sheer white dupatta."),
  p(14, "Coral Rayon Daily Wear Suit", "daily", "straight", "pant", "buta", "Rayon", ["#ff7f6a", "#ffffff", "#ffd5cc", "#ffd5cc"], 399, 999, undefined, "Daily, college", "Easy coral rayon suit with white buta print — soft, light and quick to dry."),
  p(15, "Bottle Green Pakistani Suit", "pakistani", "long", "pant", "mirror", "Georgette", ["#12432f", "#c9a227", "#1d5e43", "#12432f"], 949, 2399, "Festive", "Evening, festive", "Deep bottle green long kurta with mirror and gold work, straight pants and dupatta."),
  p(16, "Lemon Yellow Haldi Sharara Set", "sharara", "short", "sharara", "floral", "Rayon", ["#f7e15a", "#e07a5f", "#fff4b8", "#f7e15a"], 749, 1799, "New", "Haldi, mehendi", "Sunny yellow sharara set with coral floral motifs — made for haldi and mehendi."),
  p(17, "Grey Cotton Palazzo Suit", "palazzo", "aline", "palazzo", "chikan", "Cotton", ["#9a9ea3", "#ffffff", "#d9dbde", "#9a9ea3"], 549, 1299, undefined, "Daily, office", "Cool grey cotton kurta with white thread detailing and comfy palazzos."),
  p(18, "Ruby Red Festive Anarkali", "anarkali", "anarkali", "churidar", "zari", "Net & silk blend", ["#a4161a", "#d4af37", "#d1495b", "#a4161a"], 999, 2699, "Festive", "Wedding, reception", "Ruby red anarkali with dense zari-style work and a gold-bordered net dupatta."),
  p(19, "Sky Blue Cotton Daily Suit", "daily", "straight", "pant", "floral", "Cotton", ["#bfe0f2", "#2f6f9f", "#e8f4fb", "#e8f4fb"], 349, 899, "New", "Daily, college", "Light sky blue cotton suit with a small floral print — easy everyday comfort."),
  p(20, "Rust Bandhani Straight Suit", "straight", "straight", "pant", "bandhani", "Rayon", ["#b5512b", "#f3c969", "#f6d7c3", "#f6d7c3"], 599, 1499, undefined, "Festive, day events", "Rust bandhani print straight kurta with pants and a cream dupatta."),
  p(21, "Sea Blue Organza Embroidered Suit Set", "straight", "straight", "pant", "floral", "Organza & silk blend", ["#7fb3b8", "#d98fa6", "#c9e4e6", "#7fb3b8"], 949, 2499, "Trending", "Festive, wedding guest, day functions", "Sea blue straight kurta with pink rose and silver-thread embroidery, matching pants and a scalloped organza dupatta. A complete ready-to-wear set."),
];

export const byId = (id: string) => PRODUCTS.find((x) => x.id === id);
export const off = (x: Product) => Math.round((1 - x.price / x.mrp) * 100);
export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
export const waLink = (text?: string) => `https://wa.me/${STORE.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;

export const WORK: Record<Product["work"], string> = { zari: "Zari work", chikan: "Chikankari-style embroidery", bandhani: "Bandhani print", mirror: "Mirror work", buta: "Buta print", floral: "Floral embroidery", gota: "Gota patti work" };
export const SET: Record<Product["bottom"], string> = { sharara: "Kurti + Sharara + Dupatta", palazzo: "Kurta + Palazzo + Dupatta", churidar: "Kurta + Churidar + Dupatta", pant: "Kurta + Pants + Dupatta" };
export const CUT: Record<Product["cut"], string> = { anarkali: "Anarkali, floor length", aline: "A-line, calf length", straight: "Straight, calf length", long: "Long straight, ankle length", short: "Short kurti, hip length" };
