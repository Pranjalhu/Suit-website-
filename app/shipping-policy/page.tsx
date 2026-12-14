import type { Metadata } from "next";
import Link from "next/link";
import { Legal } from "@/components/Legal";
import { STORE, inr } from "@/lib/data";
import { contactLine } from "@/lib/contact";
export const metadata: Metadata = { title: "Shipping policy", description: "Shipping charges, timelines and delivery areas." };
export default function Page() {
  return (
    <Legal title="Shipping & delivery policy">
      <h2>Where we ship</h2><p>We deliver across India through trusted courier partners. We currently do not ship internationally.</p>
      <h2>Timelines</h2><ul><li><b>Processing & dispatch:</b> {STORE.dispatch} after the order is confirmed.</li><li><b>Delivery:</b> usually {STORE.delivery} after dispatch, depending on your PIN code. Remote areas may take longer.</li><li>Orders are not dispatched on Sundays and public holidays.</li></ul>
      <h2>Shipping charges</h2><p>Free on orders above {inr(STORE.freeShipAbove)}. A flat {inr(STORE.shipFee)} applies to orders below that. The charge is shown at checkout before you pay.</p>
      <h2>Tracking</h2><p>Once dispatched, you receive the courier name and tracking number on WhatsApp/SMS. You can also check status on our <Link href="/track-order/">Track order</Link> page or message us.</p>
      <h2>Delivery issues</h2><ul><li>Please check that the package is sealed before accepting it.</li><li>If delivery fails because of an incorrect address or unavailability, the courier will retry; repeated failures may return the order to us, after which we refund the product amount minus shipping.</li><li>If your order hasn&apos;t arrived within the stated time, contact us and we will follow up with the courier.</li></ul>
      <h2>Contact</h2><p>{contactLine}.</p>
    </Legal>
  );
}
