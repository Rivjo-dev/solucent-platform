-- ============================================================
-- SOLUCENT GROUP — SUPABASE / POSTGRESQL SCHEMA
-- Jalankan di Supabase SQL Editor (urut dari atas ke bawah).
-- Mencakup: auth-linked profiles, assessment/submissions, katalog,
-- paket, tim, insight, resource, project, leads, invoice, meeting,
-- ticket, chat, analytics events, dan theme tokens + RLS.
-- ============================================================

create extension if not exists "pgcrypto";

-- ---------- PROFILES (terhubung ke auth.users / Google OAuth) ----------
-- Supabase Auth menyimpan user di skema auth. Tabel profil publik ini
-- dikaitkan via id = auth.uid().
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  email text unique,
  phone text,
  role text not null default 'client',   -- 'client' | 'admin' | 'advisor'
  created_at timestamptz default now()
);

-- Buat profil otomatis saat user baru mendaftar (mis. via Google).
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, name, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.email), new.email)
  on conflict (id) do nothing;
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- USERS (lead non-auth dari assessment publik) ----------
create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text unique not null,
  phone text,
  created_at timestamptz default now()
);

-- ---------- CLIENT ASSESSMENT / SUBMISSIONS ----------
create table if not exists client_assessment (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  track text not null default 'solucent',  -- solucent | solusight | academy
  section1 jsonb,                           -- seluruh jawaban
  score jsonb,                              -- {financial_maturity, tax_compliance, ...}
  result jsonb,                             -- {tier, summary, recommended_services}
  created_at timestamptz default now()
);

-- ---------- SERVICE CATALOG (editable via admin) ----------
create table if not exists service_catalog (
  id text primary key,
  brand text not null,
  category text not null,
  service_name text not null,
  description text,
  usp text,
  price text,
  unit text,
  includes jsonb,
  featured boolean default false,
  updated_at timestamptz default now()
);

-- ---------- PACKAGES (4 paket utama, editable) ----------
create table if not exists packages (
  id text primary key,
  name text not null,
  price text,
  unit text,
  blurb text,
  features jsonb,
  featured boolean default false
);

-- ---------- TEAM ----------
create table if not exists team (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  position text,
  expertise text,
  photo_url text
);

-- ---------- INSIGHT (knowledge hub) ----------
create table if not exists insight (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  category text,
  format text default 'Article',   -- Article|Video|Podcast|Webinar|Download
  content text,
  popular int default 0,
  featured boolean default false,
  published_at timestamptz default now()
);

-- ---------- RESOURCE ----------
create table if not exists resource (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text,
  file_url text
);

-- ---------- PROJECT ----------
create table if not exists project (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references profiles(id) on delete cascade,
  name text,
  status text default 'onboarding',
  deliverables jsonb,
  created_at timestamptz default now()
);

-- ---------- LEADS (CRM funnel) ----------
create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  name text, email text, phone text, company text, message text,
  source text default 'website',
  status text default 'new',
  created_at timestamptz default now()
);

-- ---------- INVOICE ----------
create table if not exists invoice (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references profiles(id) on delete cascade,
  number text unique,
  description text,
  amount bigint,
  status text default 'pending',  -- paid|pending|overdue
  due_date date,
  created_at timestamptz default now()
);

-- ---------- MEETING ----------
create table if not exists meeting (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references profiles(id) on delete cascade,
  title text, advisor text, mode text,
  scheduled_at timestamptz,
  status text default 'requested'
);

-- ---------- TICKET ----------
create table if not exists ticket (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references profiles(id) on delete cascade,
  subject text, category text,
  status text default 'open',     -- open|in_progress|resolved
  created_at timestamptz default now()
);

-- ---------- CHAT (client <-> advisor, realtime) ----------
create table if not exists chat_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null,
  sender_id uuid references profiles(id) on delete set null,
  sender_role text,               -- client|admin|advisor
  body text,
  created_at timestamptz default now()
);

-- ---------- ANALYTICS EVENTS (pengunjung, klik email/CTA, dsb) ----------
create table if not exists analytics_events (
  id bigint generated always as identity primary key,
  event text not null,            -- page_view|email_click|wa_click|assessment_complete
  path text,
  meta jsonb,
  session_id text,
  created_at timestamptz default now()
);

-- ---------- THEME TOKENS (design system editable) ----------
create table if not exists theme_tokens (
  key text primary key,
  value text not null,
  updated_at timestamptz default now()
);

-- ---------- KURS (Kurs Pajak / BI per tanggal, editable admin) ----------
create table if not exists kurs (
  id bigint generated always as identity primary key,
  type text not null,            -- 'pajak' | 'bi'
  date date not null,
  currency text not null,        -- USD, SGD, EUR, ...
  rate numeric not null,         -- Rp per 1 unit
  unique (type, date, currency)
);

-- ---------- ADMIN USERS (login dashboard; tambah siapa saja) ----------
create table if not exists admin_users (
  id uuid primary key default gen_random_uuid(),
  username text unique not null,
  password_hash text not null,   -- format: salt:pbkdf2(sha256)
  created_at timestamptz default now()
);

-- ---------- PROMOS (diskon per layanan/paket, editable admin) ----------
create table if not exists promos (
  id text primary key,           -- id layanan/paket
  discount_pct int not null default 0,
  active boolean default true,
  updated_at timestamptz default now()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
alter table profiles          enable row level security;
alter table client_assessment enable row level security;
alter table project           enable row level security;
alter table invoice           enable row level security;
alter table meeting           enable row level security;
alter table ticket            enable row level security;
alter table chat_messages     enable row level security;

-- Helper: cek admin
create or replace function public.is_admin()
returns boolean language sql stable as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'admin');
$$;

-- Profil: user lihat/ubah miliknya; admin lihat semua.
create policy "own profile" on profiles for select using (auth.uid() = id or public.is_admin());
create policy "update own profile" on profiles for update using (auth.uid() = id);

-- Data klien: pemilik atau admin.
create policy "client owns project"  on project  for select using (client_id = auth.uid() or public.is_admin());
create policy "client owns invoice"  on invoice  for select using (client_id = auth.uid() or public.is_admin());
create policy "client owns meeting"  on meeting  for all    using (client_id = auth.uid() or public.is_admin());
create policy "client owns ticket"   on ticket   for all    using (client_id = auth.uid() or public.is_admin());

-- Chat: peserta percakapan (sederhana: pemilik pesan atau admin).
create policy "chat read"  on chat_messages for select using (sender_id = auth.uid() or public.is_admin());
create policy "chat write" on chat_messages for insert with check (sender_id = auth.uid() or public.is_admin());

-- Katalog, paket, insight, resource, theme: publik boleh baca; tulis hanya admin (lewat service role yang bypass RLS).
alter table service_catalog enable row level security;
alter table packages        enable row level security;
alter table insight         enable row level security;
alter table resource        enable row level security;
alter table theme_tokens    enable row level security;
create policy "public read catalog" on service_catalog for select using (true);
create policy "public read packages" on packages for select using (true);
create policy "public read insight" on insight for select using (true);
create policy "public read resource" on resource for select using (true);
create policy "public read theme" on theme_tokens for select using (true);
alter table kurs enable row level security;
create policy "public read kurs" on kurs for select using (true);
alter table promos enable row level security;
create policy "public read promos" on promos for select using (true);
-- admin_users: TANPA policy publik (hanya service-role/back-end yang boleh akses).
alter table admin_users enable row level security;

-- ============================================================
-- GOOGLE OAUTH (Supabase Auth)
-- 1. Supabase Dashboard → Authentication → Providers → Google → Enable.
-- 2. Buat OAuth Client di Google Cloud Console (tipe Web).
--    Authorized redirect URI:
--      https://<PROJECT-REF>.supabase.co/auth/v1/callback
-- 3. Tempel Client ID & Secret ke Supabase.
-- 4. Di app: Site URL = domain Anda; tambahkan
--      <domain>/auth/callback  ke Redirect URLs.
-- Frontend memanggil supabase.auth.signInWithOAuth({ provider: 'google',
--   options: { redirectTo: `${origin}/auth/callback` } }).
-- ============================================================
