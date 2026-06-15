import { NextResponse } from "next/server";
import { getAdminDb } from "@/lib/supabase/admin";

export async function POST(req: Request) {
  try {
    const b = await req.json();
    const db = getAdminDb();
    if (db) await db.from("analytics_events").insert({ event: b.event ?? "page_view", path: b.path ?? "/", meta: b.meta ?? null, session_id: b.session_id ?? null });
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ ok: false }, { status: 500 }); }
}
