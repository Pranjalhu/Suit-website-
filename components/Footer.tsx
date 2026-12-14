import Link from "next/link";
import { ADDRESS, CATS, EMAIL, STORE, waLink } from "@/lib/data";
import { Logo } from "./Header";

const col = "grid content-start gap-2.5 text-[14.5px] text-white/70 [&_a:hover]:text-white";
export function Footer() {
  return (
    <footer className="bg-[#120d10] pb-24 pt-16 text-white md:pb-10">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-[14.5px] leading-6 text-white/60">Women&apos;s ethnic suits — anarkali, sharara, palazzo, Pakistani and daily-wear sets — shipped across India.</p>
          <p className="mt-6 text-xs font-bold uppercase tracking-wider text-white/40">We accept</p>
          <div className="mt-2.5 flex flex-wrap gap-2">{["UPI", "Debit card", "Credit card", "Net banking", "Wallets"].map((m) => <span key={m} className="rounded-lg border border-white/15 px-2.5 py-1 text-xs font-semibold text-white/80">{m}</span>)}</div>
        </div>
        <div className={col}><p className="mb-1 text-sm font-bold text-white">Shop</p>{CATS.map((c) => <Link key={c.key} href={`/shop/?cat=${c.key}`}>{c.label}</Link>)}<Link href="/shop/?tag=New">New arrivals</Link></div>
        <div className={col}><p className="mb-1 text-sm font-bold text-white">Help</p>
          <Link href="/track-order/">Track order</Link><Link href="/shipping-policy/">Shipping policy</Link><Link href="/refund-policy/">Returns & refunds</Link>
          <Link href="/cancellation-policy/">Cancellation policy</Link><Link href="/size-guide/">Size guide</Link><Link href="/faq/">FAQs</Link></div>
        <div className={col}><p className="mb-1 text-sm font-bold text-white">Company</p>
          <Link href="/about/">About us</Link><Link href="/contact/">Contact us</Link><Link href="/privacy-policy/">Privacy policy</Link><Link href="/terms-and-conditions/">Terms & conditions</Link>
          <div className="mt-3 grid gap-1 text-[13.5px] text-white/60"><a href={waLink()}>WhatsApp / Call: {STORE.phone}</a>{STORE.email && <span>{EMAIL}</span>}{STORE.address && <span>{ADDRESS}</span>}</div></div>
      </div>
      <div className="wrap mt-12 flex flex-wrap justify-between gap-2 border-t border-white/10 pt-6 text-[13px] text-white/45">
        <span>© 2026 {STORE.name}. All rights reserved.</span><span>Owned & operated by {STORE.owner} (Proprietor)</span>
      </div>
    </footer>
  );
}
