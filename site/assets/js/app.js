/* Premium VIP Collections — store logic (cart, wishlist, shop, product, checkout) */
{
const S = window.STORE, PR = window.PRODUCTS, CATS = Object.fromEntries(window.CATS);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr = n => '₹' + Number(n).toLocaleString('en-IN');
const off = p => Math.round((1 - p.price / p.mrp) * 100);
const byId = id => PR.find(p => p.id === id);
const qs = new URLSearchParams(location.search);
const ICON_BAG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';
const ICON_HEART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5c-2.2 4.6-9.2 9-9.2 9z"/></svg>';

/* storage (safe) */
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('pvc_' + k)) ?? d } catch { return d } },
  set(k, v) { try { localStorage.setItem('pvc_' + k, JSON.stringify(v)) } catch {} }
};
let cart = store.get('cart', []), wish = store.get('wish', []);
const saveCart = () => { store.set('cart', cart); counts() };
const saveWish = () => { store.set('wish', wish); counts() };
function counts() {
  const n = cart.reduce((a, l) => a + l.qty, 0);
  $$('[data-cart-count]').forEach(b => { b.textContent = n || ''; b.dataset.n = n });
  $$('[data-wish-count]').forEach(b => { b.textContent = wish.length || ''; b.dataset.n = wish.length });
}
function totals(lines) {
  const sub = lines.reduce((a, l) => a + (byId(l.id)?.price || 0) * l.qty, 0);
  const mrp = lines.reduce((a, l) => a + (byId(l.id)?.mrp || 0) * l.qty, 0);
  const ship = sub === 0 || sub >= S.free_ship_above ? 0 : S.ship_fee;
  return { sub, mrp, save: mrp - sub, ship, total: sub + ship };
}
function addToCart(id, size, qty = 1) {
  const l = cart.find(x => x.id === id && x.size === size);
  if (l) l.qty = Math.min(10, l.qty + qty); else cart.push({ id, size, qty });
  saveCart(); toast(`Added to bag · <a href="cart.html">View bag</a>`);
}
function toggleWish(id) {
  wish = wish.includes(id) ? wish.filter(x => x !== id) : [...wish, id]; saveWish();
  $$(`[data-wish-id="${id}"]`).forEach(b => b.classList.toggle('on', wish.includes(id)));
  toast(wish.includes(id) ? 'Saved to wishlist' : 'Removed from wishlist');
}
let tt; function toast(html) { const t = $('[data-toast]'); if (!t) return; t.innerHTML = html; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2600) }

/* images: real photos if provided, else illustration */
function img(p, i = 0, opts) {
  if (p.images && p.images.length) { const src = p.images[i % p.images.length]; return `<img src="${esc(src)}" alt="${esc(p.name)}" loading="lazy">` }
  return window.suitArt(p, i, opts);
}
function card(p) {
  const tag = p.tag ? `<span class="tag${p.tag === 'Festive' ? ' gold' : ''}">${esc(p.tag)}</span>` : '';
  return `<div class="card rv"><a class="ph" href="product.html?id=${p.id}" aria-label="${esc(p.name)}">${tag}<div class="a">${img(p, 0)}</div><div class="b">${img(p, 1)}</div></a>
  <button class="icon-btn wish${wish.includes(p.id) ? ' on' : ''}" data-wish-id="${p.id}" aria-label="Wishlist ${esc(p.name)}">${ICON_HEART}</button>
  <div class="qa"><a class="btn light block" style="min-height:42px;font-size:14px" href="product.html?id=${p.id}">${ICON_BAG} Quick view</a></div>
  <div class="info"><span class="cat-l">${esc(CATS[p.cat])}</span><h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
  <div class="price"><b>${inr(p.price)}</b><s>${inr(p.mrp)}</s><span class="off">${off(p)}% off</span></div></div></div>`;
}
document.addEventListener('click', e => {
  const w = e.target.closest('[data-wish-id]'); if (w) { e.preventDefault(); toggleWish(w.dataset.wishId) }
});

/* reveal */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target) } }), { threshold: .12 }) : null;
function reveal(root = document) { $$('.rv:not(.in)', root).forEach(el => io ? io.observe(el) : el.classList.add('in')) }

/* header: menu, search */
const drawer = $('[data-drawer]'), search = $('[data-search]');
$('[data-open-menu]')?.addEventListener('click', () => drawer.classList.add('open'));
$('[data-close-menu]')?.addEventListener('click', () => drawer.classList.remove('open'));
drawer?.addEventListener('click', e => { if (e.target === drawer) drawer.classList.remove('open') });
$('[data-open-search]')?.addEventListener('click', () => { search.classList.add('open'); $('input', search).focus() });
$('[data-close-search]')?.addEventListener('click', () => search.classList.remove('open'));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { search?.classList.remove('open'); drawer?.classList.remove('open') } });
const match = (p, q) => (p.name + ' ' + p.fabric + ' ' + CATS[p.cat] + ' ' + p.occasion + ' ' + p.work).toLowerCase().includes(q);
$('input', search)?.addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase(), hits = $('[data-hits]');
  hits.innerHTML = q ? PR.filter(p => match(p, q)).slice(0, 6).map(p => `<a href="product.html?id=${p.id}"><span class="art">${img(p, 0)}</span><span><b>${esc(p.name)}</b><br><span class="muted">${inr(p.price)}</span></span></a>`).join('') || '<p class="muted">No suits found.</p>' : '';
});

/* ---------- HOME ---------- */
function home() {
  $$('[data-hero]').forEach(el => { el.innerHTML = el.dataset.hero.split(',').map(id => `<div class="fig">${window.suitArt(byId(id), 0, { dark: true })}</div>`).join('') });
  $$('[data-hero] svg rect:first-of-type').forEach(r => r.setAttribute('opacity', '0'));
  $$('[data-promo]').forEach(el => { const s = window.suitArt(byId(el.dataset.promo), 0); el.innerHTML = s; $('svg rect', el).setAttribute('opacity', '0') });
  $$('[data-cat-art]').forEach(el => { const p = PR.find(x => x.cat === el.dataset.catArt); el.innerHTML = img(p, 1) });
  $$('[data-grid]').forEach(el => {
    const t = el.dataset.grid, lim = +el.dataset.limit || 8, skip = el.dataset.skip;
    let list = t === 'all' ? PR.filter(p => p.tag !== skip) : PR.filter(p => p.tag === t);
    el.innerHTML = list.slice(0, lim).map(card).join('');
  });
  const sl = $('[data-slides]'), dots = $('[data-dots]');
  if (sl) {
    const n = sl.children.length; let i = 0, timer;
    dots.innerHTML = [...Array(n)].map((_, k) => `<button aria-label="Slide ${k + 1}"${k ? '' : ' class="on"'}></button>`).join('');
    const go = k => { i = (k + n) % n; sl.scrollTo({ left: sl.clientWidth * i, behavior: 'smooth' }) };
    dots.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { go([...dots.children].indexOf(b)); restart() } });
    sl.addEventListener('scroll', () => { const k = Math.round(sl.scrollLeft / sl.clientWidth); [...dots.children].forEach((d, j) => d.classList.toggle('on', j === k)); i = k }, { passive: true });
    const restart = () => { clearInterval(timer); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => go(i + 1), 6000) };
    sl.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1) });
    sl.tabIndex = 0; restart();
  }
}

/* ---------- SHOP ---------- */
function shop() {
  const st = { cat: qs.get('cat') || '', tag: qs.get('tag') || '', q: (qs.get('q') || '').toLowerCase(), price: '', size: '', fabric: '', sort: 'pop' };
  const PRICES = [['', 'Any'], ['0-1500', 'Under ₹1,500'], ['1500-2500', '₹1,500–2,500'], ['2500-3500', '₹2,500–3,500'], ['3500-99999', 'Above ₹3,500']];
  const fabrics = [...new Set(PR.map(p => p.fabric))];
  const chips = (sel, arr, key) => { $(sel).innerHTML = arr.map(([v, l]) => `<button class="chip${st[key] === v ? ' on' : ''}" data-k="${key}" data-v="${esc(v)}">${esc(l)}</button>`).join('') };
  function draw() {
    chips('[data-f-cat]', [['', 'All'], ...window.CATS], 'cat');
    chips('[data-f-price]', PRICES, 'price');
    chips('[data-f-size]', [['', 'All'], ...['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'].map(s => [s, s])], 'size');
    chips('[data-f-fabric]', [['', 'All'], ...fabrics.map(f => [f, f])], 'fabric');
    let list = PR.filter(p => (!st.cat || p.cat === st.cat) && (!st.tag || p.tag === st.tag) && (!st.q || match(p, st.q)) && (!st.size || p.sizes.includes(st.size)) && (!st.fabric || p.fabric === st.fabric) && (!st.price || (([a, b]) => p.price >= a && p.price < b)(st.price.split('-').map(Number))));
    if (st.sort === 'low') list.sort((a, b) => a.price - b.price);
    if (st.sort === 'high') list.sort((a, b) => b.price - a.price);
    if (st.sort === 'off') list.sort((a, b) => off(b) - off(a));
    if (st.sort === 'new') list.sort((a, b) => (b.tag === 'New') - (a.tag === 'New') || b.id.localeCompare(a.id));
    const title = st.q ? `Results for “${esc(st.q)}”` : st.cat ? esc(CATS[st.cat]) : st.tag === 'New' ? 'New arrivals' : st.tag ? esc(st.tag) : 'All suits';
    $('[data-shop-title]').innerHTML = title; document.title = title.replace(/<[^>]+>/g, '') + ' | ' + S.name;
    $('[data-count]').textContent = `${list.length} ${list.length === 1 ? 'product' : 'products'}`;
    $('[data-shop-grid]').innerHTML = list.map(card).join('') || '<div class="empty" style="grid-column:1/-1"><p>No suits match these filters.</p><button class="btn ghost" data-f-clear>Clear filters</button></div>';
    reveal();
  }
  $('[data-filters]').addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) { st[c.dataset.k] = c.dataset.v; if (c.dataset.k === 'cat') st.tag = ''; draw() } });
  document.addEventListener('click', e => { if (e.target.closest('[data-f-clear]')) { Object.assign(st, { cat: '', tag: '', q: '', price: '', size: '', fabric: '' }); draw() } });
  $('[data-sort]').addEventListener('change', e => { st.sort = e.target.value; draw() });
  $('[data-f-toggle]').addEventListener('click', () => $('[data-filters]').classList.toggle('open'));
  draw();
}

/* ---------- PRODUCT ---------- */
function product() {
  const p = byId(qs.get('id')) || PR[0];
  document.title = `${p.name} | ${S.name}`;
  let size = '', qty = 1;
  const views = p.images?.length ? p.images.map((_, i) => i) : [0, 1, 2, 3, 4];
  const caps = p.images?.length ? [] : window.VIEW_NAMES;
  $('[data-pcrumbs]').innerHTML = `<a href="index.html">Home</a><span>/</span><a href="shop.html?cat=${p.cat}">${esc(CATS[p.cat])}</a><span>/</span><span>${esc(p.name)}</span>`;
  $('[data-main]').innerHTML = views.map(i => `<div>${img(p, i)}${caps[i] ? `<span class="cap">${caps[i]}</span>` : ''}</div>`).join('');
  $('[data-thumbs]').innerHTML = views.map(i => `<button${i ? '' : ' class="on"'} aria-label="Image ${i + 1}">${img(p, i)}</button>`).join('');
  const main = $('[data-main]'), th = $$('[data-thumbs] button');
  th.forEach((b, i) => b.addEventListener('click', () => main.children[i].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' })));
  main.addEventListener('scroll', () => { const k = Math.round(main.scrollLeft / main.clientWidth); th.forEach((b, j) => b.classList.toggle('on', j === k)) }, { passive: true });
  $('[data-pcat]').textContent = CATS[p.cat];
  $('[data-pname]').textContent = p.name;
  $('[data-pprice]').innerHTML = `<b>${inr(p.price)}</b><s>MRP ${inr(p.mrp)}</s><span class="off">${off(p)}% off</span>`;
  $('[data-psizes]').innerHTML = p.sizes.map(s => `<button data-s="${s}">${s}</button>`).join('');
  $('[data-psizes]').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; size = b.dataset.s; $$('[data-psizes] button').forEach(x => x.classList.toggle('on', x === b)) });
  $$('[data-q]').forEach(b => b.addEventListener('click', () => { qty = Math.max(1, Math.min(10, qty + +b.dataset.q)); $('[data-qty]').textContent = qty }));
  const need = () => { if (size) return true; const s = $('[data-psizes]'); s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake'); toast('Please select a size'); return false };
  $('[data-add]').addEventListener('click', () => { if (need()) addToCart(p.id, size, qty) });
  $('[data-buynow]').addEventListener('click', () => { if (need()) { addToCart(p.id, size, qty); location.href = 'checkout.html' } });
  const pw = $('[data-pwish]'); pw.dataset.wishId = p.id; pw.classList.toggle('on', wish.includes(p.id));
  const pieces = { sharara: 'Kurti + Sharara + Dupatta', palazzo: 'Kurta + Palazzo + Dupatta', churidar: 'Kurta + Churidar + Dupatta', pant: 'Kurta + Pants + Dupatta' }[p.bottom];
  const cut = { anarkali: 'Anarkali, floor length', aline: 'A-line, calf length', straight: 'Straight, calf length', long: 'Long straight, ankle length', short: 'Short kurti, hip length' }[p.cut];
  const work = { zari: 'Zari work', chikan: 'Chikankari-style embroidery', bandhani: 'Bandhani print', mirror: 'Mirror work', buta: 'Buta print', floral: 'Floral embroidery', gota: 'Gota patti work' }[p.work];
  $('[data-pdesc]').innerHTML = `<p>${esc(p.desc)}</p><dl class="spec"><dt>Set includes</dt><dd>${pieces}</dd><dt>Kurta style</dt><dd>${cut}</dd><dt>Work</dt><dd>${work}</dd><dt>Fabric</dt><dd>${esc(p.fabric)}</dd><dt>Occasion</dt><dd>${esc(p.occasion)}</dd><dt>Type</dt><dd>Ready-to-wear (stitched)</dd><dt>Product code</dt><dd>${p.id.toUpperCase()}</dd><dt>Sold by</dt><dd>${esc(S.name)}</dd></dl>`;
  $('[data-pcare]').innerHTML = `<p>Fabric: ${esc(p.fabric)}.</p><ul style="margin:0;padding-left:18px">${/Velvet|silk|Organza|Net|Georgette|Chinon/i.test(p.fabric) ? '<li>Dry clean only.</li><li>Store folded in a muslin cloth.</li>' : '<li>Gentle hand wash in cold water; wash dark colours separately.</li><li>Dry in shade; warm iron on reverse.</li>'}<li>Do not bleach.</li></ul><p class="muted" style="margin-top:10px">Colour may vary slightly due to lighting and screen settings.</p>`;
  $('[data-pin]').addEventListener('submit', e => {
    e.preventDefault(); const v = $('input', e.target).value.trim(), o = $('[data-pin-out]');
    if (!/^[1-9]\d{5}$/.test(v)) { o.innerHTML = '<span style="color:var(--err)">Enter a valid 6-digit PIN code.</span>'; return }
    const d = n => { const x = new Date(); x.setDate(x.getDate() + n); return x.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) };
    o.innerHTML = `<span style="color:var(--ok);font-weight:700">Usually delivered between ${d(5)} and ${d(9)}</span> to ${esc(v)}. ${p.price >= S.free_ship_above ? 'Free shipping.' : ''}`;
  });
  $('[data-similar]').innerHTML = PR.filter(x => x.id !== p.id && (x.cat === p.cat || x.work === p.work)).concat(PR.filter(x => x.id !== p.id)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 4).map(card).join('');
}

/* ---------- CART ---------- */
function summaryHTML(t, btn) {
  return `<h3>Price details</h3><div class="row"><span>Total MRP</span><span>${inr(t.mrp)}</span></div><div class="row" style="color:var(--ok)"><span>Discount on MRP</span><span>−${inr(t.save)}</span></div>
  <div class="row"><span>Shipping</span><span>${t.ship ? inr(t.ship) : '<b style="color:var(--ok)">FREE</b>'}</span></div><div class="row total"><span>Total amount</span><span>${inr(t.total)}</span></div>
  ${t.sub && t.sub < S.free_ship_above ? `<p class="note">Add ${inr(S.free_ship_above - t.sub)} more for free shipping.</p>` : ''}${btn || ''}
  <p class="note">Prices are inclusive of all taxes. Payments are processed securely.</p>`;
}
function cartPage() {
  const L = $('[data-cart-lines]'), Sm = $('[data-cart-summary]');
  function draw() {
    cart = cart.filter(l => byId(l.id));
    if (!cart.length) { L.innerHTML = `<div class="empty">${ICON_BAG.replace('width="18" height="18"', '')}<h2>Your bag is empty</h2><p>Explore our latest suits and add your favourites.</p><a class="btn" href="shop.html">Start shopping</a></div>`; Sm.style.display = 'none'; return }
    Sm.style.display = '';
    L.innerHTML = cart.map((l, i) => { const p = byId(l.id); return `<div class="line"><a class="ph" href="product.html?id=${p.id}">${img(p, 0)}</a><div><h3>${esc(p.name)}</h3><div class="meta">Size: ${esc(l.size)} · ${esc(p.fabric)}</div>
      <div class="qty"><button data-i="${i}" data-d="-1" aria-label="Decrease">−</button><span>${l.qty}</span><button data-i="${i}" data-d="1" aria-label="Increase">+</button></div><br><button class="rm" data-rm="${i}">Remove</button></div>
      <div style="text-align:right"><b>${inr(p.price * l.qty)}</b><br><s class="muted" style="font-size:13px">${inr(p.mrp * l.qty)}</s></div></div>` }).join('');
    Sm.innerHTML = summaryHTML(totals(cart), '<a class="btn block" href="checkout.html" style="margin-top:14px">Proceed to checkout</a>');
  }
  L.addEventListener('click', e => {
    const d = e.target.closest('[data-d]'), r = e.target.closest('[data-rm]');
    if (d) { const l = cart[+d.dataset.i]; l.qty = Math.max(1, Math.min(10, l.qty + +d.dataset.d)); saveCart(); draw() }
    if (r) { cart.splice(+r.dataset.rm, 1); saveCart(); draw() }
  });
  draw();
}

/* ---------- forms ---------- */
function validate(form, rules) {
  let ok = true;
  for (const [name, test, msg] of rules) {
    const f = form.elements[name], lab = f.closest('label'), err = lab && $('.err', lab), v = f.value.trim();
    const bad = !test(v); lab?.classList.toggle('bad', bad); if (err) err.textContent = bad ? msg : '';
    if (bad && ok) { f.focus(); ok = false }
  }
  return ok;
}
const req = v => v.length > 1, mob = v => /^[6-9]\d{9}$/.test(v), pin = v => /^[1-9]\d{5}$/.test(v), mail = v => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/* ---------- CHECKOUT ---------- */
function checkout() {
  const lines = cart.filter(l => byId(l.id)), Sm = $('[data-co-summary]'), f = $('[data-checkout]');
  if (!lines.length) { f.innerHTML = `<div class="empty"><h2>Your bag is empty</h2><a class="btn" href="shop.html">Start shopping</a></div>`; Sm.style.display = 'none'; return }
  const t = totals(lines);
  Sm.innerHTML = `<h3>Order summary</h3>${lines.map(l => { const p = byId(l.id); return `<div class="row" style="gap:10px"><span>${esc(p.name)} <span class="muted">· ${esc(l.size)} × ${l.qty}</span></span><span>${inr(p.price * l.qty)}</span></div>` }).join('')}<hr style="border:0;border-top:1px dashed #d9c3cc;margin:10px 0">` + summaryHTML(t);
  const saved = store.get('addr', null); if (saved) for (const k in saved) if (f.elements[k] && k !== 'agree' && k !== 'pay') f.elements[k].value = saved[k];
  f.addEventListener('submit', e => {
    e.preventDefault();
    const ok = validate(f, [['name', req, 'Enter your full name'], ['mobile', mob, 'Enter a valid 10-digit mobile number'], ['email', mail, 'Enter a valid email'], ['line1', req, 'Enter house no. and street'], ['pin', pin, 'Enter a valid 6-digit PIN code'], ['city', req, 'Enter your city'], ['state', v => !!v, 'Select your state']]);
    const ag = f.elements.agree.checked; $('[data-agree-err]').textContent = ag ? '' : 'Please accept the terms to continue.';
    if (!ok || !ag) return;
    const data = Object.fromEntries(new FormData(f)); delete data.agree; store.set('addr', data);
    const d = new Date(), pad = n => String(n).padStart(2, '0');
    const id = 'PVC' + String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1) + pad(d.getDate()) + Math.floor(1000 + Math.random() * 9000);
    const order = { id, at: d.toISOString(), items: lines.map(l => ({ ...l, name: byId(l.id).name, price: byId(l.id).price })), totals: t, addr: data, pay: data.pay, status: 'placed', paid: false };
    const orders = store.get('orders', []); orders.unshift(order); store.set('orders', orders.slice(0, 30));
    cart = []; saveCart();
    startPayment(order);
  });
}
/* Payment hook: once the payment gateway is approved, call its checkout here
   (create order on your server -> open gateway -> verify -> mark paid). */
function startPayment(order) { location.href = 'order-success.html?id=' + encodeURIComponent(order.id) }

function waOrderText(o) {
  return encodeURIComponent(`Hi ${S.name}, I placed order ${o.id}.\n` + o.items.map(i => `• ${i.name} (${i.size}) × ${i.qty}`).join('\n') + `\nTotal: ${inr(o.totals.total)}\nName: ${o.addr.name}, ${o.addr.mobile}\nAddress: ${o.addr.line1}, ${o.addr.line2 || ''} ${o.addr.city}, ${o.addr.state} - ${o.addr.pin}`);
}
const STEPS = [['placed', 'Order placed', 'We have received your order'], ['confirmed', 'Confirmed', 'Payment verified and order confirmed'], ['shipped', 'Shipped', 'Handed over to courier with tracking'], ['out', 'Out for delivery', 'Arriving today'], ['delivered', 'Delivered', 'Enjoy your new suit!']];
const tl = o => { const k = STEPS.findIndex(s => s[0] === o.status); return STEPS.map(([, a, b], i) => `<div class="${i <= k ? 'done' : ''}"><i>${i <= k ? '✓' : i + 1}</i><p style="margin:0"><b>${a}</b><span>${i === 0 ? new Date(o.at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : b}</span></p></div>`).join('') };

function success() {
  const o = store.get('orders', []).find(x => x.id === qs.get('id'));
  if (!o) { $('[data-success]').innerHTML = '<h1>Order not found</h1><p class="muted">Check your order on the Track order page or message us on WhatsApp.</p><a class="btn" href="track-order.html">Track order</a>'; return }
  $('[data-oid]').textContent = o.id;
  $('[data-pay-note]').innerHTML = o.paid ? '<p style="color:var(--ok);font-weight:700">Payment received.</p>' : `<div class="callout" style="text-align:left">Amount payable: <b>${inr(o.totals.total)}</b>. Tap <b>Get updates on WhatsApp</b> to confirm your order with our team.</div>`;
  $('[data-tl]').innerHTML = tl(o);
  $('[data-o-items]').innerHTML = `<h3>Items</h3>` + o.items.map(i => `<div class="row"><span>${esc(i.name)} <span class="muted">· ${esc(i.size)} × ${i.qty}</span></span><span>${inr(i.price * i.qty)}</span></div>`).join('') + `<div class="row total"><span>Total</span><span>${inr(o.totals.total)}</span></div><p class="note">Delivering to ${esc(o.addr.name)}, ${esc(o.addr.line1)}, ${esc(o.addr.city)}, ${esc(o.addr.state)} – ${esc(o.addr.pin)}</p>`;
  $('[data-o-wa]').href = `https://wa.me/${S.whatsapp}?text=${waOrderText(o)}`;
}
function track() {
  const f = $('[data-track]'), out = $('[data-track-out]');
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate(f, [['oid', v => /^PVC\d{10}$/i.test(v), 'Enter a valid order ID (e.g. PVC2612141234)'], ['mobile', mob, 'Enter a valid 10-digit mobile number']])) return;
    const id = f.elements.oid.value.trim().toUpperCase(), m = f.elements.mobile.value.trim();
    const o = store.get('orders', []).find(x => x.id === id && x.addr.mobile === m);
    out.innerHTML = o ? `<div class="box"><h3>Order ${esc(o.id)}</h3><div class="tl">${tl(o)}</div></div>`
      : `<div class="box"><h3>We couldn't find this order on this device</h3><p>Send your order ID on WhatsApp and we'll share the latest status and courier tracking link.</p><a class="btn" href="https://wa.me/${S.whatsapp}?text=${encodeURIComponent('Order status for ' + id)}">Ask on WhatsApp</a></div>`;
  });
}
function contact() {
  const f = $('[data-contact]');
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate(f, [['name', req, 'Enter your name'], ['mobile', mob, 'Enter a valid 10-digit mobile number'], ['msg', req, 'Write your message']])) return;
    const d = Object.fromEntries(new FormData(f));
    location.href = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(`Hi, I'm ${d.name} (${d.mobile}).${d.oid ? ' Order: ' + d.oid + '.' : ''}\n${d.msg}`)}`;
  });
}
function wishPage() {
  const g = $('[data-wish-grid]');
  const draw = () => { const l = wish.map(byId).filter(Boolean); g.innerHTML = l.map(card).join('') || `<div class="empty" style="grid-column:1/-1"><h2>Your wishlist is empty</h2><p>Tap the heart on any suit to save it here.</p><a class="btn" href="shop.html">Browse suits</a></div>`; reveal() };
  document.addEventListener('click', e => { if (e.target.closest('[data-wish-id]')) setTimeout(draw, 0) });
  draw();
}

const pg = document.body.dataset.page;
({ index: home, shop, product, cart: cartPage, checkout, 'order-success': success, 'track-order': track, contact, wishlist: wishPage }[pg] || (() => {}))();
if (pg === 'about') { const a = $('[data-about-art]'); if (a) a.innerHTML = img(byId('pvc-013'), 0) }
counts(); reveal();
}
