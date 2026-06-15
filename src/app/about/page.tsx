"use client";
import Art3D from "@/components/ui/Art3D";
import { useState } from "react";
import { MessageCircle, Mail, Linkedin, Phone, Instagram, Facebook, MapPin, Send, ChevronDown, HelpCircle, Check, Award } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const team = [
  { id: 1, name: "Ahmad Fikri, CPA", role: "Lead Auditor & Tax Specialist", div: "Solucent", wa: "6281234567890", email: "ahmad@solucent.id" },
  { id: 2, name: "Sarah Wijaya", role: "Virtual CFO", div: "Solucent", wa: "6281234567891", email: "sarah@solucent.id" },
  { id: 3, name: "Rangga Putra", role: "Head of Academy", div: "Fin4Sight Academy", wa: "6281234567893", email: "rangga@solucent.id" },
  { id: 4, name: "Kevin Pratama", role: "Creative Director", div: "SoluSight", wa: "6281234567892", email: "kevin@solucent.id" },
];
const filters = ["All", "Solucent", "Fin4Sight Academy", "SoluSight"];
const values = [
  { t: "Integritas", d: "Kepatuhan dan kejujuran dalam setiap angka." },
  { t: "Presisi", d: "Detail yang teliti untuk keputusan yang tepat." },
  { t: "Kemitraan", d: "Kami tumbuh ketika klien kami tumbuh." },
];

const CONTACTS = [
  { icon: Mail, label: "Email", value: "hello@solucent.id", href: "mailto:hello@solucent.id" },
  { icon: Mail, label: "Email Komersial", value: "commercial@solucent.id", href: "mailto:commercial@solucent.id" },
  { icon: Phone, label: "Telepon", value: "+62 812 3456 7890", href: "tel:+6281234567890" },
  { icon: Instagram, label: "Instagram", value: "@solucent.id", href: "https://instagram.com" },
  { icon: Facebook, label: "Facebook", value: "Solucent Group", href: "https://facebook.com" },
  { icon: Linkedin, label: "LinkedIn", value: "Solucent Group", href: "https://linkedin.com" },
  { icon: MessageCircle, label: "WhatsApp", value: "+62 812 3456 7890", href: "https://wa.me/6281234567890" },
];

const FAQS = [
  { q: "Apa saja layanan Solucent Group?", a: "Kami menyatukan tiga brand: Solucent (audit, pajak, akuntansi, Virtual CFO, advisory), Fin4Sight Academy (pelatihan & sertifikasi keuangan), dan SoluSight (branding, website, investor deck). Semuanya dalam satu ekosistem." },
  { q: "Apakah cocok untuk UMKM dan bisnis yang baru berdiri?", a: "Sangat cocok. Kami punya paket Starter untuk bisnis yang baru bertunas hingga paket Corporate untuk skala besar. Mulai dari pendirian PT, pembukuan, sampai kepatuhan pajak bulanan." },
  { q: "Berapa biaya layanannya?", a: "Harga transparan dengan model 'Mulai dari'. Mis. Tax Compliance Subscription mulai Rp1.500.000/bulan. Lihat halaman Layanan & Paket Harga, atau isi Growth Now agar kami rekomendasikan paket yang pas." },
  { q: "Bagaimana cara memulai kerja sama?", a: "Isi Growth Now Assessment untuk memetakan kebutuhan Anda, atau langsung hubungi kami. Tim kami akan menyiapkan proposal dan mendampingi Anda di setiap tahap." },
  { q: "Apakah data perusahaan saya aman?", a: "Ya. Kerahasiaan data klien adalah komitmen utama kami. Setiap dokumen dan komunikasi Anda kami tangani dengan standar kerahasiaan yang ketat." },
  { q: "Apakah ada konsultasi gratis?", a: "Ada. Growth Now Assessment dan konsultasi awal gratis. Anda mendapat skor kesehatan finansial dan rekomendasi layanan tanpa biaya." },
];

const CERTS = [
  { abbr: "CPA", name: "Certified Public Accountant", desc: "Sertifikasi profesi akuntan publik." },
  { abbr: "CA", name: "Chartered Accountant (IAI)", desc: "Akuntan bersertifikat Ikatan Akuntan Indonesia." },
  { abbr: "BKP", name: "Bersertifikat Konsultan Pajak", desc: "Kuasa hukum & konsultan pajak resmi." },
  { abbr: "Ak.", name: "Akuntan Beregister Negara", desc: "Terdaftar pada register negara." },
  { abbr: "IAPI", name: "Institut Akuntan Publik Indonesia", desc: "Anggota asosiasi akuntan publik." },
  { abbr: "IKPI", name: "Ikatan Konsultan Pajak Indonesia", desc: "Anggota asosiasi konsultan pajak." },
  { abbr: "ACCA", name: "Assoc. of Chartered Certified Accountants", desc: "Kualifikasi akuntansi global." },
  { abbr: "ISO 27001", name: "Tata Kelola Keamanan Informasi", desc: "Praktik perlindungan data klien." },
];

export default function AboutPage() {
  const [f, setF] = useState("All");
  const list = f === "All" ? team : team.filter((m) => m.div === f);
  const [open, setOpen] = useState<number | null>(0);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  async function submit() {
    if (!form.name || !form.email) return;
    try {
      const base = process.env.NEXT_PUBLIC_API_BASE || "";
      await fetch(`${base}/api/leads`, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, company: "", source: "about-form" }) });
    } catch { /* tetap tampilkan sukses */ }
    setSent(true);
  }

  return (
    <div className="min-h-screen bg-cream px-6 pb-28 pt-32">
      <div className="mx-auto max-w-7xl">
        {/* INTRO */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <Art3D variant="building" className="mx-auto mb-6 h-28 w-28" />
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-premium">About Us</p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl">Mitra strategis di balik pertumbuhan Anda</h1>
          <p className="mt-4 text-muted">Solucent Group menyatukan keahlian audit, pajak, keuangan, edukasi, dan branding dalam satu ekosistem terpercaya. Kami siap melayani Anda dengan konsultasi yang responsif.</p>
        </Reveal>

        {/* VALUES */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.08}>
              <div className="card-3d h-full rounded-3xl border border-line bg-surface p-8">
                <div className="font-display text-2xl text-gold-gradient">0{i + 1}</div>
                <h3 className="mt-2 font-display text-xl">{v.t}</h3>
                <p className="mt-2 text-sm text-muted">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* TEAM */}
        <h2 className="mt-20 text-center font-display text-3xl">Meet The Experts</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {filters.map((c) => (
            <button key={c} onClick={() => setF(c)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${f === c ? "bg-dark text-white" : "border border-line bg-surface text-muted hover:border-gold/40"}`}>{c}</button>
          ))}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {list.map((m) => (
            <div key={m.id} className="card-3d rounded-3xl border border-line bg-surface p-6 text-center">
              <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(m.name)}&background=C9A86A&color=fff&size=128`} alt="" className="mx-auto h-20 w-20 rounded-full" />
              <span className="mt-3 block text-xs font-semibold text-gold-premium">{m.div}</span>
              <h3 className="font-display text-lg">{m.name}</h3>
              <p className="text-sm text-muted">{m.role}</p>
              <div className="mt-4 flex justify-center gap-2 border-t border-line pt-4">
                <a href={`https://wa.me/${m.wa}`} target="_blank" className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/10 text-gold-premium hover:bg-gold hover:text-white"><MessageCircle size={16} /></a>
                <a href={`mailto:${m.email}`} className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/10 text-gold-premium hover:bg-gold hover:text-white"><Mail size={16} /></a>
                <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/10 text-gold-premium hover:bg-gold hover:text-white"><Linkedin size={16} /></a>
              </div>
            </div>
          ))}
        </div>

        {/* SERTIFIKASI TIM */}
        <h2 className="mt-24 text-center font-display text-3xl md:text-4xl">Sertifikasi & Keanggotaan</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-muted">Tim kami didukung kualifikasi profesional dan keanggotaan asosiasi resmi—jaminan kompetensi & integritas.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CERTS.map((c) => (
            <div key={c.abbr} className="card-3d rounded-2xl border border-line bg-surface p-5 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/10 text-gold-premium"><Award size={22} /></span>
              <p className="mt-3 font-display text-xl text-gold-gradient">{c.abbr}</p>
              <p className="mt-1 text-sm font-medium text-ink">{c.name}</p>
              <p className="mt-1 text-xs text-muted">{c.desc}</p>
            </div>
          ))}
        </div>

        {/* CONTACT CARDS */}
        <h2 className="mt-24 font-display text-3xl md:text-4xl">Hubungi Kami</h2>
        <p className="mt-2 text-muted">Pilih kanal yang paling nyaman untuk Anda—kami fast response.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACTS.map((c) => (
            <a key={c.label} href={c.href} target="_blank"
              className="card-3d grad-shadow group rounded-3xl border border-line bg-surface p-6 transition">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/10 text-gold-premium transition group-hover:bg-gold-gradient group-hover:text-dark"><c.icon size={20} /></span>
              <p className="mt-4 text-sm font-medium text-ink">{c.label}</p>
              <p className="mt-0.5 truncate text-sm text-muted">{c.value}</p>
            </a>
          ))}
        </div>

        {/* ADDRESS + MAP */}
        <h2 className="mt-20 font-display text-3xl md:text-4xl">Alamat Kami</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="flex flex-col justify-center rounded-3xl border border-line bg-surface p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/10 text-gold-premium"><MapPin size={20} /></span>
            <p className="mt-4 font-display text-xl">Kantor Operasional</p>
            <p className="mt-2 leading-relaxed text-muted">
              Gedung Solucent, Jl. Jenderal Sudirman Kav. 52-53, RT.5/RW.3, Senayan,
              Kec. Kebayoran Baru, Kota Jakarta Selatan, DKI Jakarta 12190
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-line">
            <iframe
              title="Peta Solucent"
              className="h-72 w-full lg:h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Sudirman%20Jakarta&output=embed"
            />
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="mt-20 rounded-3xl border border-line bg-surface p-8 md:p-10">
          <h2 className="font-display text-3xl">Tulis Pertanyaan Kamu Disini!</h2>
          {sent ? (
            <div className="mt-8 flex flex-col items-center py-10 text-center">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-gold-gradient text-dark"><Check size={26} /></span>
              <p className="mt-4 font-medium text-ink">Pesan terkirim!</p>
              <p className="mt-1 text-sm text-muted">Terima kasih, {form.name}. Tim kami akan segera menghubungi Anda.</p>
            </div>
          ) : (
            <div className="mt-6 space-y-3">
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nama"
                className="w-full rounded-2xl border border-line bg-cream/50 px-5 py-3.5 outline-none focus:border-gold" />
              <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} type="email" placeholder="Email"
                className="w-full rounded-2xl border border-line bg-cream/50 px-5 py-3.5 outline-none focus:border-gold" />
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Telepon"
                className="w-full rounded-2xl border border-line bg-cream/50 px-5 py-3.5 outline-none focus:border-gold" />
              <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Pesan" rows={5}
                className="w-full rounded-2xl border border-line bg-cream/50 px-5 py-3.5 outline-none focus:border-gold" />
              <button onClick={submit}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gold-gradient py-3.5 font-semibold text-dark transition hover:brightness-105">
                Kirim <Send size={16} />
              </button>
            </div>
          )}
        </div>

        {/* FAQ */}
        <h2 className="mt-20 font-display text-3xl md:text-4xl">Pertanyaan yang Sering Diajukan</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="h-fit rounded-2xl border border-line bg-surface">
                <button onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center gap-3 p-5 text-left">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold/10 text-gold-premium"><HelpCircle size={15} /></span>
                  <span className="flex-1 font-medium text-ink">{item.q}</span>
                  <ChevronDown size={18} className={`shrink-0 text-muted transition ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && <p className="px-5 pb-5 pl-[3.75rem] text-sm leading-relaxed text-muted">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
