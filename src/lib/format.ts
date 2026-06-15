/** Format angka ke Rupiah, mis. 1500000 -> "Rp 1.500.000". */
export function idr(n: number, withDecimals = false): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: withDecimals ? 2 : 0,
    maximumFractionDigits: withDecimals ? 2 : 0,
  }).format(isFinite(n) ? n : 0);
}

/** Parse string input ber-format ("1.500.000" / "1500000") ke number. */
export function parseIDR(s: string): number {
  const cleaned = (s || "").replace(/[^\d]/g, "");
  return cleaned ? parseInt(cleaned, 10) : 0;
}
