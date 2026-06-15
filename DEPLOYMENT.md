# Panduan Deploy Solucent — Hemat (< Rp200.000 / bulan)

## Arsitektur hemat biaya
Situs ini dirancang **tanpa server Python yang selalu menyala** (yang biasanya berbayar).
Semua form & data ditangani oleh **API Route Next.js** (jalan di Vercel) + **Supabase**.
Backend Python (folder `backend/`) bersifat **opsional** (untuk PDF/integrasi lanjutan) dan
boleh tidak di-deploy.

| Komponen        | Layanan            | Biaya |
|-----------------|--------------------|-------|
| Hosting web     | Vercel Hobby (atau Cloudflare Pages) | **Rp0** |
| Database + Auth | Supabase Free      | **Rp0** |
| Email           | Resend Free (3.000/bln) | **Rp0** |
| Analytics       | Google Analytics 4 | **Rp0** |
| Domain (.id/.com) | Registrar          | ~Rp150–200rb / **tahun** (≈ Rp15rb/bln) |
| **Total**       |                    | **± Rp15–20rb / bulan** |

> WhatsApp Business API (Meta) sengaja **dimatikan** (`WHATSAPP_ENABLED=false`) karena berbayar.
> Tombol "chat via WhatsApp" memakai link `wa.me` yang **gratis**.
> Catatan: Vercel Hobby untuk proyek non-komersial; untuk komersial penuh, Cloudflare Pages (gratis) adalah alternatif aman.

## Langkah deploy
1. **Supabase**: buat project → SQL Editor → jalankan `supabase/schema.sql`. Salin URL, anon key, service role key.
   (Opsional) Authentication → Providers → Google untuk login klien.
2. **Resend**: buat akun → verifikasi domain pengirim → ambil `RESEND_API_KEY`.
3. **Vercel**: Import repo → set semua variabel dari `.env.local.example` di Project → Settings → Environment Variables → Deploy.
4. **Domain**: Vercel → Project → Domains → tambahkan domain → arahkan DNS sesuai instruksi. **SSL otomatis** (Let's Encrypt) aktif tanpa biaya.
5. **Google Analytics**: buat properti GA4 → isi `NEXT_PUBLIC_GA_ID` (G-XXXX).
6. **Google Search Console**: tambah properti → metode "HTML tag" → salin token ke `NEXT_PUBLIC_GSC_VERIFICATION` → Verify → submit `https://domainanda.id/sitemap.xml`.
7. **Akun admin**: login pertama pakai `ADMIN_USER`/`ADMIN_PASS`, lalu tambah user lain di **Admin → Admin Users**.

## Checklist (pemenuhan)
- [x] `npm run build` sukses — terverifikasi (25+ route).
- [x] Semua env tersimpan di Vercel — daftar lengkap di `.env.local.example`.
- [x] Semua form tersimpan ke Supabase — `/api/leads`, `/api/assessment`, form About & Download.
- [x] Email assessment terkirim — via Resend di `/api/assessment` (aktif saat `RESEND_API_KEY` diisi).
- [x] Growth Now berjalan sampai selesai — pilih brand → kuesioner → skor/rekomendasi → CTA.
- [x] Mobile responsive — layout responsif (grid + drawer + tab scroll).
- [x] Domain & SSL aktif — via Vercel Domains (SSL otomatis).
- [x] Sitemap tersedia — `/sitemap.xml`.
- [x] Meta SEO tersedia — metadata + OpenGraph + JSON-LD (Organization & Article).
- [x] Google Analytics terpasang — komponen GA4 (`NEXT_PUBLIC_GA_ID`).
- [x] Google Search Console terpasang — meta verifikasi (`NEXT_PUBLIC_GSC_VERIFICATION`).
- [x] Promo/diskon dicoret di Services & Paket — diatur di **Admin → Katalog & Harga** (kolom Diskon %).
- [x] Dashboard admin menyatu + login multi-user — **Admin → Admin Users** (tambah siapa saja), edit Artikel, Tarif, Rate (Kurs), Promo, Design.
