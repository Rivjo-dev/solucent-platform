import { parseIDR, idr } from "./format";

/* Diskon (%) per id layanan/paket. Diatur dari Dashboard Admin (sesi)
   atau, untuk permanen, tabel Supabase `promos` (id, discount_pct).
   Default di bawah = contoh promo aktif. */
export const PROMOS: Record<string, number> = {
  vfo: 20,       // Virtual Finance Office™
  growth: 15,    // Paket Growth
  legal: 10,     // Paket Legal (pendirian)
};

export interface PromoView { pct: number; original: string; final: string }

/** Hitung harga setelah diskon. Mengembalikan null bila tidak ada promo
    atau harga non-numerik (mis. "Custom"). */
export function applyPromo(priceStr: string, pct?: number): PromoView | null {
  if (!pct || pct <= 0) return null;
  const n = parseIDR(priceStr);
  if (!n) return null;
  const final = Math.round((n * (100 - pct)) / 100);
  return { pct, original: idr(n), final: idr(final) };
}
