"""
Integrasi Supabase (PostgreSQL + Auth + Storage).
Semua fungsi aman saat kredensial belum diisi (mengembalikan 'skipped').
"""
from __future__ import annotations

from functools import lru_cache

from app.core.config import get_settings


@lru_cache
def get_admin_client():
    """Service-role client (server-side only). None bila belum dikonfigurasi."""
    s = get_settings()
    if not s.supabase_ready:
        return None
    from supabase import create_client  # import lazy agar tak wajib saat dev
    return create_client(s.supabase_url, s.supabase_service_role_key)


async def save_assessment(company: str, email: str, phone: str, answers: dict, result: dict) -> dict:
    """Upsert user → simpan client_assessment. Mengembalikan ringkasan status."""
    db = get_admin_client()
    if db is None:
        return {"status": "skipped", "reason": "Supabase belum dikonfigurasi"}

    user = db.table("users").upsert(
        {"name": company, "email": email, "phone": phone},
        on_conflict="email",
    ).execute()
    user_id = user.data[0]["id"] if user.data else None

    db.table("client_assessment").insert({
        "user_id": user_id,
        "section1": answers,
        "score": result["scores"],
        "result": result,
    }).execute()
    return {"status": "saved", "user_id": user_id}


async def upload_pdf(company: str, pdf: bytes) -> dict:
    """Upload PDF report ke Supabase Storage, kembalikan public URL."""
    s = get_settings()
    db = get_admin_client()
    if db is None:
        return {"status": "skipped"}
    path = f"{company}/assessment.pdf".replace(" ", "_")
    db.storage.from_(s.supabase_storage_bucket).upload(
        path, pdf, {"content-type": "application/pdf", "upsert": "true"}
    )
    url = db.storage.from_(s.supabase_storage_bucket).get_public_url(path)
    return {"status": "uploaded", "url": url}


async def ensure_portal_account(email: str, name: str) -> dict:
    """Buat akun Client Portal otomatis via Supabase Auth (magic link/invite)."""
    db = get_admin_client()
    if db is None:
        return {"status": "skipped"}
    try:
        db.auth.admin.invite_user_by_email(email)
        return {"status": "invited", "email": email}
    except Exception as exc:  # akun mungkin sudah ada
        return {"status": "exists_or_error", "detail": str(exc)}
