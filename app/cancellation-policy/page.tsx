import type { Metadata } from "next";
import Link from "next/link";
import { Legal } from "@/components/Legal";
import { STORE } from "@/lib/data";
import { contactLine } from "@/lib/contact";
export const metadata: Metadata = { title: "Cancellation policy", description: "How to cancel an order and get a refund." };
export default function Page() {
  return (
    <Legal title="Cancellation policy">
      <h2>Cancellation by you</h2><ul><li>You can cancel an order any time <b>before it is dispatched</b> by messaging us on WhatsApp at {STORE.phone} with your order ID.</li><li>If you cancel before dispatch, the full amount is refunded to your original payment method within {STORE.refundDays}.</li><li>Once dispatched, the order can&apos;t be cancelled, but you may return it under our <Link href="/refund-policy/">Return & refund policy</Link>.</li></ul>
      <h2>Cancellation by us</h2><p>We may cancel an order if the product is out of stock, the address is unserviceable, there is a pricing error, or the order looks fraudulent. In such cases you receive a full refund to the original payment method within {STORE.refundDays}.</p>
      <h2>Failed payments</h2><p>If money is debited but the order isn&apos;t confirmed, it is automatically reversed by the payment gateway or bank, usually within 5–7 business days. Contact us with the transaction details if it isn&apos;t.</p>
      <h2>Contact</h2><p>{contactLine}.</p>
    </Legal>
  );
}
