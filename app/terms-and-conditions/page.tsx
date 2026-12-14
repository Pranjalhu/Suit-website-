import type { Metadata } from "next";
import Link from "next/link";
import { Legal } from "@/components/Legal";
import { STORE } from "@/lib/data";
import { CITY, contactLine } from "@/lib/contact";
export const metadata: Metadata = { title: "Terms & conditions", description: "Terms of use and sale." };
export default function Page() {
  return (
    <Legal title="Terms & conditions">
      <p className="mt-6">These terms apply to your use of {STORE.domain} (the &quot;website&quot;) and to purchases from {STORE.name}, a proprietorship owned by {STORE.owner}. By using the website or placing an order you agree to these terms.</p>
      <h2>Eligibility</h2><p>You must be 18 or older, or use the website under the supervision of a parent or guardian, and provide accurate information.</p>
      <h2>Products & pricing</h2><ul><li>All prices are in Indian Rupees (₹) and inclusive of applicable taxes.</li><li>We try to show colours and details accurately; slight variation may occur due to lighting and screens.</li><li>Prices and availability can change without notice. If a pricing error occurs, we may cancel the order and refund any amount paid.</li></ul>
      <h2>Orders</h2><p>An order is confirmed once payment is successful and you receive an order ID. We may refuse or cancel an order in case of stock unavailability, incorrect information or suspected fraud, with a full refund.</p>
      <h2>Payments</h2><p>Payments are processed securely through an RBI-authorised payment gateway using UPI, cards, net banking or wallets. Any amount debited for a failed order is refunded as per the gateway&apos;s and bank&apos;s timelines.</p>
      <h2>Shipping, returns & cancellation</h2><p>Governed by our <Link href="/shipping-policy/">Shipping policy</Link>, <Link href="/refund-policy/">Return & refund policy</Link> and <Link href="/cancellation-policy/">Cancellation policy</Link>, which form part of these terms.</p>
      <h2>Use of the website</h2><p>You agree not to misuse the website, attempt unauthorised access, or use it for unlawful purposes. Website content and design belong to {STORE.name} and may not be copied without permission.</p>
      <h2>Limitation of liability</h2><p>To the extent permitted by law, our liability for any order is limited to the amount paid for that order.</p>
      <h2>Governing law</h2><p>These terms are governed by the laws of India. Disputes are subject to the jurisdiction of courts in {CITY}.</p>
      <h2>Contact</h2><p>{STORE.owner}, {contactLine}.</p>
    </Legal>
  );
}
