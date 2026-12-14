#!/usr/bin/env python3
"""Builds the Premium VIP Collections static site into ./site
Edit STORE / PRODUCTS below, then run:  python3 build.py
"""
import json, html, datetime, pathlib

ROOT = pathlib.Path(__file__).parent / "site"

STORE = {
    "name": "Premium VIP Collections",
    "short": "PVC",
    "domain": "premiumvipcollections.com",
    "owner": "Uma",
    "whatsapp": "916353144262",
    "phone": "+91 63531 44262",
    "email": "",          # e.g. support@premiumvipcollections.com
    "address": "",        # full business address with PIN code
    "city": "",           # city for legal jurisdiction
    "hours": "Monday to Saturday, 10:00 AM – 7:00 PM",
    "free_ship_above": 999,
    "ship_fee": 79,
    "dispatch": "1–2 business days",
    "delivery": "4–7 business days",
    "return_days": 7,
    "refund_days": "5–7 business days",
    "cod": False,
    "updated": "14 December 2026",
}
S = STORE
E = html.escape
ADDR = E(S["address"]) if S["address"] else "Business address — to be added"
EMAIL = E(S["email"]) if S["email"] else "Email — to be added"
CITY = E(S["city"]) if S["city"] else "the city of our registered business address"

CATS = [
    ("anarkali", "Anarkali Suits"), ("straight", "Straight Suits"), ("sharara", "Sharara Sets"),
    ("palazzo", "Palazzo Suits"), ("pakistani", "Pakistani Suits"), ("daily", "Daily Wear"),
]

def P(i, name, cat, cut, bottom, work, fabric, base, accent, dup, bot, price, mrp, tag, occ, desc):
    return {"id": f"pvc-{i:03d}", "name": name, "cat": cat, "cut": cut, "bottom": bottom, "work": work,
            "fabric": fabric, "colors": {"base": base, "accent": accent, "dupatta": dup, "bottom": bot},
            "price": price, "mrp": mrp, "tag": tag, "occasion": occ, "desc": desc,
            "sizes": ["XS", "S", "M", "L", "XL", "XXL", "3XL"], "images": []}

PRODUCTS = [
    P(1, "Wine Zari Anarkali Suit Set", "anarkali", "anarkali", "churidar", "zari", "Georgette", "#6d1031", "#d4af37", "#e9c46a", "#6d1031", 2899, 4499, "Trending", "Festive, wedding", "A floor-sweeping wine anarkali with a zari-woven body, gold neckline work and a contrast gold dupatta. Comes with a matching churidar."),
    P(2, "Ivory Chikankari Straight Suit", "straight", "straight", "pant", "chikan", "Cotton", "#f3eee3", "#b59a6a", "#fffaf0", "#efe7d6", 1899, 2799, "New", "Day events, office", "Soft ivory cotton with all-over Lucknowi-style chikankari, straight pants and a feather-light mulmul dupatta."),
    P(3, "Rani Pink Bandhani Anarkali", "anarkali", "anarkali", "churidar", "bandhani", "Chinon silk", "#c2185b", "#f5c518", "#ffd166", "#c2185b", 2499, 3699, "Trending", "Haldi, mehendi, festive", "Bright rani pink bandhani print anarkali with gold neckline and a marigold dupatta."),
    P(4, "Emerald Organza Sharara Set", "sharara", "short", "sharara", "mirror", "Organza & silk", "#0f5e4b", "#e0c068", "#a8d5c2", "#0f5e4b", 3299, 4999, "Trending", "Sangeet, festive", "Short emerald kurti with mirror work, a flared sharara and a mint organza dupatta."),
    P(5, "Powder Blue Mirror Work Palazzo Suit", "palazzo", "aline", "palazzo", "mirror", "Rayon", "#9cc3e0", "#e8e8e8", "#dbe9f4", "#9cc3e0", 1999, 2999, "", "Day events, gifting", "A breezy powder blue A-line kurta with silver-tone mirror detailing and wide palazzos."),
    P(6, "Mustard Block Print Cotton Suit", "daily", "straight", "pant", "buta", "Cotton", "#e1a83a", "#7a3e1d", "#f6e3b4", "#f6e3b4", 1299, 1899, "", "Daily, office", "Hand block-print inspired mustard cotton suit with buta motifs. Breathable for everyday wear."),
    P(7, "Black Pakistani Embroidered Suit", "pakistani", "long", "pant", "floral", "Georgette", "#1c1c1f", "#c9a227", "#2b2b30", "#1c1c1f", 3499, 5299, "Trending", "Evening, parties", "A long black Pakistani-style kurta with gold floral embroidery, straight pants and a sheer dupatta."),
    P(8, "Lavender Floral Pakistani Suit", "pakistani", "long", "pant", "floral", "Georgette", "#b8a1d9", "#ffffff", "#e6dcf3", "#b8a1d9", 2799, 3999, "New", "Day functions, Eid", "Lavender long kurta with white floral threadwork, matching pants and a soft chiffon dupatta."),
    P(9, "Peach Gota Patti Sharara Set", "sharara", "short", "sharara", "gota", "Georgette", "#f4b393", "#d4af37", "#fde2d2", "#f4b393", 2999, 4499, "", "Wedding guest, festive", "Peach kurti with gota-patti accents, a flared sharara and a scalloped dupatta."),
    P(10, "Maroon Velvet Anarkali", "anarkali", "anarkali", "churidar", "zari", "Velvet", "#5c0a1e", "#d4af37", "#7d1a33", "#5c0a1e", 4299, 6499, "Festive", "Winter weddings", "Rich maroon velvet anarkali with zari detailing — made for winter weddings and receptions."),
    P(11, "Mint Green Chanderi Straight Suit", "straight", "straight", "pant", "buta", "Chanderi silk", "#a8d8b9", "#d4af37", "#e3f3e8", "#e3f3e8", 2199, 3199, "", "Pujas, day events", "Mint chanderi silk straight suit with gold buta motifs and a light chanderi dupatta."),
    P(12, "Royal Blue Silk Palazzo Suit", "palazzo", "aline", "palazzo", "zari", "Art silk", "#1f3c88", "#e0c068", "#3a5bb0", "#1f3c88", 2599, 3799, "", "Festive, parties", "Royal blue art-silk A-line kurta with zari work and flowing palazzos."),
    P(13, "White Lucknowi Chikankari Anarkali", "anarkali", "anarkali", "churidar", "chikan", "Georgette", "#fafafa", "#bfb39a", "#ffffff", "#f1ede4", 3199, 4699, "Trending", "Day weddings, Eid", "All-white anarkali with fine chikankari, a churidar and a sheer white dupatta."),
    P(14, "Coral Rayon Daily Wear Suit", "daily", "straight", "pant", "buta", "Rayon", "#ff7f6a", "#ffffff", "#ffd5cc", "#ffd5cc", 999, 1499, "", "Daily, college", "Easy coral rayon suit with white buta print — soft, light and quick to dry."),
    P(15, "Bottle Green Pakistani Suit", "pakistani", "long", "pant", "mirror", "Georgette", "#12432f", "#c9a227", "#1d5e43", "#12432f", 3899, 5799, "Festive", "Evening, festive", "Deep bottle green long kurta with mirror and gold work, straight pants and dupatta."),
    P(16, "Lemon Yellow Haldi Sharara Set", "sharara", "short", "sharara", "floral", "Georgette", "#f7e15a", "#e07a5f", "#fff4b8", "#f7e15a", 2399, 3499, "New", "Haldi, mehendi", "Sunny yellow sharara set with coral floral motifs — made for haldi and mehendi."),
    P(17, "Grey Cotton Palazzo Suit", "palazzo", "aline", "palazzo", "chikan", "Cotton", "#9a9ea3", "#ffffff", "#d9dbde", "#9a9ea3", 1499, 2199, "", "Daily, office", "Cool grey cotton kurta with white thread detailing and comfy palazzos."),
    P(18, "Ruby Red Bridal Anarkali", "anarkali", "anarkali", "churidar", "zari", "Net & silk", "#a4161a", "#d4af37", "#d1495b", "#a4161a", 5499, 7999, "Festive", "Wedding, reception", "A grand ruby red anarkali with dense zari work and a gold-bordered net dupatta."),
]

# ---------- icons ----------
I = {
 "search": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
 "heart": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5c-2.2 4.6-9.2 9-9.2 9z"/></svg>',
 "bag": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
 "menu": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
 "close": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 "truck": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 7h11v9H2zM13 10h4l3 3v3h-7z"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>',
 "swap": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
 "shield": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
 "star": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
 "wa": '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>',
 "mail": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
 "pin": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
 "check": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 "gem": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18M9 4l3 16 3-16"/></svg>',
 "box": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/></svg>',
}

NAV = [("index.html", "Home"), ("shop.html", "Shop all"), ("shop.html?cat=anarkali", "Anarkali"),
       ("shop.html?cat=sharara", "Sharara"), ("shop.html?cat=pakistani", "Pakistani"),
       ("shop.html?tag=New", "New arrivals"), ("track-order.html", "Track order")]

def header(active):
    nav = "".join(f'<a href="{h}"{" aria-current=page" if h==active else ""}>{t}</a>' for h, t in NAV)
    msgs = [f"Free shipping on orders above ₹{S['free_ship_above']}", f"{S['return_days']}-day easy returns & exchange",
            "Secure online payments", f"Need help? WhatsApp {S['phone']}", "New festive collection is live"]
    track = "".join(f"<span>{m}</span>" for m in msgs * 2)
    return f'''<div class="announce" aria-label="Store offers"><div class="track">{track}</div></div>
<header class="hdr"><div class="wrap">
<button class="icon-btn menu-btn" data-open-menu aria-label="Open menu">{I["menu"]}</button>
<a class="logo" href="index.html" aria-label="{S["name"]} home"><span class="mark">P</span><span><b>Premium VIP</b><small>Collections</small></span></a>
<nav class="nav" aria-label="Main">{nav}</nav>
<div class="tools">
<button class="icon-btn" data-open-search aria-label="Search">{I["search"]}</button>
<a class="icon-btn" href="wishlist.html" aria-label="Wishlist">{I["heart"]}<span class="badge" data-wish-count></span></a>
<a class="icon-btn" href="cart.html" aria-label="Cart">{I["bag"]}<span class="badge" data-cart-count></span></a>
</div></div></header>
<div class="drawer" data-drawer><nav aria-label="Mobile">
<button class="icon-btn" data-close-menu aria-label="Close menu" style="align-self:flex-end">{I["close"]}</button>
{nav}<a href="wishlist.html">Wishlist</a><a href="contact.html">Contact us</a></nav></div>
<div class="search" data-search role="dialog" aria-label="Search products">
<form action="shop.html"><input name="q" type="search" placeholder="Search suits, colours, fabric…" autocomplete="off" aria-label="Search">
<button class="icon-btn" type="button" data-close-search aria-label="Close search">{I["close"]}</button></form>
<div class="hits" data-hits></div></div>'''

def footer():
    cats = "".join(f'<a href="shop.html?cat={k}">{v}</a>' for k, v in CATS)
    return f'''<footer class="ftr"><div class="wrap"><div class="cols">
<div><a class="logo" href="index.html"><span class="mark">P</span><span><b>Premium VIP</b><small>Collections</small></span></a>
<p style="margin-top:14px">Women's ethnic suits — anarkali, sharara, palazzo, Pakistani and daily-wear sets — shipped across India.</p>
<div class="pay" aria-label="Payment methods"><span>UPI</span><span>Debit cards</span><span>Credit cards</span><span>Net banking</span><span>Wallets</span></div></div>
<div><h4>Shop</h4>{cats}<a href="shop.html?tag=New">New arrivals</a></div>
<div><h4>Help</h4><a href="track-order.html">Track order</a><a href="shipping-policy.html">Shipping policy</a><a href="refund-policy.html">Returns & refunds</a><a href="cancellation-policy.html">Cancellation policy</a><a href="size-guide.html">Size guide</a><a href="faq.html">FAQs</a></div>
<div><h4>Company</h4><a href="about.html">About us</a><a href="contact.html">Contact us</a><a href="privacy-policy.html">Privacy policy</a><a href="terms-and-conditions.html">Terms & conditions</a>
<p style="margin-top:10px">WhatsApp / Call: <a style="display:inline" href="https://wa.me/{S["whatsapp"]}">{S["phone"]}</a><br>{EMAIL}<br>{ADDR}</p></div>
</div>
<div class="legal"><span>© 2026 {S["name"]}. All rights reserved.</span><span>Owned & operated by {S["owner"]} (Proprietor)</span></div></div></footer>
<a class="wa-float" href="https://wa.me/{S["whatsapp"]}?text=Hi%20Premium%20VIP%20Collections" aria-label="Chat on WhatsApp">{I["wa"]}</a>
<div class="toast" data-toast role="status" aria-live="polite"></div>'''

def page(fname, title, body, desc, active=None, scripts=True):
    full_title = f"{title} | {S['name']}" if title != S["name"] else f"{S['name']} — Designer Suits for Women"
    doc = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(full_title)}</title>
<meta name="claude:search" content="An online store for women's ethnic suits with a shop, product pages, cart, checkout, order tracking and store policies. Deep wine and gold styling with illustrated suit sets. Similar to an Indian fashion e-commerce site.">
<meta name="description" content="{E(desc)}">
<meta name="theme-color" content="#4a0d2b">
<link rel="canonical" href="https://{S["domain"]}/{'' if fname=='index.html' else fname}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='32' fill='%234a0d2b'/%3E%3Ctext x='32' y='43' font-size='34' text-anchor='middle' fill='%23e7cf7a' font-family='Georgia'%3EP%3C/text%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Manrope:wght@400;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
</head><body data-page="{fname[:-5]}">
{header(active or fname)}
<main>{body}</main>
{footer()}
<script src="assets/js/data.js"></script><script src="assets/js/art.js"></script><script src="assets/js/app.js"></script>
</body></html>'''
    (ROOT / fname).write_text(doc, encoding="utf-8")

def phead(title, crumbs, sub=""):
    c = '<a href="index.html">Home</a>' + "".join(f"<span>/</span>{x}" for x in crumbs)
    return f'<section class="phead"><div class="wrap"><div class="crumbs">{c}</div><h1>{title}</h1>{f"<p class=muted>{sub}</p>" if sub else ""}</div></section>'

def doc(title, inner, sub=None):
    return phead(title, [title]) + f'<article class="doc"><p class="upd">Last updated: {S["updated"]}</p>{inner}</article>'

# ---------- pages ----------
def build():
    (ROOT / "assets/js/data.js").write_text(
        "window.STORE=" + json.dumps(S, ensure_ascii=False) + ";\nwindow.CATS=" + json.dumps(CATS) +
        ";\nwindow.PRODUCTS=" + json.dumps(PRODUCTS, ensure_ascii=False, indent=0) + ";\n", encoding="utf-8")

    # HOME
    cats = "".join(f'<a class="cat rv" href="shop.html?cat={k}"><div class="ring" data-cat-art="{k}"></div><b>{v}</b></a>' for k, v in CATS)
    home = f'''
<section class="hero" aria-label="Featured collections">
<div class="slides" data-slides>
 <div class="slide s1"><div class="glow"></div><div class="copy"><span class="kicker">Festive Edit 2026</span><h1>Dressed for every <em>celebration</em></h1><p>Anarkalis, shararas and Pakistani suits in rich zari, mirror and chikankari work.</p><a class="btn gold" href="shop.html">Shop the collection</a></div><div class="art" data-hero="pvc-010,pvc-001,pvc-018"></div></div>
 <div class="slide s2"><div class="glow"></div><div class="copy"><span class="kicker">Wedding guest picks</span><h1>Sharara sets that <em>steal the sangeet</em></h1><p>Flared shararas, organza dupattas and mirror detailing for every function.</p><a class="btn gold" href="shop.html?cat=sharara">Explore sharara sets</a></div><div class="art" data-hero="pvc-016,pvc-004,pvc-009"></div></div>
 <div class="slide s3"><div class="glow"></div><div class="copy"><span class="kicker">Everyday elegance</span><h1>Soft cottons, <em>easy days</em></h1><p>Breathable straight and palazzo suits for office, college and home.</p><a class="btn gold" href="shop.html?cat=daily">Shop daily wear</a></div><div class="art" data-hero="pvc-006,pvc-002,pvc-014"></div></div>
</div><div class="dots" data-dots></div></section>
<section class="trust"><div class="wrap">
<div>{I["truck"]}<span><b>Free shipping</b>On orders above ₹{S["free_ship_above"]}</span></div>
<div>{I["swap"]}<span><b>{S["return_days"]}-day returns</b>Easy exchange & refund</span></div>
<div>{I["shield"]}<span><b>Secure payments</b>UPI, cards & net banking</span></div>
<div>{I["gem"]}<span><b>Quality checked</b>Every piece inspected</span></div>
</div></section>
<section class="sec"><div class="wrap"><div class="sec-head rv"><div><h2>Shop by style</h2><p>Find the silhouette that suits your occasion.</p></div><a class="link" href="shop.html">View all</a></div><div class="cats">{cats}</div></div></section>
<section class="sec tint"><div class="wrap"><div class="sec-head rv"><div><h2>Trending now</h2><p>The styles everyone is asking for this season.</p></div><a class="link" href="shop.html?tag=Trending">See trending</a></div><div class="grid" data-grid="Trending" data-limit="4"></div></div></section>
<section class="sec"><div class="wrap promo">
<a class="p1 rv" href="shop.html?cat=anarkali"><div class="bgart" data-promo="pvc-003"></div><div><h3>The Anarkali Edit</h3><p>Twirl-worthy flares in bandhani, zari and velvet.</p><span class="btn light" style="width:max-content">Shop anarkalis</span></div></a>
<a class="p2 rv" href="shop.html?cat=pakistani"><div class="bgart" data-promo="pvc-015"></div><div><h3>Pakistani Suits</h3><p>Long kurtas, straight pants, graceful dupattas.</p><span class="btn light" style="width:max-content">Shop Pakistani suits</span></div></a>
</div></section>
<section class="sec tint"><div class="wrap"><div class="sec-head rv"><div><h2>New arrivals</h2><p>Fresh from our latest collection.</p></div><a class="link" href="shop.html?tag=New">See new</a></div><div class="grid" data-grid="New" data-limit="4"></div></div></section>
<section class="band"><div class="wrap">
<div class="rv"><h2>Shopping with us is simple</h2><p>Order online in a few taps. We pack every suit carefully and ship it across India with tracking, and our team is on WhatsApp if you need help choosing a size.</p><a class="btn gold" href="shop.html">Start shopping</a></div>
<div class="steps rv"><div><i>1</i><p style="margin:0"><b>Pick your suit & size</b><span>Use our size guide to find your fit.</span></p></div>
<div><i>2</i><p style="margin:0"><b>Pay securely</b><span>UPI, cards, net banking or wallets.</span></p></div>
<div><i>3</i><p style="margin:0"><b>We dispatch in {S["dispatch"]}</b><span>Delivered in {S["delivery"]} with tracking.</span></p></div>
<div><i>4</i><p style="margin:0"><b>Easy {S["return_days"]}-day returns</b><span>Exchange or refund if it isn't right.</span></p></div></div>
</div></section>
<section class="sec"><div class="wrap"><div class="sec-head rv"><div><h2>All suits</h2><p>Our complete collection.</p></div><a class="link" href="shop.html">Shop all</a></div><div class="grid" data-grid="all" data-limit="8" data-skip="Trending"></div></div></section>
<section class="sec" style="padding-top:0"><div class="wrap"><div class="wa-cta rv"><div><h3>Need help choosing?</h3><p style="margin:6px 0 0">Message us on WhatsApp for size help, fabric details or order updates.</p></div><a class="btn" href="https://wa.me/{S["whatsapp"]}">{I["wa"]} Chat on WhatsApp</a></div></div></section>'''
    page("index.html", S["name"], home, "Shop designer anarkali, sharara, palazzo, Pakistani and daily-wear suits for women online. Secure payments, easy returns, delivery across India.")

    # SHOP
    shop = phead('<span data-shop-title>All suits</span>', ["Shop"]) + f'''
<div class="wrap shop">
<aside class="filters" data-filters aria-label="Filters">
<div><h4>Category</h4><div class="chips" data-f-cat></div></div>
<div><h4>Price</h4><div class="chips" data-f-price></div></div>
<div><h4>Size</h4><div class="chips" data-f-size></div></div>
<div><h4>Fabric</h4><div class="chips" data-f-fabric></div></div>
<button class="btn ghost" data-f-clear>Clear filters</button></aside>
<div><div class="bar"><span class="muted" data-count></span><div style="display:flex;gap:10px"><button class="btn ghost filter-toggle" data-f-toggle>Filters</button>
<label class="sr" for="sort">Sort</label><select id="sort" data-sort><option value="pop">Sort: Featured</option><option value="new">Newest first</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="off">Biggest discount</option></select></div></div>
<div class="grid" data-shop-grid style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr))"></div></div></div>'''
    page("shop.html", "Shop all suits", shop, "Browse all women's suits — anarkali, sharara, palazzo, Pakistani and daily wear. Filter by size, price and fabric.", "shop.html")

    # PRODUCT
    pdp = f'''<div class="wrap"><div class="crumbs" style="padding-top:20px" data-pcrumbs></div>
<div class="pdp" data-pdp><div class="gal"><div class="thumbs" data-thumbs></div><div class="main-img" data-main></div></div>
<div class="pinfo"><span class="muted" data-pcat></span><h1 data-pname>Loading…</h1><div class="price" data-pprice></div><div class="tax">Inclusive of all taxes</div>
<div class="opt"><h4><span>Select size</span><a class="link" href="size-guide.html">Size guide</a></h4><div class="sizes" data-psizes></div></div>
<div class="opt"><h4><span>Quantity</span></h4><div class="qty"><button data-q="-1" aria-label="Decrease">−</button><span data-qty>1</span><button data-q="1" aria-label="Increase">+</button></div></div>
<div class="buy"><button class="btn ghost" data-add>{I["bag"]} Add to cart</button><button class="btn" data-buynow>Buy now</button><button class="icon-btn pwish" data-pwish aria-label="Add to wishlist" style="border:1.5px solid var(--line)">{I["heart"]}</button></div>
<div class="opt"><h4><span>Check delivery</span></h4><form class="pin" data-pin><input type="text" inputmode="numeric" maxlength="6" placeholder="Enter 6-digit PIN code" aria-label="PIN code"><button class="btn ghost" style="padding:0 18px">Check</button></form><div class="pin-out" data-pin-out></div></div>
<div class="perks"><div>{I["truck"]}Free shipping above ₹{S["free_ship_above"]}</div><div>{I["swap"]}{S["return_days"]}-day returns</div><div>{I["shield"]}Secure payment</div></div>
<details class="acc" open><summary>Product details</summary><div data-pdesc></div></details>
<details class="acc"><summary>Fabric & care</summary><div data-pcare></div></details>
<details class="acc"><summary>Shipping & returns</summary><div><p>Dispatched within {S["dispatch"]}; delivered in {S["delivery"]} across India. Free shipping above ₹{S["free_ship_above"]}, otherwise ₹{S["ship_fee"]}.</p><p style="margin:0">Return or exchange within {S["return_days"]} days of delivery if unused with tags intact. <a class="link" href="refund-policy.html">Read the full policy</a>.</p></div></details>
</div></div>
<section class="sec" style="padding-top:20px"><div class="sec-head"><h2>You may also like</h2></div><div class="grid" data-similar></div></section></div>'''
    page("product.html", "Product", pdp, "Product details, sizes, price and delivery information.", "shop.html")

    # CART
    cart = phead("Shopping bag", ["Cart"], '<span class="steps-bar"><span class="on">Bag</span><i></i><span>Address</span><i></i><span>Payment</span></span>') + f'''
<div class="wrap two"><div data-cart-lines></div>
<aside class="summary" data-cart-summary></aside></div>'''
    page("cart.html", "Shopping bag", cart, "Your shopping bag.")

    # CHECKOUT
    states = ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu","Delhi","Jammu and Kashmir","Ladakh","Lakshadweep","Puducherry"]
    opts = "".join(f"<option>{s}</option>" for s in states)
    cod = f'<label class="pm"><input type="radio" name="pay" value="cod"><span><b>Cash on delivery</b><span>Pay when your order arrives.</span></span></label>' if S["cod"] else ""
    co = phead("Checkout", ['<a href="cart.html">Cart</a>', "Checkout"], '<span class="steps-bar"><span class="on">Bag</span><i></i><span class="on">Address</span><i></i><span class="on">Payment</span></span>') + f'''
<div class="wrap two"><form data-checkout novalidate>
<div class="box"><h3>Contact details</h3><div class="form">
<label>Full name<input type="text" name="name" autocomplete="name" required><span class="err"></span></label>
<label>Mobile number<input type="tel" name="mobile" inputmode="numeric" maxlength="10" autocomplete="tel-national" required><span class="err"></span></label>
<label class="full">Email (for order updates)<input type="email" name="email" autocomplete="email"><span class="err"></span></label></div></div>
<div class="box"><h3>Delivery address</h3><div class="form">
<label class="full">House no., building, street<input type="text" name="line1" autocomplete="address-line1" required><span class="err"></span></label>
<label class="full">Area, locality<input type="text" name="line2" autocomplete="address-line2"><span class="err"></span></label>
<label>Landmark (optional)<input type="text" name="landmark"><span class="err"></span></label>
<label>PIN code<input type="text" name="pin" inputmode="numeric" maxlength="6" autocomplete="postal-code" required><span class="err"></span></label>
<label>City / town<input type="text" name="city" autocomplete="address-level2" required><span class="err"></span></label>
<label>State<select name="state" required><option value="">Select state</option>{opts}</select><span class="err"></span></label></div></div>
<div class="box"><h3>Payment method</h3>
<label class="pm"><input type="radio" name="pay" value="online" checked><span><b>Pay online</b><span>UPI, debit/credit cards, net banking and wallets through a secure payment gateway.</span></span></label>{cod}
<label class="chk"><input type="checkbox" name="agree" required><span>I agree to the <a href="terms-and-conditions.html">Terms & conditions</a>, <a href="refund-policy.html">Return & refund policy</a> and <a href="privacy-policy.html">Privacy policy</a>.</span></label><span class="err" data-agree-err style="color:var(--err);font-size:13px;font-weight:600"></span>
<button class="btn block" data-place style="margin-top:10px">Place order</button></div>
</form><aside class="summary" data-co-summary></aside></div>'''
    page("checkout.html", "Checkout", co, "Secure checkout.")

    # SUCCESS
    ok = f'''<div class="doc" style="text-align:center" data-success>
<div class="success-ic">{I["check"]}</div><h1>Thank you! Your order is placed</h1>
<p class="muted">Order ID <b data-oid style="color:var(--wine)"></b></p><div data-pay-note></div>
<div style="text-align:left" class="box"><h3>Order status</h3><div class="tl" data-tl></div></div>
<div style="text-align:left" class="box" data-o-items></div>
<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn" data-o-wa href="#">{I["wa"]} Get updates on WhatsApp</a><a class="btn ghost" href="shop.html">Continue shopping</a></div></div>'''
    page("order-success.html", "Order placed", ok, "Order confirmation.")

    # TRACK
    tr = phead("Track your order", ["Track order"], "Enter the order ID from your confirmation along with your mobile number.") + f'''
<div class="doc" style="padding-top:20px"><form class="form box" data-track novalidate>
<label>Order ID<input type="text" name="oid" placeholder="e.g. PVC2612141234" required><span class="err"></span></label>
<label>Mobile number<input type="tel" name="mobile" maxlength="10" inputmode="numeric" required><span class="err"></span></label>
<div class="full"><button class="btn">Track order</button></div></form><div data-track-out></div>
<div class="callout">Shipping updates and courier tracking links are also sent on WhatsApp. For any question, message us at <a class="link" href="https://wa.me/{S["whatsapp"]}">{S["phone"]}</a> with your order ID.</div></div>'''
    page("track-order.html", "Track order", tr, "Track your Premium VIP Collections order.")

    # WISHLIST
    wl = phead("Your wishlist", ["Wishlist"]) + '<div class="wrap" style="padding:30px 18px 70px"><div class="grid" data-wish-grid></div></div>'
    page("wishlist.html", "Wishlist", wl, "Saved suits.")

    # ABOUT
    ab = phead("About us", ["About us"]) + f'''<div class="wrap" style="padding:40px 18px 70px"><div class="about-hero">
<div class="rv"><h2>Ethnic suits, chosen with care</h2>
<p>{S["name"]} is an online store for women's ethnic suits, owned and run by {S["owner"]}. We bring together anarkalis, sharara sets, palazzo suits, Pakistani-style suits and comfortable daily-wear sets in one place.</p>
<p>We keep our own stock, check every piece before it is packed, and ship directly to customers across India. Each listing shows the fabric, the pieces included and care instructions, so you know exactly what you are buying.</p>
<p>Questions about a size, colour or fabric? Our team replies on WhatsApp at {S["phone"]}.</p></div>
<div class="art rv" data-about-art></div></div>
<div class="vals">
<div>{I["gem"]}<b>Handpicked styles</b><span>Trend-led designs across festive and daily wear.</span></div>
<div>{I["box"]}<b>Own stock</b><span>Packed and shipped by us, not by third parties.</span></div>
<div>{I["shield"]}<b>Secure checkout</b><span>Payments through an RBI-authorised payment gateway.</span></div>
<div>{I["swap"]}<b>Easy returns</b><span>{S["return_days"]}-day return and exchange window.</span></div></div></div>'''
    page("about.html", "About us", ab, f"About {S['name']} — an online store for women's ethnic suits.")

    # CONTACT
    ct = phead("Contact us", ["Contact us"], "We're happy to help with orders, sizes and returns.") + f'''<div class="doc" style="padding-top:20px">
<div class="contact-grid"><div>{I["wa"]}<b>WhatsApp / Call</b><a href="https://wa.me/{S["whatsapp"]}">{S["phone"]}</a></div>
<div>{I["mail"]}<b>Email</b><span>{EMAIL}</span></div><div>{I["pin"]}<b>Address</b><span>{ADDR}</span></div></div>
<p><b>Support hours:</b> {S["hours"]}. We aim to reply within 24 hours.</p>
<p><b>Business name:</b> {S["name"]} &nbsp;·&nbsp; <b>Proprietor:</b> {S["owner"]}</p>
<h2>Send us a message</h2><form class="form box" data-contact novalidate>
<label>Your name<input type="text" name="name" required><span class="err"></span></label>
<label>Mobile number<input type="tel" name="mobile" maxlength="10" inputmode="numeric" required><span class="err"></span></label>
<label class="full">Order ID (if any)<input type="text" name="oid"></label>
<label class="full">Message<textarea name="msg" rows="4" required></textarea><span class="err"></span></label>
<div class="full"><button class="btn">{I["wa"]} Send on WhatsApp</button></div></form>
<h2>Grievance officer</h2><p>In line with the Consumer Protection (E-Commerce) Rules, 2020 and the IT Act, 2000, our grievance officer is <b>{S["owner"]}</b>, reachable at {S["phone"]} {("or " + EMAIL) if S["email"] else ""}. Complaints are acknowledged within 48 hours and resolved within one month.</p></div>'''
    page("contact.html", "Contact us", ct, f"Contact {S['name']} on WhatsApp, phone or email.")

    # FAQ
    faqs = [
        ("How do I place an order?", "Choose a suit, select your size and quantity, add it to your bag and go to checkout. Enter your delivery address, pay online and you'll get an order ID instantly."),
        ("Which payment methods do you accept?", "UPI, debit and credit cards, net banking and wallets through a secure payment gateway. We never see or store your card details." + (" Cash on delivery is available on eligible orders." if S["cod"] else "")),
        ("How long does delivery take?", f"Orders are dispatched within {S['dispatch']} and usually reach you in {S['delivery']}, depending on your PIN code."),
        ("Is shipping free?", f"Yes, on orders above ₹{S['free_ship_above']}. A flat ₹{S['ship_fee']} shipping charge applies below that."),
        ("Can I return or exchange a suit?", f"Yes, within {S['return_days']} days of delivery if the product is unused, unwashed and has its tags. See our Return & refund policy for details."),
        ("When will I get my refund?", f"After the returned product passes a quality check, the refund is issued to your original payment method within {S['refund_days']}."),
        ("How do I choose my size?", "Use our size guide, which lists bust, waist and hip measurements for each size. Still unsure? Message us on WhatsApp."),
        ("Is the suit stitched or unstitched?", "All suits listed are ready-to-wear stitched sets unless the product description says otherwise."),
        ("Will the colour look exactly the same?", "We try to show colours accurately, but slight variation is possible because of screen settings and lighting."),
        ("Can I cancel my order?", "Yes, before it is dispatched. See our Cancellation policy."),
    ]
    fq = phead("Frequently asked questions", ["FAQs"]) + '<div class="doc faq" style="padding-top:20px">' + "".join(f"<details><summary>{q}</summary><p>{a}</p></details>" for q, a in faqs) + "</div>"
    page("faq.html", "FAQs", fq, "Answers about orders, payments, delivery and returns.")

    # SIZE GUIDE
    rows = [("XS", 32, 26, 34), ("S", 34, 28, 36), ("M", 36, 30, 38), ("L", 38, 32, 40), ("XL", 40, 34, 42), ("XXL", 42, 36, 44), ("3XL", 44, 38, 46)]
    tbl = "".join(f"<tr><td>{a}</td><td>{b}</td><td>{c}</td><td>{d}</td></tr>" for a, b, c, d in rows)
    sg = phead("Size guide", ["Size guide"]) + f'''<div class="doc" style="padding-top:20px"><p>All measurements are body measurements in inches. If you are between two sizes, choose the larger size.</p>
<table class="t"><thead><tr><th>Size</th><th>Bust</th><th>Waist</th><th>Hip</th></tr></thead><tbody>{tbl}</tbody></table>
<h2>How to measure</h2><ul><li><b>Bust:</b> measure around the fullest part of your bust, keeping the tape level.</li><li><b>Waist:</b> measure around your natural waistline, the narrowest part of your torso.</li><li><b>Hip:</b> measure around the fullest part of your hips.</li></ul>
<div class="callout">Need help? Send your measurements on WhatsApp at {S["phone"]} and we'll suggest a size.</div></div>'''
    page("size-guide.html", "Size guide", sg, "Size chart for women's suits.")

    # POLICIES
    contact_line = f'WhatsApp/phone {S["phone"]}' + (f', email {EMAIL}' if S["email"] else "") + (f', address: {ADDR}' if S["address"] else "")
    privacy = doc("Privacy policy", f'''
<p>This privacy policy explains how {S["name"]} ("we", "us"), a proprietorship owned by {S["owner"]}, collects, uses and protects your personal information when you visit {S["domain"]} or buy from us.</p>
<h2>Information we collect</h2><ul><li>Contact details: name, mobile number and email address.</li><li>Delivery details: address, PIN code, city and state.</li><li>Order details: products, sizes, amounts and order history.</li><li>Payment status: we receive confirmation of payment from our payment gateway partner. We do <b>not</b> collect or store card numbers, CVV, UPI PIN or net-banking passwords.</li><li>Technical data: device and browser information. Your cart and wishlist are saved in your own browser's storage.</li></ul>
<h2>How we use it</h2><ul><li>To process, ship and deliver your orders.</li><li>To send order confirmations and delivery updates by SMS, WhatsApp or email.</li><li>To handle returns, refunds and customer support.</li><li>To prevent fraud and meet legal and tax obligations.</li></ul>
<h2>Sharing</h2><p>We share only what is needed with: our payment gateway partner (to process payments), courier partners (to deliver orders), and government authorities when required by law. We do not sell or rent your personal information.</p>
<h2>Payments</h2><p>Online payments are processed by an RBI-authorised payment aggregator over encrypted connections. Their handling of payment data is governed by their own privacy policy and PCI-DSS standards.</p>
<h2>Data retention & security</h2><p>We keep order records for as long as needed for delivery, returns, accounting and legal requirements. We use reasonable security practices to protect your information.</p>
<h2>Your rights</h2><p>You can ask us to view, correct or delete your personal information, or opt out of non-essential messages, by contacting us.</p>
<h2>Contact</h2><p>For privacy questions or grievances: {S["owner"]}, {contact_line}.</p>''')
    page("privacy-policy.html", "Privacy policy", privacy, "How we collect, use and protect your information.")

    terms = doc("Terms & conditions", f'''
<p>These terms apply to your use of {S["domain"]} (the "website") and to purchases from {S["name"]}, a proprietorship owned by {S["owner"]}. By using the website or placing an order you agree to these terms.</p>
<h2>Eligibility</h2><p>You must be 18 or older, or use the website under the supervision of a parent or guardian, and provide accurate information.</p>
<h2>Products & pricing</h2><ul><li>All prices are in Indian Rupees (₹) and inclusive of applicable taxes.</li><li>We try to show colours and details accurately; slight variation may occur due to lighting and screens.</li><li>Prices and availability can change without notice. If a pricing error occurs, we may cancel the order and refund any amount paid.</li></ul>
<h2>Orders</h2><p>An order is confirmed once payment is successful and you receive an order ID. We may refuse or cancel an order in case of stock unavailability, incorrect information or suspected fraud, with a full refund.</p>
<h2>Payments</h2><p>Payments are processed securely through an RBI-authorised payment gateway using UPI, cards, net banking or wallets. We are not responsible for failures caused by your bank or payment provider; any amount debited for a failed order is refunded as per the gateway's timelines.</p>
<h2>Shipping, returns & cancellation</h2><p>Governed by our <a class="link" href="shipping-policy.html">Shipping policy</a>, <a class="link" href="refund-policy.html">Return & refund policy</a> and <a class="link" href="cancellation-policy.html">Cancellation policy</a>, which form part of these terms.</p>
<h2>Use of the website</h2><p>You agree not to misuse the website, attempt unauthorised access, or use it for unlawful purposes. Website content, design and images belong to {S["name"]} and may not be copied without permission.</p>
<h2>Limitation of liability</h2><p>To the extent permitted by law, our liability for any order is limited to the amount paid for that order.</p>
<h2>Governing law</h2><p>These terms are governed by the laws of India. Disputes are subject to the jurisdiction of courts in {CITY}.</p>
<h2>Contact</h2><p>{S["owner"]}, {contact_line}.</p>''')
    page("terms-and-conditions.html", "Terms & conditions", terms, "Terms of use and sale.")

    refund = doc("Return & refund policy", f'''
<div class="callout">Returns and exchanges are accepted within <b>{S["return_days"]} days of delivery</b>. Refunds go to your original payment method within <b>{S["refund_days"]}</b> after the return passes quality check.</div>
<h2>Eligibility</h2><ul><li>The product must be unused, unwashed and unaltered, with all original tags and packaging.</li><li>All pieces of the set (kurta, bottom, dupatta) must be returned together.</li><li>Request the return within {S["return_days"]} days of delivery.</li></ul>
<h2>Not eligible</h2><ul><li>Products that are used, washed, stained, altered or missing tags.</li><li>Items marked "non-returnable" on the product page.</li></ul>
<h2>How to request a return or exchange</h2><ol><li>Message us on WhatsApp at {S["phone"]} with your order ID, the reason, and photos of the product.</li><li>We arrange a reverse pickup where available; otherwise we share the return address and reimburse standard courier charges for damaged or wrong items.</li><li>Once received, the product is quality checked within 2 business days.</li></ol>
<h2>Damaged, defective or wrong item</h2><p>Report it within 48 hours of delivery with an unboxing photo or video. We will replace it or give a full refund including shipping.</p>
<h2>Refunds</h2><ul><li>Approved refunds are issued to the original payment method (UPI, card, net banking or wallet) within {S["refund_days"]}. Your bank may take a little longer to reflect it.</li><li>Shipping charges are refundable only for damaged, defective or wrong items.</li><li>Exchanges for another size or product are shipped after the returned item passes quality check, subject to stock.</li></ul>
<h2>Contact</h2><p>{contact_line}.</p>''')
    page("refund-policy.html", "Return & refund policy", refund, "Returns, exchanges and refunds.")

    ship = doc("Shipping & delivery policy", f'''
<h2>Where we ship</h2><p>We deliver across India through trusted courier partners. We currently do not ship internationally.</p>
<h2>Timelines</h2><ul><li><b>Processing & dispatch:</b> {S["dispatch"]} after the order is confirmed.</li><li><b>Delivery:</b> usually {S["delivery"]} after dispatch, depending on your PIN code. Remote areas may take longer.</li><li>Orders are not dispatched on Sundays and public holidays.</li></ul>
<h2>Shipping charges</h2><p>Free on orders above ₹{S["free_ship_above"]}. A flat ₹{S["ship_fee"]} applies to orders below that. The charge is shown at checkout before you pay.</p>
<h2>Tracking</h2><p>Once dispatched, you receive the courier name and tracking number on WhatsApp/SMS. You can also check status on our <a class="link" href="track-order.html">Track order</a> page or message us.</p>
<h2>Delivery issues</h2><ul><li>Please check that the package is sealed before accepting it.</li><li>If delivery fails because of an incorrect address or unavailability, the courier will retry; repeated failures may lead to the order returning to us, after which we refund the product amount minus shipping.</li><li>If your order hasn't arrived within the stated time, contact us and we will follow up with the courier.</li></ul>
<h2>Contact</h2><p>{contact_line}.</p>''')
    page("shipping-policy.html", "Shipping policy", ship, "Shipping charges, timelines and delivery areas.")

    cancel = doc("Cancellation policy", f'''
<h2>Cancellation by you</h2><ul><li>You can cancel an order any time <b>before it is dispatched</b> by messaging us on WhatsApp at {S["phone"]} with your order ID.</li><li>If you cancel before dispatch, the full amount is refunded to your original payment method within {S["refund_days"]}.</li><li>Once dispatched, the order can't be cancelled, but you may return it under our <a class="link" href="refund-policy.html">Return & refund policy</a>.</li></ul>
<h2>Cancellation by us</h2><p>We may cancel an order if the product is out of stock, the address is unserviceable, there is a pricing error, or the order looks fraudulent. In such cases you receive a full refund to the original payment method within {S["refund_days"]}.</p>
<h2>Failed payments</h2><p>If money is debited but the order isn't confirmed, it is automatically reversed by the payment gateway or bank, usually within 5–7 business days. Contact us with the transaction details if it isn't.</p>
<h2>Contact</h2><p>{contact_line}.</p>''')
    page("cancellation-policy.html", "Cancellation policy", cancel, "How to cancel an order and get a refund.")

    # 404
    nf = '<div class="doc" style="text-align:center;padding:90px 18px"><h1>Page not found</h1><p class="muted">The page you are looking for doesn\'t exist.</p><a class="btn" href="index.html">Go to home</a></div>'
    page("404.html", "Page not found", nf, "Page not found.")

    # robots & sitemap
    pages = ["", "shop.html", "about.html", "contact.html", "faq.html", "size-guide.html", "track-order.html", "privacy-policy.html",
             "terms-and-conditions.html", "refund-policy.html", "shipping-policy.html", "cancellation-policy.html"] + [f"product.html?id={p['id']}" for p in PRODUCTS]
    sm = "".join(f"<url><loc>https://{S['domain']}/{u.replace('&','&amp;')}</loc></url>" for u in pages)
    (ROOT / "sitemap.xml").write_text(f'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{sm}</urlset>')
    (ROOT / "robots.txt").write_text(f"User-agent: *\nAllow: /\nDisallow: /checkout.html\nDisallow: /cart.html\nSitemap: https://{S['domain']}/sitemap.xml\n")

if __name__ == "__main__":
    build()
    print("built", len(list(ROOT.glob("*.html"))), "pages")
