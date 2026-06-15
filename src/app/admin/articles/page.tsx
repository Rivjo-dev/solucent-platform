"use client";
import { useState } from "react";
import { Save, Check, Plus, Trash2, Star } from "lucide-react";
import { ARTICLES, CATEGORIES_INSIGHT } from "@/lib/insights";

type Row = { slug: string; title: string; category: string; excerpt: string; featured: boolean; popular: number };

export default function AdminArticles() {
  const [rows, setRows] = useState<Row[]>(
    ARTICLES.map((a) => ({ slug: a.slug, title: a.title, category: a.category, excerpt: a.metaDescription, featured: !!a.featured, popular: a.popular }))
  );
  const [saved, setSaved] = useState(false);

  const upd = (i: number, k: keyof Row, v: unknown) => setRows((r) => r.map((row, idx) => (idx === i ? { ...row, [k]: v } : row)));
  const add = () => setRows((r) => [{ slug: `artikel-baru-${r.length + 1}`, title: "Artikel Baru", category: "Tax", excerpt: "", featured: false, popular: 0 }, ...r]);
  const del = (i: number) => setRows((r) => r.filter((_, idx) => idx !== i));
  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2200); };

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex items-center justify-between">
        <div><h1 className="font-display text-4xl">Artikel & Insight</h1><p className="mt-1 text-muted">Kelola judul, kategori, ringkasan, dan status artikel.</p></div>
        <div className="flex gap-2">
          <button onClick={add} className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium hover:border-gold/40"><Plus size={16} /> Artikel Baru</button>
          <button onClick={save} className="inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-4 py-2.5 text-sm font-semibold text-dark">{saved ? <><Check size={16} /> Tersimpan</> : <><Save size={16} /> Simpan</>}</button>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {rows.map((a, i) => (
          <div key={a.slug + i} className="rounded-2xl border border-line bg-surface p-5">
            <div className="flex items-start gap-3">
              <div className="flex-1 space-y-2">
                <input value={a.title} onChange={(e) => upd(i, "title", e.target.value)} className="w-full rounded-lg bg-transparent font-display text-lg outline-none hover:bg-cream/40 focus:bg-cream/40" />
                <textarea value={a.excerpt} onChange={(e) => upd(i, "excerpt", e.target.value)} rows={2} placeholder="Ringkasan / meta description (SEO)" className="w-full rounded-lg border border-line bg-cream/30 px-3 py-2 text-sm outline-none focus:border-gold" />
                <div className="flex flex-wrap items-center gap-3">
                  <select value={a.category} onChange={(e) => upd(i, "category", e.target.value)} className="rounded-lg border border-line bg-surface px-3 py-1.5 text-xs outline-none focus:border-gold">
                    {CATEGORIES_INSIGHT.filter((c) => c !== "All").map((c) => <option key={c}>{c}</option>)}
                  </select>
                  <label className="flex items-center gap-1.5 text-xs text-muted">Populer
                    <input type="number" value={a.popular} onChange={(e) => upd(i, "popular", parseInt(e.target.value) || 0)} className="w-16 rounded-lg border border-line px-2 py-1 outline-none focus:border-gold" />
                  </label>
                  <button onClick={() => upd(i, "featured", !a.featured)} className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${a.featured ? "bg-gold-gradient text-dark" : "border border-line text-muted"}`}>
                    <Star size={12} className={a.featured ? "fill-current" : ""} /> Unggulan
                  </button>
                  <span className="text-xs text-muted">/insights/{a.slug}</span>
                </div>
              </div>
              <button onClick={() => del(i)} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-red-500 hover:bg-red-50"><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted">Perubahan aktif di sesi ini. Untuk permanen, hubungkan tabel Supabase <code>insight</code> (title, slug, category, content, featured, popular).</p>
    </div>
  );
}
