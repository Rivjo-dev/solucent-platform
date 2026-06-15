"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Search, Globe } from "lucide-react";
import { SunMark, BrandMark } from "@/components/ui/Logo";
import SearchModal from "@/components/ui/SearchModal";
import { CATEGORIES, BRANDS } from "@/lib/services";
import { useLang } from "@/lib/i18n";
import type { Brand } from "@/lib/types";

export default function Navbar() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const { lang, setLang, t } = useLang();

  // tutup mega-menu saat scroll
  useEffect(() => {
    const onScroll = () => setOpen(null);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const byBrand = (b: Brand) => CATEGORIES.filter((c) => c.brand === b);

  return (
    <>
      <header onMouseLeave={() => setOpen(null)} className="fixed inset-x-0 top-0 z-50">
        <div className="relative mx-auto max-w-7xl px-4 pt-4">
          {/* Floating pill */}
          <nav className="flex h-16 items-center justify-between rounded-full border border-white/10 bg-dark/85 pl-3 pr-3 text-white shadow-[0_18px_50px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl">
            {/* Logo dalam lingkaran */}
            <Link href="/" aria-label="Solucent" className="flex items-center gap-2.5">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-white/5 ring-1 ring-gold/40">
                <SunMark className="h-7 w-7" />
              </span>
              <span className="hidden flex-col leading-none sm:flex">
                <span className="font-display text-base font-semibold tracking-[0.16em] text-gold-gradient">SOLUCENT</span>
                <span className="mt-0.5 text-[0.42rem] font-medium tracking-[0.4em] text-white/45">TAX &amp; ACCOUNTING</span>
              </span>
            </Link>

            {/* Nav links */}
            <div className="hidden items-center gap-6 lg:flex">
              <div className="flex items-center py-5" onMouseEnter={() => setOpen("services")}>
                <button className="flex items-center gap-1 text-sm font-medium text-white/75 transition hover:text-white">
                  {t("nav.services")} <ChevronDown size={15} className={`transition ${open === "services" ? "rotate-180" : ""}`} />
                </button>
              </div>
              <NavLink href="/pricing" onHover={() => setOpen(null)}>{t("nav.pricing")}</NavLink>
              <NavLink href="/insights" onHover={() => setOpen(null)}>{t("nav.insights")}</NavLink>
              <NavLink href="/resources" onHover={() => setOpen(null)}>{t("nav.resources")}</NavLink>
              <NavLink href="/about" onHover={() => setOpen(null)}>{t("nav.about")}</NavLink>
            </div>

            {/* Right: grup ikon + CTA */}
            <div className="flex items-center gap-2.5">
              <div className="hidden items-center gap-1 rounded-full bg-white/8 p-1 lg:flex">
                <button onClick={() => setSearch(true)} aria-label="Cari" className="grid h-8 w-8 place-items-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-gold-hover">
                  <Search size={16} />
                </button>
                <button onClick={() => setLang(lang === "id" ? "en" : "id")} aria-label="Bahasa"
                  className="flex h-8 items-center gap-1 rounded-full px-2.5 text-xs font-semibold text-white/75 transition hover:bg-white/10 hover:text-gold-hover">
                  <Globe size={14} /> {lang.toUpperCase()}
                </button>
              </div>
              <Link href="/growth-now" className="hidden rounded-full bg-gold-gradient px-5 py-2.5 text-sm font-semibold text-dark transition hover:brightness-105 lg:inline-block">
                {t("cta.growth")}
              </Link>

              {/* Mobile */}
              <button onClick={() => setSearch(true)} aria-label="Cari" className="grid h-9 w-9 place-items-center rounded-full text-white lg:hidden"><Search size={18} /></button>
              <button onClick={() => setMobile((m) => !m)} aria-label="Menu" className="grid h-9 w-9 place-items-center rounded-full text-white lg:hidden">
                <div className="space-y-1.5"><span className="block h-0.5 w-5 bg-white" /><span className="block h-0.5 w-5 bg-white" /><span className="block h-0.5 w-3.5 bg-white" /></div>
              </button>
            </div>
          </nav>

          {/* Mega menu — klik kategori langsung memfilter di /services */}
          <AnimatePresence>
            {open === "services" && (
              <motion.div
                initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="absolute inset-x-4 top-[5.25rem] hidden lg:block"
                onMouseEnter={() => setOpen("services")}
              >
                <div className="glass-strong grid grid-cols-3 gap-5 rounded-3xl p-6">
                  {BRANDS.map((brand) => (
                    <div key={brand}>
                      <div className="mb-4 flex items-center gap-2.5 border-b border-line pb-3">
                        <BrandMark brand={brand} className="h-8 w-8" />
                        <h3 className="font-display text-lg text-ink">{brand}</h3>
                      </div>
                      <ul className="space-y-2">
                        {byBrand(brand).map((c) => (
                          <li key={c.id}>
                            <Link href={`/services?cat=${c.id}`} onClick={() => setOpen(null)}
                              className="group flex flex-col rounded-2xl border border-transparent px-4 py-2.5 transition hover:border-gold/30 hover:bg-gold/8">
                              <span className="text-sm font-medium text-ink transition group-hover:text-gold-premium">{c.label}</span>
                              <span className="text-xs text-muted">{c.tagline}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobile && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 glass-strong lg:hidden">
            <div className="flex h-full flex-col gap-5 overflow-y-auto px-8 pb-10 pt-28 text-lg font-medium">
              {[["Layanan", "/services"], ["Paket Harga", "/pricing"], ["Insight", "/insights"],
                ["Free Resources", "/resources"], ["Tentang", "/about"]].map(([label, href]) => (
                <Link key={href} href={href} onClick={() => setMobile(false)}>{label}</Link>
              ))}
              <button onClick={() => setLang(lang === "id" ? "en" : "id")} className="flex items-center gap-2 text-base text-muted">
                <Globe size={16} /> Bahasa: {lang.toUpperCase()}
              </button>
              <Link href="/growth-now" onClick={() => setMobile(false)} className="mt-2 rounded-full bg-gold-gradient px-5 py-3 text-center text-base font-semibold text-dark">{t("cta.growth")}</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchModal open={search} onClose={() => setSearch(false)} />
    </>
  );
}

function NavLink({ href, children, onHover }: { href: string; children: React.ReactNode; onHover: () => void }) {
  return (
    <Link href={href} onMouseEnter={onHover} className="text-sm font-medium text-white/75 transition hover:text-white">
      {children}
    </Link>
  );
}
