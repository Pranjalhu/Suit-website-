import Link from "next/link";
import { ArrowRight, BadgeCheck, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { CATS, PRODUCTS, STORE, byId, inr, waLink } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { ProductImage } from "@/components/ProductImage";
import { Reveal } from "@/components/Reveal";
import { Rail } from "@/components/Rail";

const pick = (id: string) => byId(id)!;

function SectionHead({ title, sub, href, cta = "View all" }: { title: string; sub?: string; href?: string; cta?: string }) {
  return (
    <Reveal className="mb-6 flex items-end justify-between gap-4 md:mb-8">
      <div><h2 className="h-display text-[28px] leading-tight md:text-[40px]">{title}</h2>{sub && <p className="mt-1.5 text-[15px] text-muted">{sub}</p>}</div>
      {href && <Link href={href} className="group flex shrink-0 items-center gap-1 text-sm font-semibold">{cta}<ArrowRight className="size-4 transition group-hover:translate-x-0.5" /></Link>}
    </Reveal>
  );
}

export default function Home() {
  const trending = PRODUCTS.filter((p) => p.tag === "Trending");
  const fresh = PRODUCTS.filter((p) => p.tag === "New");
  const heroL = pick("pvc-013"), heroM = pick("pvc-001"), heroR = pick("pvc-004");
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-soft to-white">
        <div className="wrap grid items-center gap-8 pb-10 pt-7 md:grid-cols-[1fr_1.05fr] md:py-16 lg:py-20">
          <div>
            <p className="animate-rise inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-brand shadow-sm">
              <span className="size-1.5 rounded-full bg-brand" /> Festive Edit 2026 is live
            </p>
            <h1 className="h-display animate-rise mt-4 text-[40px] leading-[1.02] [animation-delay:.08s] sm:text-[56px] lg:text-[72px]">
              Suits you&apos;ll love<br /><span className="italic text-brand">wearing everywhere</span>
            </h1>
            <p className="animate-rise mt-5 max-w-md text-[16.5px] leading-7 text-ink/70 [animation-delay:.16s]">
              Anarkali, sharara, palazzo and Pakistani suits — all under {inr(999)}. Dispatched in {STORE.dispatch} with easy {STORE.returnDays}-day returns.
            </p>
            <div className="animate-rise mt-7 flex gap-2.5 [animation-delay:.24s] sm:gap-3">
              <Link href="/shop/" className="btn btn-brand px-5 sm:px-7">Shop now <ArrowRight className="size-4" /></Link>
              <Link href="/shop/?max=499" className="btn btn-outline px-5">Under ₹499</Link>
            </div>
            <div className="animate-rise mt-7 flex flex-wrap gap-x-6 gap-y-3 max-sm:hidden text-[13.5px] font-medium text-ink/70 [animation-delay:.32s]">
              <span className="flex items-center gap-2"><Truck className="size-4 text-brand" /> Pan-India delivery</span>
              <span className="flex items-center gap-2"><RotateCcw className="size-4 text-brand" /> Easy returns</span>
              <span className="flex items-center gap-2"><ShieldCheck className="size-4 text-brand" /> Secure payment</span>
            </div>
          </div>
          <div className="relative grid h-[340px] grid-cols-[1fr_1.25fr_1fr] items-end gap-2.5 sm:h-[520px] md:gap-4">
            {[heroL, heroM, heroR].map((p, i) => (
              <Link key={p.id} href={`/product/${p.id}/`} style={{ animationDelay: `${0.15 + i * 0.12}s` }}
                className={`animate-rise group relative block overflow-hidden rounded-[28px] bg-white shadow-2xl shadow-brand/10 ${i === 1 ? "h-full" : "h-[78%]"}`}>
                <ProductImage p={p} eager className="transition duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-2 bottom-2 rounded-2xl bg-white/90 px-3 py-2 backdrop-blur md:inset-x-3 md:bottom-3">
                  <b className="block truncate text-[12.5px] font-semibold md:text-[13.5px]">{p.name}</b>
                  <span className="text-[12.5px] font-bold text-brand md:text-[13.5px]">{inr(p.price)}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="border-y border-line">
        <div className="wrap grid grid-cols-2 gap-y-5 py-6 md:grid-cols-4">
          {[[Truck, "Free shipping", `On orders above ${inr(STORE.freeShipAbove)}`], [RotateCcw, `${STORE.returnDays}-day returns`, "Easy exchange & refund"], [ShieldCheck, "Secure payments", "UPI, cards & net banking"], [BadgeCheck, "Quality checked", "Every piece inspected"]].map(([Icon, t, s]) => {
            const I = Icon as typeof Truck;
            return <div key={t as string} className="flex items-center gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-soft text-brand"><I className="size-5" /></span><span><b className="block text-sm font-semibold">{t as string}</b><span className="text-[13px] text-muted">{s as string}</span></span></div>;
          })}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="wrap py-14 md:py-20">
        <SectionHead title="Shop by style" sub="Find the silhouette that suits your occasion." href="/shop/" />
        <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-6 md:gap-4 md:px-0">
          {CATS.map((c, i) => {
            const p = PRODUCTS.find((x) => x.cat === c.key)!;
            return (
              <Reveal key={c.key} delay={i * 0.05} className="w-[38%] shrink-0 snap-start sm:w-[28%] md:w-auto">
                <Link href={`/shop/?cat=${c.key}`} className="group block">
                  <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-surface"><ProductImage p={p} i={1} className="transition duration-700 group-hover:scale-105" /></div>
                  <p className="mt-2.5 text-center text-[14.5px] font-semibold">{c.label}</p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* PRICE POINTS */}
      <section className="wrap pb-14 md:pb-20">
        <div className="grid gap-3 sm:grid-cols-3 md:gap-4">
          {[[499, "Daily comfort", "#fdf2e4", "#8a4b12"], [799, "Office & day events", "#eef5f1", "#12573c"], [999, "Festive & wedding", "#fcf0f4", "#8a1538"]].map(([n, s, bg, fg], i) => (
            <Reveal key={n} delay={i * 0.08}>
              <Link href={`/shop/?max=${n}`} style={{ background: bg as string }} className="group flex items-center justify-between rounded-3xl p-6 transition hover:-translate-y-0.5 md:p-7">
                <span><span className="text-[13px] font-semibold" style={{ color: fg as string }}>{s}</span><b className="h-display mt-1 block text-[30px] leading-none" style={{ color: fg as string }}>Under {inr(n as number)}</b></span>
                <span className="grid size-11 place-items-center rounded-full bg-white transition group-hover:translate-x-1" style={{ color: fg as string }}><ArrowRight className="size-5" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TRENDING */}
      <section className="bg-surface py-14 md:py-20">
        <div className="wrap"><SectionHead title="Trending now" sub="The styles everyone is asking for this season." href="/shop/?tag=Trending" /></div>
        <Rail>{trending.map((p) => <div key={p.id} className="w-[64%] shrink-0 snap-start sm:w-[38%] md:w-[calc((100%-48px)/4)]"><ProductCard p={p} /></div>)}</Rail>
      </section>

      {/* PROMOS */}
      <section className="wrap grid gap-4 py-14 md:grid-cols-2 md:py-20">
        {[{ p: pick("pvc-003"), t: "The Anarkali Edit", s: "Twirl-worthy flares in bandhani and zari.", href: "/shop/?cat=anarkali", bg: "from-[#8a1538] to-[#4a0a1e]" },
          { p: pick("pvc-015"), t: "Pakistani Suits", s: "Long kurtas, straight pants, graceful dupattas.", href: "/shop/?cat=pakistani", bg: "from-[#14513b] to-[#0a2a1f]" }].map((b, i) => (
          <Reveal key={b.t} delay={i * 0.08}>
            <Link href={b.href} className={`group relative flex min-h-[260px] overflow-hidden rounded-[28px] bg-gradient-to-br ${b.bg} p-7 text-white md:min-h-[320px] md:p-9`}>
              <div className="relative z-10 flex max-w-[55%] flex-col justify-end">
                <h3 className="h-display text-[30px] leading-tight md:text-[38px]">{b.t}</h3>
                <p className="mt-2 text-[15px] text-white/75">{b.s}</p>
                <span className="mt-5 inline-flex w-max items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink">Shop now <ArrowRight className="size-4" /></span>
              </div>
              <div className="absolute -bottom-2 right-4 top-6 w-[42%] overflow-hidden rounded-t-[24px] transition duration-700 group-hover:-translate-y-2"><ProductImage p={b.p} /></div>
            </Link>
          </Reveal>
        ))}
      </section>

      {/* NEW */}
      <section className="wrap pb-14 md:pb-20">
        <SectionHead title="New arrivals" sub="Fresh from our latest collection." href="/shop/?tag=New" />
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-5">{fresh.slice(0, 4).map((p, i) => <Reveal key={p.id} delay={i * 0.05}><ProductCard p={p} /></Reveal>)}</div>
      </section>

      {/* HOW */}
      <section className="bg-ink py-16 text-white md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.3fr] md:items-center">
          <Reveal>
            <h2 className="h-display text-[32px] leading-tight md:text-[44px]">Shopping with us is simple</h2>
            <p className="mt-4 max-w-md text-[15.5px] leading-7 text-white/65">Order online in a few taps. We pack every suit carefully and ship it across India with tracking. Need help with size? We&apos;re on WhatsApp.</p>
            <Link href="/shop/" className="btn mt-7 bg-white text-ink hover:bg-white/90">Start shopping</Link>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {[["Pick your suit & size", "Use the size guide to find your fit."], ["Pay securely", "UPI, cards, net banking or wallets."], [`Dispatched in ${STORE.dispatch}`, `Delivered in ${STORE.delivery}.`], [`${STORE.returnDays}-day returns`, "Exchange or refund if it isn't right."]].map(([t, s], i) => (
              <Reveal key={t} delay={i * 0.06}><div className="h-full rounded-3xl border border-white/10 bg-white/[.04] p-6"><span className="grid size-9 place-items-center rounded-full bg-white text-sm font-bold text-ink">{i + 1}</span><b className="mt-4 block font-semibold">{t}</b><span className="mt-1 block text-sm text-white/60">{s}</span></div></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ALL */}
      <section className="wrap py-14 md:py-20">
        <SectionHead title="Shop all suits" sub="Every style, under ₹1,000." href="/shop/" cta="See all" />
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-5">{PRODUCTS.filter((p) => !p.tag).slice(0, 8).map((p) => <Reveal key={p.id}><ProductCard p={p} /></Reveal>)}</div>
        <div className="mt-10 text-center"><Link href="/shop/" className="btn btn-outline px-8">View all {PRODUCTS.length} suits</Link></div>
      </section>

      {/* HELP */}
      <section className="wrap pb-16 md:pb-24">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-5 rounded-[28px] bg-brand-soft p-7 md:flex-row md:items-center md:p-10">
            <div><h3 className="h-display text-[26px] md:text-[32px]">Need help choosing?</h3><p className="mt-1.5 text-[15px] text-ink/70">Message us on WhatsApp for size help, fabric details or order updates.</p></div>
            <a href={waLink("Hi Premium VIP Collections")} className="btn bg-[#1f9d55] hover:bg-[#188a49]">Chat on WhatsApp</a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
