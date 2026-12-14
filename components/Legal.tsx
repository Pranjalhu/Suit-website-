import Link from "next/link";
import { STORE } from "@/lib/data";
export function PageHead({ title, sub, crumb }: { title: string; sub?: string; crumb?: string }) {
  return (
    <div className="bg-gradient-to-b from-brand-soft to-white">
      <div className="mx-auto max-w-3xl px-4 pb-6 pt-8 md:pt-14">
        <nav className="text-[13px] text-muted"><Link href="/" className="hover:text-ink">Home</Link> / <span className="text-ink">{crumb ?? title}</span></nav>
        <h1 className="h-display mt-2 text-[34px] leading-tight md:text-[48px]">{title}</h1>
        {sub && <p className="mt-2 text-[15.5px] text-ink/70">{sub}</p>}
      </div>
    </div>
  );
}
export function Legal({ title, children, lead }: { title: string; children: React.ReactNode; lead?: React.ReactNode }) {
  return (
    <>
      <PageHead title={title} sub={`Last updated: ${STORE.updated}`} />
      <article className="prose-legal mx-auto max-w-3xl px-4 pb-24">
        {lead && <div className="mt-4 rounded-2xl border-l-4 border-gold bg-brand-soft p-5 text-[15px]">{lead}</div>}
        {children}
      </article>
    </>
  );
}
