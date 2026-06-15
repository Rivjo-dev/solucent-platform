"use client";
import { useEffect, useState } from "react";
import { UserPlus, Trash2, ShieldCheck, Loader2 } from "lucide-react";

type U = { username: string; builtin?: boolean; created_at?: string };

export default function AdminUsers() {
  const [users, setUsers] = useState<U[]>([]);
  const [supa, setSupa] = useState(true);
  const [username, setU] = useState("");
  const [password, setP] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const r = await fetch("/api/admin/users"); const d = await r.json();
    setUsers(d.users ?? []); setSupa(d.supabase ?? false); setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function add() {
    setMsg("");
    if (!username || !password) return;
    const r = await fetch("/api/admin/users", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username, password }) });
    const d = await r.json();
    if (d.ok) { setU(""); setP(""); load(); } else setMsg(d.error || "Gagal menambah user");
  }
  async function remove(u: string) {
    await fetch(`/api/admin/users?username=${encodeURIComponent(u)}`, { method: "DELETE" }); load();
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-display text-4xl">Admin Users</h1>
      <p className="mt-1 text-muted">Tambahkan siapa saja sebagai admin untuk mengubah artikel, tarif, rate, dan promo.</p>

      {!supa && (
        <div className="mt-5 rounded-xl border border-gold/40 bg-gold/8 p-4 text-sm text-ink">
          Supabase belum dikonfigurasi. Saat ini login memakai akun bawaan dari environment (<code>ADMIN_USER</code>/<code>ADMIN_PASS</code>).
          Set <code>SUPABASE_SERVICE_ROLE_KEY</code> untuk menambah banyak user.
        </div>
      )}

      <div className="mt-6 rounded-2xl border border-line bg-surface p-5">
        <h3 className="font-display text-lg">Tambah User Baru</h3>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <input value={username} onChange={(e) => setU(e.target.value)} placeholder="Username / ID" className="flex-1 rounded-xl border border-line px-4 py-2.5 text-sm outline-none focus:border-gold" />
          <input value={password} onChange={(e) => setP(e.target.value)} type="text" placeholder="Password" className="flex-1 rounded-xl border border-line px-4 py-2.5 text-sm outline-none focus:border-gold" />
          <button onClick={add} className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-gradient px-4 py-2.5 text-sm font-semibold text-dark"><UserPlus size={16} /> Tambah</button>
        </div>
        {msg && <p className="mt-2 text-sm text-red-600">{msg}</p>}
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-surface">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-12 text-muted"><Loader2 size={18} className="animate-spin" /> Memuat…</div>
        ) : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-line text-left text-xs uppercase tracking-wider text-muted"><th className="p-4">Username</th><th className="p-4">Keterangan</th><th className="p-4"></th></tr></thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.username} className="border-b border-line/60">
                  <td className="p-4 font-medium text-ink"><span className="inline-flex items-center gap-2"><ShieldCheck size={15} className="text-gold-premium" /> {u.username}</span></td>
                  <td className="p-4 text-muted">{u.builtin ? "Akun bawaan (env)" : u.created_at ? new Date(u.created_at).toLocaleDateString("id-ID") : "—"}</td>
                  <td className="p-4 text-right">{!u.builtin && <button onClick={() => remove(u.username)} className="grid h-9 w-9 place-items-center rounded-lg text-red-500 hover:bg-red-50"><Trash2 size={16} /></button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
