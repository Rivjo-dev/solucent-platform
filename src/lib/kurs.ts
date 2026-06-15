/* ============================================================
   DATABASE KURS — dua jenis:
     - "pajak" : Kurs Pajak (KMK Menteri Keuangan, mingguan)
     - "bi"    : Kurs Rata-rata Bank Indonesia (JISDOR/tengah)
   Tiap entri punya TANGGAL berlaku & kurs per mata uang (Rp per 1 unit).
   Dikelola admin di /admin/kurs; klien memilih jenis + tanggal di
   Free Resources → Kurs Calculator.
   ============================================================ */

export type KursType = "pajak" | "bi";
export const CURRENCIES = ["USD", "SGD", "EUR", "AUD", "JPY", "MYR", "CNY", "HKD"] as const;
export type Currency = (typeof CURRENCIES)[number];

export interface KursEntry {
  type: KursType;
  date: string;          // ISO yyyy-mm-dd
  rates: Record<Currency, number>;
}

export const KURS_TYPE_LABEL: Record<KursType, string> = {
  pajak: "Kurs Pajak (KMK)",
  bi: "Kurs Rata-rata BI",
};

/* Seed awal (contoh). Admin dapat menamb/mengubah tanggal & nilai. */
export const KURS_DB: KursEntry[] = [
  { type: "pajak", date: "2026-06-11", rates: { USD: 16280, SGD: 12070, EUR: 17620, AUD: 10580, JPY: 105, MYR: 3660, CNY: 2245, HKD: 2080 } },
  { type: "pajak", date: "2026-06-04", rates: { USD: 16210, SGD: 12010, EUR: 17500, AUD: 10500, JPY: 104, MYR: 3640, CNY: 2230, HKD: 2070 } },
  { type: "bi",    date: "2026-06-13", rates: { USD: 16250, SGD: 12050, EUR: 17600, AUD: 10550, JPY: 104.5, MYR: 3650, CNY: 2240, HKD: 2075 } },
  { type: "bi",    date: "2026-06-12", rates: { USD: 16240, SGD: 12040, EUR: 17580, AUD: 10540, JPY: 104.3, MYR: 3648, CNY: 2238, HKD: 2073 } },
];

/** Daftar tanggal (desc) yang tersedia untuk satu jenis kurs. */
export function datesFor(db: KursEntry[], type: KursType): string[] {
  return db.filter((e) => e.type === type).map((e) => e.date).sort((a, b) => (a < b ? 1 : -1));
}

/** Ambil seluruh kurs untuk (jenis, tanggal). */
export function ratesFor(db: KursEntry[], type: KursType, date: string): Record<Currency, number> | undefined {
  return db.find((e) => e.type === type && e.date === date)?.rates;
}

/** Ambil 1 kurs (jenis, tanggal, mata uang). */
export function getKurs(db: KursEntry[], type: KursType, date: string, cur: Currency): number {
  return ratesFor(db, type, date)?.[cur] ?? 0;
}
