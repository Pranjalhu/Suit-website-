import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { PageHead } from "@/components/Legal";
import { ADDRESS, EMAIL, STORE, waLink } from "@/lib/data";
import { ContactForm } from "./ContactForm";
export const metadata: Metadata = { title: "Contact us", description: `Contact ${STORE.name} on WhatsApp, phone or email.` };
export default function Contact() {
  return (
    <>
      <PageHead title="Contact us" sub="We're happy to help with orders, sizes and returns." />
      <div className="mx-auto max-w-3xl px-4 pb-24">
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <a href={waLink()} className="rounded-3xl bg-surface p-6 transition hover:bg-brand-soft"><MessageCircle className="size-6 text-brand" /><b className="mt-3 block font-semibold">WhatsApp / Call</b><span className="text-[15px] text-ink/75">{STORE.phone}</span></a>
          {STORE.email && <div className="rounded-3xl bg-surface p-6"><Mail className="size-6 text-brand" /><b className="mt-3 block font-semibold">Email</b><span className="text-[15px] text-ink/75">{EMAIL}</span></div>}
          {STORE.address && <div className="rounded-3xl bg-surface p-6"><MapPin className="size-6 text-brand" /><b className="mt-3 block font-semibold">Address</b><span className="text-[15px] text-ink/75">{ADDRESS}</span></div>}
          <div className="rounded-3xl bg-surface p-6"><Clock className="size-6 text-brand" /><b className="mt-3 block font-semibold">Support hours</b><span className="text-[15px] text-ink/75">{STORE.hours}</span></div>
        </div>
        <p className="mt-5 text-[14.5px] text-ink/75"><b>Business name:</b> {STORE.name} · <b>Proprietor:</b> {STORE.owner}</p>
        <h2 className="h-display mt-12 text-[26px]">Send us a message</h2>
        <ContactForm />
        <h2 className="h-display mt-12 text-[26px]">Grievance officer</h2>
        <p className="mt-3 text-[15px] leading-7 text-ink/75">In line with the Consumer Protection (E-Commerce) Rules, 2020 and the IT Act, 2000, our grievance officer is <b>{STORE.owner}</b>, reachable at {STORE.phone}{STORE.email ? ` or ${STORE.email}` : ""}. Complaints are acknowledged within 48 hours and resolved within one month.</p>
      </div>
    </>
  );
}
