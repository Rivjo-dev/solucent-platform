"""
Notifikasi WhatsApp via Meta WhatsApp Business API (Cloud API) — BERBAYAR.
DINONAKTIFKAN secara default (WHATSAPP_ENABLED=false) untuk menekan biaya deploy.
Link wa.me (klik-untuk-chat) di frontend tetap gratis & berfungsi.
"""
from __future__ import annotations

import httpx

from app.core.config import get_settings


async def send_whatsapp_summary(phone: str, company: str, result: dict) -> dict:
    s = get_settings()
    if not s.whatsapp_enabled:
        return {"status": "disabled", "reason": "WhatsApp API dimatikan untuk menghindari biaya"}
    if not s.whatsapp_ready:
        return {"status": "skipped", "reason": "WHATSAPP_TOKEN/PHONE_ID belum diisi"}
    if not phone:
        return {"status": "skipped", "reason": "Nomor telepon kosong"}

    scores = result["scores"]
    text = (
        f"Halo {company}! 👋\n\n"
        f"Hasil Growth Now Assessment Anda:\n"
        f"• Overall: {scores['overall']}/100 (Tier {result['tier']})\n"
        f"• Financial Maturity: {scores['financial_maturity']}\n"
        f"• Tax Compliance: {scores['tax_compliance']}\n"
        f"• Audit Readiness: {scores['audit_readiness']}\n"
        f"• Growth Readiness: {scores['growth_readiness']}\n\n"
        f"Tim Solucent akan menghubungi Anda untuk membahas langkah selanjutnya."
    )
    url = f"https://graph.facebook.com/{s.whatsapp_api_version}/{s.whatsapp_phone_id}/messages"
    payload = {"messaging_product": "whatsapp", "to": _normalize(phone), "type": "text", "text": {"body": text}}
    async with httpx.AsyncClient(timeout=20) as client:
        resp = await client.post(url, headers={"Authorization": f"Bearer {s.whatsapp_token}"}, json=payload)
    return {"status": "sent" if resp.is_success else "error", "code": resp.status_code}


def _normalize(phone: str) -> str:
    p = "".join(ch for ch in phone if ch.isdigit())
    if p.startswith("0"):
        p = "62" + p[1:]
    return p
