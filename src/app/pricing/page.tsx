"use client";
import Art3D from "@/components/ui/Art3D";
import { motion } from "framer-motion";
import { Check, Sprout, Leaf, Flower2, TreePine } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { PACKAGES, TIER_MATRIX, BRANDS } from "@/lib/services";
import { applyPromo, PROMOS } from "@/lib/promo";

const TIER_ICON: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Foundation: Sprout, Growth: Leaf, Elevate: Flower2, Horizon: TreePine,
};

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-32">
      <div className="mx-auto max-w-3xl text-center">
        <Art3D variant="money" className="mx-auto mb-6 h-28 w-28" />
        <span className="inline-flex items-center gap-2 rounded-full bg-gold/12 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-premium">
          <Sprout size={14} /> Paket Pertumbuhan
        </span>
        <h1 className="mt-5 font-display text-4xl leading-tight md:text-6xl">
          Sirami bisnismu dengan paket yang <span className="text-gold-gradient italic">pas</span>
        </h1>
        <p className="mt-5 text-muted">
          Empat paket, satu tujuan: membuat bisnismu tumbuh sehat. Mulai dari bibit, sampai pohon yang berbuah lebat.
        </p>
      </div>

      {/* 4 paket utama */}
      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {PACKAGES.map((p, i) => (
          <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <GlassCard className={`card-3d grad-shadow flex h-full flex-col p-7 ${p.featured ? "ring-2 ring-gold/50" : ""}`}>
              {p.featured && <span className="mb-3 w-fit rounded-full bg-gold-gradient px-3 py-1 text-[0.6rem] font-bold uppercase tracking-wider text-dark">Paling Populer</span>}
              <h3 className="font-display text-2xl">{p.name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{p.blurb}</p>
              <div className="mt-5">
                {(() => {
                  const pr = applyPromo(p.price, PROMOS[p.id]);
                  return pr ? (
                    <div>
                      <span className="mr-2 text-lg text-muted line-through">{pr.original}</span>
                      <span className="font-display text-3xl text-ink">{pr.final}</span>
                      <span className="ml-1 text-sm text-muted">{p.unit}</span>
                      <span className="ml-2 inline-block rounded-full bg-red-500/10 px-2 py-0.5 text-[0.65rem] font-bold text-red-600">-{pr.pct}%</span>
                    </div>
                  ) : (
                    <div>
                      <span className="font-display text-3xl text-ink">{p.price}</span>
                      <span className="ml-1 text-sm text-muted">{p.unit}</span>
                    </div>
                  );
                })()}
              </div>
              <ul className="mt-5 space-y-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-ink/80">
                    <Check size={15} className="text-gold-premium" /> {f}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <Button href="/growth-now" variant={p.featured ? "gold" : "outline"} className="w-full justify-center">
                  {p.price === "Custom" ? "Hubungi Kami" : "Pilih Paket"}
                </Button>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Matriks tier lintas brand */}
      <Reveal className="mt-24 text-center">
        <h2 className="font-display text-3xl md:text-4xl">Peta Pertumbuhan Lintas Brand</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">Setiap fase punya langkah idealnya di tiap brand Solucent Group.</p>
      </Reveal>

      <div className="mt-10 overflow-x-auto">
        <div className="min-w-[720px] overflow-hidden rounded-2xl border border-line">
          {/* header */}
          <div className="grid grid-cols-4 bg-dark text-white">
            <div className="p-4 text-sm font-semibold">Fase</div>
            {BRANDS.map((b) => (
              <div key={b} className="border-l border-white/10 p-4 text-center text-sm font-semibold text-gold">{b}</div>
            ))}
          </div>
          {/* rows */}
          {TIER_MATRIX.map((row, idx) => {
            const Icon = TIER_ICON[row.tier] ?? Sprout;
            return (
              <div key={row.tier} className={`grid grid-cols-4 ${idx % 2 ? "bg-cream" : "bg-surface"}`}>
                <div className="flex items-center gap-3 p-4">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-gold-gradient text-dark"><Icon size={17} /></span>
                  <span>
                    <span className="block font-display text-lg leading-none">{row.tier}</span>
                    <span className="text-xs italic text-muted">{row.note}</span>
                  </span>
                </div>
                {BRANDS.map((b) => (
                  <div key={b} className="border-l border-line p-4 text-center text-sm text-ink/80">{row.cells[b]}</div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      <GlassCard className="mt-16 p-10 text-center">
        <h3 className="font-display text-2xl md:text-3xl">Belum yakin paket mana yang cocok?</h3>
        <p className="mx-auto mt-3 max-w-lg text-muted">Isi Growth Now Assessment—kami petakan fase bisnismu dan rekomendasikan paket yang tepat.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Button href="/growth-now" variant="gold">Growth Now</Button>
          <Button href="/services" variant="ghost">Lihat Semua Layanan</Button>
        </div>
      </GlassCard>
    </div>
  );
}
