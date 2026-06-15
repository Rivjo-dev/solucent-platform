import { NextResponse } from "next/server";
import { getAdminDb } from "@/lib/supabase/admin";

export async function POST(req: Request) {
  try {
    const b = await req.json();
    const db = getAdminDb();
    if (db) {
      await db.from("leads").insert({
        name: b.name ?? "", email: b.email ?? "", phone: b.phone ?? "",
        company: b.company ?? "", message: b.message ?? "", source: b.source ?? "website",
      });
      return NextResponse.json({ ok: true, stored: true });
    }
    return NextResponse.json({ ok: true, stored: false }); // mode demo: tetap sukses
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
