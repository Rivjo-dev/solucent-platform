import Link from "next/link";
import { ArrowRight, Calculator, FileCheck2, TrendingUp } from "lucide-react";
import Hero from "@/components/sections/Hero";
import WhyUs from "@/components/sections/WhyUs";
import Testimonials from "@/components/sections/Testimonials";
import DashboardDemo from "@/components/sections/DashboardDemo";
import GrowthCTA from "@/components/ui/GrowthCTA";
import Reveal from "@/components/ui/Reveal";
import GlassCard from "@/components/ui/GlassCard";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import Button from "@/components/ui/Button";
import { BrandLogo } from "@/components/ui/Logo";
import LiveVisitors from "@/components/ui/LiveVisitors";
import { SERVICES } from "@/lib/services";

const BRANDS = [
  { name: "Solucent", cat: "advisory", tag: "Audit · Tax · Finance", desc: "Audit, perpajakan, akuntansi, dan Virtual CFO untuk kepatuhan dan kesehatan finansial yang terjaga." },
  { name: "Fin4Sight Academy", cat: "academy", tag: "Financial Education", desc: "Pelatihan dan sertifikasi keuangan." },
  { name: "SoluSight", cat: "solusight", tag: "Branding · Design", desc: "Branding, website, dan investor deck yang membuat bisnis Anda tampil sekelas korporasi." },
] as const;

const FLOW = [
  { icon: TrendingUp, t: "Assessment", d: "Isi Growth Now untuk skor kesiapan bisnis Anda." },
  { icon: FileCheck2, t: "Growth Score", d: "Dapatkan skor finansial, pajak, audit & pertumbuhan." },
  { icon: Calculator, t: "Recommended Services", d: "Rekomendasi layanan yang dipersonalisasi." },
  { icon: ArrowRight, t: "Consultation", d: "Booking konsultasi & mulai kerja sama dengan tim kami." },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* STATS */}
      <section className="bg-cream py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
          {/* Pengunjung — live, update otomatis */}
          <Reveal className="text-center">
            <div className="font-display text-5xl text-gold-gradient md:text-6xl"><LiveVisitors /></div>
            <p className="mt-2 inline-flex items-center gap-1.5 text-sm uppercase tracking-wider text-muted">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" /></span>
              Pengunjung · live
            </p>
          </Reveal>
          {[
            { n: 10, s: "", l: "Klien Bisnis" },
            { n: 3, s: "", l: "Brand Terpadu" },
            { n: SERVICES.length, s: "+", l: "Layanan Profesional" },
          ].map((x, i) => (
            <Reveal key={x.l} delay={(i + 1) * 0.08} className="text-center">
              <div className="font-display text-5xl text-gold-gradient md:text-6xl">
                <AnimatedCounter to={x.n} suffix={x.s} />
              </div>
              <p className="mt-2 text-sm uppercase tracking-wider text-muted">{x.l}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* THREE BRANDS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-premium">One Group, Three Brands</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">Satu ekosistem untuk seluruh kebutuhan bisnis</h2>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {BRANDS.map((b, i) => (
            <Reveal key={b.name} delay={i * 0.1}>
              <Link href={`/services?cat=${b.cat}`} className="block h-full">
                <GlassCard className="card-3d grad-shadow group h-full p-8">
                  <div className="flex h-16 items-center"><BrandLogo brand={b.name} /></div>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-gold-premium">{b.tag}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{b.desc}</p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-ink transition group-hover:text-gold-premium">
                    Pelajari <ArrowRight size={15} />
                  </span>
                </GlassCard>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <WhyUs />

      {/* DASHBOARD DEMO */}
      <DashboardDemo />

      {/* FLOW */}
      <section className="bg-dark py-24 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Your Journey</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">Dari penilaian ke pertumbuhan</h2>
          </Reveal>
          <div className="mt-16 grid gap-6 md:grid-cols-4">
            {FLOW.map((f, i) => (
              <Reveal key={f.t} delay={i * 0.1}>
                <div className="glass-dark h-full rounded-3xl p-7">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-gold"><f.icon size={20} /></div>
                  <div className="text-xs text-white/40">0{i + 1}</div>
                  <h3 className="mt-1 font-display text-xl">{f.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{f.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Button href="/growth-now" variant="gold">Mulai Growth Now Assessment <ArrowRight size={16} /></Button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* CTA — Growth Now (diperkuat untuk konversi) */}
      <GrowthCTA />
    </>
  );
}
