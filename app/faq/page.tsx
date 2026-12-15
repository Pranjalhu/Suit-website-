import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import { PageHead } from "@/components/Legal";
import { STORE, inr } from "@/lib/data";
export const metadata: Metadata = { title: "FAQs", description: "Answers about orders, payments, delivery and returns." };
const FAQS = [
  ["How do I place an order?", "Choose a suit, select your size and quantity, add it to your bag and go to checkout. Enter your delivery address, pay online and you'll get an order ID instantly."],
  ["Which payment methods do you accept?", "UPI, debit and credit cards, net banking and wallets, through a secure, RBI-authorised payment gateway. We never see or store your card details." + (STORE.cod ? " Cash on delivery is available on eligible orders." : "")],
  ["How will I get my payment confirmation?", "Your payment confirmation and order ID are sent to you on WhatsApp once the payment is received. You can also check status on our Track order page."],
  ["How long does delivery take?", `Orders are dispatched within ${STORE.dispatch} and usually reach you in ${STORE.delivery}, depending on your PIN code.`],
  ["Is shipping free?", `Yes, on orders above ${inr(STORE.freeShipAbove)}. A flat ${inr(STORE.shipFee)} shipping charge applies below that.`],
  ["Can I return or exchange a suit?", `Yes, within ${STORE.returnDays} days of delivery if the product is unused, unwashed and has its tags. See our Return & refund policy for details.`],
  ["When will I get my refund?", `After the returned product passes a quality check, the refund is issued to your original payment method within ${STORE.refundDays}.`],
  ["How do I choose my size?", "Use our size guide, which lists bust, waist and hip measurements for each size. Still unsure? Message us on WhatsApp."],
  ["Is the suit stitched or unstitched?", "All suits listed are ready-to-wear stitched sets unless the product description says otherwise."],
  ["Will the colour look exactly the same?", "We try to show colours accurately, but slight variation is possible because of screen settings and lighting."],
  ["Can I cancel my order?", "Yes, before it is dispatched. See our Cancellation policy."],
];
export default function Faq() {
  return (
    <>
      <PageHead title="Frequently asked questions" crumb="FAQs" />
      <div className="mx-auto max-w-3xl px-4 pb-24">
        {FAQS.map(([q, a]) => (
          <details key={q} className="group border-b border-line [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[16px] font-semibold">{q}<ChevronDown className="size-5 shrink-0 transition group-open:rotate-180" /></summary>
            <p className="pb-5 text-[15px] leading-7 text-ink/75">{a}</p>
          </details>
        ))}
      </div>
    </>
  );
}
