import type { Metadata } from "next";
import { BadgeCheck, Boxes, RotateCcw, ShieldCheck } from "lucide-react";
import { PageHead } from "@/components/Legal";
import { ProductImage } from "@/components/ProductImage";
import { Reveal } from "@/components/Reveal";
import { STORE, byId } from "@/lib/data";
export const metadata: Metadata = { title: "About us", description: `About ${STORE.name} — an online store for women's ethnic suits.` };
export default function About() {
  return (
    <>
      <PageHead title="About us" />
      <div className="wrap pb-24">
        <div className="mx-auto grid max-w-5xl items-center gap-10 py-8 md:grid-cols-2 md:gap-14">
          <Reveal>
            <h2 className="h-display text-[28px] leading-tight md:text-[36px]">Ethnic suits, chosen with care</h2>
            <div className="mt-4 grid gap-4 text-[15.5px] leading-7 text-ink/75">
              <p>{STORE.name} is an online store for women&apos;s ethnic suits, owned and run by {STORE.owner}. We bring together anarkalis, sharara sets, palazzo suits, Pakistani-style suits and comfortable daily-wear sets — all under ₹1,000.</p>
              <p>We keep our own stock, check every piece before it is packed, and ship directly to customers across India. Each listing shows the fabric, the pieces included and care instructions, so you know exactly what you are buying.</p>
              <p>Questions about a size, colour or fabric? Our team replies on WhatsApp at {STORE.phone}.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}><div className="mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[28px] bg-surface"><ProductImage p={byId("pvc-013")!} /></div></Reveal>
        </div>
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[[BadgeCheck, "Handpicked styles", "Trend-led designs across festive and daily wear."], [Boxes, "Own stock", "Packed and shipped by us."], [ShieldCheck, "Secure checkout", "Payments via an RBI-authorised payment gateway."], [RotateCcw, "Easy returns", `${STORE.returnDays}-day return and exchange window.`]].map(([I, t, s], i) => {
            const Icon = I as typeof BadgeCheck;
            return <Reveal key={t as string} delay={i * 0.05}><div className="h-full rounded-3xl border border-line p-6"><Icon className="size-7 text-brand" /><b className="mt-4 block font-semibold">{t as string}</b><span className="mt-1 block text-sm text-muted">{s as string}</span></div></Reveal>;
          })}
        </div>
      </div>
    </>
  );
}
