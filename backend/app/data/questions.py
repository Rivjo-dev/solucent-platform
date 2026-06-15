"""
SOLUCENT CLIENT ASSESSMENT — 6 SECTION, 25 PERTANYAAN.
Pertanyaan & opsi PERSIS sesuai brief (tanpa perubahan).

Tiap opsi membawa kontribusi ke 4 dimensi:
    fm = Financial Maturity
    tc = Tax Compliance
    ar = Audit Readiness
    gr = Growth Readiness
serta rekomendasi layanan (svc).

Sumber kebenaran ini DICERMINKAN dari src/lib/assessment.ts agar
skor di backend Python identik dengan engine di frontend.
"""

SECTIONS = [
    "Profil Perusahaan",
    "Ukuran Bisnis",
    "Kompleksitas Akuntansi",
    "Kompleksitas Pajak",
    "Kebutuhan Klien",
    "Growth Readiness Score",
]

DIMS = ["fm", "tc", "ar", "gr"]


def _q(id, section, q, options, type="single", required=True):
    return {
        "id": id,
        "section": section,
        "sectionTitle": SECTIONS[section - 1],
        "q": q,
        "type": type,
        "required": required,
        "options": options,
    }


def _o(label, v=None, svc=None):
    return {"label": label, "v": v or {}, "svc": svc or []}


QUESTIONS = [
    # ---------- SECTION 1 — PROFIL PERUSAHAAN ----------
    _q("q1", 1, "Nama Perusahaan", []),  # free text — ditangani khusus
    _q("q2", 1, "Bidang Usaha", [
        _o("Trading", {"fm": 1}), _o("Jasa", {"fm": 1}), _o("Manufaktur", {"fm": 2, "ar": 1}),
        _o("Konstruksi", {"fm": 2, "ar": 1}), _o("Teknologi", {"fm": 2, "gr": 1}), _o("F&B", {"fm": 1}),
        _o("Retail", {"fm": 1}), _o("Lainnya"),
    ]),
    _q("q3", 1, "Bentuk Usaha", [
        _o("Belum memiliki badan usaha", {"fm": 0, "ar": 0}, ["Pembuatan PT"]),
        _o("PT Perorangan", {"fm": 1}), _o("PT", {"fm": 3, "ar": 2}),
        _o("CV", {"fm": 2, "ar": 1}), _o("Yayasan", {"fm": 2, "ar": 1}), _o("Koperasi", {"fm": 2, "ar": 1}),
    ]),
    _q("q4", 1, "Lama Berdiri", [
        _o("< 1 tahun", {"fm": 0, "gr": 1}), _o("1-3 tahun", {"fm": 1, "gr": 1}),
        _o("3-5 tahun", {"fm": 2}), _o("> 5 tahun", {"fm": 3, "ar": 1}),
    ]),
    # ---------- SECTION 2 — UKURAN BISNIS ----------
    _q("q5", 2, "Omzet Tahunan", [
        _o("< Rp500 juta", {"fm": 0, "gr": 0}), _o("Rp500 juta – Rp2,5 miliar", {"fm": 1, "gr": 1}),
        _o("Rp2,5 miliar – Rp10 miliar", {"fm": 2, "gr": 2, "ar": 1}), _o("Rp10 miliar – Rp50 miliar", {"fm": 3, "gr": 3, "ar": 2}),
        _o("Rp50 miliar – Rp100 miliar", {"fm": 4, "gr": 3, "ar": 3}), _o("> Rp100 miliar", {"fm": 5, "gr": 4, "ar": 4}),
    ]),
    _q("q6", 2, "Laba Bersih Tahunan", [
        _o("Rugi", {"fm": 0, "gr": 0}, ["Virtual CFO"]), _o("< Rp100 juta", {"fm": 1}),
        _o("Rp100 juta – Rp500 juta", {"fm": 2, "gr": 1}), _o("Rp500 juta – Rp2 miliar", {"fm": 3, "gr": 2}),
        _o("Rp2 miliar – Rp10 miliar", {"fm": 4, "gr": 3}), _o("> Rp10 miliar", {"fm": 5, "gr": 4}),
    ]),
    _q("q7", 2, "Total Aset", [
        _o("< Rp500 juta", {"fm": 0}), _o("Rp500 juta – Rp2,5 miliar", {"fm": 1}),
        _o("Rp2,5 miliar – Rp10 miliar", {"fm": 2, "ar": 1}), _o("Rp10 miliar – Rp50 miliar", {"fm": 3, "ar": 2}),
        _o("> Rp50 miliar", {"fm": 4, "ar": 3}),
    ]),
    _q("q8", 2, "Jumlah Karyawan", [
        _o("1-5", {"fm": 0}), _o("6-20", {"fm": 1}, ["Payroll"]), _o("21-50", {"fm": 2}, ["Payroll"]),
        _o("51-100", {"fm": 3}, ["Payroll"]), _o(">100", {"fm": 4}, ["Payroll"]),
    ]),
    # ---------- SECTION 3 — KOMPLEKSITAS AKUNTANSI ----------
    _q("q9", 3, "Jumlah Transaksi Bulanan", [
        _o("<100", {"fm": 0}), _o("100-500", {"fm": 1, "ar": 1}), _o("500-1.000", {"fm": 2, "ar": 1}),
        _o("1.000-5.000", {"fm": 3, "ar": 2}), _o(">5.000", {"fm": 4, "ar": 3}),
    ]),
    _q("q10", 3, "Jumlah Rekening Bank", [
        _o("1", {"fm": 0}), _o("2-3", {"fm": 1}), _o("4-5", {"fm": 2, "ar": 1}), _o(">5", {"fm": 3, "ar": 2}),
    ]),
    _q("q11", 3, "Apakah memiliki persediaan?", [
        _o("Tidak", {"fm": 0}), _o("Ya", {"fm": 2, "ar": 1}, ["Pembukuan Accurate"]),
    ]),
    _q("q12", 3, "Apakah memiliki cabang?", [
        _o("Tidak", {"fm": 0}), _o("1-3", {"fm": 1, "ar": 1}), _o("4-10", {"fm": 2, "ar": 2}), _o(">10", {"fm": 3, "ar": 3}),
    ]),
    _q("q13", 3, "Apakah memiliki sistem ERP?", [
        _o("Tidak", {"fm": 0}, ["Cloud Accounting"]), _o("Accurate", {"fm": 2}), _o("Zahir", {"fm": 2}),
        _o("SAP", {"fm": 3}), _o("Oracle", {"fm": 3}), _o("Odoo", {"fm": 2}), _o("Lainnya", {"fm": 1}),
    ]),
    # ---------- SECTION 4 — KOMPLEKSITAS PAJAK ----------
    _q("q14", 4, "Status PKP", [
        _o("Belum", {"tc": 1}), _o("Sudah", {"tc": 3}, ["Tax Compliance Subscription"]),
    ]),
    _q("q15", 4, "Jumlah Faktur Pajak per Bulan", [
        _o("0", {"tc": 1}), _o("1-50", {"tc": 2}), _o("51-200", {"tc": 2}, ["e-Faktur Management"]),
        _o("201-1.000", {"tc": 3}, ["e-Faktur Management"]), _o(">1.000", {"tc": 3}, ["e-Faktur Management"]),
    ]),
    _q("q16", 4, "Apakah memiliki transaksi luar negeri?", [
        _o("Tidak", {"tc": 2}), _o("Ya", {"tc": 1}, ["International Tax Advisory"]),
    ]),
    _q("q17", 4, "Apakah memiliki transaksi afiliasi?", [
        _o("Tidak", {"tc": 2}), _o("Ya", {"tc": 1}, ["Transfer Pricing"]),
    ]),
    _q("q18", 4, "Pernah diperiksa pajak?", [
        _o("Tidak", {"tc": 2}), _o("Ya", {"tc": 1}, ["Pendampingan Pemeriksaan Pajak"]),
    ]),
    _q("q19", 4, "Sedang memiliki sengketa pajak?", [
        _o("Tidak", {"tc": 3}), _o("Ya", {"tc": 0}, ["Sengketa Pajak"]),
    ]),
    # ---------- SECTION 5 — KEBUTUHAN KLIEN ----------
    _q("q20", 5, "Layanan yang Dibutuhkan", [
        _o("Pembuatan PT", svc=["Pembuatan PT"]), _o("Pembukuan", svc=["Pembukuan Accurate"]),
        _o("Laporan Keuangan", svc=["Laporan Keuangan"]), _o("Pajak Bulanan", svc=["Tax Compliance Subscription"]),
        _o("SPT Tahunan", svc=["SPT Tahunan"]), _o("Audit", svc=["Financial Statement Audit"]),
        _o("Tax Planning", svc=["Tax Planning"]), _o("Tax Review", svc=["Tax Review"]),
        _o("Payroll", svc=["Payroll Outsourcing"]), _o("SOP Perusahaan", svc=["SOP Perusahaan"]),
        _o("Virtual CFO", svc=["Virtual CFO"]), _o("Legal", svc=["Legal"]), _o("Digital Marketing", svc=["Digital Marketing"]),
    ], type="multi"),
    # ---------- SECTION 6 — GROWTH READINESS ----------
    _q("q21", 6, "Target Omzet 3 Tahun", [
        _o("< Rp5 Miliar", {"gr": 1}), _o("Rp5-20 Miliar", {"gr": 2}),
        _o("Rp20-100 Miliar", {"gr": 3}, ["Business Plan"]), _o("> Rp100 Miliar", {"gr": 4}, ["Business Plan", "Virtual CFO"]),
    ]),
    _q("q22", 6, "Sedang mencari investor?", [
        _o("Tidak", {"gr": 1}), _o("Ya", {"gr": 3}, ["Investor Deck", "Business Plan"]),
    ]),
    _q("q23", 6, "Membutuhkan Business Plan?", [
        _o("Tidak", {"gr": 1}), _o("Ya", {"gr": 2}, ["Business Plan"]),
    ]),
    _q("q24", 6, "Membutuhkan Dashboard Keuangan?", [
        _o("Tidak", {"gr": 1}), _o("Ya", {"gr": 2}, ["Management Reporting"]),
    ]),
    _q("q25", 6, "Membutuhkan Pendanaan Bank?", [
        _o("Tidak", {"gr": 1}), _o("Ya", {"gr": 2}, ["Virtual CFO", "Laporan Keuangan"]),
    ]),
]
