"use client";
import { useState } from "react";
import { Save, Check, Plus, CalendarDays, Trash2 } from "lucide-react";
import { KURS_DB, CURRENCIES, KURS_TYPE_LABEL, datesFor, type KursType, type Currency, type KursEntry } from "@/lib/kurs";

export default function AdminKurs() {
  const [db, setDb] = useState<KursEntry[]>(() => JSON.parse(JSON.stringify(KURS_DB)));
  const [type, setType] = useState<KursType>("pajak");
  const dates = datesFor(db, type);
  const [date, setDate] = useState(dates[0] ?? "");
  const [newDate, setNewDate] = useState("");
  const [saved, setSaved] = useState(false);

  const entry = db.find((e) => e.type === type && e.date === date);

  function setRate(cur: Currency, val: number) {
    setDb((prev) => prev.map((e) => (e.type === type && e.date === date ? { ...e, rates: { ...e.rates, [cur]: val } } : e)));
  }
  function addDate() {
    if (!newDate || db.some((e) => e.type === type && e.date === newDate)) return;
    const seed = entry?.rates ?? db.find((e) => e.type === type)?.rates ??
      (Object.fromEntries(CURRENCIES.map((c) => [c, 0])) as Record<Currency, number>);
    setDb((prev) => [...prev, { type, date: newDate, rates: { ...seed } }]);
    setDate(newDate); setNewDate("");
  }
  function removeDate() {
    if (!date) return;
    setDb((prev) => prev.filter((e) => !(e.type === type && e.date === date)));
    const remaining = db.filter((e) => e.type === type && e.date !== date).map((e) => e.date).sort((a, b) => (a < b ? 1 : -1));
    setDate(remaining[0] ?? "");
  }
  function save() { setSaved(true); setTimeout(() => setSaved(false), 2200); }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex items-center justify-between">
        <div><h1 className="font-display text-4xl">Database Kurs</h1><p className="mt-1 text-muted">Kelola Kurs Pajak (KMK) & Kurs Rata-rata BI per tanggal. Dipakai di kalkulator kurs publik.</p></div>
        <button onClick={save} className="inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-4 py-2.5 text-sm font-semibold text-dark">
          {saved ? <><Check size={16} /> Tersimpan</> : <><Save size={16} /> Simpan</>}
        </button>
      </div>

      {/* Jenis kurs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {(Object.keys(KURS_TYPE_LABEL) as KursType[]).map((tk) => (
          <button key={tk} onClick={() => { setType(tk); const d = datesFor(db, tk); setDate(d[0] ?? ""); }}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${type === tk ? "bg-dark text-white" : "border border-line bg-surface text-muted hover:border-gold/40"}`}>
            {KURS_TYPE_LABEL[tk]}
          </button>
        ))}
      </div>

      {/* Pilih / kelola tanggal */}
      <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 sm:flex-row sm:items-end sm:justify-between">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">Tanggal berlaku</span>
          <div className="flex items-center gap-2">
            <CalendarDays size={18} className="text-muted" />
            <select value={date} onChange={(e) => setDate(e.target.value)} className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm outline-none focus:border-gold">
              {dates.map((d) => <option key={d} value={d}>{new Date(d).toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" })}</option>)}
              {dates.length === 0 && <option value="">— belum ada —</option>}
            </select>
            {date && <button onClick={removeDate} className="grid h-9 w-9 place-items-center rounded-lg text-red-500 hover:bg-red-50" title="Hapus tanggal"><Trash2 size={16} /></button>}
          </div>
        </label>
        <div className="flex items-end gap-2">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-ink">Tambah tanggal</span>
            <input type="date" value={newDate} onChange={(e) => setNewDate(e.target.value)} className="rounded-xl border border-line bg-surface px-3 py-2.5 text-sm outline-none focus:border-gold" />
          </label>
          <button onClick={addDate} className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3 py-2.5 text-sm font-medium hover:border-gold/40"><Plus size={15} /> Tambah</button>
        </div>
      </div>

      {/* Tabel kurs per mata uang */}
      {entry ? (
        <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[420px] text-sm">
            <thead><tr className="border-b border-line text-left text-xs uppercase tracking-wider text-muted">
              <th className="p-4">Mata Uang</th><th className="p-4">Kurs (Rp per 1 unit)</th>
            </tr></thead>
            <tbody>
              {CURRENCIES.map((c) => (
                <tr key={c} className="border-b border-line/60">
                  <td className="p-4 font-medium text-ink">{c}</td>
                  <td className="p-4">
                    <input type="number" value={entry.rates[c] ?? 0} onChange={(e) => setRate(c, parseFloat(e.target.value) || 0)}
                      className="w-40 rounded-lg border border-line px-3 py-1.5 outline-none focus:border-gold" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="mt-5 rounded-2xl border border-dashed border-line py-10 text-center text-muted">Belum ada data. Tambahkan tanggal terlebih dahulu.</p>
      )}
      <p className="mt-4 text-xs text-muted">Perubahan aktif di sesi ini. Untuk permanen, hubungkan tabel Supabase <code>kurs</code> (kolom: type, date, currency, rate).</p>
    </div>
  );
}
