import { Check } from "lucide-react";
import type { Order } from "./store";
const STEPS = [["placed", "Order placed", ""], ["confirmed", "Confirmed", "Payment verified and order confirmed"], ["shipped", "Shipped", "Handed to courier with tracking"], ["out", "Out for delivery", "Arriving today"], ["delivered", "Delivered", "Enjoy your new suit"]];
export function Timeline({ o }: { o: Order }) {
  const k = STEPS.findIndex((s) => s[0] === o.status);
  return (
    <ol className="grid">
      {STEPS.map(([, a, b], i) => (
        <li key={a} className="relative grid grid-cols-[32px_1fr] gap-3 pb-6 last:pb-0">
          {i < STEPS.length - 1 && <span className={`absolute left-[15px] top-8 bottom-0 w-0.5 ${i < k ? "bg-ink" : "bg-line"}`} />}
          <span className={`grid size-8 place-items-center rounded-full border-2 text-xs font-bold ${i <= k ? "border-ink bg-ink text-white" : "border-line bg-white text-muted"}`}>{i <= k ? <Check className="size-4" /> : i + 1}</span>
          <span><b className="block font-semibold">{a}</b><span className="text-[13.5px] text-muted">{i === 0 ? new Date(o.at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : b}</span></span>
        </li>
      ))}
    </ol>
  );
}
