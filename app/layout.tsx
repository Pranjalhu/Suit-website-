import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StoreProvider } from "@/components/store";
import { getPhotos } from "@/lib/photos";
import { STORE } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${STORE.domain}`),
  title: { default: `${STORE.name} — Designer Suits for Women`, template: `%s | ${STORE.name}` },
  description: "Shop anarkali, sharara, palazzo, Pakistani and daily-wear suits for women online. Secure payments, easy returns, delivery across India.",
  icons: { icon: "/favicon.svg" },
  openGraph: { siteName: STORE.name, type: "website", locale: "en_IN" },
};
export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "OnlineStore", name: STORE.name, url: `https://${STORE.domain}/`, telephone: STORE.phone, founder: STORE.owner, ...(STORE.email ? { email: STORE.email } : {}) }) }} />
        <StoreProvider photos={getPhotos()}>
          <Header />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
          <a href={`https://wa.me/${STORE.whatsapp}`} aria-label="Chat on WhatsApp" className="fixed bottom-6 right-5 z-30 hidden size-14 place-items-center rounded-full bg-[#1f9d55] text-white shadow-xl shadow-black/20 transition hover:scale-105 md:grid">
            <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>
          </a>
        </StoreProvider>
      </body>
    </html>
  );
}
