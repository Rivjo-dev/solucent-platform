# Catatan Revisi — Solucent Platform

Ringkasan perubahan pada iterasi ini.

## Frontend
- **Landing:** hero hitam diperkecil (rounded-b, ~78vh), tiga nama brand di atas dihapus, headline → "Menjadi Pelita bagi Pertumbuhan kalian" + sub-teks ekosistem premium, objek 3D matahari mengambang. Kartu Fin4Sight → "Pelatihan dan sertifikasi keuangan".
- **Logo:** logo Solucent (matahari emas) digambar ulang sebagai SVG (`components/ui/Logo.tsx`) + brand mark per-brand.
- **Glassmorphism diperbaiki:** `.glass` lebih tebal & terbaca, `.glass-strong` untuk modal/pop-up, `.glass-nav` untuk navbar. Tambah efek `.card-3d` (tilt 3D + shadow gradient) dan `.grad-shadow`.
- **Navbar:** mega-menu per brand yang **langsung memfilter** ke `/services?cat=<id>`, tombol **Search** (command palette glass), tombol **pilih bahasa ID/EN** (`lib/i18n.tsx`), link Pricing.
- **Services:** judul "Temukan Paket Booster Pertumbuhanmu" dengan gaya bahasa bertema tumbuh, filter brand + produk, kartu "Mulai dari" + rincian "Termasuk" + USP + Request Proposal. Katalog & harga baru sesuai brief (`lib/services.ts`).
- **Pricing (baru):** 4 paket Starter/Growth/Business/Corporate + matriks tier Foundation/Growth/Elevate/Horizon × 3 brand.
- **Free Resources:** 4 tab fungsional — **Tax (PPh21)**, **BPJS**, **Tax Rate Database**, **Kurs** — semua dalam format IDR (`lib/format.ts`).
- **Insights:** filter kategori + sort (Latest/Popular/Featured) + badge format (Article/Video/Podcast/Webinar/Download) + **pop-up modal glass** yang terbaca.

## Kuesioner (Growth Now)
- Klien **memilih brand dulu** (Solucent / SoluSight / Fin4Sight).
- **Solucent** → 25 pertanyaan finansial penuh + Growth Score.
- **SoluSight** → jasa apa, kebutuhan, service yang diambil.
- **Fin4Sight** → program apa, jumlah peserta (pribadi / 1–10 / 20–50 / 50–100 / >100).
- Definisi cabang di `lib/tracks.ts`.

## Client Portal (lengkap)
Layout sidebar + sub-halaman fungsional: **Dashboard**, **Documents**, **Invoices**, **Meetings** (booking slot), **Tickets** (buat & lacak), **Advisor Chat** (realtime-ready). Sign-out via `POST /auth/signout`.

## Admin Panel (`/admin`)
- **Analytics** — Performance Overview: KPI cards, Revenue Growth (actual vs projection), Service Demand donut, Client Engagement bar, **analytics pengunjung & klik email/WA/assessment**, Top Consultants.
- **Kuesioner** — semua respons ala Google Form, **terfilter** per brand + pencarian, panel detail jawaban.
- **Live Chat** — daftar percakapan klien + thread + balas.
- **Katalog & Harga** — ubah nama/harga/unit/unggulan tiap layanan & paket.
- **Design System** — ubah token warna brand dengan pratinjau langsung.

## Supabase (nyata) + Google OAuth
- `lib/supabase/client.ts`, `server.ts`, `middleware.ts` (via `@supabase/ssr`).
- Login Google: `signInWithOAuth({ provider: 'google' })` → `/auth/callback` (`exchangeCodeForSession`).
- Middleware melindungi `/portal`; fallback **mode demo** bila env belum diisi (app tetap jalan).
- Skema lengkap `supabase/schema.sql`: profiles (trigger auth), assessment/submissions, service_catalog, packages, team, insight, resource, project, leads, invoice, meeting, ticket, chat_messages, analytics_events, theme_tokens + **RLS** + panduan setup Google.

## Verifikasi
`next build` sukses untuk seluruh 25 route (type-check lolos). Catatan: build memerlukan akses Google Fonts; jalankan `npm run dev` / `npm run build` di lingkungan dengan internet.
