import { NextResponse } from "next/server";
import crypto from "crypto";
import { signToken } from "@/lib/adminAuth";
import { getAdminDb } from "@/lib/supabase/admin";

function verifyPw(pw: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const h = crypto.pbkdf2Sync(pw, salt, 100_000, 32, "sha256").toString("hex");
  return crypto.timingSafeEqual(Buffer.from(h), Buffer.from(hash));
}

export async function POST(req: Request) {
  const { username, password } = await req.json().catch(() => ({}));
  if (!username || !password) return NextResponse.json({ ok: false, error: "Lengkapi username & password" }, { status: 400 });

  let ok = false;
  const db = getAdminDb();
  if (db) {
    const { data } = await db.from("admin_users").select("password_hash").eq("username", username).maybeSingle();
    if (data?.password_hash) ok = verifyPw(password, data.password_hash);
  }
  // Fallback / bootstrap superadmin via env (selalu berlaku).
  if (!ok) ok = username === (process.env.ADMIN_USER || "admin") && password === (process.env.ADMIN_PASS || "solucent123");

  if (!ok) return NextResponse.json({ ok: false, error: "Username atau password salah" }, { status: 401 });

  const res = NextResponse.json({ ok: true });
  res.cookies.set("admin_session", await signToken(username), {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 8,
  });
  return res;
}
