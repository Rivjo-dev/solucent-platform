"use client";
import Script from "next/script";

/* Google Analytics 4 — aktif hanya bila NEXT_PUBLIC_GA_ID diisi (mis. G-XXXXXXX).
   Gratis & tidak menambah biaya hosting. */
export default function GA() {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
      </Script>
    </>
  );
}
