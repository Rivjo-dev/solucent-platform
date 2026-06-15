"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Loader2 } from "lucide-react";
import { SunMark } from "@/components/ui/Logo";

export default function AdminLogin() {
  const router = useRouter();
  const [username, setU] = useState("");
  const [password, setP] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit() {
    setBusy(true); setErr("");
    try {
      const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username, password }) });
      const d = await r.json();
      if (d.ok) router.push("/admin");
      else setErr(d.error || "Gagal masuk");
    } catch { setErr("Terjadi kesalahan jaringan"); }
    setBusy(false);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-dark px-4">
      <div className="w-full max-w-sm rounded-3xl bg-dark-card p-8 text-white ring-1 ring-white/10">
        <div className="flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-white/5 ring-1 ring-gold/40"><SunMark className="h-6 w-6" /></span>
          <div><p className="font-display text-lg leading-none">Solucent</p><p className="text-[0.6rem] uppercase tracking-[0.3em] text-gold">Admin Panel</p></div>
        </div>
        <h1 className="mt-7 font-display text-2xl">Masuk Dashboard</h1>
        <p className="mt-1 text-sm text-white/50">Kelola artikel, tarif, rate, dan promo.</p>
        <div className="mt-6 space-y-3">
          <input value={username} onChange={(e) => setU(e.target.value)} placeholder="Username"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-white/40 focus:border-gold" />
          <input value={password} onChange={(e) => setP(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submit()} type="password" placeholder="Password"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-white/40 focus:border-gold" />
          {err && <p className="text-sm text-red-400">{err}</p>}
          <button onClick={submit} disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold-gradient py-3 text-sm font-semibold text-dark disabled:opacity-60">
            {busy ? <Loader2 size={16} className="animate-spin" /> : <Lock size={16} />} Masuk
          </button>
        </div>
        <p className="mt-5 text-center text-xs text-white/35">Default demo: admin / solucent123 · ganti di Admin Users</p>
      </div>
    </div>
  );
}
