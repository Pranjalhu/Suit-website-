"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Lock } from "lucide-react";
import { STORE, byId, inr } from "@/lib/data";
import { ProductImage } from "@/components/ProductImage";
import { Summary } from "@/components/Summary";
import { totalsOf, useStore, type Order } from "@/components/store";
import { payWithCashfree } from "@/lib/pay";

const STATES = ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu","Delhi","Jammu and Kashmir","Ladakh","Lakshadweep","Puducherry"];
const RULES: [string, (v: string) => boolean, string][] = [
  ["name", (v) => v.trim().length > 1, "Enter your full name"], ["mobile", (v) => /^[6-9]\d{9}$/.test(v), "Enter a valid 10-digit mobile number"],
  ["email", (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Enter a valid email"], ["line1", (v) => v.trim().length > 2, "Enter house no. and street"],
  ["pin", (v) => /^[1-9]\d{5}$/.test(v), "Enter a valid 6-digit PIN code"], ["city", (v) => v.trim().length > 1, "Enter your city"], ["state", (v) => !!v, "Select your state"],
];
const EMPTY = { name: "", mobile: "", email: "", line1: "", line2: "", landmark: "", pin: "", city: "", state: "" };


export default function Checkout() {
  const { ready, cart, clear, saveOrder } = useStore();
  const router = useRouter();
  const [v, setV] = useState(EMPTY);
  const [err, setErr] = useState<Record<string, string>>({});
  const [agree, setAgree] = useState(false);
  const [pay, setPay] = useState("online");
  const [busy, setBusy] = useState(false);
  useEffect(() => { try { const s = localStorage.getItem("pvc_addr"); if (s) setV({ ...EMPTY, ...JSON.parse(s) }); } catch { /* ignore */ } }, []);
  if (!ready) return <div className="wrap min-h-[60vh]" />;
  if (!cart.length && !busy) return <div className="wrap grid min-h-[60vh] place-items-center text-center"><div><h1 className="h-display text-3xl">Your bag is empty</h1><Link href="/shop/" className="btn btn-brand mt-6">Start shopping</Link></div></div>;
  const t = totalsOf(cart);
  const up = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    let val = e.target.value; if (k === "mobile") val = val.replace(/\D/g, "").slice(0, 10); if (k === "pin") val = val.replace(/\D/g, "").slice(0, 6);
    setV((o) => ({ ...o, [k]: val })); if (err[k]) setErr((o) => ({ ...o, [k]: "" }));
  };
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    for (const [k, test, msg] of RULES) if (!test(v[k as keyof typeof v])) er[k] = msg;
    if (!agree) er.agree = "Please accept the terms to continue";
    setErr(er);
    const first = Object.keys(er)[0];
    if (first) { document.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    setBusy(true);
    try { localStorage.setItem("pvc_addr", JSON.stringify(v)); } catch { /* ignore */ }
    const d = new Date(), pad = (x: number) => String(x).padStart(2, "0");
    const id = `PVC${String(d.getFullYear()).slice(2)}${pad(d.getMonth() + 1)}${pad(d.getDate())}${Math.floor(1000 + Math.random() * 9000)}`;
    const order: Order = { id, at: d.toISOString(), items: cart.map((l) => ({ ...l, name: byId(l.id)!.name, price: byId(l.id)!.price })), totals: t, addr: v, pay, status: "placed", paid: false };
    saveOrder(order);
    if (pay === "online") {
      try {
        await payWithCashfree({ id, items: cart.map((l) => ({ id: l.id, qty: l.qty })), addr: v }, () => clear());
      } catch (err) {
        setBusy(false);
        setErr((o) => ({ ...o, pay: (err as Error).message || "Payment could not be started. Please try again." }));
      }
      return;
    }
    clear();
    router.push(`/order-success/?id=${encodeURIComponent(id)}`);
  };
  const F = ({ k, label, full, ...rest }: { k: keyof typeof EMPTY; label: string; full?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) => (
    <label className={`label ${full ? "sm:col-span-2" : ""}`}>{label}<input name={k} value={v[k]} onChange={up(k)} className={`field ${err[k] ? "border-bad" : ""}`} {...rest} />{err[k] && <span className="text-[12.5px] font-semibold text-bad">{err[k]}</span>}</label>
  );
  return (
    <div className="wrap pb-24 pt-6 md:pt-10">
      <div className="flex items-center gap-2 text-[13px] font-semibold text-muted"><span className="text-ok">Bag</span><span className="h-px w-6 bg-line" /><span className="text-ink">Address</span><span className="h-px w-6 bg-line" /><span className="text-ink">Payment</span></div>
      <h1 className="h-display mt-2 text-[32px] md:text-[44px]">Checkout</h1>
      <form onSubmit={submit} noValidate className="mt-8 grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div className="grid gap-5">
          <section className="rounded-3xl border border-line p-5 md:p-7"><h2 className="mb-5 text-lg font-bold">Contact details</h2>
            <div className="grid gap-4 sm:grid-cols-2">{F({ k: "name", label: "Full name", autoComplete: "name" })}{F({ k: "mobile", label: "Mobile number", inputMode: "numeric", autoComplete: "tel-national" })}{F({ k: "email", label: "Email (for order updates)", type: "email", autoComplete: "email", full: true })}</div></section>
          <section className="rounded-3xl border border-line p-5 md:p-7"><h2 className="mb-5 text-lg font-bold">Delivery address</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {F({ k: "line1", label: "House no., building, street", autoComplete: "address-line1", full: true })}{F({ k: "line2", label: "Area, locality", autoComplete: "address-line2", full: true })}
              {F({ k: "landmark", label: "Landmark (optional)" })}{F({ k: "pin", label: "PIN code", inputMode: "numeric", autoComplete: "postal-code" })}{F({ k: "city", label: "City / town", autoComplete: "address-level2" })}
              <label className="label">State<select name="state" value={v.state} onChange={up("state")} className={`field ${err.state ? "border-bad" : ""}`}><option value="">Select state</option>{STATES.map((s) => <option key={s}>{s}</option>)}</select>{err.state && <span className="text-[12.5px] font-semibold text-bad">{err.state}</span>}</label>
            </div></section>
          <section className="rounded-3xl border border-line p-5 md:p-7"><h2 className="mb-5 text-lg font-bold">Payment method</h2>
            {[["online", "Pay online", "UPI, debit/credit cards, net banking and wallets via a secure payment gateway."], ...(STORE.cod ? [["cod", "Cash on delivery", "Pay when your order arrives."]] : [])].map(([val, a, b]) => (
              <label key={val} className={`mb-3 flex cursor-pointer gap-3 rounded-2xl border p-4 transition ${pay === val ? "border-ink bg-surface" : "border-line"}`}>
                <input type="radio" name="pay" value={val} checked={pay === val} onChange={() => setPay(val)} className="mt-1 size-5 accent-[#141114]" /><span><b className="block font-semibold">{a}</b><span className="text-[13.5px] text-muted">{b}</span></span></label>
            ))}
            <label className="mt-4 flex cursor-pointer items-start gap-3 text-[14px]"><input type="checkbox" name="agree" checked={agree} onChange={(e) => { setAgree(e.target.checked); setErr((o) => ({ ...o, agree: "" })); }} className="mt-0.5 size-5 shrink-0 accent-[#8a1538]" />
              <span>I agree to the <Link href="/terms-and-conditions/" className="font-semibold underline">Terms</Link>, <Link href="/refund-policy/" className="font-semibold underline">Return & refund policy</Link> and <Link href="/privacy-policy/" className="font-semibold underline">Privacy policy</Link>.</span></label>
            {err.agree && <p className="mt-2 text-[12.5px] font-semibold text-bad">{err.agree}</p>}
          </section>
        </div>
        <div className="grid gap-4 lg:sticky lg:top-36">
          <div className="rounded-3xl border border-line p-5"><h2 className="mb-3 text-lg font-bold">Order summary</h2>
            {cart.map((l) => { const p = byId(l.id)!; return <div key={l.id + l.size} className="flex items-center gap-3 py-2"><span className="aspect-[4/5] w-12 shrink-0 overflow-hidden rounded-lg bg-surface"><ProductImage p={p} /></span><span className="min-w-0 flex-1 text-sm"><b className="block truncate font-semibold">{p.name}</b><span className="text-muted">Size {l.size} × {l.qty}</span></span><b className="text-sm">{inr(p.price * l.qty)}</b></div>; })}</div>
          <Summary t={t}><button disabled={busy} className="btn btn-brand mt-5 h-14 w-full"><Lock className="size-4" /> {busy ? (pay === "online" ? "Starting secure payment…" : "Placing order…") : `${pay === "online" ? "Pay securely" : "Place order"} · ${inr(t.total)}`}</button>{err.pay && <p className="mt-3 text-center text-[13px] font-semibold text-bad">{err.pay}</p>}</Summary>
        </div>
      </form>
    </div>
  );
}
