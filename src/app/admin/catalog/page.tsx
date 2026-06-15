"use client";
import { useState } from "react";
import { Save, Tags, Package2, Check } from "lucide-react";
import { SERVICES, PACKAGES, CATEGORIES } from "@/lib/services";
import { PROMOS } from "@/lib/promo";

export default function AdminCatalog() {
  const [services, setServices] = useState(SERVICES.map((s) => ({ id: s.id, name: s.name, category: s.category, price: s.price, unit: s.unit ?? "", featured: !!s.featured, discount: PROMOS[s.id] ?? 0 })));
  const [packages, setPackages] = useState(PACKAGES.map((p) => ({ id: p.id, name: p.name, price: p.price, unit: p.unit ?? "", featured: !!p.featured, discount: PROMOS[p.id] ?? 0 })));
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState<"services" | "packages">("services");

  function save() {
    // Persistensi nyata: simpan ke tabel Supabase `service_catalog`, `packages`, & `promos`.
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex items-center justify-between">
        <div><h1 className="font-display text-4xl">Katalog & Harga</h1><p className="mt-1 text-muted">Ubah nama, harga, unit, diskon promo, dan status unggulan setiap produk.</p></div>
        <button onClick={save} className="inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-4 py-2.5 text-sm font-semibold text-dark">
          {saved ? <><Check size={16} /> Tersimpan</> : <><Save size={16} /> Simpan</>}
        </button>
      </div>

      <div className="mt-6 flex gap-2">
        <Tab on={tab === "services"} onClick={() => setTab("services")} icon={Tags}>Layanan ({services.length})</Tab>
        <Tab on={tab === "packages"} onClick={() => setTab("packages")} icon={Package2}>Paket ({packages.length})</Tab>
      </div>

      {tab === "services" && (
        <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[680px] text-sm">
            <thead><tr className="border-b border-line text-left text-xs uppercase tracking-wider text-muted">
              <th className="p-3">Produk</th><th className="p-3">Kategori</th><th className="p-3">Harga</th><th className="p-3">Unit</th><th className="p-3">Diskon %</th><th className="p-3">Unggulan</th>
            </tr></thead>
            <tbody>
              {services.map((s, i) => (
                <tr key={s.id} className="border-b border-line/60">
                  <td className="p-3"><input value={s.name} onChange={(e) => upd(setServices, i, "name", e.target.value)} className="w-44 rounded-lg border border-transparent bg-transparent px-2 py-1.5 hover:border-line focus:border-gold focus:bg-cream/40 outline-none" /></td>
                  <td className="p-3 text-muted">{CATEGORIES.find((c) => c.id === s.category)?.label}</td>
                  <td className="p-3"><input value={s.price} onChange={(e) => upd(setServices, i, "price", e.target.value)} className="w-32 rounded-lg border border-line px-2 py-1.5 outline-none focus:border-gold" /></td>
                  <td className="p-3"><input value={s.unit} onChange={(e) => upd(setServices, i, "unit", e.target.value)} placeholder="—" className="w-20 rounded-lg border border-line px-2 py-1.5 outline-none focus:border-gold" /></td>
                  <td className="p-3"><input type="number" min={0} max={90} value={s.discount} onChange={(e) => upd(setServices, i, "discount", parseInt(e.target.value) || 0)} className="w-16 rounded-lg border border-line px-2 py-1.5 outline-none focus:border-gold" /></td>
                  <td className="p-3"><Toggle on={s.featured} onClick={() => upd(setServices, i, "featured", !s.featured)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "packages" && (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((p, i) => (
            <div key={p.id} className={`rounded-2xl border p-5 ${p.featured ? "border-gold/50 bg-gold/5" : "border-line bg-surface"}`}>
              <input value={p.name} onChange={(e) => upd(setPackages, i, "name", e.target.value)} className="w-full rounded-lg bg-transparent font-display text-xl outline-none focus:bg-cream/40" />
              <input value={p.price} onChange={(e) => upd(setPackages, i, "price", e.target.value)} className="mt-3 w-full rounded-lg border border-line px-2 py-1.5 text-sm outline-none focus:border-gold" />
              <input value={p.unit} onChange={(e) => upd(setPackages, i, "unit", e.target.value)} placeholder="unit (mis. / bulan)" className="mt-2 w-full rounded-lg border border-line px-2 py-1.5 text-sm outline-none focus:border-gold" />
              <label className="mt-2 flex items-center gap-2 text-sm text-muted">Diskon %
                <input type="number" min={0} max={90} value={p.discount} onChange={(e) => upd(setPackages, i, "discount", parseInt(e.target.value) || 0)} className="w-16 rounded-lg border border-line px-2 py-1 outline-none focus:border-gold" />
              </label>
              <label className="mt-3 flex items-center gap-2 text-sm text-muted"><Toggle on={p.featured} onClick={() => upd(setPackages, i, "featured", !p.featured)} /> Unggulan</label>
            </div>
          ))}
        </div>
      )}
      <p className="mt-4 text-xs text-muted">Perubahan aktif di sesi ini. Untuk permanen, hubungkan tabel Supabase <code>service_catalog</code> & <code>packages</code> (skema disertakan).</p>
    </div>
  );
}
function upd<T>(setter: React.Dispatch<React.SetStateAction<T[]>>, i: number, key: string, val: unknown) {
  setter((arr) => arr.map((row, idx) => (idx === i ? { ...row, [key]: val } : row)));
}
function Tab({ children, on, onClick, icon: Icon }: { children: React.ReactNode; on: boolean; onClick: () => void; icon: React.ComponentType<{ size?: number }> }) {
  return <button onClick={onClick} className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${on ? "bg-dark text-white" : "border border-line bg-surface text-muted hover:border-gold/40"}`}><Icon size={16} /> {children}</button>;
}
function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return <button onClick={onClick} className={`relative h-6 w-11 rounded-full transition ${on ? "bg-gold-gradient" : "bg-line"}`}><span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "left-5" : "left-0.5"}`} /></button>;
}
