"""
Generator PDF Assessment Report (reportlab).
Mengembalikan bytes PDF — siap dilampirkan ke email, di-upload ke
Supabase Storage, atau dikirim sebagai download.

Fungsi ini SUDAH BERFUNGSI (tidak butuh kredensial apa pun).
"""
from __future__ import annotations

import io
from datetime import datetime

from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.pdfgen import canvas

# Brand design tokens
GOLD = HexColor("#C9A86A")
GOLD_PREMIUM = HexColor("#B58A3C")
INK = HexColor("#111111")
MUTED = HexColor("#4B4B4B")
LINE = HexColor("#E8E4DA")
DARK = HexColor("#0F0F0F")

DIM_LABELS = {
    "financial_maturity": "Financial Maturity",
    "tax_compliance": "Tax Compliance",
    "audit_readiness": "Audit Readiness",
    "growth_readiness": "Growth Readiness",
}


def generate_report_pdf(company: str, email: str, result: dict) -> bytes:
    buf = io.BytesIO()
    c = canvas.Canvas(buf, pagesize=A4)
    w, h = A4
    scores = result["scores"]

    # ── Header (dark band) ──
    c.setFillColor(DARK)
    c.rect(0, h - 45 * mm, w, 45 * mm, fill=1, stroke=0)
    c.setFillColor(GOLD)
    c.setFont("Helvetica-Bold", 22)
    c.drawString(20 * mm, h - 22 * mm, "SOLUCENT GROUP")
    c.setFillColor(HexColor("#FFFFFF"))
    c.setFont("Helvetica", 11)
    c.drawString(20 * mm, h - 30 * mm, "Growth Now — Financial Health Assessment")
    c.setFillColor(GOLD)
    c.setFont("Helvetica", 9)
    c.drawString(20 * mm, h - 38 * mm, datetime.now().strftime("%d %B %Y, %H:%M WIB"))

    # ── Client block ──
    y = h - 58 * mm
    c.setFillColor(MUTED)
    c.setFont("Helvetica", 9)
    c.drawString(20 * mm, y, "DISIAPKAN UNTUK")
    c.setFillColor(INK)
    c.setFont("Helvetica-Bold", 16)
    c.drawString(20 * mm, y - 7 * mm, company or "-")
    c.setFillColor(MUTED)
    c.setFont("Helvetica", 10)
    c.drawString(20 * mm, y - 13 * mm, email or "")

    # ── Overall score badge ──
    c.setStrokeColor(GOLD)
    c.setLineWidth(1.4)
    c.setFillColor(HexColor("#F8F6F1"))
    c.roundRect(130 * mm, y - 16 * mm, 60 * mm, 24 * mm, 4, fill=1, stroke=1)
    c.setFillColor(GOLD_PREMIUM)
    c.setFont("Helvetica-Bold", 30)
    c.drawRightString(160 * mm, y - 9 * mm, str(scores["overall"]))
    c.setFillColor(MUTED)
    c.setFont("Helvetica", 8)
    c.drawString(162 * mm, y - 5 * mm, "/ 100")
    c.setFillColor(INK)
    c.setFont("Helvetica-Bold", 11)
    c.drawString(162 * mm, y - 12 * mm, result["tier"])

    # ── Score bars ──
    by = y - 34 * mm
    c.setFillColor(INK)
    c.setFont("Helvetica-Bold", 12)
    c.drawString(20 * mm, by, "Skor per Dimensi")
    by -= 10 * mm
    bar_w = 150 * mm
    for key, label in DIM_LABELS.items():
        val = scores[key]
        c.setFillColor(INK)
        c.setFont("Helvetica", 10)
        c.drawString(20 * mm, by, label)
        c.setFillColor(MUTED)
        c.drawRightString(20 * mm + bar_w, by, f"{val}/100")
        # track
        c.setFillColor(LINE)
        c.roundRect(20 * mm, by - 6 * mm, bar_w, 3 * mm, 1.5, fill=1, stroke=0)
        # fill
        c.setFillColor(GOLD)
        c.roundRect(20 * mm, by - 6 * mm, bar_w * (val / 100), 3 * mm, 1.5, fill=1, stroke=0)
        by -= 14 * mm

    # ── Summary ──
    by -= 2 * mm
    c.setFillColor(INK)
    c.setFont("Helvetica-Bold", 12)
    c.drawString(20 * mm, by, "Ringkasan")
    by -= 7 * mm
    c.setFillColor(MUTED)
    c.setFont("Helvetica", 10)
    for line in _wrap(result["summary"], 95):
        c.drawString(20 * mm, by, line)
        by -= 5.5 * mm

    # ── Recommended services ──
    by -= 4 * mm
    c.setFillColor(INK)
    c.setFont("Helvetica-Bold", 12)
    c.drawString(20 * mm, by, "Rekomendasi Layanan")
    by -= 7 * mm
    c.setFillColor(MUTED)
    c.setFont("Helvetica", 10)
    svcs = result.get("recommended_services") or ["Konsultasi awal dengan advisor Solucent"]
    for s in svcs:
        c.setFillColor(GOLD_PREMIUM)
        c.drawString(20 * mm, by, "•")
        c.setFillColor(MUTED)
        c.drawString(24 * mm, by, s)
        by -= 5.5 * mm
        if by < 30 * mm:
            c.showPage()
            by = h - 30 * mm

    # ── Footer ──
    c.setStrokeColor(LINE)
    c.line(20 * mm, 18 * mm, w - 20 * mm, 18 * mm)
    c.setFillColor(MUTED)
    c.setFont("Helvetica", 8)
    c.drawString(20 * mm, 13 * mm, "Solucent Group  •  Solucent · Fin4Sight Academy · SoluSight")
    c.drawRightString(w - 20 * mm, 13 * mm, "hello@solucent.id")

    c.showPage()
    c.save()
    buf.seek(0)
    return buf.read()


def _wrap(text: str, width: int) -> list[str]:
    words, lines, cur = text.split(), [], ""
    for word in words:
        if len(cur) + len(word) + 1 <= width:
            cur = f"{cur} {word}".strip()
        else:
            lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines
