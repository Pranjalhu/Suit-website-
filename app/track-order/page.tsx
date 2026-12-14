"use client";
import { useState } from "react";
import { PackageSearch } from "lucide-react";
import { STORE, waLink } from "@/lib/data";
import { Timeline } from "@/components/Timeline";
import { useStore, type Order } from "@/components/store";

export default function Track() {
  const { orders } = useStore();
  const [oid, setOid] = useState(""), [mob, setMob] = useState("");
  const [err, setErr] = useState(""); const [res, setRes] = useState<Order | null | undefined>(undefined);
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); const id = oid.trim().toUpperCase();
    if (!/^PVC\d{10}$/.test(id)) return setErr("Enter a valid order ID, e.g. PVC2612141234");
    if (!/^[6-9]\d{9}$/.test(mob)) return setErr("Enter a valid 10-digit mobile number");
    setErr(""); setRes(orders().find((o) => o.id === id && o.addr.mobile === mob) ?? null);
  };
  return (
    <div className="mx-auto max-w-2xl px-4 pb-24 pt-8 md:pt-14">
      <span className="grid size-14 place-items-center rounded-2xl bg-brand-soft text-brand"><PackageSearch className="size-7" /></span>
      <h1 className="h-display mt-5 text-[32px] md:text-[44px]">Track your order</h1>
      <p className="mt-2 text-muted">Enter the order ID from your confirmation and your mobile number.</p>
      <form onSubmit={submit} noValidate className="mt-7 grid gap-4 rounded-3xl border border-line p-5 sm:grid-cols-2 md:p-7">
        <label className="label">Order ID<input value={oid} onChange={(e) => setOid(e.target.value)} placeholder="PVC2612141234" className="field uppercase" /></label>
        <label className="label">Mobile number<input value={mob} onChange={(e) => setMob(e.target.value.replace(/\D/g, "").slice(0, 10))} inputMode="numeric" className="field" /></label>
        {err && <p className="text-[13px] font-semibold text-bad sm:col-span-2">{err}</p>}
        <button className="btn btn-brand sm:col-span-2">Track order</button>
      </form>
      {res && <div className="mt-5 rounded-3xl border border-line p-6"><h2 className="mb-5 text-lg font-bold">Order {res.id}</h2><Timeline o={res} /></div>}
      {res === null && <div className="mt-5 rounded-3xl bg-surface p-6"><h2 className="text-lg font-bold">We couldn&apos;t find this order on this device</h2><p className="mt-1 text-[14.5px] text-muted">Send your order ID on WhatsApp and we&apos;ll share the latest status and courier tracking link.</p><a href={waLink(`Order status for ${oid.toUpperCase()}`)} className="btn mt-5 bg-[#1f9d55] hover:bg-[#188a49]">Ask on WhatsApp</a></div>}
      <p className="mt-8 rounded-2xl bg-brand-soft p-4 text-[14px]">Courier tracking links are also sent on WhatsApp after dispatch. Questions? Message <a href={waLink()} className="font-semibold underline">{STORE.phone}</a>.</p>
    </div>
  );
}
