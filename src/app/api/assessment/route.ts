import { NextRequest, NextResponse } from "next/server";
import { scoreAssessment, type Answers } from "@/lib/assessment";
import { getAdminDb } from "@/lib/supabase/admin";

async function sendEmail(to: string[], subject: string, html: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key || to.length === 0) return false;
  const from = process.env.EMAIL_FROM || "Solucent <onboarding@resend.dev>";
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, subject, html }),
    });
    return r.ok;
  } catch { return false; }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { company, email, phone, track = "solucent" } = body as { company: string; email: string; phone: string; track?: string };
    const answers = (body.answers ?? {}) as Answers;

    const result = track === "solucent"
      ? scoreAssessment({ ...answers, q1: company })
      : { scores: { financialMaturity: 0, taxCompliance: 0, auditReadiness: 0, growthReadiness: 0, overall: 0 }, recommendedServices: [], tier: track, summary: `Permintaan ${track} diterima.` };

    // Simpan ke Supabase (bila env service-role terisi)
    let stored = false;
    const db = getAdminDb();
    if (db) {
      const { data: user } = await db.from("users").upsert({ name: company, email, phone }, { onConflict: "email" }).select().single();
      await db.from("client_assessment").insert({ user_id: user?.id, track, section1: answers, score: result.scores, result });
      stored = true;
    }

    // Email ke inbox Solucent + klien (bila RESEND_API_KEY terisi)
    const inbox = process.env.SOLUCENT_INBOX || "hello@solucent.id";
    const emailed = await sendEmail(
      [inbox, email].filter(Boolean) as string[],
      `Growth Assessment — ${company} (${result.tier})`,
      `<h2>${company}</h2><p>Track: ${track}</p><p>Overall Score: ${result.scores.overall}/100 (${result.tier})</p><p>Telp: ${phone || "-"}</p>`,
    );

    return NextResponse.json({ ok: true, result, stored, emailed });
  } catch (err) {
    console.error("assessment error", err);
    return NextResponse.json({ ok: false, error: "Gagal memproses assessment." }, { status: 500 });
  }
}
