"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ClipboardList, MessagesSquare, Tags, Coins, Palette, Newspaper, Users, LogOut, Bell, Settings } from "lucide-react";

const NAV = [
  { href: "/admin", label: "Analytics", icon: LayoutDashboard },
  { href: "/admin/submissions", label: "Kuesioner", icon: ClipboardList },
  { href: "/admin/chat", label: "Live Chat", icon: MessagesSquare },
  { href: "/admin/catalog", label: "Katalog & Harga", icon: Tags },
  { href: "/admin/kurs", label: "Kurs", icon: Coins },
  { href: "/admin/articles", label: "Artikel", icon: Newspaper },
  { href: "/admin/design", label: "Design System", icon: Palette },
  { href: "/admin/users", label: "Admin Users", icon: Users },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path === "/admin/login") return <>{children}</>;
  async function logout() { await fetch("/api/admin/logout", { method: "POST" }); window.location.href = "/admin/login"; }
  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      <div className="flex">
        {/* Sidebar gelap ala referensi */}
        <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col bg-dark p-5 text-white lg:flex">
          <div className="px-2">
            <p className="font-display text-2xl leading-none">Solucent</p>
            <p className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-gold">Strategic Admin</p>
          </div>
          <nav className="mt-10 flex-1 space-y-1">
            {NAV.map((n) => {
              const active = path === n.href;
              return (
                <Link key={n.href} href={n.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${active ? "border-l-2 border-gold bg-white/5 font-semibold text-gold" : "text-white/55 hover:bg-white/5 hover:text-white"}`}>
                  <n.icon size={18} /> {n.label}
                </Link>
              );
            })}
          </nav>
          <div className="space-y-1">
            <Link href="/" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/55 transition hover:bg-white/5 hover:text-white"><LayoutDashboard size={18} /> Lihat Situs</Link>
            <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/55 transition hover:bg-white/5 hover:text-white"><LogOut size={18} /> Keluar</button>
          </div>
        </aside>

        <div className="flex-1">
          {/* Topbar */}
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-surface/80 px-6 py-3 backdrop-blur">
            <div className="flex gap-2 overflow-x-auto hide-scrollbar lg:hidden">
              {NAV.map((n) => {
                const active = path === n.href;
                return <Link key={n.href} href={n.href} className={`shrink-0 rounded-full px-3 py-1.5 text-xs ${active ? "bg-dark text-white" : "border border-line text-muted"}`}>{n.label}</Link>;
              })}
            </div>
            <div className="hidden text-sm text-muted lg:block">Panel Administrator</div>
            <div className="flex items-center gap-3">
              <button className="relative grid h-9 w-9 place-items-center rounded-full hover:bg-line/60"><Bell size={17} /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-gold" /></button>
              <button className="grid h-9 w-9 place-items-center rounded-full hover:bg-line/60"><Settings size={17} /></button>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gold-gradient font-display text-sm text-dark">MA</span>
            </div>
          </header>
          <main className="p-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
