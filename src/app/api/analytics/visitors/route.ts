import { NextResponse } from "next/server";
import { getAdminDb } from "@/lib/supabase/admin";

export async function GET() {
  const db = getAdminDb();
  if (!db) {
    const days = Math.floor((Date.now() - Date.UTC(2026, 0, 1)) / 86_400_000);
    return NextResponse.json({ total: 1280 + days * 37, source: "seed" });
  }
  const { count } = await db.from("analytics_events").select("id", { count: "exact", head: true }).eq("event", "page_view");
  return NextResponse.json({ total: count ?? 0, source: "supabase" });
}
