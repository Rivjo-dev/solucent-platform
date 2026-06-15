"use client";
import { useState } from "react";
import { Send, Search, Circle } from "lucide-react";

type Msg = { from: "client" | "admin"; text: string; time: string };
type Conv = { id: string; name: string; email: string; last: string; unread: number; online: boolean; msgs: Msg[] };

const CONVS: Conv[] = [
  { id: "c1", name: "PT Maju Jaya", email: "owner@maju.id", last: "Baik, saya tunggu proposalnya ya", unread: 2, online: true,
    msgs: [{ from: "client", text: "Halo, saya mau tanya soal Tax Planning.", time: "09:12" }, { from: "admin", text: "Halo Pak, dengan senang hati. Boleh info omzet tahunannya?", time: "09:14" }, { from: "client", text: "Sekitar 30 miliar. Baik, saya tunggu proposalnya ya", time: "09:20" }] },
  { id: "c2", name: "Kopi Senja", email: "hello@kopisenja.id", last: "Mau lihat contoh branding dong", unread: 0, online: true,
    msgs: [{ from: "client", text: "Mau lihat contoh branding dong", time: "Kemarin" }] },
  { id: "c3", name: "CV Berkah", email: "admin@berkah.co", last: "Terima kasih infonya!", unread: 0, online: false,
    msgs: [{ from: "client", text: "SPT tahunan saya kapan deadline-nya?", time: "2 hari lalu" }, { from: "admin", text: "31 April untuk badan. Kami bantu siapkan ya.", time: "2 hari lalu" }, { from: "client", text: "Terima kasih infonya!", time: "2 hari lalu" }] },
];

export default function AdminChat() {
  const [active, setActive] = useState<Conv>(CONVS[0]);
  const [convs, setConvs] = useState(CONVS);
  const [text, setText] = useState("");

  function send() {
    if (!text.trim()) return;
    const now = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    const updated = { ...active, msgs: [...active.msgs, { from: "admin" as const, text, time: now }], last: text };
    setActive(updated);
    setConvs((cs) => cs.map((c) => (c.id === active.id ? updated : c)));
    setText("");
  }

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="font-display text-4xl">Live Chat Klien</h1>
      <p className="mt-1 text-muted">Pantau & balas percakapan klien secara langsung.</p>

      <div className="mt-6 grid h-[68vh] grid-cols-1 overflow-hidden rounded-2xl border border-line bg-surface md:grid-cols-[300px_1fr]">
        {/* list */}
        <div className="border-r border-line">
          <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
            <Search size={15} className="text-muted" /><input placeholder="Cari klien…" className="w-full bg-transparent py-1 text-sm outline-none" />
          </div>
          <div className="divide-y divide-line/60 overflow-y-auto">
            {convs.map((c) => (
              <button key={c.id} onClick={() => setActive(c)} className={`flex w-full items-center gap-3 px-3 py-3 text-left transition ${active.id === c.id ? "bg-gold/8" : "hover:bg-line/30"}`}>
                <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold-gradient text-sm font-display text-dark">
                  {c.name.slice(0, 2).toUpperCase()}
                  {c.online && <Circle size={9} className="absolute -bottom-0 -right-0 fill-emerald-500 text-emerald-500" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between"><span className="truncate text-sm font-medium text-ink">{c.name}</span>{c.unread > 0 && <span className="ml-2 grid h-5 w-5 place-items-center rounded-full bg-gold-gradient text-[0.65rem] font-bold text-dark">{c.unread}</span>}</span>
                  <span className="block truncate text-xs text-muted">{c.last}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* thread */}
        <div className="flex flex-col">
          <div className="flex items-center gap-3 border-b border-line px-4 py-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gold-gradient text-sm font-display text-dark">{active.name.slice(0, 2).toUpperCase()}</span>
            <div><p className="text-sm font-medium text-ink">{active.name}</p><p className="text-xs text-muted">{active.email}</p></div>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {active.msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === "admin" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[70%] rounded-2xl px-4 py-2.5 text-sm ${m.from === "admin" ? "bg-gold-gradient text-dark" : "bg-cream text-ink"}`}>
                  {m.text}<span className={`mt-1 block text-[0.65rem] ${m.from === "admin" ? "text-dark/60" : "text-muted"}`}>{m.time}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 border-t border-line p-3">
            <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Balas pesan…" className="flex-1 rounded-xl border border-line bg-cream/50 px-4 py-3 text-sm outline-none focus:border-gold" />
            <button onClick={send} className="grid h-11 w-11 place-items-center rounded-xl bg-gold-gradient text-dark"><Send size={18} /></button>
          </div>
        </div>
      </div>
      <p className="mt-3 text-xs text-muted">Pesan tersinkron real-time saat Supabase Realtime dikonfigurasi (tabel <code>chat_messages</code>).</p>
    </div>
  );
}
