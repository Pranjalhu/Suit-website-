import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { STORE } from "@/lib/data";
import { contactLine } from "@/lib/contact";
export const metadata: Metadata = { title: "Return & refund policy", description: "Returns, exchanges and refunds." };
export default function Page() {
  return (
    <Legal title="Return & refund policy" lead={<>Returns and exchanges are accepted within <b>{STORE.returnDays} days of delivery</b>. Refunds go to your original payment method within <b>{STORE.refundDays}</b> after the return passes quality check.</>}>
      <h2>Eligibility</h2><ul><li>The product must be unused, unwashed and unaltered, with all original tags and packaging.</li><li>All pieces of the set (kurta, bottom, dupatta) must be returned together.</li><li>Request the return within {STORE.returnDays} days of delivery.</li></ul>
      <h2>Not eligible</h2><ul><li>Products that are used, washed, stained, altered or missing tags.</li><li>Items marked &quot;non-returnable&quot; on the product page.</li></ul>
      <h2>How to request a return or exchange</h2><ol><li>Message us on WhatsApp at {STORE.phone} with your order ID, the reason, and photos of the product.</li><li>We arrange a reverse pickup where available; otherwise we share the return address and reimburse standard courier charges for damaged or wrong items.</li><li>Once received, the product is quality checked within 2 business days.</li></ol>
      <h2>Damaged, defective or wrong item</h2><p>Report it within 48 hours of delivery with an unboxing photo or video. We will replace it or give a full refund including shipping.</p>
      <h2>Refunds</h2><ul><li>Approved refunds are issued to the original payment method (UPI, card, net banking or wallet) within {STORE.refundDays}. Your bank may take a little longer to reflect it.</li><li>Shipping charges are refundable only for damaged, defective or wrong items.</li><li>Exchanges for another size or product are shipped after the returned item passes quality check, subject to stock.</li></ul>
      <h2>Contact</h2><p>{contactLine}.</p>
    </Legal>
  );
}
