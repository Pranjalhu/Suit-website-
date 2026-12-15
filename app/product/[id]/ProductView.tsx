"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment, useEffect, useRef, useState } from "react";
import { ChevronDown, Heart, MapPin, Minus, Plus, RotateCcw, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { CUT, PRODUCTS, SET, STORE, STORE_SHOW_DISCOUNTS, WORK, byId, catLabel, inr, off } from "@/lib/data";
import { ProductImage, VIEW_NAMES, viewCount } from "@/components/ProductImage";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/components/store";

function Acc({ t, children, open = false }: { t: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group border-b border-line [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[15px] font-semibold">{t}<ChevronDown className="size-5 transition group-open:rotate-180" /></summary>
      <div className="pb-5 text-[14.5px] leading-6 text-ink/75">{children}</div>
    </details>
  );
}

export function ProductView({ id }: { id: string }) {
  const p = byId(id)!;
  const { add, wish, toggleWish, photosOf } = useStore();
  const router = useRouter();
  const photos = photosOf(p);
  const n = viewCount(photos);
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [img, setImg] = useState(0);
  const [shake, setShake] = useState(false);
  const [pin, setPin] = useState("");
  const [pinMsg, setPinMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const main = useRef<HTMLDivElement>(null);
  const buyRef = useRef<HTMLDivElement>(null);
  const [sticky, setSticky] = useState(false);
  const fav = wish.includes(p.id);

  useEffect(() => {
    const el = buyRef.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setSticky(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el); return () => io.disconnect();
  }, []);
  const go = (i: number) => { const m = main.current; if (m) m.scrollTo({ left: m.clientWidth * i, behavior: "smooth" }); };
  const need = () => { if (size) return true; setShake(true); setTimeout(() => setShake(false), 450); document.getElementById("sizes")?.scrollIntoView({ behavior: "smooth", block: "center" }); return false; };
  const doAdd = () => { if (need()) add(p.id, size, qty); };
  const buyNow = () => { if (need()) { add(p.id, size, qty); router.push("/checkout/"); } };
  const checkPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[1-9]\d{5}$/.test(pin)) return setPinMsg({ ok: false, t: "Enter a valid 6-digit PIN code" });
    const d = (k: number) => { const x = new Date(); x.setDate(x.getDate() + k); return x.toLocaleDateString("en-IN", { day: "numeric", month: "short" }); };
    setPinMsg({ ok: true, t: `Usually delivered between ${d(5)} and ${d(9)}` });
  };
  const similar = [...PRODUCTS.filter((x) => x.id !== p.id && x.cat === p.cat), ...PRODUCTS.filter((x) => x.id !== p.id && x.cat !== p.cat)].slice(0, 4);
  const delicate = /silk|net|georgette|chanderi/i.test(p.fabric);

  return (
    <div className="wrap pb-28 pt-4 md:pb-20 md:pt-8">
      <nav className="text-[13px] text-muted"><Link href="/" className="hover:text-ink">Home</Link> / <Link href={`/shop/?cat=${p.cat}`} className="hover:text-ink">{catLabel(p.cat)}</Link> / <span className="text-ink">{p.name}</span></nav>
      <div className="mt-5 grid gap-8 md:grid-cols-[1.1fr_1fr] md:gap-12 lg:gap-16">
        {/* gallery */}
        <div className="md:sticky md:top-36 md:self-start">
          <div className="flex gap-3">
            <div className="hidden w-[76px] shrink-0 flex-col gap-2.5 md:flex">
              {Array.from({ length: n }, (_, i) => (
                <button key={i} onClick={() => go(i)} aria-label={`Image ${i + 1}`} className={`aspect-[4/5] overflow-hidden rounded-xl bg-surface ring-2 transition ${img === i ? "ring-ink" : "ring-transparent opacity-70 hover:opacity-100"}`}><ProductImage p={p} i={i} /></button>
              ))}
            </div>
            <div className="relative flex-1">
              <div ref={main} onScroll={(e) => { const m = e.currentTarget; setImg(Math.round(m.scrollLeft / m.clientWidth)); }}
                className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto rounded-3xl bg-surface max-md:-mx-4 max-md:rounded-none">
                {Array.from({ length: n }, (_, i) => (
                  <div key={i} className="relative aspect-[4/5] w-full shrink-0 snap-start"><ProductImage p={p} i={i} eager={i === 0} />
                    {!photos.length && <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold backdrop-blur">{VIEW_NAMES[i]}</span>}</div>
                ))}
              </div>
              <div className="absolute inset-x-0 bottom-4 flex justify-center gap-1.5 md:hidden">
                {Array.from({ length: n }, (_, i) => <span key={i} className={`h-1.5 rounded-full transition-all ${img === i ? "w-5 bg-ink" : "w-1.5 bg-ink/30"}`} />)}
              </div>
              <button onClick={() => toggleWish(p.id)} aria-label="Wishlist" aria-pressed={fav} className="absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-white shadow-md transition active:scale-95"><Heart className={`size-5 ${fav ? "fill-brand text-brand" : ""}`} strokeWidth={1.8} /></button>
            </div>
          </div>
        </div>

        {/* info */}
        <div>
          <p className="text-sm font-semibold text-brand">{catLabel(p.cat)}{p.tag ? ` · ${p.tag}` : ""}</p>
          <h1 className="h-display mt-1.5 text-[30px] leading-[1.1] md:text-[40px]">{p.name}</h1>
          <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <b className="text-[28px] font-bold">{inr(p.price)}</b>{STORE_SHOW_DISCOUNTS && <s className="text-[17px] text-muted">MRP {inr(p.mrp)}</s>}
            {STORE_SHOW_DISCOUNTS && <span className="rounded-full bg-ok/10 px-2.5 py-0.5 text-[13px] font-bold text-ok">{off(p)}% OFF</span>}
          </div>
          <p className="mt-1 text-[13px] font-medium text-muted">Inclusive of all taxes</p>

          <div id="sizes" className="mt-7">
            <div className="mb-3 flex items-center justify-between"><p className="text-[15px] font-semibold">Select size {size && <span className="font-normal text-muted">· {size}</span>}</p><Link href="/size-guide/" className="text-sm font-semibold text-brand underline-offset-4 hover:underline">Size guide</Link></div>
            <div className={`flex flex-wrap gap-2 ${shake ? "animate-[shake_.4s]" : ""}`}>
              {p.sizes.map((s) => <button key={s} onClick={() => setSize(s)} className={`h-12 min-w-14 rounded-xl border px-3 text-sm font-semibold transition ${size === s ? "border-ink bg-ink text-white" : "border-line hover:border-ink/50"}`}>{s}</button>)}
            </div>
            {shake && <p className="mt-2 text-[13px] font-semibold text-bad">Please select a size</p>}
          </div>

          <div className="mt-6 flex items-center gap-4"><p className="text-[15px] font-semibold">Quantity</p>
            <div className="flex items-center rounded-full border border-line">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-11 place-items-center" aria-label="Decrease"><Minus className="size-4" /></button>
              <span className="w-8 text-center font-semibold">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(10, q + 1))} className="grid size-11 place-items-center" aria-label="Increase"><Plus className="size-4" /></button>
            </div>
          </div>

          <div ref={buyRef} className="mt-7 grid grid-cols-2 gap-3">
            <button onClick={doAdd} className="btn btn-outline h-14"><ShoppingBag className="size-5" /> Add to bag</button>
            <button onClick={buyNow} className="btn btn-brand h-14">Buy now</button>
          </div>

          <form onSubmit={checkPin} className="mt-7 rounded-2xl border border-line p-4">
            <p className="flex items-center gap-2 text-sm font-semibold"><MapPin className="size-4" /> Check delivery</p>
            <div className="mt-3 flex gap-2"><input value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" placeholder="Enter PIN code" aria-label="PIN code" className="field" /><button className="btn btn-outline shrink-0 px-5">Check</button></div>
            {pinMsg && <p className={`mt-2.5 text-[13.5px] font-semibold ${pinMsg.ok ? "text-ok" : "text-bad"}`}>{pinMsg.t}</p>}
          </form>

          <div className="mt-5 grid grid-cols-3 gap-2 text-center text-[12.5px] font-semibold">
            {[[Truck, `Free shipping above ${inr(STORE.freeShipAbove)}`], [RotateCcw, `${STORE.returnDays}-day easy returns`], [ShieldCheck, "Secure payments"]].map(([I, t]) => { const Icon = I as typeof Truck; return <div key={t as string} className="rounded-2xl bg-surface px-2 py-3.5"><Icon className="mx-auto mb-1.5 size-5 text-brand" />{t as string}</div>; })}
          </div>

          <div className="mt-6 border-t border-line">
            <Acc t="Product details" open>
              <p>{p.desc}</p>
              <dl className="mt-4 grid grid-cols-[130px_1fr] gap-x-4 gap-y-2 text-sm">
                {[["Set includes", SET[p.bottom]], ["Kurta style", CUT[p.cut]], ["Work", WORK[p.work]], ["Fabric", p.fabric], ["Occasion", p.occasion], ["Type", "Ready-to-wear (stitched)"], ["Product code", p.id.toUpperCase()], ["Sold by", STORE.name]].map(([a, b]) => <Fragment key={a}><dt className="text-muted">{a}</dt><dd className="font-medium text-ink">{b}</dd></Fragment>)}
              </dl>
            </Acc>
            <Acc t="Fabric & care"><ul className="list-disc pl-5">{delicate ? <><li>Dry clean recommended for the first wash.</li><li>Store folded in a cotton or muslin cloth.</li></> : <><li>Gentle hand wash in cold water; wash dark colours separately.</li><li>Dry in shade; warm iron on reverse.</li></>}<li>Do not bleach.</li></ul><p className="mt-2 text-muted">Colour may vary slightly due to lighting and screen settings.</p></Acc>
            <Acc t="Shipping & returns"><p>Dispatched within {STORE.dispatch}; delivered in {STORE.delivery} across India. Free shipping above {inr(STORE.freeShipAbove)}, otherwise {inr(STORE.shipFee)}.</p><p className="mt-2">Return or exchange within {STORE.returnDays} days of delivery if unused with tags. <Link href="/refund-policy/" className="font-semibold text-brand underline">Full policy</Link></p></Acc>
          </div>
        </div>
      </div>

      <section className="mt-16 md:mt-24"><h2 className="h-display mb-6 text-[28px] md:text-[36px]">You may also like</h2>
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-5">{similar.map((x) => <ProductCard key={x.id} p={x} />)}</div></section>

      {/* sticky buy bar on mobile */}
      <div className={`fixed inset-x-0 bottom-[58px] z-30 border-t border-line bg-white/95 p-3 backdrop-blur-xl transition md:hidden ${sticky ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"}`}>
        <div className="flex items-center gap-3"><div className="min-w-0 flex-1"><p className="truncate text-[13px] font-semibold">{p.name}</p><p className="text-[15px] font-bold">{inr(p.price)} <s className="text-xs font-normal text-muted">{inr(p.mrp)}</s></p></div>
          <button onClick={doAdd} className="btn btn-outline h-11 px-4" aria-label="Add to bag"><ShoppingBag className="size-5" /></button><button onClick={buyNow} className="btn btn-brand h-11 px-5">Buy now</button></div>
      </div>
    </div>
  );
}
