import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { STORE } from "@/lib/data";
import { contactLine } from "@/lib/contact";
export const metadata: Metadata = { title: "Privacy policy", description: "How we collect, use and protect your information." };
export default function Page() {
  return (
    <Legal title="Privacy policy">
      <p className="mt-6">This privacy policy explains how {STORE.name} (&quot;we&quot;, &quot;us&quot;), a proprietorship owned by {STORE.owner}, collects, uses and protects your personal information when you visit {STORE.domain} or buy from us.</p>
      <h2>Information we collect</h2><ul><li>Contact details: name, mobile number and email address.</li><li>Delivery details: address, PIN code, city and state.</li><li>Order details: products, sizes, amounts and order history.</li><li>Payment status: we receive confirmation of payment from our payment gateway partner. We do <b>not</b> collect or store card numbers, CVV, UPI PIN or net-banking passwords.</li><li>Technical data: device and browser information. Your bag and wishlist are saved in your own browser&apos;s storage.</li></ul>
      <h2>How we use it</h2><ul><li>To process, ship and deliver your orders.</li><li>To send order confirmations and delivery updates by SMS, WhatsApp or email.</li><li>To handle returns, refunds and customer support.</li><li>To prevent fraud and meet legal and tax obligations.</li></ul>
      <h2>Sharing</h2><p>We share only what is needed with our payment gateway partner (to process payments), courier partners (to deliver orders), and government authorities when required by law. We do not sell or rent your personal information.</p>
      <h2>Payments</h2><p>Online payments are processed by an RBI-authorised payment aggregator over encrypted connections. Their handling of payment data is governed by their own privacy policy and PCI-DSS standards.</p>
      <h2>Data retention & security</h2><p>We keep order records for as long as needed for delivery, returns, accounting and legal requirements, and use reasonable security practices to protect your information.</p>
      <h2>Your rights</h2><p>You can ask us to view, correct or delete your personal information, or opt out of non-essential messages, by contacting us.</p>
      <h2>Contact</h2><p>For privacy questions or grievances: {STORE.owner}, {contactLine}.</p>
    </Legal>
  );
}
