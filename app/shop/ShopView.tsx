"use client";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { CATS, PRODUCTS, catLabel, off } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";

const PRICES = [["", "Any price"], ["499", "Under ₹499"], ["699", "Under ₹699"], ["899", "Under ₹899"], ["999", "Under ₹999"]];
const SIZES = ["S", "M", "L", "XL", "XXL", "3XL"];
const FABRICS = [...new Set(PRODUCTS.map((p) => p.fabric))];
type F = { cat: string; tag: string; q: string; max: string; size: string; fabric: string; sort: string };

export function ShopView() {
  const sp = useSearchParams();
  const init = (): F => ({ cat: sp.get("cat") ?? "", tag: sp.get("tag") ?? "", q: sp.get("q") ?? "", max: sp.get("max") ?? "", size: "", fabric: "", sort: "featured" });
  const [f, setF] = useState<F>(init);
  const [open, setOpen] = useState(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => setF(init()), [sp]);
  const set = (k: keyof F, v: string) => setF((o) => ({ ...o, [k]: v, ...(k === "cat" ? { tag: "", q: "" } : {}) }));

  const list = useMemo(() => {
    const q = f.q.toLowerCase();
    const l = PRODUCTS.filter((p) => (!f.cat || p.cat === f.cat) && (!f.tag || p.tag === f.tag) && (!f.max || p.price <= +f.max)
      && (!f.size || p.sizes.includes(f.size)) && (!f.fabric || p.fabric === f.fabric)
      && (!q || `${p.name} ${p.fabric} ${catLabel(p.cat)} ${p.occasion}`.toLowerCase().includes(q)));
    if (f.sort === "low") l.sort((a, b) => a.price - b.price);
    if (f.sort === "high") l.sort((a, b) => b.price - a.price);
    if (f.sort === "off") l.sort((a, b) => off(b) - off(a));
    if (f.sort === "new") l.sort((a, b) => Number(b.tag === "New") - Number(a.tag === "New"));
    return l;
  }, [f]);
  const title = f.q ? `Results for “${f.q}”` : f.cat ? catLabel(f.cat) : f.tag === "New" ? "New arrivals" : f.tag ? f.tag : f.max ? `Suits under ₹${f.max}` : "All suits";
  const active = [f.cat, f.tag, f.q, f.max, f.size, f.fabric].filter(Boolean).length;
  const clear = () => setF((o) => ({ ...o, cat: "", tag: "", q: "", max: "", size: "", fabric: "" }));

  const Group = ({ t, k, opts }: { t: string; k: keyof F; opts: string[][] }) => (
    <div><p className="mb-3 text-sm font-bold">{t}</p><div className="flex flex-wrap gap-2">
      {opts.map(([v, l]) => <button key={v} onClick={() => set(k, v)} className={`chip ${f[k] === v ? "chip-on" : ""}`}>{l}</button>)}</div></div>
  );
  const Filters = () => (
    <div className="grid gap-7">
      <Group t="Category" k="cat" opts={[["", "All"], ...CATS.map((c) => [c.key, c.label])]} />
      <Group t="Price" k="max" opts={PRICES} />
      <Group t="Size" k="size" opts={[["", "All"], ...SIZES.map((s) => [s, s])]} />
      <Group t="Fabric" k="fabric" opts={[["", "All"], ...FABRICS.map((x) => [x, x])]} />
      {active > 0 && <button onClick={clear} className="btn btn-outline">Clear all filters</button>}
    </div>
  );

  return (
    <div className="wrap pb-20 pt-6 md:pt-10">
      <nav className="text-[13px] text-muted"><a href="/" className="hover:text-ink">Home</a> / <span className="text-ink">Shop</span></nav>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="h-display text-[32px] leading-tight md:text-[44px]">{title}</h1><p className="mt-1 text-sm text-muted">{list.length} {list.length === 1 ? "product" : "products"}</p></div>
        <div className="flex gap-2">
          <button onClick={() => setOpen(true)} className="chip h-11 gap-2 md:hidden"><SlidersHorizontal className="size-4" />Filters{active > 0 && <span className="grid size-5 place-items-center rounded-full bg-brand text-[11px] font-bold text-white">{active}</span>}</button>
          <label className="sr-only" htmlFor="sort">Sort by</label>
          <select id="sort" value={f.sort} onChange={(e) => set("sort", e.target.value)} className="field h-11 w-auto rounded-full pr-8 text-sm font-medium">
            <option value="featured">Featured</option><option value="new">Newest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="off">Biggest discount</option>
          </select>
        </div>
      </div>
      <div className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 md:hidden">
        {[["", "All"], ...CATS.map((c) => [c.key, c.label])].map(([v, l]) => <button key={v} onClick={() => set("cat", v)} className={`chip shrink-0 ${f.cat === v ? "chip-on" : ""}`}>{l}</button>)}
      </div>
      <div className="mt-8 grid gap-10 md:grid-cols-[240px_1fr]">
        <aside className="sticky top-36 hidden self-start md:block"><Filters /></aside>
        <div>
          {list.length ? (
            <div className="grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-3 lg:gap-x-5">{list.map((p, i) => <ProductCard key={p.id} p={p} eager={i < 4} />)}</div>
          ) : (
            <div className="rounded-3xl bg-surface px-6 py-16 text-center"><p className="text-lg font-semibold">No suits match these filters</p><p className="mt-1 text-muted">Try removing a filter.</p><button onClick={clear} className="btn mt-6">Clear filters</button></div>
          )}
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[60] bg-black/40 md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-[28px] bg-white p-5 pb-8" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 32, stiffness: 320 }} onClick={(e) => e.stopPropagation()}>
              <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-line" />
              <div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-bold">Filters</h2><button onClick={() => setOpen(false)} className="grid size-10 place-items-center rounded-full hover:bg-surface" aria-label="Close filters"><X className="size-5" /></button></div>
              <Filters />
              <button onClick={() => setOpen(false)} className="btn btn-brand mt-6 w-full">Show {list.length} products</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
