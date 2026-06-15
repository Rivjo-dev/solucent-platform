"use client";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const TESTIMONIALS = [
  { name: "Andre Wijaya", role: "Founder, PT Maju Jaya", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    quote: "Pembukuan dan pajak kami akhirnya rapi. Tim Solucent responsif dan benar-benar paham kebutuhan bisnis kami." },
  { name: "Siti Rahmawati", role: "Owner, Kopi Senja", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
    quote: "Branding dari SoluSight bikin brand kami tampil jauh lebih meyakinkan. Penjualan ikut naik." },
  { name: "Budi Santoso", role: "Direktur, CV Berkah", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80",
    quote: "Proses pendirian PT cepat dan transparan. Sekarang semua dokumen legal kami beres dalam satu tempat." },
  { name: "Maya Putri", role: "CFO, Sigma Tech", img: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&q=80",
    quote: "Virtual Finance Office-nya seperti punya tim finance sendiri. Laporan manajemen selalu siap saat rapat." },
  { name: "Rizky Pratama", role: "Co-founder, Nusa Retail", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80",
    quote: "Ikut Fin4Sight Academy membuat saya akhirnya paham membaca laporan keuangan bisnis sendiri." },
];

export default function Testimonials() {
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-premium">One Stop Solution</p>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-4xl md:text-5xl">Dipercaya bisnis yang sedang bertumbuh</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">Cerita nyata dari para klien yang tumbuh bersama Solucent Group.</p>
        </motion.div>

        {/* scroll horizontal */}
        <div className="mt-12 flex snap-x gap-6 overflow-x-auto pb-4 hide-scrollbar">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="card-3d grad-shadow w-[300px] shrink-0 snap-start overflow-hidden rounded-3xl border border-line bg-surface"
            >
              <div className="relative h-64 overflow-hidden">
                <img src={t.img} alt={t.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/70 to-transparent" />
                <Quote className="absolute right-4 top-4 h-8 w-8 text-gold/80" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-display text-lg leading-tight">{t.name}</p>
                  <p className="text-xs text-white/75">{t.role}</p>
                </div>
              </div>
              <figcaption className="p-6">
                <div className="mb-2 flex gap-0.5 text-gold-premium">{Array.from({ length: 5 }).map((_, s) => <Star key={s} size={14} className="fill-current" />)}</div>
                <p className="text-sm leading-relaxed text-ink/80">“{t.quote}”</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
