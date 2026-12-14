"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Home, LayoutGrid, Menu, MessageCircle, Search, ShoppingBag, Truck, X } from "lucide-react";
import { CATS, PRODUCTS, STORE, catLabel, inr, waLink } from "@/lib/data";
import { ProductImage } from "./ProductImage";
import { useStore } from "./store";

const OFFERS = [["🔥", "Festive Sale is live — up to 60% off"], ["🚚", `Free shipping above ${inr(STORE.freeShipAbove)}`], ["✨", "Suits starting at just ₹349"], ["↩️", `${STORE.returnDays}-day easy returns`], ["🔒", "100% secure payments"], ["💬", `WhatsApp us: ${STORE.phone}`]];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${STORE.name} home`}>
      <span className={`grid size-9 place-items-center rounded-full font-display text-lg font-bold ${light ? "bg-white text-brand" : "bg-brand text-white"}`}>P</span>
      <span className="leading-none">
        <span className={`block font-display text-[19px] font-semibold tracking-tight ${light ? "text-white" : "text-ink"}`}>Premium VIP</span>
        <span className={`block text-[9.5px] font-bold uppercase tracking-[.28em] ${light ? "text-white/60" : "text-gold"}`}>Collections</span>
      </span>
    </Link>
  );
}

function SearchBox({ autoFocus, onGo }: { autoFocus?: boolean; onGo?: () => void }) {
  const [q, setQ] = useState("");
  const router = useRouter();
  const hits = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    return PRODUCTS.filter((p) => `${p.name} ${p.fabric} ${catLabel(p.cat)} ${p.occasion}`.toLowerCase().includes(s)).slice(0, 6);
  }, [q]);
  return (
    <div className="relative w-full">
      <form onSubmit={(e) => { e.preventDefault(); if (q.trim()) { router.push(`/shop/?q=${encodeURIComponent(q.trim())}`); onGo?.(); } }}>
        <Search className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-muted" />
        <input value={q} onChange={(e) => setQ(e.target.value)} autoFocus={autoFocus} type="search" aria-label="Search suits"
          placeholder="Search anarkali, sharara, cotton…" className="h-11 w-full rounded-full border border-transparent bg-surface pl-11 pr-4 text-[15px] transition placeholder:text-muted focus:border-line focus:bg-white focus:outline-none focus:ring-4 focus:ring-ink/5" />
      </form>
      {hits.length > 0 && (
        <div className="absolute inset-x-0 top-13 z-50 overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-xl shadow-black/5">
          {hits.map((p) => (
            <Link key={p.id} href={`/product/${p.id}/`} onClick={() => { setQ(""); onGo?.(); }} className="flex items-center gap-3 rounded-xl p-2 hover:bg-surface">
              <span className="h-14 w-11 shrink-0 overflow-hidden rounded-lg bg-surface"><ProductImage p={p} /></span>
              <span className="min-w-0"><b className="block truncate text-sm font-semibold">{p.name}</b><span className="text-[13px] text-muted">{inr(p.price)}</span></span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function Header() {
  const { cart, wish } = useStore();
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bag = cart.reduce((a, l) => a + l.qty, 0);
  const last = useRef(path);
  useEffect(() => { if (last.current !== path) { setMenu(false); setSearch(false); last.current = path; } }, [path]);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 8); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  useEffect(() => { document.body.style.overflow = menu || search ? "hidden" : ""; }, [menu, search]);

  const Count = ({ n }: { n: number }) => n > 0 ? <span className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-brand px-1 text-[10.5px] font-bold text-white">{n}</span> : null;
  const iconBtn = "relative grid size-11 place-items-center rounded-full transition hover:bg-surface active:scale-95";

  return (
    <>
      <div className="group relative overflow-hidden bg-gradient-to-r from-[#5e0d25] via-[#8a1538] to-[#5e0d25] text-white">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#5e0d25] to-transparent" /><div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#5e0d25] to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_35%,rgba(255,255,255,.12)_50%,transparent_65%)] bg-[length:250%_100%] animate-[shine_6s_linear_infinite]" />
        <div className="marquee flex w-max animate-marquee items-center py-2.5 group-hover:[animation-play-state:paused]">
          {[...OFFERS, ...OFFERS, ...OFFERS, ...OFFERS].map(([e, t], i) => (
            <span key={i} className="flex items-center whitespace-nowrap text-[12.5px] font-semibold tracking-[.01em]">
              <span className="mr-2 text-[14px] leading-none">{e}</span>{t}
              <span className="mx-6 text-[11px] text-[#f3cf7a]">✦</span>
            </span>
          ))}
        </div>
      </div>
      <header className={`sticky top-0 z-40 bg-white/90 backdrop-blur-xl transition-shadow ${scrolled ? "shadow-[0_1px_0_var(--color-line),0_8px_24px_-12px_rgba(0,0,0,.12)]" : "shadow-[0_1px_0_var(--color-line)]"}`}>
        <div className="wrap flex h-16 items-center gap-3 md:h-[72px] md:gap-6">
          <button className={`${iconBtn} -ml-2 md:hidden`} onClick={() => setMenu(true)} aria-label="Open menu"><Menu className="size-[22px]" /></button>
          <Logo />
          <div className="mx-auto hidden w-full max-w-md md:block"><SearchBox /></div>
          <nav className="ml-auto flex items-center gap-0.5 md:ml-0" aria-label="Account">
            <button className={`${iconBtn} md:hidden`} onClick={() => setSearch(true)} aria-label="Search"><Search className="size-[21px]" /></button>
            <Link href="/track-order/" className={`${iconBtn} max-md:hidden`} aria-label="Track order"><Truck className="size-[21px]" strokeWidth={1.7} /></Link>
            <Link href="/wishlist/" className={`${iconBtn} max-md:hidden`} aria-label="Wishlist"><Heart className="size-[21px]" strokeWidth={1.7} /><Count n={wish.length} /></Link>
            <Link href="/cart/" className={iconBtn} aria-label="Shopping bag"><ShoppingBag className="size-[21px]" strokeWidth={1.7} /><Count n={bag} /></Link>
          </nav>
        </div>
        <nav className="wrap no-scrollbar hidden h-11 items-center gap-1 overflow-x-auto md:flex" aria-label="Categories">
          <Link href="/shop/" className="rounded-full px-3.5 py-1.5 text-sm font-semibold hover:bg-surface">All suits</Link>
          {CATS.map((c) => <Link key={c.key} href={`/shop/?cat=${c.key}`} className="rounded-full px-3.5 py-1.5 text-sm font-medium text-ink/75 hover:bg-surface hover:text-ink">{c.label}</Link>)}
          <Link href="/shop/?tag=New" className="rounded-full px-3.5 py-1.5 text-sm font-semibold text-brand hover:bg-brand-soft">New arrivals</Link>
          <Link href="/shop/?max=499" className="rounded-full px-3.5 py-1.5 text-sm font-medium text-ink/75 hover:bg-surface hover:text-ink">Under ₹499</Link>
        </nav>
      </header>

      {/* mobile bottom bar */}
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden" aria-label="Quick">
        {[
          { href: "/", label: "Home", Icon: Home },
          { href: "/shop/", label: "Shop", Icon: LayoutGrid },
          { href: "/wishlist/", label: "Wishlist", Icon: Heart, n: wish.length },
          { href: "/cart/", label: "Bag", Icon: ShoppingBag, n: bag },
          { href: "/contact/", label: "Help", Icon: MessageCircle },
        ].map(({ href, label, Icon, n }) => {
          const on = href === "/" ? path === "/" : path.startsWith(href);
          return (
            <Link key={href} href={href} className={`relative flex h-[58px] flex-col items-center justify-center gap-1 text-[11px] font-semibold ${on ? "text-brand" : "text-ink/60"}`}>
              <span className="relative"><Icon className="size-[21px]" strokeWidth={on ? 2.2 : 1.7} />{!!n && <span className="absolute -right-2.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[9.5px] font-bold text-white">{n}</span>}</span>
              {label}
            </Link>
          );
        })}
      </nav>

      <AnimatePresence>
        {menu && (
          <motion.div className="fixed inset-0 z-[60] bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMenu(false)}>
            <motion.aside className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-white" initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", damping: 30, stiffness: 300 }} onClick={(e) => e.stopPropagation()}>
              <div className="flex h-16 items-center justify-between border-b border-line px-4"><Logo /><button className={iconBtn} onClick={() => setMenu(false)} aria-label="Close menu"><X className="size-[22px]" /></button></div>
              <div className="flex-1 overflow-y-auto p-3">
                <p className="px-3 pb-2 pt-3 text-xs font-bold uppercase tracking-wider text-muted">Shop</p>
                {[{ href: "/shop/", label: "All suits" }, ...CATS.map((c) => ({ href: `/shop/?cat=${c.key}`, label: c.label })), { href: "/shop/?tag=New", label: "New arrivals" }, { href: "/shop/?max=499", label: "Under ₹499" }].map((l) => (
                  <Link key={l.href} href={l.href} className="flex h-12 items-center rounded-xl px-3 text-[15px] font-medium hover:bg-surface">{l.label}</Link>
                ))}
                <p className="px-3 pb-2 pt-5 text-xs font-bold uppercase tracking-wider text-muted">Help</p>
                {[["/track-order/", "Track order"], ["/size-guide/", "Size guide"], ["/refund-policy/", "Returns & refunds"], ["/faq/", "FAQs"], ["/contact/", "Contact us"]].map(([h, l]) => (
                  <Link key={h} href={h} className="flex h-12 items-center rounded-xl px-3 text-[15px] font-medium hover:bg-surface">{l}</Link>
                ))}
              </div>
              <a href={waLink("Hi Premium VIP Collections")} className="m-4 btn bg-[#1f9d55] hover:bg-[#188a49]"><MessageCircle className="size-5" /> Chat on WhatsApp</a>
            </motion.aside>
          </motion.div>
        )}
        {search && (
          <motion.div className="fixed inset-0 z-[60] bg-white p-4" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <div className="flex items-center gap-2"><SearchBox autoFocus onGo={() => setSearch(false)} /><button className={iconBtn} onClick={() => setSearch(false)} aria-label="Close search"><X className="size-[22px]" /></button></div>
            <p className="mt-6 text-xs font-bold uppercase tracking-wider text-muted">Popular</p>
            <div className="mt-3 flex flex-wrap gap-2">{CATS.map((c) => <Link key={c.key} href={`/shop/?cat=${c.key}`} onClick={() => setSearch(false)} className="chip">{c.label}</Link>)}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
