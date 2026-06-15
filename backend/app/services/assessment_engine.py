"""
Scoring engine — versi Python yang menghasilkan skor IDENTIK dengan
src/lib/assessment.ts.

Output:
    - financial_maturity (0-100)
    - tax_compliance      (0-100)
    - audit_readiness     (0-100)
    - growth_readiness    (0-100)
    - overall             (0-100, rata-rata 4 dimensi)
    - tier                (Foundation | Growth | Scale | Enterprise)
    - recommended_services
    - summary
"""
from __future__ import annotations

from app.data.questions import QUESTIONS, DIMS


def _max_by_dim() -> dict[str, int]:
    """Skor maksimum tiap dimensi — hanya dari pertanyaan single-select,
    persis seperti maxByDim() di TS."""
    mx = {d: 0 for d in DIMS}
    for q in QUESTIONS:
        if q["type"] != "single" or not q["options"]:
            continue
        for d in DIMS:
            best = max([0] + [o["v"].get(d, 0) for o in q["options"]])
            mx[d] += best
    return mx


def score_assessment(answers: dict) -> dict:
    """`answers` = { "q1": "PT Maju", "q2": "Trading", "q20": ["Audit", ...], ... }"""
    total = {d: 0 for d in DIMS}
    services: list[str] = []
    seen: set[str] = set()

    def add_svc(items):
        for s in items or []:
            if s not in seen:
                seen.add(s)
                services.append(s)

    for q in QUESTIONS:
        ans = answers.get(q["id"])
        if q["type"] == "multi":
            picks = ans if isinstance(ans, list) else ([ans] if ans else [])
            for label in picks:
                opt = next((o for o in q["options"] if o["label"] == label), None)
                if not opt:
                    continue
                for d in DIMS:
                    total[d] += opt["v"].get(d, 0)
                add_svc(opt["svc"])
        else:
            opt = next((o for o in q["options"] if o["label"] == ans), None)
            if opt:
                for d in DIMS:
                    total[d] += opt["v"].get(d, 0)
                add_svc(opt["svc"])

    mx = _max_by_dim()

    def pct(d: str) -> int:
        return round(total[d] / mx[d] * 100) if mx[d] else 0

    scores = {
        "financial_maturity": pct("fm"),
        "tax_compliance": pct("tc"),
        "audit_readiness": pct("ar"),
        "growth_readiness": pct("gr"),
    }
    scores["overall"] = round(sum(scores.values()) / 4)

    o = scores["overall"]
    tier = "Enterprise" if o >= 80 else "Scale" if o >= 60 else "Growth" if o >= 40 else "Foundation"

    summaries = {
        "Enterprise": "Bisnis Anda sudah matang secara finansial dan siap untuk ekspansi besar. "
                      "Fokus pada optimasi pajak strategis, audit, dan tata kelola.",
        "Scale": "Fondasi Anda kuat dan siap naik kelas. Saatnya memperkuat pelaporan, "
                 "kepatuhan, dan kesiapan pendanaan.",
        "Growth": "Bisnis Anda bertumbuh. Rapikan akuntansi dan kepatuhan pajak agar siap "
                  "menerima pendanaan atau ekspansi.",
        "Foundation": "Saatnya membangun fondasi: badan usaha, pembukuan rapi, dan kepatuhan "
                      "dasar untuk pertumbuhan yang sehat.",
    }

    return {
        "scores": scores,
        "recommended_services": services,
        "tier": tier,
        "summary": summaries[tier],
    }
