"""Skema request & response (Pydantic v2)."""
from __future__ import annotations

from typing import Union
from pydantic import BaseModel, EmailStr, Field


class AssessmentRequest(BaseModel):
    company: str = Field(..., min_length=1)
    email: str
    phone: str = ""
    track: str = "solucent"  # solucent | solusight | academy
    # answers: { "q2": "Trading", "q20": ["Audit", "Payroll"], ... }
    answers: dict[str, Union[str, list[str]]] = {}


class Scores(BaseModel):
    financial_maturity: int
    tax_compliance: int
    audit_readiness: int
    growth_readiness: int
    overall: int


class AssessmentResult(BaseModel):
    scores: Scores
    recommended_services: list[str]
    tier: str
    summary: str


class AssessmentResponse(BaseModel):
    ok: bool
    result: AssessmentResult
    delivery: dict  # status email / whatsapp / db / pdf / portal


class LeadRequest(BaseModel):
    name: str
    email: str
    phone: str = ""
    company: str = ""
    message: str = ""
    source: str = "website"
