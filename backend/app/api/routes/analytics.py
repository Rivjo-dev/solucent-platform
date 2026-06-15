"""
Analytics pengunjung & event (page_view, email_click, wa_click, dll).
- POST /api/analytics/event     → catat 1 event ke Supabase analytics_events
- GET  /api/analytics/visitors  → total pengunjung (count event page_view)

Aman tanpa Supabase: event di-skip, visitors mengembalikan angka seed.
"""
from __future__ import annotations

from datetime import datetime, timezone
from fastapi import APIRouter
from pydantic import BaseModel

from app.services import supabase_client

router = APIRouter(prefix="/api/analytics", tags=["analytics"])


class EventIn(BaseModel):
    event: str
    path: str = "/"
    meta: dict | None = None
    session_id: str | None = None


@router.post("/event")
async def record_event(e: EventIn):
    db = supabase_client.get_admin_client()
    if db is None:
        return {"status": "skipped"}
    db.table("analytics_events").insert({
        "event": e.event, "path": e.path, "meta": e.meta, "session_id": e.session_id,
    }).execute()
    return {"status": "recorded"}


@router.get("/visitors")
async def visitors():
    db = supabase_client.get_admin_client()
    if db is None:
        days = (datetime.now(timezone.utc) - datetime(2026, 1, 1, tzinfo=timezone.utc)).days
        return {"total": 1280 + days * 37, "source": "seed"}
    res = db.table("analytics_events").select("id", count="exact").eq("event", "page_view").execute()
    return {"total": res.count or 0, "source": "supabase"}
