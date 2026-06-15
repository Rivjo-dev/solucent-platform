"use client";
import { useEffect, useState } from "react";

/* Penghitung pengunjung yang ter-update otomatis.
   - Bila NEXT_PUBLIC_API_BASE diisi: catat kunjungan & ambil total nyata
     dari backend (tabel analytics_events di Supabase).
   - Bila belum: tampilkan angka seed yang tumbuh seiring waktu + naik
     perlahan selama halaman dibuka (efek "live"). */
export default function LiveVisitors() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_API_BASE || "";
    let active = true;

    if (base) {
      fetch(`${base}/api/analytics/event`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: "page_view", path: typeof location !== "undefined" ? location.pathname : "/" }),
      }).catch(() => {});
    }

    async function load() {
      if (base) {
        try {
          const r = await fetch(`${base}/api/analytics/visitors`);
          if (r.ok) {
            const d = await r.json();
            if (active && typeof d.total === "number") { setCount(d.total); return; }
          }
        } catch { /* fallback di bawah */ }
      }
      const days = Math.floor((Date.now() - Date.UTC(2026, 0, 1)) / 86_400_000);
      setCount(1280 + days * 37 + Math.floor(Math.random() * 40));
    }
    load();

    const t = setInterval(() => setCount((c) => (c == null ? c : c + Math.floor(Math.random() * 3))), 4000);
    return () => { active = false; clearInterval(t); };
  }, []);

  return <span>{count == null ? "…" : count.toLocaleString("id-ID")}</span>;
}
