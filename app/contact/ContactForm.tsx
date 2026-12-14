"use client";
import { useState } from "react";
import { waLink } from "@/lib/data";
export function ContactForm() {
  const [v, setV] = useState({ name: "", mobile: "", oid: "", msg: "" });
  const [err, setErr] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (v.name.trim().length < 2) return setErr("Enter your name");
    if (!/^[6-9]\d{9}$/.test(v.mobile)) return setErr("Enter a valid 10-digit mobile number");
    if (v.msg.trim().length < 3) return setErr("Write your message");
    setErr(""); window.location.href = waLink(`Hi, I'm ${v.name} (${v.mobile}).${v.oid ? " Order: " + v.oid + "." : ""}\n${v.msg}`);
  };
  return (
    <form onSubmit={submit} noValidate className="mt-5 grid gap-4 rounded-3xl border border-line p-5 sm:grid-cols-2 md:p-7">
      <label className="label">Your name<input value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} className="field" /></label>
      <label className="label">Mobile number<input value={v.mobile} inputMode="numeric" onChange={(e) => setV({ ...v, mobile: e.target.value.replace(/\D/g, "").slice(0, 10) })} className="field" /></label>
      <label className="label sm:col-span-2">Order ID (if any)<input value={v.oid} onChange={(e) => setV({ ...v, oid: e.target.value })} className="field" /></label>
      <label className="label sm:col-span-2">Message<textarea value={v.msg} onChange={(e) => setV({ ...v, msg: e.target.value })} rows={4} className="field h-auto py-3" /></label>
      {err && <p className="text-[13px] font-semibold text-bad sm:col-span-2">{err}</p>}
      <button className="btn bg-[#1f9d55] hover:bg-[#188a49] sm:col-span-2">Send on WhatsApp</button>
    </form>
  );
}
