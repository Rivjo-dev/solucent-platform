import type { Metadata } from "next";

import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { LanguageProvider } from "@/lib/i18n";
import GA from "@/components/analytics/GA";

const display = { variable: "" } as any;
const sans = { variable: "" } as any;

const SITE = "https://solucent.id";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Solucent Group — Audit, Pajak, Keuangan, Akademi & Branding",
    template: "%s | Solucent Group",
  },
  description:
    "Solucent Group: mitra strategis audit, pajak, akuntansi, Virtual CFO, edukasi finansial (Fin4Sight Academy), dan branding (SoluSight). Ukur kesehatan finansial bisnis Anda gratis lewat Growth Now Assessment.",
  keywords: [
    "konsultan pajak", "jasa audit", "akuntansi perusahaan", "virtual CFO", "tax planning",
    "PPh 21 TER", "pendirian PT", "branding perusahaan", "Solucent", "Fin4Sight Academy", "SoluSight",
  ],
  authors: [{ name: "Solucent Group" }],
  alternates: { canonical: SITE },
  openGraph: {
    type: "website", locale: "id_ID", url: SITE, siteName: "Solucent Group",
    title: "Solucent Group — Audit, Pajak, Keuangan, Akademi & Branding",
    description: "Satu ekosistem untuk seluruh kebutuhan finansial & pertumbuhan bisnis Anda.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Solucent Group",
    description: "Audit, pajak, keuangan, edukasi, dan branding dalam satu ekosistem terpercaya.",
  },
  robots: { index: true, follow: true },
  verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined },
};

const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Solucent Group",
  url: SITE,
  description: "Konsultan audit, pajak, akuntansi, edukasi finansial, dan branding.",
  sameAs: ["https://instagram.com", "https://linkedin.com", "https://facebook.com"],
  contactPoint: {
    "@type": "ContactPoint", telephone: "+62-812-3456-7890",
    contactType: "customer service", areaServed: "ID", availableLanguage: ["id", "en"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans antialiased">
        <GA />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }} />
        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
