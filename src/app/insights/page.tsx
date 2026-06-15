"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Calendar, ArrowRight, X, FileText, Video, Mic, Radio, Download, Building2, Target, CheckCircle2, TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import Art3D from "@/components/ui/Art3D";
import GrowthCTA from "@/components/ui/GrowthCTA";
import { ARTICLES, CATEGORIES_INSIGHT, SUCCESS_STORIES, type SuccessStory } from "@/lib/insights";

const SORTS = ["Latest", "Popular", "Featured"] as const;
const FORMAT_ICON = { Article: FileText, Video, Podcast: Mic, Webinar: Radio, Download } as const;

export default function InsightsPage() {
  const [tab, setTab] = useState<"artikel" | "stories">("artikel");
  const [f, setF] = useState("All");
  const [sort, setSort] = useState<(typeof SORTS)[number]>("Latest");
  const [story, setStory] = useState<SuccessStory | null>(null);

  const list = useMemo(() => {
    let arr = f === "All" ? [...ARTICLES] : ARTICLES.filter((a) => a.category === f);
    if (sort === "Popular") arr.sort((a, b) => b.popular - a.popular);
    else if (sort === "Featured") arr = arr.filter((a) => a.featured).concat(arr.filter((a) => !a.featured));
    else arr.sort((a, b) => (a.date < b.date ? 1 : -1));
    return arr;
  }, [f, sort]);

  return (
    <div className="min-h-screen bg-cream pb-8 pt-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Art3D variant="chart" className="mx-auto mb-6 h-28 w-28" />
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-premium">Insight Hub</p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl">Knowledge Hub untuk pemimpin bisnis</h1>
          <p className="mt-4 text-muted">Analisis mendalam, panduan praktis, dan kisah sukses klien Solucent.</p>
        </Reveal>

        {/* Tab utama */}
        <div className="mt-10 flex justify-center gap-2">
          <TabBtn on={tab === "artikel"} onClick={() => setTab("artikel")}>Artikel & Panduan</TabBtn>
          <TabBtn on={tab === "stories"} onClick={() => setTab("stories")}>Success Stories</TabBtn>
        </div>

        {tab === "artikel" && (
          <>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {CATEGORIES_INSIGHT.map((c) => (
                <button key={c} onClick={() => setF(c)}
                  className={`rounded-full px-5 py-2 text-sm font-medium transition ${f === c ? "bg-dark text-white" : "border border-line bg-surface text-muted hover:border-gold/40"}`}>{c}</button>
              ))}
            </div>
            <div className="mt-3 flex justify-center gap-2">
              {SORTS.map((s) => (
                <button key={s} onClick={() => setSort(s)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${sort === s ? "bg-gold-gradient text-dark" : "border border-line text-muted hover:text-ink"}`}>{s}</button>
              ))}
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {list.map((a) => {
                const Icon = FORMAT_ICON[a.format];
                return (
                  <Link key={a.slug} href={`/insights/${a.slug}`} className="card-3d grad-shadow group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface text-left">
                    <div className="relative h-52 overflow-hidden">
                      <img src={a.img} alt={a.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-dark/70 px-2.5 py-1 text-[0.65rem] font-semibold text-white backdrop-blur"><Icon size={12} /> {a.format}</span>
                    </div>
                    <div className="flex flex-grow flex-col p-6">
                      <div className="flex items-center gap-2 text-xs text-muted"><Calendar size={13} /> {a.dateLabel} · {a.read}</div>
                      <h3 className="mt-2 font-display text-xl leading-snug">{a.title}</h3>
                      <p className="mt-2 flex-grow text-sm text-muted">{a.excerpt}</p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold-premium">Baca selengkapnya <ArrowRight size={14} /></span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </>
        )}

        {tab === "stories" && (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SUCCESS_STORIES.map((s) => (
              <button key={s.id} onClick={() => setStory(s)} className="card-3d grad-shadow group flex h-full flex-col rounded-3xl border border-line bg-surface p-7 text-left">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-premium"><Building2 size={14} /> {s.industry}</div>
                <h3 className="mt-2 font-display text-xl leading-snug">{s.company}</h3>
                <p className="mt-3 flex items-start gap-2 text-sm text-muted"><Target size={15} className="mt-0.5 shrink-0 text-red-400" /> {s.problem}</p>
                <div className="mt-auto pt-5">
                  <div className="flex flex-wrap gap-2">
                    {s.recommended.slice(0, 3).map((r) => <span key={r} className="rounded-full bg-gold/10 px-2.5 py-1 text-xs text-gold-premium">{r}</span>)}
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-ink transition group-hover:text-gold-premium">Lihat case study <ArrowRight size={14} /></span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <GrowthCTA title="Masalah Anda mungkin sudah pernah kami selesaikan" subtitle="Mulai dari Growth Now Assessment—kami petakan kebutuhan dan rekomendasikan paket yang tepat, gratis." />

      {/* Modal Success Story */}
      <AnimatePresence>
        {story && (
          <motion.div className="fixed inset-0 z-[100] flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setStory(null)}>
            <div className="absolute inset-0 bg-dark/45 backdrop-blur-sm" />
            <motion.div onClick={(e) => e.stopPropagation()} initial={{ y: 24, scale: 0.97, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 24, opacity: 0 }} transition={{ type: "spring", stiffness: 280, damping: 28 }}
              className="glass-strong relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-8">
              <button onClick={() => setStory(null)} className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-dark/10 hover:bg-dark/20"><X size={17} /></button>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold-premium"><Building2 size={14} /> {story.industry}</span>
              <h2 className="mt-2 font-display text-2xl text-ink">{story.company}</h2>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {story.metric.map((m) => (
                  <div key={m.label} className="rounded-xl bg-gold/8 p-3 text-center"><p className="font-display text-lg text-gold-premium">{m.value}</p><p className="text-[0.65rem] text-muted">{m.label}</p></div>
                ))}
              </div>
              <Block icon={Target} color="text-red-500" title="Masalah">{story.problem}</Block>
              <Block icon={CheckCircle2} color="text-blue-500" title="Solusi Solucent">{story.solution}</Block>
              <div className="mt-5">
                <p className="text-sm font-semibold text-ink">Paket / layanan yang direkomendasikan</p>
                <div className="mt-2 flex flex-wrap gap-2">{story.recommended.map((r) => <span key={r} className="rounded-full border border-gold/30 bg-white px-3 py-1.5 text-sm text-ink">{r}</span>)}</div>
              </div>
              <Block icon={TrendingUp} color="text-emerald-500" title="Hasil">{story.result}</Block>
              <Link href="/growth-now" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-5 py-3 text-sm font-semibold text-dark">Punya masalah serupa? Mulai Growth Now <ArrowRight size={15} /></Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TabBtn({ children, on, onClick }: { children: React.ReactNode; on: boolean; onClick: () => void }) {
  return <button onClick={onClick} className={`rounded-full px-6 py-2.5 text-sm font-semibold transition ${on ? "bg-gold-gradient text-dark shadow-gold" : "border border-line bg-surface text-muted hover:border-gold/40"}`}>{children}</button>;
}
function Block({ icon: Icon, color, title, children }: { icon: React.ComponentType<{ size?: number; className?: string }>; color: string; title: string; children: React.ReactNode }) {
  return (
    <div className="mt-5">
      <p className={`flex items-center gap-2 text-sm font-semibold text-ink`}><Icon size={16} className={color} /> {title}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{children}</p>
    </div>
  );
}
