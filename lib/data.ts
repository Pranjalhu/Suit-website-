// Store details and product catalogue. Edit here, then `npm run build`.

// Set to true only after the real MRP of each suit is confirmed. Until then no fake "MRP" or "% OFF" is shown.
export const STORE_SHOW_DISCOUNTS = false;
export const STORE = {
  name: "Premium VIP Collections",
  domain: "premiumvipcollections.com",
  owner: "Uma",
  whatsapp: "916353144262",
  phone: "+91 63531 44262",
  email: "", // e.g. support@premiumvipcollections.com
  address: "Shop No. 12, Thakurdwara, Moradabad, Uttar Pradesh – 244601", // as on Udyam certificate
  city: "Moradabad", // city for legal jurisdiction
  hours: "Monday to Saturday, 10:00 AM – 7:00 PM",
  freeShipAbove: 999,
  shipFee: 79,
  dispatch: "1–2 business days",
  delivery: "4–7 business days",
  returnDays: 7,
  refundDays: "5–7 business days",
  cod: false,
  updated: "31 December 2026",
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
  p(22, "Olive Embroidered Straight Suit", "straight", "straight", "pant", "floral", "Cotton Silk", ["#8a9a2b", "#d6336c", "#b9c46a", "#8a9a2b"], 699, 1599, "Trending", "Day events, office", "Olive straight kurta with pink and green floral embroidery at the neck and hem, matching pants and a sheer dupatta with a scalloped border."),
  p(23, "Dusty Blue Tulle Long Suit", "pakistani", "long", "palazzo", "zari", "Net", ["#7f9fb5", "#f5f0e6", "#b8cfe0", "#8aa8bf"], 949, 2399, "New", "Eid, day functions", "Dusty blue long tulle kurta with cream embroidery, palazzo pants and a matching embroidered net dupatta."),
  p(24, "Maroon Printed Shawl Palazzo Set", "palazzo", "aline", "palazzo", "buta", "Cotton", ["#6b1f32", "#e8d7b5", "#8a2c44", "#6b1f32"], 649, 1499, undefined, "Daily, winter, office", "Maroon A-line kurta with lace hem, wide palazzos and a beige printed shawl with tassels."),
  p(25, "Cream Floral Embroidered Suit", "straight", "straight", "pant", "floral", "Cotton", ["#f1ead8", "#6b7f3a", "#c9b98a", "#f1ead8"], 849, 1999, undefined, "Festive, day events", "Cream straight kurta with olive floral embroidery, matching pants and an olive embroidered dupatta."),
  p(26, "Mustard Gold Zari Suit", "straight", "straight", "pant", "zari", "Cotton Silk", ["#b5833a", "#d4af37", "#e7c77a", "#b5833a"], 799, 1899, "New", "Festive, day functions", "Mustard straight kurta with gold zari motifs, matching pants and a beige dupatta with floral border."),
  p(27, "Sage Green Lawn Long Suit", "pakistani", "long", "pant", "floral", "Lawn", ["#9fb89a", "#f0e6d2", "#c9d9c3", "#9fb89a"], 899, 2199, "New", "Day functions, Eid", "Sage green long kurta with cream floral embroidery, straight pants and a lace-edged dupatta."),
  p(28, "Mauve Tissue Zari Suit", "pakistani", "long", "pant", "zari", "Tissue", ["#8e6f86", "#c9a227", "#b89aae", "#8e6f86"], 999, 2599, "Festive", "Festive, wedding guest", "Mauve tissue long kurta with gold zari embroidery, pants and a shimmering dupatta with embroidered border."),
  p(29, "Cream Paisley Straight Suit", "straight", "straight", "pant", "buta", "Cotton", ["#f2ecdf", "#2f7f8f", "#9fc7d1", "#2f7f8f"], 699, 1699, "New", "Daily, office", "Cream straight kurta with teal paisley print, matching pants and a teal dupatta with embroidered edges."),
  p(30, "Pink Ombre Gota Sharara Set", "sharara", "short", "sharara", "gota", "Net", ["#f2ecef", "#c8759b", "#e7b8cb", "#f2ecef"], 949, 2399, "Trending", "Mehendi, sangeet, party", "Ombre short kurta in cream and pink with gota work, sharara pants and a pink net dupatta with scalloped edges."),
  p(31, "Maroon Velvet Zari Suit", "pakistani", "long", "pant", "zari", "Velvet", ["#6b0f2c", "#c9a227", "#8a1f3d", "#d8c3a5"], 999, 2599, "Festive", "Winter wedding, festive", "Maroon velvet long kurta with gold zari work, straight pants and a beige shawl dupatta with tassels."),
  p(32, "Dusty Pink Long Jacket Suit", "pakistani", "aline", "palazzo", "buta", "Cotton", ["#c98c97", "#f3e6dc", "#8a5a64", "#c98c97"], 799, 1899, undefined, "Day events, winter", "Dusty pink long open jacket with paisley print over a solid kurta, palazzo pants and a matching printed dupatta."),
  p(33, "Brown Solid Palazzo Set", "palazzo", "straight", "palazzo", "buta", "Cotton", ["#5b2c22", "#c9a27a", "#7a3e2e", "#5b2c22"], 649, 1499, undefined, "Daily, winter, office", "Brown straight kurta with a lace hem, matching wide palazzos and a beige printed shawl with fringe."),
  p(34, "Black Zari Long Suit", "pakistani", "long", "pant", "zari", "Cotton", ["#161616", "#c9b98a", "#2b2b2b", "#161616"], 849, 1999, undefined, "Evening, party", "Black long kurta with silver zari embroidery on the neck and hem, pants and a black embroidered dupatta."),
  p(35, "Bottle Green Embroidered Suit", "pakistani", "straight", "palazzo", "floral", "Chiffon", ["#2e5b3d", "#c9a227", "#3f7152", "#2e5b3d"], 849, 1999, "New", "Festive, day functions", "Bottle green kurta with gold floral embroidery, palazzo pants and a matching embroidered chiffon dupatta."),
  p(36, "Maroon Zari Straight Suit", "straight", "straight", "pant", "zari", "Cotton Silk", ["#5a1a2a", "#c9a227", "#8a2c44", "#5a1a2a"], 799, 1899, undefined, "Festive, office", "Maroon straight kurta with gold zari work, matching pants and a rust brown dupatta."),
  p(37, "Ivory Yellow Organza Suit", "straight", "straight", "pant", "floral", "Organza", ["#f6f0dc", "#e9c94b", "#f4dc7e", "#f6f0dc"], 899, 2199, "New", "Haldi, day events", "Ivory straight kurta with yellow floral embroidery, pants and a yellow organza dupatta with floral border."),
  p(38, "Teal Velvet Zari Suit", "straight", "straight", "pant", "zari", "Tissue", ["#2f5d62", "#c9a227", "#d7b56d", "#2f5d62"], 999, 2499, "Festive", "Festive, wedding guest", "Dusty mustard-toned kurta with gold zari yoke, pants and a deep teal velvet dupatta with heavy embroidery."),
  p(39, "Mustard Chanderi Embroidered Suit", "straight", "straight", "pant", "zari", "Chanderi", ["#c8902f", "#f1e2b8", "#9a6b22", "#c8902f"], 849, 1999, undefined, "Festive, day functions", "Mustard straight kurta with cream zari embroidery, matching pants and a mustard net dupatta."),
  p(40, "Brown Embroidered Long Suit", "pakistani", "long", "pant", "zari", "Net", ["#6e4a33", "#c9a27a", "#8a6043", "#6e4a33"], 949, 2399, "Trending", "Eid, wedding guest", "Brown long kurta with fine zari embroidery all over, straight pants and a brown net dupatta with a beaded border."),
  p(41, "Maroon Gota Straight Suit", "straight", "straight", "pant", "gota", "Velvet", ["#7a1d33", "#d4af37", "#9c2f49", "#7a1d33"], 899, 2199, undefined, "Winter festive, party", "Maroon straight kurta with gold gota border, matching pants and an embroidered dupatta with tassels."),
  p(42, "Black Velvet Zari Palazzo Suit", "straight", "straight", "palazzo", "zari", "Velvet", ["#101010", "#c9b98a", "#1f1f1f", "#101010"], 999, 2599, "Festive", "Winter party, festive", "Black velvet straight kurta with silver zari embroidery, palazzo pants and a black embroidered dupatta with tassels."),
  p(43, "Lavender Floral Palazzo Set", "palazzo", "aline", "palazzo", "floral", "Cotton", ["#c7b3e0", "#f4f0f7", "#7b5ea7", "#c7b3e0"], 699, 1699, "New", "Day events, brunch", "Lavender A-line kurta with pearl and lace work, floral printed palazzos and a lavender organza dupatta."),
  p(44, "Sage Pistachio Floral Suit", "straight", "straight", "pant", "floral", "Lawn", ["#a8bfa0", "#f4e7c9", "#d7c59b", "#a8bfa0"], 749, 1799, undefined, "Day events, office", "Sage green straight kurta with floral embroidery and lace edging, matching pants and a dupatta with scalloped edges."),
  p(45, "Powder Blue Butterfly Long Suit", "pakistani", "long", "pant", "buta", "Organza", ["#9dbfd0", "#f4f4ef", "#6f9fb5", "#9dbfd0"], 949, 2399, "Trending", "Eid, party, day functions", "Powder blue long kurta with butterfly and floral embroidery, straight pants and a matching organza dupatta with butterflies."),
  p(46, "Steel Blue Gota Sharara Set", "sharara", "short", "sharara", "gota", "Organza", ["#6f8fa5", "#f0e6d8", "#c9a27a", "#6f8fa5"], 949, 2399, "New", "Mehendi, wedding guest", "Steel blue short kurta with gota and pearl work, floral printed sharara and a net dupatta with scalloped edges."),
  p(47, "Blush Pink Floral Sharara Set", "sharara", "short", "sharara", "floral", "Chiffon", ["#f2b8c3", "#fff7f0", "#e0708d", "#f2b8c3"], 849, 2099, undefined, "Birthday, day events", "Blush pink short kurta with rose embroidery, white sharara and a pink net dupatta with floral border."),
  p(48, "Mustard Gota Straight Suit", "straight", "straight", "pant", "gota", "Georgette", ["#d89b1f", "#f7e7b4", "#b87a10", "#d89b1f"], 999, 2599, "Festive", "Haldi, mehendi, festive", "Mustard straight kurta with silver gota work, matching pants and a mustard net dupatta with gota border."),
  p(49, "Ivory Green Chikan Suit", "straight", "straight", "pant", "floral", "Cotton", ["#efe6d2", "#6f8f5a", "#b4c79a", "#efe6d2"], 849, 1999, undefined, "Day events, office", "Ivory straight kurta with green floral embroidery, matching pants and a sage green embroidered dupatta."),
  p(50, "Teal Zari Sharara Suit", "pakistani", "straight", "palazzo", "zari", "Chiffon", ["#5f9ea0", "#d8c4a0", "#4e8386", "#5f9ea0"], 899, 2199, undefined, "Festive, day functions", "Teal straight kurta with zari and sequin work, palazzo pants and a teal chiffon dupatta with scalloped border."),
  p(51, "Plum Velvet Churidar Suit", "pakistani", "long", "churidar", "zari", "Cotton", ["#6b1d3a", "#c9a227", "#8a2f52", "#6b1d3a"], 899, 2199, undefined, "Festive, evening", "Plum long kurta with gold zari and paisley embroidery, churidar pants and a beige dupatta with tassels."),
  p(52, "Bottle Green Gold Embroidered Suit", "straight", "straight", "pant", "zari", "Chiffon", ["#1f4d32", "#c9a227", "#2e6a46", "#1f4d32"], 899, 2199, "Festive", "Festive, wedding guest", "Bottle green straight kurta with gold paisley embroidery, matching pants and a green chiffon dupatta."),
  p(53, "Red Floral Printed Daily Suit", "straight", "straight", "pant", "floral", "Lawn", ["#b8232f", "#1f6f7a", "#c9a227", "#b8232f"], 449, 1099, "New", "Daily, college", "Red printed straight kurta with teal and gold florals, matching pants and a multicolour printed dupatta with tassels."),
];

export const byId = (id: string) => PRODUCTS.find((x) => x.id === id);
export const off = (x: Product) => Math.round((1 - x.price / x.mrp) * 100);
export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
export const waLink = (text?: string) => `https://wa.me/${STORE.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;

export const WORK: Record<Product["work"], string> = { zari: "Zari work", chikan: "Chikankari-style embroidery", bandhani: "Bandhani print", mirror: "Mirror work", buta: "Buta print", floral: "Floral embroidery", gota: "Gota patti work" };
export const SET: Record<Product["bottom"], string> = { sharara: "Kurti + Sharara + Dupatta", palazzo: "Kurta + Palazzo + Dupatta", churidar: "Kurta + Churidar + Dupatta", pant: "Kurta + Pants + Dupatta" };
export const CUT: Record<Product["cut"], string> = { anarkali: "Anarkali, floor length", aline: "A-line, calf length", straight: "Straight, calf length", long: "Long straight, ankle length", short: "Short kurti, hip length" };
