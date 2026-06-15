import type { Brand } from "./types";

/* =========================================================
   PEMILIHAN TRACK DI AWAL KUESIONER.
   Client memilih brand dulu:
     - Solucent  → assessment finansial 25 pertanyaan (lib/assessment.ts)
     - SoluSight → 3 pertanyaan (jasa apa, kebutuhan, service)
     - Fin4Sight → 2 pertanyaan (program, jumlah peserta)
   ========================================================= */

export type TrackId = "solucent" | "solusight" | "academy";

export const TRACKS: { id: TrackId; brand: Brand; title: string; desc: string }[] = [
  { id: "solucent", brand: "Solucent", title: "Solucent", desc: "Audit, pajak, akuntansi & Virtual CFO. Ukur kesehatan finansial bisnis Anda." },
  { id: "solusight", brand: "SoluSight", title: "SoluSight", desc: "Branding, website, company profile & investor deck." },
  { id: "academy", brand: "Fin4Sight Academy", title: "Fin4Sight Academy", desc: "Pelatihan dan sertifikasi keuangan." },
];

export interface BranchQuestion {
  id: string;
  q: string;
  type: "single" | "multi";
  options: string[];
}

/* Pertanyaan singkat untuk track non-Solucent. */
export const BRANCH_QUESTIONS: Record<Exclude<TrackId, "solucent">, BranchQuestion[]> = {
  solusight: [
    { id: "ss_service", q: "Jasa apa yang Anda cari?", type: "single",
      options: ["Branding & Corporate Identity", "Company Profile", "Investor / Pitch Deck", "Corporate Website", "Social Media Management"] },
    { id: "ss_need", q: "Apa kebutuhan utama Anda?", type: "multi",
      options: ["Membangun brand baru", "Menarik investor", "Meningkatkan penjualan", "Tampil lebih profesional", "Rebranding", "Kehadiran digital"] },
    { id: "ss_take", q: "Layanan mana yang ingin Anda ambil lebih dulu?", type: "single",
      options: ["Company Profile", "Investor Deck", "Corporate Website", "Branding Package", "Social Media Management", "Masih ingin konsultasi"] },
  ],
  academy: [
    { id: "ac_program", q: "Program apa yang Anda inginkan?", type: "single",
      options: ["Business Owner Program", "CADE Certification", "CAP Certification", "In-House Corporate Training"] },
    { id: "ac_people", q: "Berapa orang yang akan ikut?", type: "single",
      options: ["Pribadi", "1–10 orang", "20–50 orang", "50–100 orang", ">100 orang"] },
  ],
};

/* Rekomendasi sederhana untuk hasil track non-Solucent. */
export function branchRecommendation(track: TrackId, answers: Record<string, string | string[]>) {
  if (track === "solusight") {
    const take = (answers["ss_take"] as string) || "Company Profile";
    return {
      title: "SoluSight siap membantu Anda tampil sekelas korporasi",
      services: [take, ...(Array.isArray(answers["ss_need"]) ? (answers["ss_need"] as string[]) : [])].slice(0, 4),
      summary: "Tim SoluSight akan menyiapkan proposal sesuai kebutuhan branding & visual Anda.",
    };
  }
  const program = (answers["ac_program"] as string) || "Business Owner Program";
  const people = (answers["ac_people"] as string) || "Pribadi";
  return {
    title: "Fin4Sight Academy siap meningkatkan kapabilitas finansial Anda",
    services: [program, `Peserta: ${people}`],
    summary: people === "Pribadi"
      ? "Kami rekomendasikan kelas reguler. Tim kami akan mengirim jadwal & detail pendaftaran."
      : "Untuk grup, kami sarankan In-House Corporate Training dengan kurikulum khusus. Tim kami akan menghubungi Anda.",
  };
}
