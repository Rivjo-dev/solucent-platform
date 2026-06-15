/* ============================================================
   KNOWLEDGE HUB — data artikel & success stories (case study).
   Dipakai oleh halaman /insights, artikel SEO /insights/[slug],
   dan section terkait. Konten orisinal Solucent (analisis mendalam
   selaras praktik firma besar). Tidak mengutip pihak ketiga.
   ============================================================ */

export type Format = "Article" | "Video" | "Podcast" | "Webinar" | "Download";

export interface ArticleSection { heading: string; paras: string[] }
export interface Article {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  format: Format;
  date: string;        // ISO
  dateLabel: string;
  read: string;
  popular: number;
  featured?: boolean;
  img: string;
  author: string;
  keywords: string[];
  body: ArticleSection[];
  takeaways: string[];
  cta: { service: string; label: string };
}

export const ARTICLES: Article[] = [
  {
    slug: "cara-menghitung-pph-21-ter-2024",
    title: "Cara Menghitung PPh 21 dengan Metode TER 2024",
    metaTitle: "Cara Menghitung PPh 21 Metode TER 2024 (Lengkap + Contoh) | Solucent",
    metaDescription:
      "Panduan lengkap menghitung PPh 21 metode Tarif Efektif Rata-rata (TER) sesuai PP 58/2023: kategori TER A/B/C, contoh perhitungan bulanan, dan rekonsiliasi Desember.",
    excerpt: "Metode TER menyederhanakan pemotongan PPh 21 bulanan. Pahami kategori A/B/C, cara hitung, dan rekonsiliasi akhir tahun.",
    category: "Tax", format: "Article", date: "2026-05-20", dateLabel: "20 Mei 2026", read: "8 min", popular: 1450, featured: true,
    img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1000&q=80",
    author: "Tim Tax Advisory Solucent",
    keywords: ["cara menghitung PPh 21", "TER 2024", "PP 58/2023", "tarif efektif rata-rata", "PPh 21 karyawan"],
    body: [
      { heading: "Apa itu metode TER?", paras: [
        "Sejak 1 Januari 2024, pemotongan PPh Pasal 21 masa Januari–November menggunakan Tarif Efektif Rata-rata (TER) sesuai PP 58/2023. Alih-alih menghitung penghasilan neto setahun lalu membaginya, pemberi kerja cukup mengalikan penghasilan bruto bulanan dengan satu tarif efektif.",
        "Tujuannya menyederhanakan administrasi: tidak perlu lagi proyeksi setahun penuh tiap bulan. Namun perlu dipahami bahwa TER hanyalah mekanisme pemotongan bulanan—kewajiban pajak final tetap dihitung ulang dengan tarif progresif Pasal 17 pada Masa Desember.",
      ]},
      { heading: "Tiga kategori TER (A, B, C)", paras: [
        "Tarif TER bulanan ditentukan oleh status PTKP yang dipetakan ke tiga kategori. TER A untuk PTKP TK/0, TK/1, dan K/0. TER B untuk TK/2, TK/3, K/1, dan K/2. TER C untuk K/3.",
        "Setiap kategori memiliki tabel lapisan penghasilan bruto bulanan dengan tarif 0% hingga 34%. Semakin tinggi penghasilan bruto, semakin tinggi tarif efektifnya.",
      ]},
      { heading: "Langkah perhitungan bulanan", paras: [
        "Pertama, tentukan penghasilan bruto bulanan (gaji pokok + tunjangan + bonus pada bulan tersebut). Kedua, tentukan kategori TER dari status PTKP karyawan. Ketiga, cari tarif efektif pada lapisan bruto di tabel kategori tersebut. Keempat, PPh 21 bulan ini = bruto × tarif TER.",
        "Contoh: karyawan TK/0 dengan gaji Rp10.000.000/bulan masuk kategori TER A. Pada lapisan Rp9.650.001–Rp10.050.000, tarifnya 2,00%. Maka PPh 21 bulan tersebut = Rp10.000.000 × 2% = Rp200.000.",
      ]},
      { heading: "Rekonsiliasi Masa Desember", paras: [
        "Pada Desember, penghasilan setahun dihitung penuh: bruto setahun dikurangi biaya jabatan dan iuran, lalu dikurangi PTKP untuk memperoleh PKP. PKP dikenakan tarif progresif Pasal 17 (5%–35%). PPh terutang setahun dikurangi total potongan TER Januari–November menghasilkan PPh Desember.",
        "Karena itu, perbedaan kecil antar bulan akan terkoreksi otomatis di Desember—penting bagi tim payroll untuk mengarsipkan potongan tiap masa.",
      ]},
      { heading: "Kesalahan umum yang harus dihindari", paras: [
        "Salah memetakan PTKP ke kategori TER, lupa memperhitungkan THR/bonus sebagai bruto pada bulan diterima, dan tidak melakukan rekonsiliasi Desember adalah tiga kesalahan paling sering. Untuk karyawan tanpa NPWP, tarif dikenakan 20% lebih tinggi.",
      ]},
    ],
    takeaways: [
      "TER berlaku untuk Masa Januari–November; Desember dihitung ulang progresif.",
      "Kategori TER (A/B/C) ditentukan status PTKP.",
      "PPh 21 bulanan = penghasilan bruto × tarif TER.",
      "Non-NPWP dikenakan 120% dari tarif.",
    ],
    cta: { service: "tax-sub", label: "Serahkan PPh 21 ke Tax Compliance Subscription" },
  },
  {
    slug: "menghadapi-sengketa-pajak",
    title: "Menghadapi Sengketa Pajak: Dari Pemeriksaan hingga Banding",
    metaTitle: "Panduan Menghadapi Sengketa Pajak: Pemeriksaan, Keberatan, Banding | Solucent",
    metaDescription:
      "Strategi menghadapi sengketa pajak di Indonesia: tahap pemeriksaan, SKP, keberatan ke DJP, hingga banding di Pengadilan Pajak. Hak wajib pajak & tips dokumentasi.",
    excerpt: "Memahami alur sengketa pajak—pemeriksaan, keberatan, banding—dan cara mempersiapkan dokumentasi yang kuat.",
    category: "Tax", format: "Article", date: "2026-05-12", dateLabel: "12 Mei 2026", read: "7 min", popular: 890,
    img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1000&q=80",
    author: "Tim Tax Dispute Solucent",
    keywords: ["sengketa pajak", "keberatan pajak", "banding pajak", "pengadilan pajak", "pemeriksaan pajak"],
    body: [
      { heading: "Alur sengketa pajak", paras: [
        "Sengketa umumnya bermula dari pemeriksaan yang menghasilkan Surat Ketetapan Pajak (SKP). Bila wajib pajak tidak setuju, jalurnya adalah mengajukan keberatan ke Direktorat Jenderal Pajak dalam 3 bulan sejak SKP diterbitkan.",
        "Apabila keputusan keberatan masih tidak memuaskan, wajib pajak dapat mengajukan banding ke Pengadilan Pajak dalam 3 bulan. Tahap akhir yang tersedia adalah Peninjauan Kembali ke Mahkamah Agung.",
      ]},
      { heading: "Kunci kemenangan: dokumentasi", paras: [
        "Mayoritas sengketa dimenangkan atau dikalahkan di atas kualitas dokumentasi. Bukti transaksi, kontrak, rekening koran, dan dokumen pendukung lain harus konsisten dan dapat ditelusuri.",
        "Membangun kertas kerja yang rapi sejak awal—bukan saat pemeriksaan dimulai—adalah pembeda utama. Rekonsiliasi antara SPT, laporan keuangan, dan buku besar harus dapat dijelaskan.",
      ]},
      { heading: "Hak wajib pajak yang sering terlupakan", paras: [
        "Wajib pajak berhak meminta penjelasan dasar koreksi, mengajukan pembahasan akhir hasil pemeriksaan, dan didampingi kuasa. Memanfaatkan hak ini secara proaktif sering mempersempit nilai sengketa sebelum naik ke keberatan.",
      ]},
      { heading: "Manajemen risiko sebelum sengketa", paras: [
        "Tax review berkala mengidentifikasi eksposur sebelum menjadi sengketa. Posisi yang berisiko dapat dikoreksi sukarela dengan biaya jauh lebih rendah dibanding sanksi setelah pemeriksaan.",
      ]},
    ],
    takeaways: [
      "Keberatan diajukan 3 bulan sejak SKP; banding 3 bulan sejak keputusan keberatan.",
      "Dokumentasi yang konsisten adalah penentu utama.",
      "Manfaatkan pembahasan akhir hasil pemeriksaan.",
      "Tax review berkala menekan risiko sengketa.",
    ],
    cta: { service: "tax-dispute", label: "Dampingi sengketa Anda bersama Solucent" },
  },
  {
    slug: "audit-laporan-keuangan-perusahaan",
    title: "Audit Laporan Keuangan: Apa yang Dinilai Auditor",
    metaTitle: "Audit Laporan Keuangan Perusahaan: Proses, Manfaat & Persiapan | Solucent",
    metaDescription:
      "Memahami audit laporan keuangan: tahap perencanaan berbasis risiko, pengujian pengendalian & substantif, jenis opini auditor, dan cara mempersiapkan perusahaan.",
    excerpt: "Bagaimana auditor menilai laporan keuangan Anda—dari penilaian risiko hingga perumusan opini—dan cara bersiap.",
    category: "Audit", format: "Article", date: "2026-04-28", dateLabel: "28 Apr 2026", read: "7 min", popular: 720,
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80",
    author: "Tim Audit & Assurance Solucent",
    keywords: ["audit laporan keuangan", "opini auditor", "audit berbasis risiko", "assurance", "KAP"],
    body: [
      { heading: "Audit berbasis risiko", paras: [
        "Audit modern berangkat dari penilaian risiko: auditor memahami bisnis, lingkungan, dan pengendalian internal untuk mengidentifikasi area yang paling mungkin mengandung kesalahan penyajian material (SA 315).",
        "Pendekatan ini memfokuskan pengujian pada akun berisiko tinggi—pendapatan, persediaan, estimasi—alih-alih memeriksa semua transaksi secara merata.",
      ]},
      { heading: "Pengujian pengendalian dan substantif", paras: [
        "Auditor menguji apakah pengendalian internal berjalan efektif, lalu melakukan prosedur substantif (konfirmasi, vouching, analitis) untuk memperoleh bukti yang cukup dan tepat (SA 330, SA 500).",
        "Semakin andal pengendalian internal klien, semakin efisien auditnya—ini insentif kuat untuk membenahi proses keuangan sebelum audit.",
      ]},
      { heading: "Jenis opini auditor", paras: [
        "Hasil akhir audit adalah opini: Wajar Tanpa Pengecualian (WTP), Wajar Dengan Pengecualian, Tidak Wajar, atau Tidak Menyatakan Pendapat (SA 700/705).",
        "Opini WTP membuka akses pendanaan bank, tender, dan kepercayaan investor—nilai yang jauh melampaui biaya audit itu sendiri.",
      ]},
      { heading: "Cara mempersiapkan audit", paras: [
        "Tutup buku tepat waktu, siapkan rekonsiliasi dan skedul pendukung, serta pastikan kebijakan akuntansi konsisten dengan PSAK. Persiapan yang baik memangkas durasi audit dan potensi temuan.",
      ]},
    ],
    takeaways: [
      "Audit berfokus pada area berisiko material, bukan seluruh transaksi.",
      "Pengendalian internal yang kuat membuat audit lebih efisien.",
      "Opini WTP membuka pendanaan & kepercayaan pemangku kepentingan.",
      "Persiapan skedul & rekonsiliasi memangkas durasi audit.",
    ],
    cta: { service: "ca-audit", label: "Siapkan audit bersama tim Assurance Solucent" },
  },
  {
    slug: "tax-planning-perusahaan",
    title: "Tax Planning Perusahaan yang Sah dan Efisien",
    metaTitle: "Tax Planning Perusahaan: Strategi Legal Menghemat Pajak | Solucent",
    metaDescription:
      "Prinsip tax planning korporasi yang sah: pemanfaatan insentif, pemilihan struktur, timing, dan transfer pricing yang patuh. Bedakan dari penghindaran pajak agresif.",
    excerpt: "Tax planning yang baik bukan menghindar, melainkan menyusun transaksi secara efisien dan patuh. Ini prinsipnya.",
    category: "Tax", format: "Article", date: "2026-04-15", dateLabel: "15 Apr 2026", read: "8 min", popular: 1010,
    img: "https://images.unsplash.com/photo-1604594849809-dfedbc827105?w=1000&q=80",
    author: "Tim Tax Advisory Solucent",
    keywords: ["tax planning", "perencanaan pajak", "efisiensi pajak", "insentif pajak", "transfer pricing"],
    body: [
      { heading: "Tax planning vs penghindaran agresif", paras: [
        "Tax planning yang sah memanfaatkan ketentuan yang tersedia—insentif, fasilitas, dan pemilihan struktur—untuk membayar pajak secara efisien. Penghindaran agresif mengeksploitasi celah dengan substansi ekonomi yang lemah dan berisiko tinggi saat pemeriksaan.",
        "Prinsip kunci: setiap struktur harus memiliki tujuan bisnis nyata (substance over form). Penghematan pajak adalah konsekuensi, bukan satu-satunya alasan.",
      ]},
      { heading: "Empat tuas utama", paras: [
        "Pertama, pemanfaatan insentif (tax holiday, super deduction, fasilitas UMKM). Kedua, pemilihan bentuk badan dan struktur grup yang efisien. Ketiga, timing pengakuan penghasilan dan biaya. Keempat, kepatuhan transfer pricing untuk transaksi afiliasi.",
        "Keempat tuas ini harus dijalankan dengan dokumentasi yang kuat agar bertahan saat diuji otoritas.",
      ]},
      { heading: "Transfer pricing yang patuh", paras: [
        "Untuk perusahaan dengan transaksi afiliasi, dokumentasi transfer pricing (master file, local file) yang menunjukkan kewajaran harga adalah benteng utama. Analisis kesebandingan yang kredibel mengurangi risiko koreksi.",
      ]},
      { heading: "Tata kelola pajak", paras: [
        "Perusahaan yang matang memperlakukan pajak sebagai bagian tata kelola: kebijakan pajak tertulis, kalender kepatuhan, dan tax review berkala. Ini mengubah pajak dari sumber risiko menjadi keunggulan yang terkelola.",
      ]},
    ],
    takeaways: [
      "Tax planning sah berlandaskan substansi bisnis nyata.",
      "Empat tuas: insentif, struktur, timing, transfer pricing.",
      "Dokumentasi kuat adalah kunci pertahanan.",
      "Perlakukan pajak sebagai bagian tata kelola perusahaan.",
    ],
    cta: { service: "tax-planning", label: "Rancang tax planning bersama Solucent" },
  },
  {
    slug: "5-indikator-kesehatan-finansial",
    title: "5 Indikator Kesehatan Finansial yang Wajib Dipantau CEO",
    metaTitle: "5 Indikator Kesehatan Finansial untuk CEO | Solucent",
    metaDescription: "Lima metrik keuangan kunci—arus kas operasi, margin, rasio lancar, perputaran piutang, dan burn rate—yang menentukan kesiapan bisnis untuk scale-up.",
    excerpt: "Metrik kunci untuk memastikan bisnis siap scale-up atau menerima pendanaan.",
    category: "Finance", format: "Video", date: "2026-02-08", dateLabel: "08 Feb 2026", read: "4 min", popular: 1240,
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&q=80",
    author: "Tim Virtual CFO Solucent",
    keywords: ["kesehatan finansial", "metrik keuangan", "arus kas", "burn rate", "scale up"],
    body: [
      { heading: "Lima indikator inti", paras: [
        "Arus kas operasi, margin kotor, rasio lancar, perputaran piutang, dan burn rate adalah lima indikator yang paling sering menentukan kesiapan pendanaan.",
        "Memantaunya secara rutin memberi sinyal dini sebelum masalah membesar—khususnya menjelang penggalangan dana.",
      ]},
    ],
    takeaways: ["Pantau lima metrik inti secara bulanan.", "Sinyal dini mencegah krisis kas.", "Dashboard real-time mempercepat keputusan."],
    cta: { service: "vfo", label: "Pantau metrik via Virtual Finance Office™" },
  },
];

export const CATEGORIES_INSIGHT = ["All", "Audit", "Tax", "Accounting", "Valuation", "Finance", "Business Growth"];

/* ---------- SUCCESS STORIES / CASE STUDY ---------- */
export interface SuccessStory {
  id: string;
  company: string;
  industry: string;
  problem: string;
  solution: string;
  recommended: string[];   // paket/layanan
  result: string;
  metric: { label: string; value: string }[];
}

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: "cs-manufaktur",
    company: "Produsen Komponen Otomotif (skala menengah)",
    industry: "Manufaktur",
    problem: "Pembukuan tertinggal 4 bulan, faktur pajak tidak terekonsiliasi, dan tidak siap saat pemeriksaan pajak. Bank menolak pengajuan kredit karena laporan keuangan tidak andal.",
    solution: "Solucent merapikan pembukuan dengan Accounting & Tax Compliance Subscription, menutup gap rekonsiliasi e-Faktur, lalu mendampingi pemeriksaan. Setelah laporan keuangan rapi, dilakukan audit untuk pengajuan kredit.",
    recommended: ["Accounting Subscription", "Tax Compliance Subscription", "Audit"],
    result: "Pembukuan kembali real-time, koreksi pemeriksaan turun signifikan, dan fasilitas kredit modal kerja akhirnya disetujui bank.",
    metric: [{ label: "Backlog pembukuan", value: "4 bln → 0" }, { label: "Status kredit", value: "Disetujui" }, { label: "Opini audit", value: "WTP" }],
  },
  {
    id: "cs-startup",
    company: "Startup Teknologi tahap Seri A",
    industry: "Teknologi",
    problem: "Membutuhkan proyeksi keuangan dan valuasi yang kredibel untuk negosiasi dengan investor, namun belum memiliki struktur finansial yang rapi.",
    solution: "Insight.co menyusun business plan, financial projection 5 tahun, dan business valuation. Virtual Finance Office™ menyiapkan dashboard metrik untuk due diligence investor.",
    recommended: ["Business Plan", "Financial Projection", "Business Valuation", "Virtual Finance Office™"],
    result: "Materi pendanaan lolos due diligence dan negosiasi valuasi berjalan dengan dasar angka yang kuat.",
    metric: [{ label: "Tahap", value: "Seri A" }, { label: "Due diligence", value: "Lolos" }, { label: "Dashboard", value: "Real-time" }],
  },
  {
    id: "cs-fnb",
    company: "Jaringan F&B (multi-outlet)",
    industry: "F&B / Retail",
    problem: "Ekspansi cabang membuat payroll dan kepatuhan pajak rumit; arus kas sulit dipantau lintas outlet.",
    solution: "Payroll Subscription menangani gaji, PPh21, dan BPJS seluruh outlet; Virtual Finance Office™ memusatkan cashflow monitoring dan management reporting.",
    recommended: ["Payroll Subscription", "Virtual Finance Office™", "Tax Compliance Subscription"],
    result: "Penggajian akurat tepat waktu di semua outlet dan visibilitas arus kas konsolidasi setiap minggu.",
    metric: [{ label: "Outlet terkelola", value: "Multi" }, { label: "Akurasi payroll", value: "100%" }, { label: "Laporan", value: "Mingguan" }],
  },
];

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);
