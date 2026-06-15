import { NextResponse } from "next/server";
import crypto from "crypto";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/adminAuth";
import { getAdminDb } from "@/lib/supabase/admin";

async function guard() {
  const c = await cookies();
  return verifyToken(c.get("admin_session")?.value);
}
function hashPw(pw: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(pw, salt, 100_000, 32, "sha256").toString("hex");
  return `${salt}:${hash}`;
}

export async function GET() {
  if (!(await guard())) return NextResponse.json({ ok: false }, { status: 401 });
  const db = getAdminDb();
  if (!db) return NextResponse.json({ ok: true, users: [{ username: process.env.ADMIN_USER || "admin", builtin: true }], supabase: false });
  const { data } = await db.from("admin_users").select("username, created_at").order("created_at");
  return NextResponse.json({ ok: true, users: data ?? [], supabase: true });
}

export async function POST(req: Request) {
  if (!(await guard())) return NextResponse.json({ ok: false }, { status: 401 });
  const { username, password } = await req.json().catch(() => ({}));
  if (!username || !password) return NextResponse.json({ ok: false, error: "Lengkapi data" }, { status: 400 });
  const db = getAdminDb();
  if (!db) return NextResponse.json({ ok: false, error: "Supabase belum dikonfigurasi (set SUPABASE_SERVICE_ROLE_KEY)" }, { status: 400 });
  const { error } = await db.from("admin_users").insert({ username, password_hash: hashPw(password) });
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  if (!(await guard())) return NextResponse.json({ ok: false }, { status: 401 });
  const username = new URL(req.url).searchParams.get("username");
  const db = getAdminDb();
  if (!db || !username) return NextResponse.json({ ok: false }, { status: 400 });
  await db.from("admin_users").delete().eq("username", username);
  return NextResponse.json({ ok: true });
}
