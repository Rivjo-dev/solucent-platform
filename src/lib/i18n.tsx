"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "id" | "en";

type Dict = Record<string, { id: string; en: string }>;

/* Kamus untuk chrome utama (nav, hero, CTA). Bisa diperluas per halaman. */
export const T: Dict = {
  "nav.services": { id: "Layanan", en: "Services" },
  "nav.pricing": { id: "Paket Harga", en: "Pricing" },
  "nav.insights": { id: "Insight", en: "Insights" },
  "nav.resources": { id: "Free Resources", en: "Free Resources" },
  "nav.about": { id: "Tentang", en: "About" },
  "nav.portal": { id: "Client Portal", en: "Client Portal" },
  "nav.login": { id: "Masuk", en: "Sign in" },
  "cta.growth": { id: "Growth Now", en: "Growth Now" },
  "cta.explore": { id: "Jelajahi Layanan", en: "Explore Services" },
  "cta.proposal": { id: "Request Proposal", en: "Request Proposal" },
  "hero.title": { id: "Menjadi Pelita bagi Pertumbuhan kalian", en: "A Guiding Light for Your Growth" },
  "hero.sub": {
    id: "Menciptakan satu ekosistem Premium yang dirancang untuk membawa Bisnis Anda ke level berikutnya.",
    en: "Building one Premium ecosystem designed to take your business to the next level.",
  },
  "search.placeholder": { id: "Cari layanan, insight, kalkulator…", en: "Search services, insights, tools…" },
};

const LangCtx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string }>({
  lang: "id",
  setLang: () => {},
  t: (k) => k,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");

  useEffect(() => {
    const saved = (typeof document !== "undefined" &&
      document.cookie.match(/(?:^|; )lang=(id|en)/)?.[1]) as Lang | undefined;
    if (saved) setLangState(saved);
  }, []);

  function setLang(l: Lang) {
    setLangState(l);
    document.cookie = `lang=${l}; path=/; max-age=31536000`;
  }

  const t = (k: string) => T[k]?.[lang] ?? k;
  return <LangCtx.Provider value={{ lang, setLang, t }}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);
