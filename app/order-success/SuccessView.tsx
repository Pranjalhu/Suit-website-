"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { STORE, inr, waLink } from "@/lib/data";
import { Timeline } from "@/components/Timeline";
import { useStore, type Order } from "@/components/store";

export function SuccessView() {
  const id = useSearchParams().get("id");
  const { orders, ready } = useStore();
  const [o, setO] = useState<Order | null | undefined>(undefined);
  useEffect(() => { if (ready) setO(orders().find((x) => x.id === id) ?? null); }, [ready, id, orders]);
  if (o === undefined) return <div className="min-h-[60vh]" />;
  if (!o) return <div className="wrap grid min-h-[60vh] place-items-center text-center"><div><h1 className="h-display text-3xl">Order not found</h1><p className="mt-2 text-muted">Check the Track order page or message us on WhatsApp.</p><Link href="/track-order/" className="btn mt-6">Track order</Link></div></div>;
  const msg = `Hi ${STORE.name}, I placed order ${o.id}.\n${o.items.map((i) => `• ${i.name} (${i.size}) × ${i.qty}`).join("\n")}\nTotal: ${inr(o.totals.total)}\nName: ${o.addr.name}, ${o.addr.mobile}\nAddress: ${o.addr.line1}, ${o.addr.line2} ${o.addr.city}, ${o.addr.state} - ${o.addr.pin}`;
  return (
    <div className="mx-auto max-w-2xl px-4 pb-24 pt-10 md:pt-16">
      <div className="text-center">
        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 14 }} className="mx-auto grid size-20 place-items-center rounded-full bg-ok text-white"><Check className="size-10" strokeWidth={2.6} /></motion.span>
        <h1 className="h-display mt-6 text-[32px] leading-tight md:text-[40px]">Thank you! Your order is placed</h1>
        <p className="mt-2 text-muted">Order ID <b className="text-ink">{o.id}</b></p>
      </div>
      {!o.paid && <div className="mt-7 rounded-2xl bg-brand-soft p-4 text-[14.5px]">Amount payable: <b>{inr(o.totals.total)}</b>. Tap <b>Get updates on WhatsApp</b> to confirm your order with our team.</div>}
      <div className="mt-6 rounded-3xl border border-line p-6"><h2 className="mb-5 text-lg font-bold">Order status</h2><Timeline o={o} /></div>
      <div className="mt-4 rounded-3xl border border-line p-6"><h2 className="mb-3 text-lg font-bold">Items</h2>
        {o.items.map((i) => <div key={i.id + i.size} className="flex justify-between py-1.5 text-[15px]"><span>{i.name} <span className="text-muted">· {i.size} × {i.qty}</span></span><span>{inr(i.price * i.qty)}</span></div>)}
        <div className="mt-2 flex justify-between border-t border-dashed border-ink/15 pt-3 text-lg font-bold"><span>Total</span><span>{inr(o.totals.total)}</span></div>
        <p className="mt-3 text-[13.5px] text-muted">Delivering to {o.addr.name}, {o.addr.line1}, {o.addr.city}, {o.addr.state} – {o.addr.pin}</p></div>
      <div className="mt-7 grid gap-3 sm:grid-cols-2"><a href={waLink(msg)} className="btn bg-[#1f9d55] hover:bg-[#188a49]">Get updates on WhatsApp</a><Link href="/shop/" className="btn btn-outline">Continue shopping</Link></div>
    </div>
  );
}
