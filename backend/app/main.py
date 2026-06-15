"""
Solucent Group — Backend API (FastAPI / Python).

Menjalankan:
    cd backend
    python -m venv .venv && source .venv/bin/activate
    pip install -r requirements.txt
    cp .env.example .env          # isi kredensial bila sudah ada
    uvicorn app.main:app --reload --port 8000

Dokumentasi interaktif otomatis: http://localhost:8000/docs
"""
from __future__ import annotations

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.api.routes import assessment, leads, health, analytics

settings = get_settings()

app = FastAPI(
    title="Solucent Group API",
    version="1.0.0",
    description="Backend untuk assessment engine, lead funnel, dan client portal.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(assessment.router)
app.include_router(leads.router)
app.include_router(analytics.router)


@app.get("/")
def root():
    return {"name": "Solucent Group API", "docs": "/docs", "health": "/api/health"}
