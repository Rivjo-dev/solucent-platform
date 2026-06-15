"""Lead capture untuk CRM funnel (Landing → WhatsApp → CRM → Proposal)."""
from __future__ import annotations

from fastapi import APIRouter

from app.models.schemas import LeadRequest
from app.services import supabase_client, whatsapp_service

router = APIRouter(prefix="/api/leads", tags=["leads"])


@router.post("")
async def capture_lead(lead: LeadRequest):
    db = supabase_client.get_admin_client()
    status = "skipped"
    if db is not None:
        db.table("leads").insert(lead.model_dump()).execute()
        status = "saved"
    # Notifikasi internal opsional ke tim sales bisa ditambahkan di sini.
    return {"ok": True, "status": status}
