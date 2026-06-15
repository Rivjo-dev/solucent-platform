"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SERVICES, CATEGORIES } from "@/lib/services";

type Item = { label: string; sub: string; href: string };

const STATIC: Item[] = [
  { label: "Growth Now Assessment", sub: "Ukur kesehatan finansial bisnis", href: "/growth-now" },
  { label: "Paket Harga", sub: "Starter · Growth · Business · Corporate", href: "/pricing" },
  { label: "Insight Hub", sub: "Artikel, video, podcast, webinar", href: "/insights" },
  { label: "Free Resources", sub: "Kalkulator pajak, BPJS, kurs", href: "/resources" },
  { label: "Tentang Kami", sub: "Cerita, tim, & nilai Solucent", href: "/about" },
];

export default function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const items: Item[] = useMemo(() => {
    const svc: Item[] = SERVICES.map((s) => {
      const cat = CATEGORIES.find((c) => c.id === s.category);
      return { label: s.name, sub: `${cat?.label ?? s.brand} · ${s.price}`, href: `/services?cat=${s.category}` };
    });
    const all = [...STATIC, ...svc];
    if (!q.trim()) return STATIC;
    const term = q.toLowerCase();
    return all.filter((i) => (i.label + " " + i.sub).toLowerCase().includes(term)).slice(0, 8);
  }, [q]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center p-4 pt-24"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-dark/40 backdrop-blur-sm" />
          <motion.div
            className="glass-strong relative w-full max-w-xl overflow-hidden rounded-2xl"
            initial={{ y: -16, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: -16, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-line/70 px-4">
              <Search className="h-5 w-5 text-gold-premium" />
              <input
                autoFocus value={q} onChange={(e) => setQ(e.target.value)}
                placeholder="Cari layanan, insight, kalkulator…"
                className="w-full bg-transparent py-4 text-ink outline-none placeholder:text-muted"
              />
              <button onClick={onClose} className="rounded-lg p-1.5 text-muted hover:bg-line/60"><X className="h-4 w-4" /></button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {items.length === 0 && <p className="px-3 py-6 text-center text-sm text-muted">Tidak ada hasil untuk “{q}”.</p>}
              {items.map((i) => (
                <Link key={i.href + i.label} href={i.href} onClick={onClose}
                  className="group flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-gold/10">
                  <span>
                    <span className="block text-sm font-medium text-ink">{i.label}</span>
                    <span className="block text-xs text-muted">{i.sub}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted opacity-0 transition group-hover:opacity-100" />
                </Link>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
