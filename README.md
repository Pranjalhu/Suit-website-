# Premium VIP Collections — premiumvipcollections.com

Women's suit store built with **Next.js 16 + React 19 + TypeScript + Tailwind CSS 4** (static export).
The ready-to-serve website is in `site/` — nginx serves that folder. No database or Node needed on the server.

## Live par update
```bash
cd /var/www/premiumvipcollections && git pull
```

## Product photos kaise lagayein (GitHub par, mobile se bhi)
1. Repo me `public/products/<product-id>/` folder kholo (e.g. `public/products/pvc-001/`).
2. **Add file → Upload files** se us suit ki 2–5 photos daalo, naam `1.jpg`, `2.jpg`, `3.jpg`… (pehli photo main photo banegi).
   Photo khadi (portrait, 4:5), lagbhag 1200×1500, 500 KB se kam.
3. Commit karo. GitHub Action apne-aap website build karke `site/` update kar dega (2–3 min, **Actions** tab me dikhega).
4. VPS par `git pull`.

Jis product me photo nahi hogi, uski jagah drawing dikhegi.

## Naam, price, address badalna
`lib/data.ts` → `STORE` (email, address, city) aur `PRODUCTS` (naam, price, MRP). Commit karte hi Action site rebuild kar dega.

## Local build
```bash
npm ci && npm run build   # output -> site/
```

## Payment gateway
Gateway approve hone par `app/checkout/page.tsx` → `startPayment()` me jodna hai.
