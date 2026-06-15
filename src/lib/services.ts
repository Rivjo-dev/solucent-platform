import type { ServiceItem, Brand } from "./types";

/* =========================================================
   KATALOG LAYANAN — sesuai revisi (Starting From Pricing).
   Dikelompokkan per kategori; tiap kategori dimiliki satu brand
   sehingga menu bisa memfilter langsung sesuai produk.
   ========================================================= */

export const CATEGORIES: { id: string; label: string; brand: Brand; tagline: string }[] = [
  { id: "advisory", label: "Solucent Advisory", brand: "Solucent", tagline: "Akar yang kuat untuk bisnis Anda" },
  { id: "tax", label: "Tax Advisory", brand: "Solucent", tagline: "Tumbuh tenang, pajak aman" },
  { id: "corporate", label: "Corporate Advisory", brand: "Solucent", tagline: "Naik kelas ke level korporasi" },
  { id: "insightco", label: "Insight.co", brand: "Solucent", tagline: "Memetakan arah pertumbuhan" },
  { id: "academy", label: "Fin4Sight Academy", brand: "Fin4Sight Academy", tagline: "Menyemai ilmu finansial" },
  { id: "solusight", label: "SoluSight", brand: "SoluSight", tagline: "Mekar tampil sekelas korporasi" },
];

export const BRANDS: Brand[] = ["Solucent", "Fin4Sight Academy", "SoluSight"];

export const SERVICES: ServiceItem[] = [
  // ---------- SOLUCENT ADVISORY ----------
  {
    id: "legal", brand: "Solucent", category: "advisory", name: "Legal",
    price: "Rp 6.000.000", featured: true,
    description: "Paket pendirian usaha lengkap—dari akta hingga akses pajak—agar bisnis Anda berakar resmi sejak hari pertama.",
    usp: "Sekali bayar, langsung legal & siap operasional tanpa ribet bolak-balik notaris.",
    includes: ["Akta Pendirian Perusahaan", "Company Profile", "Coretax Badan", "Free Account Gmail",
      "Free Konsultasi", "Free Stempel Nama Perusahaan", "Free Template Laporan Keuangan", "Hak Akses OSS", "NPWP"],
  },
  {
    id: "tax-sub", brand: "Solucent", category: "advisory", name: "Tax Compliance Subscription",
    price: "Rp 1.500.000", unit: "/ bulan",
    description: "Kepatuhan pajak bulanan yang berjalan otomatis di belakang layar, sehingga Anda fokus bertumbuh.",
    usp: "Tim pajak khusus memantau tenggat & kepatuhan Anda setiap bulan.",
    includes: ["SPT Masa", "Administrasi Pajak", "Rekonsiliasi Pajak", "Monitoring Kepatuhan"],
  },
  {
    id: "acc-sub", brand: "Solucent", category: "advisory", name: "Accounting Subscription",
    price: "Rp 1.500.000", unit: "/ bulan",
    description: "Pembukuan rapi dan laporan keuangan tepat waktu—fondasi data untuk setiap keputusan.",
    usp: "Laporan keuangan siap audit & siap bank, bukan sekadar catatan.",
    includes: ["Pembukuan", "General Ledger", "Rekonsiliasi Bank", "Laporan Keuangan"],
  },
  {
    id: "payroll-sub", brand: "Solucent", category: "advisory", name: "Payroll Subscription",
    price: "Rp 750.000", unit: "/ bulan",
    description: "Penggajian, PPh21, dan BPJS karyawan ditangani akurat setiap periode.",
    usp: "Gaji & potongan benar 100%, karyawan tenang, HR ringan.",
    includes: ["Slip Gaji", "PPh21", "BPJS", "Payroll Administration"],
  },
  {
    id: "vfo", brand: "Solucent", category: "advisory", name: "Virtual Finance Office™",
    price: "Rp 3.500.000", unit: "/ bulan", featured: true,
    description: "Fungsi finance manager lengkap tanpa merekrut tim mahal—perencanaan, KPI, dan laporan manajemen.",
    usp: "Punya 'tim finance' sekelas korporasi dengan biaya satu langganan.",
    includes: ["Budget Planning", "KPI Development", "Cashflow Monitoring", "Management Reporting"],
  },

  // ---------- TAX ADVISORY ----------
  {
    id: "tax-retainer", brand: "Solucent", category: "tax", name: "Tax Advisory Retainer",
    price: "Rp 5.000.000", unit: "/ bulan",
    description: "Pendamping pajak Anda sepanjang tahun untuk setiap pertanyaan dan keputusan strategis.",
    usp: "Cocok untuk perusahaan yang membutuhkan konsultasi perpajakan secara berkelanjutan.",
  },
  {
    id: "tax-planning", brand: "Solucent", category: "tax", name: "Tax Planning",
    price: "Rp 10.000.000", unit: "/ project",
    description: "Strategi pajak yang sah dan efisien untuk menumbuhkan laba yang Anda simpan.",
    usp: "Hemat pajak secara legal dengan struktur yang dirancang ahli.",
  },
  {
    id: "tax-review", brand: "Solucent", category: "tax", name: "Tax Review",
    price: "Rp 7.500.000", unit: "/ project",
    description: "Pemeriksaan menyeluruh atas posisi pajak Anda untuk menemukan risiko sebelum DJP melakukannya.",
    usp: "Tidur nyenyak: temukan & tambal celah pajak lebih dulu.",
  },
  {
    id: "transfer-pricing", brand: "Solucent", category: "tax", name: "Transfer Pricing",
    price: "Rp 25.000.000", unit: "/ project",
    description: "Dokumentasi harga transfer untuk transaksi afiliasi sesuai regulasi terkini.",
    usp: "Dokumen TP yang tahan uji saat pemeriksaan.",
  },
  {
    id: "tax-dispute", brand: "Solucent", category: "tax", name: "Tax Dispute & Audit Assistance",
    price: "Custom Proposal",
    description: "Pendampingan penuh saat pemeriksaan, keberatan, hingga banding pajak.",
    usp: "Anda tidak menghadapi pemeriksa sendirian.",
  },

  // ---------- FIN4SIGHT ACADEMY ----------
  {
    id: "f4s-owner", brand: "Fin4Sight Academy", category: "academy", name: "Business Owner Program",
    price: "Rp 299.000", featured: true,
    description: "Kelas finansial praktis untuk pemilik bisnis—membaca laporan, mengatur arus kas, hingga pajak dasar.",
    usp: "Paham angka bisnis Anda sendiri tanpa jargon akuntansi.",
  },
  {
    id: "f4s-cade", brand: "Fin4Sight Academy", category: "academy", name: "CADE Certification",
    price: "Rp 750.000",
    description: "Sertifikasi Certified Accounting & Data Expert untuk profesional keuangan.",
    usp: "Tingkatkan nilai karier dengan sertifikat yang diakui.",
  },
  {
    id: "f4s-cap", brand: "Fin4Sight Academy", category: "academy", name: "CAP Certification",
    price: "Rp 1.000.000",
    description: "Certified Accounting Professional—jenjang lanjutan untuk praktik akuntansi profesional.",
    usp: "Bukti kompetensi untuk peran finance senior.",
  },
  {
    id: "f4s-inhouse", brand: "Fin4Sight Academy", category: "academy", name: "In-House Corporate Training",
    price: "Rp 5.000.000",
    description: "Pelatihan keuangan & pajak yang dirancang khusus untuk tim perusahaan Anda.",
    usp: "Kurikulum disesuaikan dengan kebutuhan nyata tim Anda.",
  },

  // ---------- SOLUSIGHT ----------
  {
    id: "ss-profile", brand: "SoluSight", category: "solusight", name: "Company Profile",
    price: "Rp 5.000.000",
    description: "Company profile premium yang menampilkan bisnis Anda meyakinkan di mata klien & mitra.",
    usp: "Kesan pertama sekelas korporasi besar.",
  },
  {
    id: "ss-deck", brand: "SoluSight", category: "solusight", name: "Investor Deck",
    price: "Rp 5.500.000",
    description: "Pitch deck yang menerjemahkan visi & angka Anda menjadi cerita yang mengundang pendanaan.",
    usp: "Deck yang membuat investor ingin melanjutkan pembicaraan.",
  },
  {
    id: "ss-web", brand: "SoluSight", category: "solusight", name: "Corporate Website",
    price: "Rp 15.000.000", featured: true,
    description: "Website korporasi modern, cepat, dan kredibel sebagai etalase digital utama Anda.",
    usp: "Tampil profesional 24/7 dengan situs yang Anda banggakan.",
  },
  {
    id: "ss-branding", brand: "SoluSight", category: "solusight", name: "Branding Package",
    price: "Rp 7.500.000",
    description: "Identitas visual menyeluruh: logo, palet, dan panduan merek yang konsisten.",
    usp: "Merek yang langsung dikenali dan dipercaya.",
  },
  {
    id: "ss-sosmed", brand: "SoluSight", category: "solusight", name: "Social Media Management",
    price: "Rp 1.500.000", unit: "/ bulan",
    description: "Pengelolaan konten media sosial—desain, caption, dan rencana konten—agar brand terus tumbuh.",
    usp: "Kehadiran digital yang aktif tanpa menyita waktu Anda.",
  },

  // ---------- INSIGHT.CO ----------
  {
    id: "ic-feasibility", brand: "Solucent", category: "insightco", name: "Feasibility Study",
    price: "Rp 10.000.000",
    description: "Studi kelayakan menyeluruh sebelum Anda menanam modal pada ekspansi atau proyek baru.",
    usp: "Keputusan besar dengan data, bukan firasat.",
  },
  {
    id: "ic-bizplan", brand: "Solucent", category: "insightco", name: "Business Plan",
    price: "Rp 5.000.000",
    description: "Rencana bisnis terstruktur yang siap dipresentasikan ke bank maupun investor.",
    usp: "Peta jalan pertumbuhan yang kredibel.",
  },
  {
    id: "ic-projection", brand: "Solucent", category: "insightco", name: "Financial Projection",
    price: "Rp 5.000.000",
    description: "Proyeksi keuangan 3–5 tahun dengan asumsi yang dapat dipertanggungjawabkan.",
    usp: "Angka masa depan yang meyakinkan pemberi dana.",
  },
  {
    id: "ic-valuation", brand: "Solucent", category: "insightco", name: "Business Valuation",
    price: "Rp 15.000.000",
    description: "Penilaian nilai wajar perusahaan untuk penggalangan dana, akuisisi, atau exit.",
    usp: "Tahu persis berapa nilai bisnis yang Anda bangun.",
  },

  // ---------- SOLUCENT CORPORATE ADVISORY ----------
  {
    id: "ca-audit", brand: "Solucent", category: "corporate", name: "Audit",
    price: "Rp 35.000.000", featured: true,
    description: "Audit laporan keuangan independen yang meningkatkan kepercayaan pemangku kepentingan.",
    usp: "Opini audit yang membuka pintu pendanaan & tender.",
  },
  {
    id: "ca-kjpp", brand: "Solucent", category: "corporate", name: "KJPP Services",
    price: "Rp 15.000.000",
    description: "Jasa penilaian aset, tanah, bangunan, dan perusahaan oleh penilai bersertifikat.",
    usp: "Nilai aset yang diakui untuk laporan & transaksi.",
  },
  {
    id: "ca-actuarial", brand: "Solucent", category: "corporate", name: "Actuarial Services",
    price: "Rp 10.000.000",
    description: "Perhitungan imbalan pasca kerja (PSAK 24) seperti pesangon dan long service award.",
    usp: "Liabilitas imbalan kerja yang akurat & patuh standar.",
  },
  {
    id: "ca-dd", brand: "Solucent", category: "corporate", name: "Due Diligence",
    price: "Rp 25.000.000",
    description: "Uji tuntas keuangan & pajak menyeluruh sebelum akuisisi atau investasi.",
    usp: "Tidak ada kejutan setelah tanda tangan.",
  },
];

/* =========================================================
   HALAMAN PRICING — 4 paket utama (rekomendasi klien).
   ========================================================= */
export interface Package {
  id: string;
  name: string;
  price: string;
  unit?: string;
  blurb: string;
  features: string[];
  featured?: boolean;
}

export const PACKAGES: Package[] = [
  {
    id: "starter", name: "Starter", price: "Rp 1.500.000", unit: "/ bulan",
    blurb: "Bibit pertama: kepatuhan & pembukuan dasar untuk bisnis yang baru bertunas.",
    features: ["Tax Compliance", "Basic Accounting"],
  },
  {
    id: "growth", name: "Growth", price: "Rp 3.000.000", unit: "/ bulan", featured: true,
    blurb: "Akar menguat: tambah payroll agar tim & operasional ikut tumbuh rapi.",
    features: ["Tax", "Accounting", "Payroll"],
  },
  {
    id: "business", name: "Business", price: "Rp 6.000.000", unit: "/ bulan",
    blurb: "Mulai berbuah: KPI & laporan manajemen untuk keputusan yang lebih tajam.",
    features: ["Tax", "Accounting", "Payroll", "KPI", "Management Report"],
  },
  {
    id: "corporate", name: "Corporate", price: "Custom",
    blurb: "Pohon rindang: dukungan setara CFO untuk skala korporasi.",
    features: ["Virtual Finance Office", "Advisory", "CFO Support"],
  },
];

/* Matriks tier lintas brand (Foundation / Growth / Elevate / Horizon). */
export const TIER_MATRIX: { tier: string; note: string; cells: Record<Brand, string> }[] = [
  {
    tier: "Foundation", note: "Menanam akar",
    cells: { Solucent: "Tax & Accounting Subscription", "Fin4Sight Academy": "Business Owner Program", SoluSight: "Company Profile" },
  },
  {
    tier: "Growth", note: "Mulai bertumbuh",
    cells: { Solucent: "+ Payroll & Tax Review", "Fin4Sight Academy": "CADE Certification", SoluSight: "Branding Package" },
  },
  {
    tier: "Elevate", note: "Naik kelas",
    cells: { Solucent: "Virtual Finance Office™", "Fin4Sight Academy": "CAP Certification", SoluSight: "Corporate Website" },
  },
  {
    tier: "Horizon", note: "Menjangkau cakrawala",
    cells: { Solucent: "Audit, Valuation & Advisory", "Fin4Sight Academy": "In-House Corporate Training", SoluSight: "Investor Deck + Sosmed" },
  },
];
