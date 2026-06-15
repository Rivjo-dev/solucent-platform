/* Token sesi admin sederhana: HMAC-SHA256 (Web Crypto) — jalan di
   middleware (edge) maupun route handler (node). */
const SECRET = process.env.ADMIN_SECRET || "solucent-dev-secret-ubah-di-produksi";

function b64url(bytes: Uint8Array): string {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function hmac(msg: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(msg));
  return b64url(new Uint8Array(sig));
}

export async function signToken(username: string): Promise<string> {
  const u = btoa(unescape(encodeURIComponent(username))).replace(/=+$/, "");
  return `${u}.${await hmac(u)}`;
}

export async function verifyToken(token?: string | null): Promise<string | null> {
  if (!token) return null;
  const [u, sig] = token.split(".");
  if (!u || !sig) return null;
  const expected = await hmac(u);
  if (expected !== sig) return null;
  try { return decodeURIComponent(escape(atob(u))); } catch { return null; }
}
