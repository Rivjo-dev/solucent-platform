"use client";
import Art3D from "@/components/ui/Art3D";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, ShieldPlus, Library, ArrowLeftRight, Sprout, Search, Download, FileText, FileDown, Mail, Check, X, Lock } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import { idr, parseIDR } from "@/lib/format";
import { pph21TER, PTKP_MAP } from "@/lib/ter";
import { KURS_DB, datesFor, getKurs, CURRENCIES, KURS_TYPE_LABEL, type KursType, type Currency } from "@/lib/kurs";

const TABS = [
  { id: "tax", label: "Tax Calculator", icon: Calculator },
  { id: "bpjs", label: "BPJS Calculator", icon: ShieldPlus },
  { id: "rates", label: "Regulasi & Standar", icon: Library },
  { id: "kurs", label: "Kurs Calculator", icon: ArrowLeftRight },
  { id: "download", label: "Download", icon: FileDown },
] as const;

export default function ResourcesPage() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("tax");
  return (
    <div className="mx-auto max-w-5xl px-6 pb-28 pt-32">
      <div className="mx-auto max-w-2xl text-center">
        <Art3D variant="document" className="mx-auto mb-6 h-28 w-28" />
        <span className="inline-flex items-center gap-2 rounded-full bg-gold/12 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-premium">
          <Sprout size={14} /> Free Resources
        </span>
        <h1 className="mt-5 font-display text-4xl leading-tight md:text-5xl">Alat Bantu Keuangan Gratis</h1>
        <p className="mt-4 text-muted">Hitung pajak, BPJS, dan kurs dengan cepat. Semua angka dalam Rupiah.</p>
      </div>

      {/* Tab tombol */}
      <div className="mt-10 grid grid-cols-2 gap-2 md:grid-cols-5">
        {TABS.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`card-3d flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-medium transition ${
              tab === t.id ? "border-transparent bg-gold-gradient text-dark shadow-gold" : "border-line bg-surface/70 text-muted hover:border-gold/40 hover:text-ink"
            }`}>
            <t.icon size={16} /> {t.label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
            {tab === "tax" && <TaxCalc />}
            {tab === "bpjs" && <BpjsCalc />}
            {tab === "rates" && <RegulationCenter />}
            {tab === "kurs" && <KursCalc />}
            {tab === "download" && <DownloadCenter />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------- PPh21 — metode TER 2024 (PP 58/2023) ---------- */
function TaxCalc() {
  const [salary, setSalary] = useState("10.000.000");
  const [status, setStatus] = useState("TK/0");
  const [npwp, setNpwp] = useState(true);
  const bruto = parseIDR(salary);
  const { category, rate, pph } = pph21TER(bruto, status, npwp);
  return (
    <GlassCard className="p-7 md:p-9">
      <h2 className="font-display text-2xl">PPh 21 Calculator</h2>
      <p className="mt-1 text-sm text-muted">Metode Tarif Efektif Rata-rata (TER) sesuai PP 58/2023 — untuk Masa Pajak Januari–November.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Field label="Penghasilan bruto per bulan">
          <MoneyInput value={salary} onChange={setSalary} />
        </Field>
        <Field label="Status PTKP">
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full rounded-xl border border-line bg-surface px-4 py-3 outline-none focus:border-gold">
            {Object.keys(PTKP_MAP).map((k) => <option key={k} value={k}>{k}</option>)}
          </select>
        </Field>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <span className="text-sm text-muted">Status NPWP:</span>
        <div className="flex rounded-xl border border-line p-1">
          <button onClick={() => setNpwp(true)} className={`rounded-lg px-3 py-1.5 text-sm ${npwp ? "bg-gold-gradient font-semibold text-dark" : "text-muted"}`}>NPWP</button>
          <button onClick={() => setNpwp(false)} className={`rounded-lg px-3 py-1.5 text-sm ${!npwp ? "bg-gold-gradient font-semibold text-dark" : "text-muted"}`}>Non-NPWP</button>
        </div>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <Stat label="Kategori TER" value={`TER ${category}`} />
        <Stat label="Tarif Efektif bulan ini" value={`${rate.toLocaleString("id-ID")}%`} />
        <Stat label="Penghasilan bruto / tahun" value={idr(bruto * 12)} />
      </div>
      <div className="mt-3 rounded-xl bg-gold/10 p-4 text-center">
        <p className="text-xs text-muted">Estimasi PPh 21 terutang bulan ini</p>
        <p className="font-display text-3xl text-gold-premium">{idr(pph)}</p>
      </div>
      <p className="mt-4 text-xs text-muted">
        Kategori TER: <b>A</b> = TK/0, TK/1, K/0 · <b>B</b> = TK/2, TK/3, K/1, K/2 · <b>C</b> = K/3.
        Masa Desember dihitung ulang dengan tarif progresif Pasal 17 tahunan.
        {!npwp && " Non-NPWP dikenakan 120% (20% lebih tinggi)."}
      </p>
    </GlassCard>
  );
}

/* ---------- BPJS ---------- */
function BpjsCalc() {
  const [salary, setSalary] = useState("8.000.000");
  const s = parseIDR(salary);
  const kesBase = Math.min(s, 12_000_000);
  const jpBase = Math.min(s, 10_547_400);
  const rows = [
    { name: "BPJS Kesehatan", emp: kesBase * 0.01, com: kesBase * 0.04 },
    { name: "JHT (Jaminan Hari Tua)", emp: s * 0.02, com: s * 0.037 },
    { name: "JP (Jaminan Pensiun)", emp: jpBase * 0.01, com: jpBase * 0.02 },
    { name: "JKK (Kecelakaan Kerja)", emp: 0, com: s * 0.0024 },
    { name: "JKM (Kematian)", emp: 0, com: s * 0.003 },
  ];
  const empTotal = rows.reduce((a, r) => a + r.emp, 0);
  const comTotal = rows.reduce((a, r) => a + r.com, 0);
  return (
    <GlassCard className="p-7 md:p-9">
      <h2 className="font-display text-2xl">BPJS Calculator</h2>
      <p className="mt-1 text-sm text-muted">Iuran BPJS Kesehatan & Ketenagakerjaan untuk karyawan dan perusahaan.</p>
      <div className="mt-6 max-w-xs"><Field label="Gaji per bulan"><MoneyInput value={salary} onChange={setSalary} /></Field></div>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[440px] text-sm">
          <thead><tr className="border-b border-line text-left text-xs uppercase tracking-wider text-muted">
            <th className="py-2">Program</th><th className="py-2 text-right">Karyawan</th><th className="py-2 text-right">Perusahaan</th>
          </tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className="border-b border-line/60">
                <td className="py-2.5">{r.name}</td>
                <td className="py-2.5 text-right">{r.emp ? idr(r.emp) : "—"}</td>
                <td className="py-2.5 text-right">{idr(r.com)}</td>
              </tr>
            ))}
            <tr className="font-semibold text-ink">
              <td className="py-3">Total</td>
              <td className="py-3 text-right text-gold-premium">{idr(empTotal)}</td>
              <td className="py-3 text-right text-gold-premium">{idr(comTotal)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-muted">Catatan: JKK memakai tarif kelas risiko I (0,24%). Tarif dapat berbeda sesuai kelas risiko perusahaan.</p>
    </GlassCard>
  );
}

/* ---------- Tax Rate Database ---------- */
const REGS: { topic: "Pajak" | "PSAK" | "Audit"; type: string; number: string; year: number; title: string; desc: string; fileUrl?: string }[] = [
  // ---- PAJAK ----
  { topic: "Pajak", type: "UU", number: "7/2021", year: 2021, title: "UU Harmonisasi Peraturan Perpajakan (HPP)", desc: "Perubahan tarif PPh OP, PPN, NIK sebagai NPWP, dan program pengungkapan sukarela." },
  { topic: "Pajak", type: "PP", number: "58/2023", year: 2023, title: "Tarif Efektif Rata-rata (TER) PPh Pasal 21", desc: "Dasar penghitungan PPh 21 bulanan dengan tarif efektif (TER A/B/C)." },
  { topic: "Pajak", type: "PMK", number: "168/2023", year: 2023, title: "Petunjuk Pemotongan PPh Pasal 21/26", desc: "Petunjuk teknis pemotongan PPh 21 atas penghasilan sehubungan dengan pekerjaan." },
  { topic: "Pajak", type: "PP", number: "55/2022", year: 2022, title: "PPh Final UMKM 0,5%", desc: "Penyesuaian pengaturan PPh, termasuk tarif final 0,5% untuk omzet s.d. Rp4,8 miliar/tahun." },
  { topic: "Pajak", type: "PMK", number: "131/2024", year: 2024, title: "Pengenaan PPN atas Barang & Jasa", desc: "Pengaturan dasar pengenaan PPN (nilai lain) seiring penyesuaian tarif." },
  { topic: "Pajak", type: "PER", number: "03/PJ/2022", year: 2022, title: "Faktur Pajak (e-Faktur)", desc: "Ketentuan pembuatan dan pelaporan faktur pajak elektronik." },
  { topic: "Pajak", type: "PMK", number: "66/2023", year: 2023, title: "Natura & Kenikmatan", desc: "Perlakuan pajak atas penggantian/imbalan dalam bentuk natura dan/atau kenikmatan." },
  // ---- PSAK ----
  { topic: "PSAK", type: "PSAK", number: "1", year: 2023, title: "Penyajian Laporan Keuangan", desc: "Dasar penyajian laporan keuangan bertujuan umum agar dapat diperbandingkan." },
  { topic: "PSAK", type: "PSAK", number: "16", year: 2023, title: "Aset Tetap", desc: "Pengakuan, pengukuran, penyusutan, dan pengungkapan aset tetap." },
  { topic: "PSAK", type: "PSAK", number: "24", year: 2023, title: "Imbalan Kerja", desc: "Akuntansi imbalan kerja termasuk imbalan pasca-kerja (pesangon, pensiun)." },
  { topic: "PSAK", type: "PSAK", number: "71", year: 2023, title: "Instrumen Keuangan", desc: "Klasifikasi, pengukuran, dan penurunan nilai instrumen keuangan (ECL)." },
  { topic: "PSAK", type: "PSAK", number: "72", year: 2023, title: "Pendapatan dari Kontrak dengan Pelanggan", desc: "Model lima langkah pengakuan pendapatan." },
  { topic: "PSAK", type: "PSAK", number: "73", year: 2023, title: "Sewa", desc: "Pengakuan aset hak-guna dan liabilitas sewa bagi penyewa." },
  { topic: "PSAK", type: "SAK EMKM", number: "—", year: 2018, title: "SAK Entitas Mikro, Kecil, dan Menengah", desc: "Standar akuntansi sederhana untuk UMKM." },
  // ---- STANDAR AUDIT ----
  { topic: "Audit", type: "SA", number: "200", year: 2021, title: "Tujuan Keseluruhan Auditor Independen", desc: "Prinsip dasar dan tanggung jawab auditor dalam audit laporan keuangan." },
  { topic: "Audit", type: "SA", number: "315", year: 2021, title: "Identifikasi & Penilaian Risiko Kesalahan Penyajian Material", desc: "Pemahaman entitas dan lingkungannya untuk menilai risiko." },
  { topic: "Audit", type: "SA", number: "330", year: 2021, title: "Respons Auditor terhadap Risiko yang Dinilai", desc: "Perancangan dan pelaksanaan prosedur audit lanjutan." },
  { topic: "Audit", type: "SA", number: "500", year: 2021, title: "Bukti Audit", desc: "Sifat dan kecukupan bukti audit yang tepat." },
  { topic: "Audit", type: "SA", number: "700", year: 2021, title: "Perumusan Opini & Pelaporan atas Laporan Keuangan", desc: "Dasar perumusan opini dan format laporan auditor independen." },
  { topic: "Audit", type: "SA", number: "705", year: 2021, title: "Modifikasi atas Opini", desc: "Opini wajar dengan pengecualian, tidak wajar, dan tidak menyatakan pendapat." },
  { topic: "Audit", type: "SPAP", number: "—", year: 2021, title: "Standar Profesional Akuntan Publik", desc: "Kerangka standar profesi bagi akuntan publik di Indonesia." },
];

function RegulationCenter() {
  const [topic, setTopic] = useState("Semua");
  const [type, setType] = useState("Semua");
  const [year, setYear] = useState("Semua");
  const [q, setQ] = useState("");

  const types = ["Semua", ...Array.from(new Set(REGS.map((r) => r.type)))];
  const years = ["Semua", ...Array.from(new Set(REGS.map((r) => r.year))).sort((a, b) => b - a).map(String)];
  const list = REGS.filter((r) =>
    (topic === "Semua" || r.topic === topic) &&
    (type === "Semua" || r.type === type) &&
    (year === "Semua" || String(r.year) === year) &&
    (r.title + r.desc + r.number).toLowerCase().includes(q.toLowerCase())
  );

  function download(r: (typeof REGS)[number]) {
    if (r.fileUrl) { window.open(r.fileUrl, "_blank"); return; }
    const content =
      `SOLUCENT GROUP — Pusat Regulasi & Standar\n\n` +
      `${r.type} ${r.number} (${r.year})\n${r.title}\n\nTopik: ${r.topic}\n\n${r.desc}\n\n` +
      `Catatan: Dokumen lengkap diunggah oleh admin melalui Resource Center (Supabase Storage).`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `${r.type}-${r.number}-${r.year}-Solucent.txt`.replace(/\s|\//g, "_");
    a.click(); URL.revokeObjectURL(url);
  }

  const TOPIC_COLOR: Record<string, string> = { Pajak: "bg-gold/15 text-gold-premium", PSAK: "bg-blue-50 text-blue-600", Audit: "bg-emerald-50 text-emerald-600" };

  return (
    <GlassCard className="p-7 md:p-9">
      <h2 className="font-display text-2xl">Regulasi & Standar</h2>
      <p className="mt-1 text-sm text-muted">Kumpulan peraturan pajak, PSAK, dan standar audit—siap diunduh klien.</p>

      {/* Filter */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <select value={topic} onChange={(e) => setTopic(e.target.value)} className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm outline-none focus:border-gold">
          {["Semua", "Pajak", "PSAK", "Audit"].map((t) => <option key={t}>{t}</option>)}
        </select>
        <select value={type} onChange={(e) => setType(e.target.value)} className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm outline-none focus:border-gold">
          {types.map((t) => <option key={t}>{t}</option>)}
        </select>
        <select value={year} onChange={(e) => setYear(e.target.value)} className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm outline-none focus:border-gold">
          {years.map((y) => <option key={y}>{y}</option>)}
        </select>
        <div className="flex items-center gap-2 rounded-xl border border-line bg-surface px-3">
          <Search size={16} className="text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Kata kunci / nomor…" className="w-full bg-transparent py-2.5 text-sm outline-none" />
        </div>
      </div>
      {(topic !== "Semua" || type !== "Semua" || year !== "Semua" || q) && (
        <button onClick={() => { setTopic("Semua"); setType("Semua"); setYear("Semua"); setQ(""); }} className="mt-3 text-xs text-gold-premium hover:underline">Reset filter</button>
      )}

      {/* Daftar */}
      <div className="mt-6 space-y-3">
        {list.map((r) => (
          <div key={r.type + r.number + r.year} className="card-3d flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold-premium"><FileText size={18} /></span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-full px-2.5 py-0.5 text-[0.65rem] font-semibold ${TOPIC_COLOR[r.topic]}`}>{r.topic}</span>
                  <span className="text-xs font-medium text-muted">{r.type} {r.number !== "—" ? r.number : ""} · {r.year}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-ink">{r.title}</p>
                <p className="text-xs text-muted">{r.desc}</p>
              </div>
            </div>
            <button onClick={() => download(r)} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gold-gradient px-4 py-2 text-sm font-semibold text-dark sm:ml-4">
              <Download size={15} /> Download
            </button>
          </div>
        ))}
        {list.length === 0 && <p className="py-10 text-center text-muted">Tidak ada dokumen yang cocok.</p>}
      </div>
      <p className="mt-4 text-xs text-muted">Admin dapat mengunggah file resmi (PDF) ke tiap entri melalui Resource Center; klien tinggal mengunduhnya di sini.</p>
    </GlassCard>
  );
}

/* ---------- Kurs Calculator (Pajak / BI + tanggal) ---------- */
function KursCalc() {
  const [type, setType] = useState<KursType>("bi");
  const [date, setDate] = useState(datesFor(KURS_DB, "bi")[0]);
  const [cur, setCur] = useState<Currency>("USD");
  const [amount, setAmount] = useState("1.000");
  const [rate, setRate] = useState(String(getKurs(KURS_DB, "bi", datesFor(KURS_DB, "bi")[0], "USD")));

  useEffect(() => {
    const dates = datesFor(KURS_DB, type);
    const useDate = dates.includes(date) ? date : dates[0];
    if (useDate !== date) { setDate(useDate); return; }
    setRate(String(getKurs(KURS_DB, type, useDate, cur)));
  }, [type, date, cur]);

  const dates = datesFor(KURS_DB, type);
  const amt = parseIDR(amount);
  const r = parseIDR(rate);
  const toIDR = amt * r;

  return (
    <GlassCard className="p-7 md:p-9">
      <h2 className="font-display text-2xl">Kurs Calculator</h2>
      <p className="mt-1 text-sm text-muted">Konversi mata uang asing ke Rupiah. Pilih jenis kurs & tanggal—nilai bisa Anda sesuaikan.</p>

      {/* Jenis kurs */}
      <div className="mt-5 flex flex-wrap gap-2">
        {(Object.keys(KURS_TYPE_LABEL) as KursType[]).map((tk) => (
          <button key={tk} onClick={() => setType(tk)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${type === tk ? "bg-gold-gradient text-dark" : "border border-line bg-surface text-muted hover:border-gold/40"}`}>
            {KURS_TYPE_LABEL[tk]}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Field label="Tanggal berlaku">
          <select value={date} onChange={(e) => setDate(e.target.value)} className="w-full rounded-xl border border-line bg-surface px-4 py-3 outline-none focus:border-gold">
            {dates.map((d) => <option key={d} value={d}>{new Date(d).toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" })}</option>)}
          </select>
        </Field>
        <Field label="Mata uang">
          <select value={cur} onChange={(e) => setCur(e.target.value as Currency)} className="w-full rounded-xl border border-line bg-surface px-4 py-3 outline-none focus:border-gold">
            {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>
        <Field label={`Jumlah (${cur})`}>
          <input value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="numeric"
            className="w-full rounded-xl border border-line bg-surface px-4 py-3 outline-none focus:border-gold" />
        </Field>
        <Field label="Kurs (1 unit = Rp)">
          <input value={rate} onChange={(e) => setRate(e.target.value)} inputMode="numeric"
            className="w-full rounded-xl border border-line bg-surface px-4 py-3 outline-none focus:border-gold" />
        </Field>
      </div>

      <div className="mt-6 rounded-xl bg-gold/10 p-5 text-center">
        <p className="text-xs text-muted">{cur} {amount} setara dengan ({KURS_TYPE_LABEL[type]})</p>
        <p className="font-display text-3xl text-gold-premium md:text-4xl">{idr(toIDR)}</p>
      </div>
      <p className="mt-4 text-xs text-muted">Sumber kurs dikelola admin di panel Kurs. Nilai bersifat indikatif—konfirmasikan untuk keperluan resmi.</p>
    </GlassCard>
  );
}

/* ---------- Download Center (email capture / lead-gen) ---------- */
const DOWNLOADS = [
  { id: "tmpl-lapkeu", tag: "Template", title: "Template Laporan Keuangan (Excel)", desc: "Neraca, laba rugi, dan arus kas siap pakai untuk UMKM." },
  { id: "checklist-pajak", tag: "Checklist", title: "Checklist Kepatuhan Pajak Bulanan", desc: "Daftar kewajiban PPh & PPN agar tidak terlambat lapor." },
  { id: "ebook-taxplan", tag: "E-book", title: "E-book: Tax Planning 2026", desc: "Strategi efisiensi pajak yang sah untuk perusahaan bertumbuh." },
  { id: "tmpl-cashflow", tag: "Template", title: "Template Cashflow Projection", desc: "Proyeksi arus kas 12 bulan untuk pitch ke investor atau bank." },
];

function DownloadCenter() {
  const [active, setActive] = useState<(typeof DOWNLOADS)[number] | null>(null);
  const [unlocked, setUnlocked] = useState<string[]>([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [busy, setBusy] = useState(false);

  function triggerDownload(d: (typeof DOWNLOADS)[number]) {
    const content = `SOLUCENT GROUP\n\n${d.title}\n${d.desc}\n\nTerima kasih telah mengunduh. Tim kami siap membantu kebutuhan finansial Anda.`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `${d.id}-Solucent.txt`; a.click(); URL.revokeObjectURL(url);
  }

  async function submit() {
    if (!form.name || !form.email || !active) return;
    setBusy(true);
    try {
      const base = process.env.NEXT_PUBLIC_API_BASE || "";
      await fetch(`${base}/api/leads`, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, company: "", message: `Download: ${active.title}`, source: "resource-download" }) });
    } catch { /* tetap berikan file */ }
    setUnlocked((u) => [...u, active.id]);
    triggerDownload(active);
    setBusy(false); setActive(null); setForm({ name: "", email: "" });
  }

  return (
    <GlassCard className="p-7 md:p-9">
      <h2 className="font-display text-2xl">Download Resources</h2>
      <p className="mt-1 text-sm text-muted">Template & e-book premium—gratis. Masukkan email Anda untuk mengunduh.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {DOWNLOADS.map((d) => {
          const open = unlocked.includes(d.id);
          return (
            <div key={d.id} className="card-3d flex flex-col rounded-2xl border border-line bg-surface p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-gold/10 px-2.5 py-0.5 text-[0.65rem] font-semibold text-gold-premium">{d.tag}</span>
                {open ? <Check size={16} className="text-emerald-600" /> : <Lock size={14} className="text-muted" />}
              </div>
              <h3 className="mt-3 font-display text-lg">{d.title}</h3>
              <p className="mt-1 flex-1 text-sm text-muted">{d.desc}</p>
              <button onClick={() => (open ? triggerDownload(d) : setActive(d))}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-gold-gradient py-2.5 text-sm font-semibold text-dark">
                <Download size={15} /> {open ? "Unduh lagi" : "Download Gratis"}
              </button>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-xs text-muted">Dengan mengunduh, Anda setuju dihubungi tim Solucent terkait kebutuhan finansial Anda.</p>

      {/* Modal email capture */}
      {active && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setActive(null)}>
          <div className="absolute inset-0 bg-dark/40 backdrop-blur-sm" />
          <div className="glass-strong relative w-full max-w-md rounded-3xl p-7" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setActive(null)} className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full hover:bg-line/60"><X size={17} /></button>
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/10 text-gold-premium"><Mail size={22} /></span>
            <h3 className="mt-4 font-display text-xl">Unduh “{active.title}”</h3>
            <p className="mt-1 text-sm text-muted">Masukkan data Anda, file akan langsung terunduh.</p>
            <div className="mt-5 space-y-3">
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nama"
                className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm outline-none focus:border-gold" />
              <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} type="email" placeholder="Email"
                className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm outline-none focus:border-gold" />
              <button onClick={submit} disabled={busy || !form.name || !form.email}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold-gradient py-3 text-sm font-semibold text-dark disabled:opacity-50">
                <Download size={15} /> {busy ? "Memproses..." : "Download Sekarang"}
              </button>
            </div>
          </div>
        </div>
      )}
    </GlassCard>
  );
}

/* ---------- shared UI ---------- */
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>{children}</label>;
}
function MoneyInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex items-center rounded-xl border border-line bg-surface focus-within:border-gold">
      <span className="pl-4 text-muted">Rp</span>
      <input value={value} onChange={(e) => { const n = parseIDR(e.target.value); onChange(n ? n.toLocaleString("id-ID") : ""); }}
        inputMode="numeric" className="w-full bg-transparent px-2 py-3 outline-none" />
    </div>
  );
}
function Stat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`rounded-xl border p-4 ${highlight ? "border-gold/40 bg-gold/8" : "border-line"}`}>
      <p className="text-xs text-muted">{label}</p>
      <p className={`mt-1 font-display text-xl ${highlight ? "text-gold-premium" : "text-ink"}`}>{value}</p>
    </div>
  );
}
