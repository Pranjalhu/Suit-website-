import type { Metadata } from "next";
import { PageHead } from "@/components/Legal";
import { STORE } from "@/lib/data";
export const metadata: Metadata = { title: "Size guide", description: "Size chart for women's suits." };
const ROWS = [["S", 34, 28, 36], ["M", 36, 30, 38], ["L", 38, 32, 40], ["XL", 40, 34, 42], ["XXL", 42, 36, 44], ["3XL", 44, 38, 46]];
export default function SizeGuide() {
  return (
    <>
      <PageHead title="Size guide" sub="All measurements are body measurements in inches. Between two sizes? Choose the larger one." />
      <div className="mx-auto max-w-3xl px-4 pb-24">
        <div className="mt-4 overflow-hidden rounded-3xl border border-line">
          <table className="w-full text-center text-[15px]"><thead className="bg-surface"><tr>{["Size", "Bust", "Waist", "Hip"].map((h) => <th key={h} className="py-3.5 font-semibold">{h}</th>)}</tr></thead>
            <tbody>{ROWS.map((r) => <tr key={r[0]} className="border-t border-line">{r.map((c, i) => <td key={i} className={`py-3.5 ${i ? "" : "font-semibold"}`}>{c}</td>)}</tr>)}</tbody></table>
        </div>
        <h2 className="h-display mt-10 text-[26px]">How to measure</h2>
        <ul className="mt-4 grid gap-3 text-[15px] text-ink/75">
          <li><b className="text-ink">Bust:</b> around the fullest part of your bust, keeping the tape level.</li>
          <li><b className="text-ink">Waist:</b> around your natural waistline, the narrowest part of your torso.</li>
          <li><b className="text-ink">Hip:</b> around the fullest part of your hips.</li>
        </ul>
        <p className="mt-8 rounded-2xl bg-brand-soft p-5 text-[15px]">Need help? Send your measurements on WhatsApp at {STORE.phone} and we&apos;ll suggest a size.</p>
      </div>
    </>
  );
}
