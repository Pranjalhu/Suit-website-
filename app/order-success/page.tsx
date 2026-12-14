import type { Metadata } from "next";
import { Suspense } from "react";
import { SuccessView } from "./SuccessView";
export const metadata: Metadata = { title: "Order placed", robots: { index: false } };
export default function Page() { return <Suspense fallback={<div className="min-h-[60vh]" />}><SuccessView /></Suspense>; }
