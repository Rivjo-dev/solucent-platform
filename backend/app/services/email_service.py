"""
Pengiriman email via Resend.
Bila RESEND_API_KEY belum diisi, fungsi mengembalikan status 'skipped'
sehingga alur tetap berjalan saat pengembangan frontend.
"""
from __future__ import annotations

import base64
import httpx

from app.core.config import get_settings

RESEND_ENDPOINT = "https://api.resend.com/emails"


async def send_assessment_emails(company: str, client_email: str, result: dict, pdf: bytes) -> dict:
    s = get_settings()
    if not s.resend_ready:
        return {"status": "skipped", "reason": "RESEND_API_KEY belum diisi"}

    scores = result["scores"]
    attachment = {
        "filename": f"Solucent-Assessment-{company}.pdf",
        "content": base64.b64encode(pdf).decode(),
    }
    html = (
        f"<h2 style='font-family:sans-serif'>{company}</h2>"
        f"<p style='font-family:sans-serif'>Overall Score: "
        f"<b>{scores['overall']}/100</b> — Tier {result['tier']}.</p>"
        f"<p style='font-family:sans-serif'>Laporan lengkap terlampir.</p>"
    )

    recipients = [r for r in [s.solucent_inbox, client_email] if r]
    payload = {
        "from": s.email_from,
        "to": recipients,
        "subject": f"Growth Assessment — {company} (Score {scores['overall']})",
        "html": html,
        "attachments": [attachment],
    }

    async with httpx.AsyncClient(timeout=20) as client:
        resp = await client.post(
            RESEND_ENDPOINT,
            headers={"Authorization": f"Bearer {s.resend_api_key}"},
            json=payload,
        )
    return {"status": "sent" if resp.is_success else "error", "code": resp.status_code}
