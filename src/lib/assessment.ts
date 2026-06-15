import type { Dim, AssessmentScores, AssessmentResult } from "./types";

/* =========================================================
   SOLUCENT CLIENT ASSESSMENT — 6 SECTIONS, 25 QUESTIONS
   Pertanyaan & opsi sesuai brief, tanpa perubahan.
   Tiap opsi membawa kontribusi ke 4 dimensi skor (0-..):
     fm = Financial Maturity
     tc = Tax Compliance
     ar = Audit Readiness
     gr = Growth Readiness
   dan rekomendasi layanan (svc).
   ========================================================= */

export interface Opt {
  label: string;
  v?: Partial<Record<Dim, number>>;
  svc?: string[];
}
export interface Question {
  id: string;
  section: number;
  sectionTitle: string;
  q: string;
  type: "single" | "multi";
  options: Opt[];
  required?: boolean;
}

export const SECTIONS = [
  "Profil Perusahaan",
  "Ukuran Bisnis",
  "Kompleksitas Akuntansi",
  "Kompleksitas Pajak",
  "Kebutuhan Klien",
  "Growth Readiness Score",
];

export const QUESTIONS: Question[] = [
  // ---------- SECTION 1 ----------
  { id: "q1", section: 1, sectionTitle: SECTIONS[0], q: "Nama Perusahaan", type: "single", required: true,
    options: [] }, // free text — handled specially
  { id: "q2", section: 1, sectionTitle: SECTIONS[0], q: "Bidang Usaha", type: "single", required: true, options: [
    { label: "Trading", v: { fm: 1 } }, { label: "Jasa", v: { fm: 1 } }, { label: "Manufaktur", v: { fm: 2, ar: 1 } },
    { label: "Konstruksi", v: { fm: 2, ar: 1 } }, { label: "Teknologi", v: { fm: 2, gr: 1 } }, { label: "F&B", v: { fm: 1 } },
    { label: "Retail", v: { fm: 1 } }, { label: "Lainnya" },
  ]},
  { id: "q3", section: 1, sectionTitle: SECTIONS[0], q: "Bentuk Usaha", type: "single", required: true, options: [
    { label: "Belum memiliki badan usaha", v: { fm: 0, ar: 0 }, svc: ["Pembuatan PT"] },
    { label: "PT Perorangan", v: { fm: 1 } }, { label: "PT", v: { fm: 3, ar: 2 } },
    { label: "CV", v: { fm: 2, ar: 1 } }, { label: "Yayasan", v: { fm: 2, ar: 1 } }, { label: "Koperasi", v: { fm: 2, ar: 1 } },
  ]},
  { id: "q4", section: 1, sectionTitle: SECTIONS[0], q: "Lama Berdiri", type: "single", required: true, options: [
    { label: "< 1 tahun", v: { fm: 0, gr: 1 } }, { label: "1-3 tahun", v: { fm: 1, gr: 1 } },
    { label: "3-5 tahun", v: { fm: 2 } }, { label: "> 5 tahun", v: { fm: 3, ar: 1 } },
  ]},
  // ---------- SECTION 2 ----------
  { id: "q5", section: 2, sectionTitle: SECTIONS[1], q: "Omzet Tahunan", type: "single", required: true, options: [
    { label: "< Rp500 juta", v: { fm: 0, gr: 0 } }, { label: "Rp500 juta – Rp2,5 miliar", v: { fm: 1, gr: 1 } },
    { label: "Rp2,5 miliar – Rp10 miliar", v: { fm: 2, gr: 2, ar: 1 } }, { label: "Rp10 miliar – Rp50 miliar", v: { fm: 3, gr: 3, ar: 2 } },
    { label: "Rp50 miliar – Rp100 miliar", v: { fm: 4, gr: 3, ar: 3 } }, { label: "> Rp100 miliar", v: { fm: 5, gr: 4, ar: 4 } },
  ]},
  { id: "q6", section: 2, sectionTitle: SECTIONS[1], q: "Laba Bersih Tahunan", type: "single", required: true, options: [
    { label: "Rugi", v: { fm: 0, gr: 0 }, svc: ["Virtual CFO"] }, { label: "< Rp100 juta", v: { fm: 1 } },
    { label: "Rp100 juta – Rp500 juta", v: { fm: 2, gr: 1 } }, { label: "Rp500 juta – Rp2 miliar", v: { fm: 3, gr: 2 } },
    { label: "Rp2 miliar – Rp10 miliar", v: { fm: 4, gr: 3 } }, { label: "> Rp10 miliar", v: { fm: 5, gr: 4 } },
  ]},
  { id: "q7", section: 2, sectionTitle: SECTIONS[1], q: "Total Aset", type: "single", required: true, options: [
    { label: "< Rp500 juta", v: { fm: 0 } }, { label: "Rp500 juta – Rp2,5 miliar", v: { fm: 1 } },
    { label: "Rp2,5 miliar – Rp10 miliar", v: { fm: 2, ar: 1 } }, { label: "Rp10 miliar – Rp50 miliar", v: { fm: 3, ar: 2 } },
    { label: "> Rp50 miliar", v: { fm: 4, ar: 3 } },
  ]},
  { id: "q8", section: 2, sectionTitle: SECTIONS[1], q: "Jumlah Karyawan", type: "single", required: true, options: [
    { label: "1-5", v: { fm: 0 } }, { label: "6-20", v: { fm: 1 }, svc: ["Payroll"] }, { label: "21-50", v: { fm: 2 }, svc: ["Payroll"] },
    { label: "51-100", v: { fm: 3 }, svc: ["Payroll"] }, { label: ">100", v: { fm: 4 }, svc: ["Payroll"] },
  ]},
  // ---------- SECTION 3 ----------
  { id: "q9", section: 3, sectionTitle: SECTIONS[2], q: "Jumlah Transaksi Bulanan", type: "single", required: true, options: [
    { label: "<100", v: { fm: 0 } }, { label: "100-500", v: { fm: 1, ar: 1 } }, { label: "500-1.000", v: { fm: 2, ar: 1 } },
    { label: "1.000-5.000", v: { fm: 3, ar: 2 } }, { label: ">5.000", v: { fm: 4, ar: 3 } },
  ]},
  { id: "q10", section: 3, sectionTitle: SECTIONS[2], q: "Jumlah Rekening Bank", type: "single", required: true, options: [
    { label: "1", v: { fm: 0 } }, { label: "2-3", v: { fm: 1 } }, { label: "4-5", v: { fm: 2, ar: 1 } }, { label: ">5", v: { fm: 3, ar: 2 } },
  ]},
  { id: "q11", section: 3, sectionTitle: SECTIONS[2], q: "Apakah memiliki persediaan?", type: "single", required: true, options: [
    { label: "Tidak", v: { fm: 0 } }, { label: "Ya", v: { fm: 2, ar: 1 }, svc: ["Pembukuan Accurate"] },
  ]},
  { id: "q12", section: 3, sectionTitle: SECTIONS[2], q: "Apakah memiliki cabang?", type: "single", required: true, options: [
    { label: "Tidak", v: { fm: 0 } }, { label: "1-3", v: { fm: 1, ar: 1 } }, { label: "4-10", v: { fm: 2, ar: 2 } }, { label: ">10", v: { fm: 3, ar: 3 } },
  ]},
  { id: "q13", section: 3, sectionTitle: SECTIONS[2], q: "Apakah memiliki sistem ERP?", type: "single", required: true, options: [
    { label: "Tidak", v: { fm: 0 }, svc: ["Cloud Accounting"] }, { label: "Accurate", v: { fm: 2 } }, { label: "Zahir", v: { fm: 2 } },
    { label: "SAP", v: { fm: 3 } }, { label: "Oracle", v: { fm: 3 } }, { label: "Odoo", v: { fm: 2 } }, { label: "Lainnya", v: { fm: 1 } },
  ]},
  // ---------- SECTION 4 ----------
  { id: "q14", section: 4, sectionTitle: SECTIONS[3], q: "Status PKP", type: "single", required: true, options: [
    { label: "Belum", v: { tc: 1 } }, { label: "Sudah", v: { tc: 3 }, svc: ["Tax Compliance Subscription"] },
  ]},
  { id: "q15", section: 4, sectionTitle: SECTIONS[3], q: "Jumlah Faktur Pajak per Bulan", type: "single", required: true, options: [
    { label: "0", v: { tc: 1 } }, { label: "1-50", v: { tc: 2 } }, { label: "51-200", v: { tc: 2 }, svc: ["e-Faktur Management"] },
    { label: "201-1.000", v: { tc: 3 }, svc: ["e-Faktur Management"] }, { label: ">1.000", v: { tc: 3 }, svc: ["e-Faktur Management"] },
  ]},
  { id: "q16", section: 4, sectionTitle: SECTIONS[3], q: "Apakah memiliki transaksi luar negeri?", type: "single", required: true, options: [
    { label: "Tidak", v: { tc: 2 } }, { label: "Ya", v: { tc: 1 }, svc: ["International Tax Advisory"] },
  ]},
  { id: "q17", section: 4, sectionTitle: SECTIONS[3], q: "Apakah memiliki transaksi afiliasi?", type: "single", required: true, options: [
    { label: "Tidak", v: { tc: 2 } }, { label: "Ya", v: { tc: 1 }, svc: ["Transfer Pricing"] },
  ]},
  { id: "q18", section: 4, sectionTitle: SECTIONS[3], q: "Pernah diperiksa pajak?", type: "single", required: true, options: [
    { label: "Tidak", v: { tc: 2 } }, { label: "Ya", v: { tc: 1 }, svc: ["Pendampingan Pemeriksaan Pajak"] },
  ]},
  { id: "q19", section: 4, sectionTitle: SECTIONS[3], q: "Sedang memiliki sengketa pajak?", type: "single", required: true, options: [
    { label: "Tidak", v: { tc: 3 } }, { label: "Ya", v: { tc: 0 }, svc: ["Sengketa Pajak"] },
  ]},
  // ---------- SECTION 5 ----------
  { id: "q20", section: 5, sectionTitle: SECTIONS[4], q: "Layanan yang Dibutuhkan", type: "multi", required: true, options: [
    { label: "Pembuatan PT", svc: ["Pembuatan PT"] }, { label: "Pembukuan", svc: ["Pembukuan Accurate"] },
    { label: "Laporan Keuangan", svc: ["Laporan Keuangan"] }, { label: "Pajak Bulanan", svc: ["Tax Compliance Subscription"] },
    { label: "SPT Tahunan", svc: ["SPT Tahunan"] }, { label: "Audit", svc: ["Financial Statement Audit"] },
    { label: "Tax Planning", svc: ["Tax Planning"] }, { label: "Tax Review", svc: ["Tax Review"] },
    { label: "Payroll", svc: ["Payroll Outsourcing"] }, { label: "SOP Perusahaan", svc: ["SOP Perusahaan"] },
    { label: "Virtual CFO", svc: ["Virtual CFO"] }, { label: "Legal", svc: ["Legal"] }, { label: "Digital Marketing", svc: ["Digital Marketing"] },
  ]},
  // ---------- SECTION 6 ----------
  { id: "q21", section: 6, sectionTitle: SECTIONS[5], q: "Target Omzet 3 Tahun", type: "single", required: true, options: [
    { label: "< Rp5 Miliar", v: { gr: 1 } }, { label: "Rp5-20 Miliar", v: { gr: 2 } },
    { label: "Rp20-100 Miliar", v: { gr: 3 }, svc: ["Business Plan"] }, { label: "> Rp100 Miliar", v: { gr: 4 }, svc: ["Business Plan", "Virtual CFO"] },
  ]},
  { id: "q22", section: 6, sectionTitle: SECTIONS[5], q: "Sedang mencari investor?", type: "single", required: true, options: [
    { label: "Tidak", v: { gr: 1 } }, { label: "Ya", v: { gr: 3 }, svc: ["Investor Deck", "Business Plan"] },
  ]},
  { id: "q23", section: 6, sectionTitle: SECTIONS[5], q: "Membutuhkan Business Plan?", type: "single", required: true, options: [
    { label: "Tidak", v: { gr: 1 } }, { label: "Ya", v: { gr: 2 }, svc: ["Business Plan"] },
  ]},
  { id: "q24", section: 6, sectionTitle: SECTIONS[5], q: "Membutuhkan Dashboard Keuangan?", type: "single", required: true, options: [
    { label: "Tidak", v: { gr: 1 } }, { label: "Ya", v: { gr: 2 }, svc: ["Management Reporting"] },
  ]},
  { id: "q25", section: 6, sectionTitle: SECTIONS[5], q: "Membutuhkan Pendanaan Bank?", type: "single", required: true, options: [
    { label: "Tidak", v: { gr: 1 } }, { label: "Ya", v: { gr: 2 }, svc: ["Virtual CFO", "Laporan Keuangan"] },
  ]},
];

export type Answers = Record<string, string | string[]>;

const DIMS: Dim[] = ["fm", "tc", "ar", "gr"];

/** Skor maksimum tiap dimensi (otomatis dari opsi single-select). */
function maxByDim(): Record<Dim, number> {
  const max: Record<Dim, number> = { fm: 0, tc: 0, ar: 0, gr: 0 };
  for (const q of QUESTIONS) {
    if (q.type !== "single" || q.options.length === 0) continue;
    for (const d of DIMS) {
      const best = Math.max(0, ...q.options.map((o) => o.v?.[d] ?? 0));
      max[d] += best;
    }
  }
  return max;
}

export function scoreAssessment(answers: Answers): AssessmentResult {
  const sum: Record<Dim, number> = { fm: 0, tc: 0, ar: 0, gr: 0 };
  const svc = new Set<string>();

  for (const q of QUESTIONS) {
    const ans = answers[q.id];
    if (q.type === "multi") {
      const picks = Array.isArray(ans) ? ans : ans ? [ans] : [];
      picks.forEach((label) => {
        const opt = q.options.find((o) => o.label === label);
        opt?.svc?.forEach((s) => svc.add(s));
        if (opt?.v) DIMS.forEach((d) => (sum[d] += opt.v![d] ?? 0));
      });
    } else {
      const opt = q.options.find((o) => o.label === ans);
      if (opt?.v) DIMS.forEach((d) => (sum[d] += opt.v![d] ?? 0));
      opt?.svc?.forEach((s) => svc.add(s));
    }
  }

  const max = maxByDim();
  const pct = (d: Dim) => (max[d] ? Math.round((sum[d] / max[d]) * 100) : 0);

  const scores: AssessmentScores = {
    financialMaturity: pct("fm"),
    taxCompliance: pct("tc"),
    auditReadiness: pct("ar"),
    growthReadiness: pct("gr"),
    overall: 0,
  };
  scores.overall = Math.round(
    (scores.financialMaturity + scores.taxCompliance + scores.auditReadiness + scores.growthReadiness) / 4
  );

  const tier =
    scores.overall >= 80 ? "Enterprise" : scores.overall >= 60 ? "Scale" : scores.overall >= 40 ? "Growth" : "Foundation";

  const summary =
    tier === "Enterprise"
      ? "Bisnis Anda sudah matang secara finansial dan siap untuk ekspansi besar. Fokus pada optimasi pajak strategis, audit, dan tata kelola."
      : tier === "Scale"
      ? "Fondasi Anda kuat dan siap naik kelas. Saatnya memperkuat pelaporan, kepatuhan, dan kesiapan pendanaan."
      : tier === "Growth"
      ? "Bisnis Anda bertumbuh. Rapikan akuntansi dan kepatuhan pajak agar siap menerima pendanaan atau ekspansi."
      : "Saatnya membangun fondasi: badan usaha, pembukuan rapi, dan kepatuhan dasar untuk pertumbuhan yang sehat.";

  return { scores, recommendedServices: [...svc], tier, summary };
}
