import { STORE, STORE_SHOW_DISCOUNTS, inr } from "@/lib/data";
import type { Totals } from "./store";

export function Summary({ t, children }: { t: Totals; children?: React.ReactNode }) {
  const Row = ({ a, b, c = "" }: { a: string; b: React.ReactNode; c?: string }) => <div className={`flex justify-between py-1.5 text-[15px] ${c}`}><span>{a}</span><span>{b}</span></div>;
  return (
    <div className="rounded-3xl bg-surface p-6">
      <h2 className="mb-3 text-lg font-bold">Price details</h2>
      {STORE_SHOW_DISCOUNTS && <Row a="Total MRP" b={inr(t.mrp)} />}
      {STORE_SHOW_DISCOUNTS && <Row a="Discount on MRP" b={`−${inr(t.save)}`} c="text-ok" />}
      <Row a="Shipping" b={t.ship ? inr(t.ship) : <b className="text-ok">FREE</b>} />
      <div className="mt-3 flex justify-between border-t border-dashed border-ink/15 pt-4 text-lg font-bold"><span>Total</span><span>{inr(t.total)}</span></div>
      {STORE_SHOW_DISCOUNTS && t.save > 0 && <p className="mt-3 rounded-xl bg-ok/10 px-3 py-2 text-[13.5px] font-semibold text-ok">You save {inr(t.save)} on this order</p>}
      {t.sub > 0 && t.sub < STORE.freeShipAbove && <p className="mt-2 text-[13px] text-muted">Add {inr(STORE.freeShipAbove - t.sub)} more for free shipping.</p>}
      {children}
      <p className="mt-4 text-[12.5px] text-muted">Prices are inclusive of all taxes. Payments are processed securely.</p>
    </div>
  );
}
