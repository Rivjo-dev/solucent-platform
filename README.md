# Solucent Group — Enterprise Consulting Platform

Platform consulting premium untuk tiga brand: **Solucent**, **Fin4Sight Academy**, dan **SoluSight**.
Dibangun dengan Next.js 15 (App Router) + TypeScript + TailwindCSS + Framer Motion, dengan struktur backend Supabase/PostgreSQL, Resend, dan WhatsApp Business API.

## Arsitektur (JavaScript + Python)

Platform memakai dua lapisan yang berbagi kontrak data assessment yang sama:

```
┌─────────────────────────────┐         ┌──────────────────────────────┐
│  FRONTEND — JavaScript/TS    │  HTTP   │  BACKEND — Python (FastAPI)   │
│  Next.js 15 · Tailwind ·     │ ───────▶│  scoring · PDF · email ·      │
│  Framer Motion               │  /api   │  WhatsApp · Supabase          │
└─────────────────────────────┘         └──────────────────────────────┘
        │                                          │
        └────────── Supabase (PostgreSQL · Auth · Storage) ──────────────┘
```

- **Frontend** ada di root (`src/`). Assessment menghitung skor seketika di klien untuk UX instan.
- **Backend Python** ada di `backend/` (FastAPI). Engine scoring-nya **identik** dengan `src/lib/assessment.ts` sehingga skor server = skor klien. Lihat `backend/README.md`.
- Saat submit, frontend mengirim ke `NEXT_PUBLIC_API_BASE` (backend Python) bila diisi, atau ke API route Next.js (`/api/assessment`) bila kosong. **Keduanya bisa dipakai** — pilih satu sesuai preferensi deployment.

Menjalankan backend Python:
```bash
cd backend && python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt && uvicorn app.main:app --reload --port 8000
# lalu di .env frontend: NEXT_PUBLIC_API_BASE=http://localhost:8000
```

## Menjalankan secara lokal

```bash
npm install
cp .env.example .env.local   # isi kredensial Anda
npm run dev                  # http://localhost:3000
```

> Tanpa env pun aplikasi tetap jalan: assessment menghitung skor di sisi klien, dan integrasi email/WhatsApp/DB akan di-skip dengan aman sampai env diisi.

## Design System (sesuai brief)

| Token | Nilai |
|---|---|
| Primary BG | `#F8F6F1` (`cream`) |
| Secondary BG | `#FFFFFF` (`surface`) |
| Primary Text | `#111111` (`ink`) |
| Secondary Text | `#4B4B4B` (`muted`) |
| Gold Primary / Premium / Hover | `#C9A86A` / `#B58A3C` / `#D6B57A` (`gold`, `gold-premium`, `gold-hover`) |
| Border | `#E8E4DA` (`line`) |
| Dark Section / Card | `#0F0F0F` / `#171717` (`dark`, `dark-card`) |

Utilitas: `.glass` (blur navigation rgba(255,255,255,.75) + blur 20px + border emas), `.glass-dark`, `.text-gold-gradient`, `.bg-gold-gradient`, `.bg-dark-radial`. Font: Fraunces (display) + Inter (sans).

## Struktur

```
src/
├─ app/
│  ├─ layout.tsx              # Navbar blur + Footer + fonts
│  ├─ page.tsx                # Landing premium (dark hero, counters, flow)
│  ├─ services/page.tsx       # Marketplace "menu" + bundling + harga
│  ├─ growth-now/page.tsx     # Assessment 6-step / 25 pertanyaan
│  ├─ insights/page.tsx       # Insight Hub (filter/featured)
│  ├─ resources/page.tsx      # Tax Tools + kalkulator BPJS fungsional
│  ├─ about/page.tsx          # Values + Team Directory
│  ├─ portal/page.tsx         # Client Portal dashboard (charts, modul, timeline)
│  ├─ login/page.tsx          # Simulasi login (siap diganti Google OAuth)
│  └─ api/assessment/route.ts # Scoring server + struktur PDF/Email/WA/DB
├─ components/{layout,ui,sections,forms}
├─ lib/
│  ├─ assessment.ts           # 25 pertanyaan + scoring engine 4 dimensi
│  ├─ services.ts             # Katalog layanan + bundle
│  ├─ supabase.ts             # Client + admin client
│  └─ types.ts
├─ middleware.ts              # Proteksi /portal
└─ ../supabase/schema.sql     # Skema PostgreSQL
```

## Assessment Engine

`scoreAssessment(answers)` menghasilkan 4 skor ternormalisasi 0–100:
**Financial Maturity, Tax Compliance, Audit Readiness, Growth Readiness** + Overall + tier (Foundation/Growth/Scale/Enterprise) + daftar **Recommended Services**. Bobot tiap opsi didefinisikan di `src/lib/assessment.ts` dan mudah disetel.

## Status (frontend dulu, sesuai permintaan)

**Selesai & berfungsi:** design system, blur navigation + mega menu, landing premium, services marketplace + bundling, assessment 25 pertanyaan + scoring + hasil, insights, resources + kalkulator, about/team, client portal dashboard, login simulasi, API scoring, schema DB, middleware.

**Tahap backend berikutnya (struktur sudah disiapkan, tinggal diaktifkan):**
- Supabase Auth (Google OAuth) + simpan assessment ke DB
- Generate PDF report → Supabase Storage
- Email via Resend (inbox Solucent + klien)
- Notifikasi WhatsApp Business (Meta API)
- CMS dinamis untuk services/insights/resources
- Analytics dashboard admin

Semua titik integrasi ditandai dengan komentar di `src/app/api/assessment/route.ts`.
