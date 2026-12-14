# Premium VIP Collections — website

Static site (no database needed). Upload the folder contents to your web root, e.g. `/var/www/premiumvipcollections.com`.

## Edit store details / products
Run on any machine with Python 3:
1. Open `build.py` (kept with this package) → update `STORE` (email, address, city) and `PRODUCTS`.
2. `python3 build.py` → regenerates the `site/` folder.

## Real product photos
Put photos in `assets/img/` and set `"images": ["assets/img/pvc-001-1.jpg", ...]` for that product in build.py (4–5 photos, portrait 4:5, ~1200×1500).

## Payment gateway
When the gateway is approved, connect it in `assets/js/app.js` → `startPayment(order)`.

## VPS par lagana (nginx)
```bash
cd /var/www && git clone https://github.com/Pranjalhu/Suit-website-.git premiumvipcollections
# nginx server block:  root /var/www/premiumvipcollections/site;  index index.html;  error_page 404 /404.html;
# update:  cd /var/www/premiumvipcollections && git pull
```
