"""
POST /api/assessment  — orkestrasi funnel lengkap:
  1. Hitung skor otoritatif di server (tidak percaya skor dari klien).
  2. Generate PDF report (aktif).
  3. Simpan ke Supabase (bila dikonfigurasi).
  4. Upload PDF ke Storage (bila dikonfigurasi).
  5. Kirim email ke inbox Solucent + klien via Resend (bila dikonfigurasi).
  6. Kirim ringkasan WhatsApp (bila dikonfigurasi).
  7. Buat akun Client Portal otomatis (bila dikonfigurasi).

Setiap channel integrasi yang belum dikonfigurasi akan 'skipped' tanpa
menggagalkan request — sehingga frontend bisa dikembangkan lebih dulu.

GET /api/assessment/questions — daftar 25 pertanyaan untuk render dinamis.
"""
from __future__ import annotations

from fastapi import APIRouter
from fastapi.responses import StreamingResponse
import io

from app.models.schemas import AssessmentRequest, AssessmentResponse
from app.data.questions import QUESTIONS, SECTIONS
from app.services.assessment_engine import score_assessment
from app.services.pdf_report import generate_report_pdf
from app.services import email_service, whatsapp_service, supabase_client

router = APIRouter(prefix="/api/assessment", tags=["assessment"])


@router.get("/questions")
def get_questions():
    return {"sections": SECTIONS, "questions": QUESTIONS}


@router.post("", response_model=AssessmentResponse)
async def submit_assessment(payload: AssessmentRequest):
    answers = dict(payload.answers)
    answers.setdefault("q1", payload.company)

    # 1) Skor otoritatif — hanya track Solucent yang punya scoring 25 pertanyaan.
    #    Track SoluSight / Fin4Sight disimpan sebagai submission/lead tanpa skor numerik.
    if payload.track == "solucent":
        result = score_assessment(answers)
    else:
        result = {
            "scores": {"financial_maturity": 0, "tax_compliance": 0, "audit_readiness": 0, "growth_readiness": 0, "overall": 0},
            "recommended_services": [],
            "tier": payload.track.capitalize(),
            "summary": f"Permintaan {payload.track} diterima. Tim terkait akan menindaklanjuti.",
        }

    # 2) PDF (selalu aktif)
    pdf = generate_report_pdf(payload.company, payload.email, result)

    delivery = {"pdf": "generated"}

    # 3) Simpan ke DB
    delivery["database"] = (await supabase_client.save_assessment(
        payload.company, payload.email, payload.phone, answers, result
    ))["status"]

    # 4) Upload PDF ke Storage
    delivery["storage"] = (await supabase_client.upload_pdf(payload.company, pdf))["status"]

    # 5) Email
    delivery["email"] = (await email_service.send_assessment_emails(
        payload.company, payload.email, result, pdf
    ))["status"]

    # 6) WhatsApp
    delivery["whatsapp"] = (await whatsapp_service.send_whatsapp_summary(
        payload.phone, payload.company, result
    ))["status"]

    # 7) Akun portal
    delivery["portal_account"] = (await supabase_client.ensure_portal_account(
        payload.email, payload.company
    ))["status"]

    return {"ok": True, "result": result, "delivery": delivery}


@router.post("/pdf")
async def assessment_pdf(payload: AssessmentRequest):
    """Unduh PDF report langsung tanpa mengirim email/notifikasi."""
    answers = dict(payload.answers)
    answers.setdefault("q1", payload.company)
    result = score_assessment(answers)
    pdf = generate_report_pdf(payload.company, payload.email, result)
    return StreamingResponse(
        io.BytesIO(pdf),
        media_type="application/pdf",
        headers={"Content-Disposition": f'attachment; filename="Solucent-Assessment.pdf"'},
    )
