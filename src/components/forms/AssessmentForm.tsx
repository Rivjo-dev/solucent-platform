"use client";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { QUESTIONS, SECTIONS, scoreAssessment, type Answers } from "@/lib/assessment";
import { TRACKS, BRANCH_QUESTIONS, branchRecommendation, type TrackId } from "@/lib/tracks";
import type { AssessmentResult } from "@/lib/types";
import { BrandMark } from "@/components/ui/Logo";
import Button from "@/components/ui/Button";

const WA_NUMBER = "6281234567890";

type Phase = "select" | "form" | "result";

export default function AssessmentForm() {
  const [phase, setPhase] = useState<Phase>("select");
  const [track, setTrack] = useState<TrackId>("solucent");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [branchResult, setBranchResult] = useState<ReturnType<typeof branchRecommendation> | null>(null);

  const setAns = (id: string, val: string | string[]) => setAnswers((a) => ({ ...a, [id]: val }));
  const toggleMulti = (id: string, label: string) =>
    setAnswers((a) => {
      const cur = Array.isArray(a[id]) ? (a[id] as string[]) : [];
      return { ...a, [id]: cur.includes(label) ? cur.filter((x) => x !== label) : [...cur, label] };
    });

  async function postSubmission(payload: object) {
    try {
      const base = process.env.NEXT_PUBLIC_API_BASE || "";
      await fetch(`${base}/api/assessment`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
      });
    } catch { /* tetap tampilkan hasil */ }
  }

  /* ---------- TRACK SELECT ---------- */
  if (phase === "select") {
    return (
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <h2 className="font-display text-3xl md:text-4xl">Mulai dari brand mana?</h2>
          <p className="mt-3 text-muted">Pilih layanan yang Anda butuhkan—kami sesuaikan pertanyaannya.</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TRACKS.map((t) => (
            <button key={t.id} onClick={() => { setTrack(t.id); setStep(0); setAnswers({}); setPhase("form"); }}
              className="card-3d grad-shadow flex flex-col items-start rounded-3xl border border-line bg-surface p-7 text-left">
              <BrandMark brand={t.brand} className="h-12 w-12 rounded-2xl" />
              <h3 className="mt-4 font-display text-xl">{t.title}</h3>
              <p className="mt-2 text-sm text-muted">{t.desc}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-gold-premium">Pilih <ArrowRight size={15} /></span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  /* ---------- RESULT ---------- */
  if (phase === "result" && result) return <ResultView result={result} company={company} />;
  if (phase === "result" && branchResult) return <BranchResultView r={branchResult} company={company} />;

  /* ---------- SOLUCENT: 25 pertanyaan, 6 section ---------- */
  if (track === "solucent") {
    const totalSteps = SECTIONS.length;
    const sectionQs = QUESTIONS.filter((q) => q.section === step + 1);
    const sectionValid = sectionQs.every((q) => {
      if (q.id === "q1") return company.trim().length > 1;
      if (!q.required) return true;
      const a = answers[q.id];
      return q.type === "multi" ? Array.isArray(a) && a.length > 0 : !!a;
    });
    const progress = Math.round((step / totalSteps) * 100);

    async function submit() {
      setSubmitting(true);
      const payload: Answers = { ...answers, q1: company };
      const res = scoreAssessment(payload);
      await postSubmission({ track: "solucent", company, email, phone, answers: payload, result: res });
      setResult(res); setSubmitting(false); setPhase("result");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    return (
      <div className="mx-auto max-w-2xl">
        <BackToBrands onClick={() => setPhase("select")} />
        <div className="mb-2 flex items-center justify-between text-sm text-muted">
          <span>Bagian {step + 1} dari {totalSteps}</span><span>{progress}%</span>
        </div>
        <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-line">
          <motion.div className="h-full bg-gold-gradient" animate={{ width: `${progress}%` }} transition={{ duration: 0.4 }} />
        </div>
        <h2 className="mb-8 font-display text-3xl">{SECTIONS[step]}</h2>

        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3 }} className="space-y-8">
            {sectionQs.map((q) => (
              <div key={q.id}>
                <label className="mb-3 block font-medium text-ink">{q.q}</label>
                {q.id === "q1" ? (
                  <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="PT Contoh Sejahtera"
                    className="w-full rounded-2xl border border-line bg-surface px-5 py-3.5 outline-none focus:border-gold" />
                ) : q.type === "multi" ? (
                  <div className="flex flex-wrap gap-2.5">
                    {q.options.map((o) => {
                      const on = Array.isArray(answers[q.id]) && (answers[q.id] as string[]).includes(o.label);
                      return (
                        <button key={o.label} type="button" onClick={() => toggleMulti(q.id, o.label)}
                          className={`rounded-full border px-4 py-2 text-sm transition ${on ? "border-gold bg-gold/10 text-gold-premium" : "border-line bg-surface text-muted hover:border-gold/40"}`}>
                          {on && <Check size={13} className="mr-1 inline" />}{o.label}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {q.options.map((o) => {
                      const on = answers[q.id] === o.label;
                      return (
                        <button key={o.label} type="button" onClick={() => setAns(q.id, o.label)}
                          className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm transition ${on ? "border-gold bg-gold/10" : "border-line bg-surface hover:border-gold/40"}`}>
                          <span className={on ? "font-medium text-ink" : "text-muted"}>{o.label}</span>
                          <span className={`ml-3 h-4 w-4 flex-none rounded-full border-2 ${on ? "border-gold bg-gold" : "border-line"}`} />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
            {step === totalSteps - 1 && <ContactBlock {...{ email, setEmail, phone, setPhone }} />}
          </motion.div>
        </AnimatePresence>

        <NavButtons
          step={step} last={step === totalSteps - 1} valid={sectionValid} submitting={submitting}
          onBack={() => setStep((s) => Math.max(0, s - 1))}
          onNext={() => sectionValid && setStep((s) => s + 1)}
          onSubmit={submit} submitLabel="Lihat Growth Score"
        />
      </div>
    );
  }

  /* ---------- SOLUSIGHT / FIN4SIGHT: form singkat ---------- */
  const bq = BRANCH_QUESTIONS[track];
  const branchValid = bq.every((q) => {
    const a = answers[q.id];
    return q.type === "multi" ? Array.isArray(a) && a.length > 0 : !!a;
  }) && company.trim().length > 1;

  async function submitBranch() {
    setSubmitting(true);
    const rec = branchRecommendation(track, answers);
    await postSubmission({ track, company, email, phone, answers });
    setBranchResult(rec); setSubmitting(false); setPhase("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="mx-auto max-w-2xl">
      <BackToBrands onClick={() => setPhase("select")} />
      <h2 className="mb-8 font-display text-3xl">{TRACKS.find((t) => t.id === track)?.title}</h2>
      <div className="space-y-8">
        <div>
          <label className="mb-3 block font-medium text-ink">Nama Anda / Perusahaan</label>
          <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Nama / PT Contoh"
            className="w-full rounded-2xl border border-line bg-surface px-5 py-3.5 outline-none focus:border-gold" />
        </div>
        {bq.map((q) => (
          <div key={q.id}>
            <label className="mb-3 block font-medium text-ink">{q.q}</label>
            {q.type === "multi" ? (
              <div className="flex flex-wrap gap-2.5">
                {q.options.map((o) => {
                  const on = Array.isArray(answers[q.id]) && (answers[q.id] as string[]).includes(o);
                  return (
                    <button key={o} type="button" onClick={() => toggleMulti(q.id, o)}
                      className={`rounded-full border px-4 py-2 text-sm transition ${on ? "border-gold bg-gold/10 text-gold-premium" : "border-line bg-surface text-muted hover:border-gold/40"}`}>
                      {on && <Check size={13} className="mr-1 inline" />}{o}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="grid gap-2.5 sm:grid-cols-2">
                {q.options.map((o) => {
                  const on = answers[q.id] === o;
                  return (
                    <button key={o} type="button" onClick={() => setAns(q.id, o)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm transition ${on ? "border-gold bg-gold/10" : "border-line bg-surface hover:border-gold/40"}`}>
                      <span className={on ? "font-medium text-ink" : "text-muted"}>{o}</span>
                      <span className={`ml-3 h-4 w-4 flex-none rounded-full border-2 ${on ? "border-gold bg-gold" : "border-line"}`} />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
        <ContactBlock {...{ email, setEmail, phone, setPhone }} />
      </div>
      <NavButtons
        step={1} last valid={branchValid} submitting={submitting}
        onBack={() => setPhase("select")} onNext={() => {}} onSubmit={submitBranch} submitLabel="Kirim & Lihat Rekomendasi"
      />
    </div>
  );
}

/* ---------------- shared bits ---------------- */
function BackToBrands({ onClick }: { onClick: () => void }) {
  return <button onClick={onClick} className="mb-6 inline-flex items-center gap-2 text-sm text-muted hover:text-ink"><ArrowLeft size={15} /> Ganti brand</button>;
}
function ContactBlock({ email, setEmail, phone, setPhone }: { email: string; setEmail: (v: string) => void; phone: string; setPhone: (v: string) => void }) {
  return (
    <div className="space-y-4 rounded-2xl border border-line bg-cream/60 p-5">
      <p className="text-sm font-medium text-ink">Ke mana hasil dikirim?</p>
      <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email"
        className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm outline-none focus:border-gold" />
      <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Nomor WhatsApp (mis. 0812...)"
        className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm outline-none focus:border-gold" />
    </div>
  );
}
function NavButtons({ step, last, valid, submitting, onBack, onNext, onSubmit, submitLabel }: {
  step: number; last: boolean; valid: boolean; submitting: boolean; onBack: () => void; onNext: () => void; onSubmit: () => void; submitLabel: string;
}) {
  return (
    <div className="mt-10 flex items-center justify-between">
      <button onClick={onBack} disabled={step === 0 && !last} className="inline-flex items-center gap-2 text-sm text-muted disabled:opacity-30">
        <ArrowLeft size={16} /> Kembali
      </button>
      {!last ? (
        <Button onClick={onNext} className={!valid ? "pointer-events-none opacity-40" : ""}>Lanjut <ArrowRight size={16} /></Button>
      ) : (
        <Button onClick={onSubmit} className={!valid || submitting ? "pointer-events-none opacity-60" : ""}>
          {submitting ? <><Loader2 size={16} className="animate-spin" /> Memproses...</> : <>{submitLabel} <ArrowRight size={16} /></>}
        </Button>
      )}
    </div>
  );
}

/* ---------------- RESULT VIEWS ---------------- */
function ResultView({ result, company }: { result: AssessmentResult; company: string }) {
  const { scores, recommendedServices, tier, summary } = result;
  const bars = [
    { label: "Financial Maturity", v: scores.financialMaturity },
    { label: "Tax Compliance", v: scores.taxCompliance },
    { label: "Audit Readiness", v: scores.auditReadiness },
    { label: "Growth Readiness", v: scores.growthReadiness },
  ];
  const waText = encodeURIComponent(`Halo Solucent! Saya dari ${company || "perusahaan"} baru menyelesaikan Growth Now Assessment.\nOverall Score: ${scores.overall} (${tier}).\nMohon dijadwalkan konsultasi.`);
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-3xl">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-premium">Growth Score · {tier}</p>
        <div className="mx-auto mt-4 flex h-40 w-40 items-center justify-center rounded-full bg-gold-gradient text-dark shadow-gold">
          <div className="text-center"><div className="font-display text-5xl">{scores.overall}</div><div className="text-xs uppercase tracking-wider">/ 100</div></div>
        </div>
        <p className="mx-auto mt-6 max-w-xl text-muted">{summary}</p>
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {bars.map((b, i) => (
          <div key={b.label} className="glass rounded-2xl p-5">
            <div className="mb-2 flex items-center justify-between text-sm"><span className="font-medium text-ink">{b.label}</span><span className="font-display text-lg text-gold-premium">{b.v}</span></div>
            <div className="h-2 overflow-hidden rounded-full bg-line"><motion.div className="h-full bg-gold-gradient" initial={{ width: 0 }} animate={{ width: `${b.v}%` }} transition={{ duration: 1, delay: 0.2 + i * 0.1 }} /></div>
          </div>
        ))}
      </div>
      {recommendedServices.length > 0 && (
        <div className="mt-10 rounded-3xl border border-line bg-cream/60 p-7">
          <h3 className="font-display text-xl">Layanan yang direkomendasikan untuk Anda</h3>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {recommendedServices.map((s) => <span key={s} className="rounded-full border border-gold/30 bg-white px-4 py-1.5 text-sm text-ink">{s}</span>)}
          </div>
        </div>
      )}
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Button href={`https://wa.me/${WA_NUMBER}?text=${waText}`}>Book Consultation via WhatsApp</Button>
        <Button href="/services" variant="ghost">Lihat Detail Layanan</Button>
      </div>
    </motion.div>
  );
}

function BranchResultView({ r, company }: { r: NonNullable<ReturnType<typeof branchRecommendation>>; company: string }) {
  const waText = encodeURIComponent(`Halo Solucent! Saya ${company || ""} tertarik dengan: ${r.services.join(", ")}. Mohon proposalnya.`);
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold-gradient text-dark shadow-gold"><Check size={34} /></div>
      <h2 className="mt-6 font-display text-3xl">{r.title}</h2>
      <p className="mx-auto mt-4 max-w-lg text-muted">{r.summary}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-2.5">
        {r.services.map((s) => <span key={s} className="rounded-full border border-gold/30 bg-white px-4 py-1.5 text-sm text-ink">{s}</span>)}
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Button href={`https://wa.me/${WA_NUMBER}?text=${waText}`}>Lanjut via WhatsApp</Button>
        <Button href="/services" variant="ghost">Lihat Layanan</Button>
      </div>
    </motion.div>
  );
}
