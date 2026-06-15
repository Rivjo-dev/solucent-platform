"use client";
import { useState } from "react";
import { Save, Check, RotateCcw } from "lucide-react";

const DEFAULTS = {
  cream: "#F8F6F1", surface: "#FFFFFF", ink: "#111111", muted: "#4B4B4B", line: "#E8E4DA",
  gold: "#C9A86A", goldPremium: "#B58A3C", goldHover: "#D6B57A", dark: "#0F0F0F", darkCard: "#171717",
};
const LABELS: Record<keyof typeof DEFAULTS, string> = {
  cream: "Primary BG", surface: "Secondary BG", ink: "Primary Text", muted: "Secondary Text", line: "Border",
  gold: "Gold Primary", goldPremium: "Gold Premium", goldHover: "Gold Hover", dark: "Dark Section", darkCard: "Dark Card",
};

export default function AdminDesign() {
  const [tokens, setTokens] = useState(DEFAULTS);
  const [saved, setSaved] = useState(false);
  const set = (k: keyof typeof DEFAULTS, v: string) => setTokens((t) => ({ ...t, [k]: v }));

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex items-center justify-between">
        <div><h1 className="font-display text-4xl">Design System</h1><p className="mt-1 text-muted">Ubah token warna brand. Pratinjau langsung di samping.</p></div>
        <div className="flex gap-2">
          <button onClick={() => setTokens(DEFAULTS)} className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium hover:bg-line/40"><RotateCcw size={16} /> Reset</button>
          <button onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2200); }} className="inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-4 py-2.5 text-sm font-semibold text-dark">{saved ? <><Check size={16} /> Tersimpan</> : <><Save size={16} /> Simpan</>}</button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* editor */}
        <div className="grid gap-3 sm:grid-cols-2">
          {(Object.keys(tokens) as (keyof typeof DEFAULTS)[]).map((k) => (
            <div key={k} className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3">
              <input type="color" value={tokens[k]} onChange={(e) => set(k, e.target.value)} className="h-10 w-10 cursor-pointer rounded-lg border border-line" />
              <div className="flex-1">
                <p className="text-xs text-muted">{LABELS[k]}</p>
                <input value={tokens[k]} onChange={(e) => set(k, e.target.value)} className="w-full bg-transparent font-mono text-sm uppercase outline-none" />
              </div>
            </div>
          ))}
        </div>

        {/* preview */}
        <div className="rounded-2xl border border-line p-5" style={{ background: tokens.cream }}>
          <p className="text-xs uppercase tracking-wider" style={{ color: tokens.muted }}>Pratinjau</p>
          <div className="mt-3 rounded-2xl p-5" style={{ background: tokens.surface, border: `1px solid ${tokens.line}` }}>
            <h3 className="font-display text-2xl" style={{ color: tokens.ink }}>Solucent</h3>
            <p className="mt-1 text-sm" style={{ color: tokens.muted }}>Kejelasan finansial untuk bisnis bertumbuh.</p>
            <button className="mt-4 rounded-xl px-4 py-2 text-sm font-semibold" style={{ background: `linear-gradient(135deg, ${tokens.goldHover}, ${tokens.gold} 45%, ${tokens.goldPremium})`, color: tokens.dark }}>Growth Now</button>
          </div>
          <div className="mt-3 rounded-2xl p-5" style={{ background: tokens.dark }}>
            <h3 className="font-display text-xl" style={{ color: tokens.goldHover }}>Dark Section</h3>
            <div className="mt-2 rounded-xl p-3 text-sm" style={{ background: tokens.darkCard, color: "#fff" }}>Dark card</div>
          </div>
        </div>
      </div>
      <p className="mt-4 text-xs text-muted">Saat dihubungkan ke Supabase (tabel <code>theme_tokens</code>), token ini dipublikasikan sebagai CSS variables di seluruh situs.</p>
    </div>
  );
}
