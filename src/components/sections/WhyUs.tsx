"use client";
import { motion } from "framer-motion";
import { Headset, ShieldCheck, Zap, LayoutGrid } from "lucide-react";

const REASONS = [
  {
    icon: Headset, title: "Konsultasi Responsif",
    desc: "Admin & advisor kami fast response, siap melayani segala kebutuhan bisnis Anda kapan pun dibutuhkan.",
    span: "lg:col-span-1",
  },
  {
    icon: ShieldCheck, title: "Terjamin & Terpercaya",
    desc: "Kami berkomitmen memberikan solusi yang efektif dan efisien untuk kesuksesan bisnis Anda—sekaligus menjaga kerahasiaan data perusahaan Anda sepenuhnya.",
    span: "lg:col-span-2", featured: true,
  },
  {
    icon: Zap, title: "Pelayanan Cepat",
    desc: "Proses yang ringkas dan tim yang sigap memastikan kebutuhan Anda ditangani tanpa berlarut-larut.",
    span: "lg:col-span-1",
  },
  {
    icon: LayoutGrid, title: "Layanan Lengkap",
    desc: "Satu ekosistem: audit, pajak, akuntansi, akademi, hingga branding—semua di satu tempat.",
    span: "lg:col-span-1",
  },
];

export default function WhyUs() {
  return (
    <section className="bg-dark py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <p className="text-sm font-medium text-white/55">Kenapa</p>
          <h2 className="mt-1 font-display text-4xl md:text-5xl">Memilih Solucent Group?</h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
          {REASONS.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`card-3d relative overflow-hidden rounded-3xl border p-7 ${r.span} ${
                r.featured ? "border-gold/40 bg-gradient-to-br from-[#241f17] to-dark-card" : "border-white/8 bg-dark-card"
              }`}
            >
              {/* glow gradient halus */}
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/15 blur-3xl" />
              <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-gold-hover ring-1 ring-gold/25">
                <r.icon size={22} />
              </span>
              <h3 className={`relative mt-6 font-display ${r.featured ? "text-2xl" : "text-xl"}`}>{r.title}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-white/60">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
