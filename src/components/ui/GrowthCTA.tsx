import Link from "next/link";
import { ArrowRight, Sparkles, Clock, ShieldCheck, FileCheck2 } from "lucide-react";

/* CTA Growth Now yang menonjol untuk conversion — dipakai di banyak halaman. */
export default function GrowthCTA({
  title = "Cari tahu skor kesehatan finansial bisnis Anda",
  subtitle = "Gratis, hanya 5 menit. Dapatkan Growth Score + rekomendasi layanan yang dipersonalisasi—tanpa biaya, tanpa komitmen.",
  variant = "dark",
}: { title?: string; subtitle?: string; variant?: "dark" | "light" }) {
  const dark = variant === "dark";
  return (
    <section className={`${dark ? "bg-dark text-white" : ""} `}>
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className={`relative overflow-hidden rounded-3xl p-10 md:p-14 ${dark ? "bg-gradient-to-br from-dark-card to-dark ring-1 ring-gold/25" : "glass"}`}>
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/20 blur-3xl" />
          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-hover">
                <Sparkles size={13} /> Growth Now Assessment
              </span>
              <h2 className={`mt-4 font-display text-3xl md:text-4xl ${dark ? "" : "text-ink"}`}>{title}</h2>
              <p className={`mt-3 ${dark ? "text-white/65" : "text-muted"}`}>{subtitle}</p>
              <div className={`mt-5 flex flex-wrap gap-4 text-xs ${dark ? "text-white/55" : "text-muted"}`}>
                <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-gold-hover" /> 5 menit</span>
                <span className="inline-flex items-center gap-1.5"><FileCheck2 size={14} className="text-gold-hover" /> PDF report</span>
                <span className="inline-flex items-center gap-1.5"><ShieldCheck size={14} className="text-gold-hover" /> Data rahasia</span>
              </div>
            </div>
            <Link href="/growth-now"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gold-gradient px-7 py-4 text-base font-semibold text-dark shadow-gold transition hover:brightness-105">
              Mulai Growth Now <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
