from fastapi import APIRouter

from app.core.config import get_settings

router = APIRouter(prefix="/api", tags=["meta"])


@router.get("/health")
def health():
    s = get_settings()
    return {
        "status": "ok",
        "env": s.app_env,
        "integrations": {
            "supabase": s.supabase_ready,
            "resend": s.resend_ready,
            "whatsapp": s.whatsapp_ready,
        },
    }
