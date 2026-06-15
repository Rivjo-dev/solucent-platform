"use client";
import Art3D from "@/components/ui/Art3D";
import { applyPromo, PROMOS } from "@/lib/promo";
import { Suspense, useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Check, Sprout, Leaf, TreePine, ArrowRight } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { SERVICES, CATEGORIES, BRANDS } from "@/lib/services";
import type { ServiceItem, Brand } from "@/lib/types";

function ServicesInner() {
  const params = useSearchParams();
  const [cat, setCat] = useState<string>("all");
  const [brand, setBrand] = useState<Brand | "all">("all");

  // baca ?cat= dari mega-menu agar langsung memfilter
  useEffect(() => {
    const c = params.get("cat");
    if (c && CATEGORIES.some((x) => x.id === c)) {
      setCat(c);
      const b = CATEGORIES.find((x) => x.id === c)?.brand;
      if (b) setBrand(b);
    }
  }, [params]);

  const cats = useMemo(
    () => (brand === "all" ? CATEGORIES : CATEGORIES.filter((c) => c.brand === brand)),
    [brand]
  );
  const list = useMemo(
    () => SERVICES.filter((s) => (brand === "all" || s.brand === brand) && (cat === "all" || s.category === cat)),
    [brand, cat]
  );

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-32">
      {/* Heading playful bertema tumbuh */}
      <div className="mx-auto max-w-3xl text-center">
        <Art3D variant="briefcase" className="mx-auto mb-6 h-28 w-28" />
        <span className="inline-flex items-center gap-2 rounded-full bg-gold/12 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-premium">
          <Sprout size={14} /> Starting From Pricing
        </span>
        <h1 className="mt-5 font-display text-4xl leading-tight md:text-6xl">
          Temukan Paket <span className="text-gold-gradient italic">Booster</span> Pertumbuhanmu
        </h1>
        <p className="mt-5 text-muted">
          Pilih nutrisi yang pas untuk fase bisnismu—dari benih yang baru bertunas hingga pohon yang siap berbuah.
          Sirami dengan layanan yang tepat, dan biarkan bisnismu tumbuh menjulang. 🌱
        </p>
      </div>

      {/* Filter brand */}
      <div className="mt-12 flex flex-wrap justify-center gap-2">
        <Chip active={brand === "all"} onClick={() => { setBrand("all"); setCat("all"); }}>Semua Brand</Chip>
        {BRANDS.map((b) => (
          <Chip key={b} active={brand === b} onClick={() => { setBrand(b); setCat("all"); }}>{b}</Chip>
        ))}
      </div>

      {/* Filter kategori (produk) */}
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        <Chip small active={cat === "all"} onClick={() => setCat("all")}>Semua Produk</Chip>
        {cats.map((c) => (
          <Chip small key={c.id} active={cat === c.id} onClick={() => setCat(c.id)}>{c.label}</Chip>
        ))}
      </div>

      {/* Grid menu */}
      <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((s, i) => <ServiceCard key={s.id} s={s} i={i} />)}
      </motion.div>

      {/* Banner ke pricing */}
      <GlassCard className="mt-16 flex flex-col items-center gap-4 p-10 text-center md:flex-row md:justify-between md:text-left">
        <div className="flex items-center gap-4">
          <TreePine className="h-10 w-10 text-gold-premium" />
          <div>
            <h3 className="font-display text-2xl">Bingung mulai dari mana?</h3>
            <p className="text-sm text-muted">Lihat 4 paket bundling kami—sudah diramu untuk tiap fase pertumbuhan.</p>
          </div>
        </div>
        <Button href="/pricing" variant="gold">Lihat Paket <ArrowRight size={16} /></Button>
      </GlassCard>
    </div>
  );
}

function ServiceCard({ s, i }: { s: ServiceItem; i: number }) {
  const cat = CATEGORIES.find((c) => c.id === s.category);
  return (
    <motion.div layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: (i % 9) * 0.04 }}>
      <GlassCard className={`card-3d grad-shadow flex h-full flex-col p-7 ${s.featured ? "ring-1 ring-gold/40" : ""}`}>
        <div className="flex items-center justify-between">
          <span className="text-[0.68rem] font-semibold uppercase tracking-wider text-gold-premium">{cat?.label}</span>
          {s.featured && <span className="rounded-full bg-gold-gradient px-2.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-dark">Populer</span>}
        </div>
        <h3 className="mt-2 font-display text-xl">{s.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>

        <div className="mt-4 rounded-xl bg-gold/8 p-3">
          <p className="text-xs text-muted">Mulai dari</p>
          {(() => {
            const pr = applyPromo(s.price, PROMOS[s.id]);
            return pr ? (
              <p className="font-display text-2xl text-ink">
                <span className="mr-2 align-middle text-base font-normal text-muted line-through">{pr.original}</span>
                {pr.final}<span className="ml-1 text-sm font-normal text-muted">{s.unit}</span>
                <span className="ml-2 inline-block align-middle rounded-full bg-red-500/10 px-2 py-0.5 text-[0.65rem] font-bold text-red-600">-{pr.pct}%</span>
              </p>
            ) : (
              <p className="font-display text-2xl text-ink">
                {s.price}<span className="ml-1 text-sm font-normal text-muted">{s.unit}</span>
              </p>
            );
          })()}
        </div>

        {s.includes && (
          <ul className="mt-4 space-y-1.5">
            {s.includes.map((it) => (
              <li key={it} className="flex items-start gap-2 text-sm text-ink/80">
                <Check size={15} className="mt-0.5 shrink-0 text-gold-premium" /> {it}
              </li>
            ))}
          </ul>
        )}

        <p className="mt-4 flex items-start gap-2 rounded-lg bg-dark/[0.03] p-2.5 text-xs italic text-muted">
          <Leaf size={13} className="mt-0.5 shrink-0 text-gold-premium" /> {s.usp}
        </p>

        <div className="mt-auto pt-5">
          <Button href={`/growth-now?service=${s.id}`} variant="outline" className="w-full justify-center">Request Proposal</Button>
        </div>
      </GlassCard>
    </motion.div>
  );
}

function Chip({ children, active, onClick, small }: { children: React.ReactNode; active: boolean; onClick: () => void; small?: boolean }) {
  return (
    <button onClick={onClick}
      className={`rounded-full border transition ${small ? "px-3.5 py-1.5 text-xs" : "px-4 py-2 text-sm"} ${
        active ? "border-transparent bg-gold-gradient font-semibold text-dark shadow-gold" : "border-line bg-surface/70 text-muted hover:border-gold/40 hover:text-ink"
      }`}>
      {children}
    </button>
  );
}

export default function ServicesPage() {
  return (
    <Suspense fallback={<div className="pt-40 text-center text-muted">Memuat layanan…</div>}>
      <ServicesInner />
    </Suspense>
  );
}
