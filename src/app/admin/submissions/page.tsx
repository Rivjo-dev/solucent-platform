"use client";
import { useMemo, useState } from "react";
import { Search, Download, ChevronRight, X } from "lucide-react";

type Sub = {
  id: string; track: "Solucent" | "SoluSight" | "Fin4Sight Academy"; company: string; email: string;
  date: string; score?: number; tier?: string; answers: Record<string, string>;
};
const SUBS: Sub[] = [
  { id: "S-3012", track: "Solucent", company: "PT Maju Jaya", email: "owner@maju.id", date: "14 Jun 2026", score: 82, tier: "Enterprise",
    answers: { "Bidang Usaha": "Manufaktur", "Bentuk Usaha": "PT", "Omzet Tahunan": "Rp10–50 miliar", "Status PKP": "Sudah", "Layanan Dibutuhkan": "Audit, Tax Planning, Virtual CFO", "Target 3 Tahun": "Rp20–100 Miliar" } },
  { id: "S-3011", track: "SoluSight", company: "Kopi Senja", email: "hello@kopisenja.id", date: "14 Jun 2026",
    answers: { "Jasa": "Branding & Corporate Identity", "Kebutuhan": "Membangun brand baru, Kehadiran digital", "Service Diambil": "Branding Package" } },
  { id: "S-3010", track: "Fin4Sight Academy", company: "Budi Santoso", email: "budi@gmail.com", date: "13 Jun 2026",
    answers: { "Program": "Business Owner Program", "Jumlah Peserta": "Pribadi" } },
  { id: "S-3009", track: "Solucent", company: "CV Berkah", email: "admin@berkah.co", date: "13 Jun 2026", score: 48, tier: "Growth",
    answers: { "Bidang Usaha": "Trading", "Bentuk Usaha": "CV", "Omzet Tahunan": "Rp2,5–10 miliar", "Status PKP": "Belum", "Layanan Dibutuhkan": "Pembukuan, SPT Tahunan" } },
  { id: "S-3008", track: "Fin4Sight Academy", company: "PT Sigma Tech", email: "hr@sigma.tech", date: "12 Jun 2026",
    answers: { "Program": "In-House Corporate Training", "Jumlah Peserta": "20–50 orang" } },
];
const TRACKS = ["Semua", "Solucent", "SoluSight", "Fin4Sight Academy"];

export default function AdminSubmissions() {
  const [track, setTrack] = useState("Semua");
  const [q, setQ] = useState("");
  const [active, setActive] = useState<Sub | null>(null);

  const list = useMemo(
    () => SUBS.filter((s) => (track === "Semua" || s.track === track) && (s.company + s.email).toLowerCase().includes(q.toLowerCase())),
    [track, q]
  );
  const counts = TRACKS.slice(1).map((t) => ({ t, n: SUBS.filter((s) => s.track === t).length }));

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex items-center justify-between">
        <div><h1 className="font-display text-4xl">Jawaban Kuesioner</h1><p className="mt-1 text-muted">Seperti Google Form—lihat & filter semua respons assessment.</p></div>
        <button className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium hover:bg-line/40"><Download size={16} /> Ekspor CSV</button>
      </div>

      {/* ringkasan */}
      <div className="mt-6 grid gap-4 sm:grid-cols-4">
        <Sum label="Total Respons" n={SUBS.length} highlight />
        {counts.map((c) => <Sum key={c.t} label={c.t} n={c.n} />)}
      </div>

      {/* filter */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {TRACKS.map((t) => <button key={t} onClick={() => setTrack(t)} className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${track === t ? "bg-dark text-white" : "border border-line bg-surface text-muted hover:border-gold/40"}`}>{t}</button>)}
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-line bg-surface px-3">
          <Search size={16} className="text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama / email…" className="bg-transparent py-2.5 text-sm outline-none" />
        </div>
      </div>

      {/* tabel respons */}
      <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="w-full min-w-[640px] text-sm">
          <thead><tr className="border-b border-line text-left text-xs uppercase tracking-wider text-muted">
            <th className="p-4">ID</th><th className="p-4">Brand</th><th className="p-4">Nama / Perusahaan</th><th className="p-4">Email</th><th className="p-4">Skor</th><th className="p-4">Tanggal</th><th className="p-4"></th>
          </tr></thead>
          <tbody>
            {list.map((s) => (
              <tr key={s.id} className="cursor-pointer border-b border-line/60 hover:bg-gold/5" onClick={() => setActive(s)}>
                <td className="p-4 font-medium text-ink">{s.id}</td>
                <td className="p-4"><span className="rounded-full bg-gold/10 px-2.5 py-1 text-xs text-gold-premium">{s.track}</span></td>
                <td className="p-4 text-ink">{s.company}</td>
                <td className="p-4 text-muted">{s.email}</td>
                <td className="p-4">{s.score ? <span className="font-display text-lg text-gold-premium">{s.score}</span> : <span className="text-muted">—</span>}</td>
                <td className="p-4 text-muted">{s.date}</td>
                <td className="p-4 text-right text-muted"><ChevronRight size={16} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.length === 0 && <p className="py-12 text-center text-muted">Tidak ada respons yang cocok.</p>}
      </div>

      {/* detail panel */}
      {active && (
        <div className="fixed inset-0 z-50 flex justify-end" onClick={() => setActive(null)}>
          <div className="absolute inset-0 bg-dark/30 backdrop-blur-sm" />
          <div className="relative h-full w-full max-w-md overflow-y-auto bg-surface p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl">{active.company}</h3>
              <button onClick={() => setActive(null)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-line/60"><X size={17} /></button>
            </div>
            <p className="mt-1 text-sm text-muted">{active.email} · {active.id}</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="rounded-full bg-gold/10 px-3 py-1 text-xs font-medium text-gold-premium">{active.track}</span>
              {active.tier && <span className="rounded-full bg-dark px-3 py-1 text-xs font-medium text-white">{active.tier} · {active.score}/100</span>}
            </div>
            <div className="mt-6 space-y-3">
              {Object.entries(active.answers).map(([k, v]) => (
                <div key={k} className="rounded-xl border border-line p-3">
                  <p className="text-xs uppercase tracking-wider text-muted">{k}</p>
                  <p className="mt-1 text-sm text-ink">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
function Sum({ label, n, highlight }: { label: string; n: number; highlight?: boolean }) {
  return <div className={`rounded-2xl border p-5 ${highlight ? "border-gold/40 bg-gold/8" : "border-line bg-surface"}`}><p className="text-xs text-muted">{label}</p><p className={`mt-1 font-display text-3xl ${highlight ? "text-gold-premium" : "text-ink"}`}>{n}</p></div>;
}
