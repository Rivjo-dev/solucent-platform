# Solucent Group — Backend (Python / FastAPI)

Backend ini menangani logika berat di sisi server: **scoring engine**,
**PDF report**, **email (Resend)**, **WhatsApp Business**, serta integrasi
**Supabase (PostgreSQL + Auth + Storage)**.

Frontend Next.js (JavaScript/TypeScript) bisa memakai backend ini, atau
memakai API route Next.js bawaan — keduanya berbagi kontrak data yang sama.

## Menjalankan

```bash
cd backend
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env               # isi kredensial bila sudah ada
uvicorn app.main:app --reload --port 8000
```

Buka dokumentasi interaktif (Swagger UI): **http://localhost:8000/docs**

Agar frontend memakai backend ini, di `.env` frontend isi:
```
NEXT_PUBLIC_API_BASE=http://localhost:8000
```

## Endpoint

| Method | Path                        | Fungsi                                            |
|--------|-----------------------------|---------------------------------------------------|
| GET    | `/api/health`               | Status server + integrasi mana yang aktif         |
| GET    | `/api/assessment/questions` | 25 pertanyaan + 6 section (untuk render dinamis)   |
| POST   | `/api/assessment`           | Funnel penuh: skor → PDF → DB → email → WA → portal|
| POST   | `/api/assessment/pdf`       | Unduh PDF report saja                             |
| POST   | `/api/leads`                | Tangkap lead untuk CRM                            |

### Contoh POST `/api/assessment`
```json
{
  "company": "PT Maju Jaya",
  "email": "owner@maju.id",
  "phone": "081234567890",
  "answers": { "q2": "Manufaktur", "q3": "PT", "q20": ["Audit", "Virtual CFO"] }
}
```
Respons memuat `result` (4 skor + overall + tier + rekomendasi) dan
`delivery` (status tiap channel: `generated` / `sent` / `saved` / `skipped`).

## Status fitur

**Aktif tanpa kredensial apa pun (siap dipakai):**
- Scoring engine 25 pertanyaan (identik dengan `src/lib/assessment.ts`)
- Generate PDF report ber-branding gold/dark

**Struktur siap — tinggal aktifkan dengan mengisi `.env`:**
- Simpan ke Supabase (`users`, `client_assessment`)
- Upload PDF ke Supabase Storage
- Email via Resend (ke inbox Solucent + klien, PDF terlampir)
- Notifikasi WhatsApp via Meta Business API
- Pembuatan akun Client Portal otomatis (Supabase Auth invite)

Setiap channel yang belum dikonfigurasi otomatis `skipped` — tidak
menggagalkan request, sehingga pengembangan frontend bisa jalan duluan.

## Struktur

```
backend/
  app/
    main.py                     # FastAPI app + CORS + router
    core/config.py              # settings via .env (pydantic-settings)
    data/questions.py           # 25 pertanyaan + bobot 4 dimensi
    models/schemas.py           # skema request/response
    services/
      assessment_engine.py      # scoring (AKTIF)
      pdf_report.py             # PDF reportlab (AKTIF)
      email_service.py          # Resend (struktur)
      whatsapp_service.py       # Meta WhatsApp (struktur)
      supabase_client.py        # DB + Storage + Auth (struktur)
    api/routes/                 # assessment, leads, health
  requirements.txt
  .env.example
```
