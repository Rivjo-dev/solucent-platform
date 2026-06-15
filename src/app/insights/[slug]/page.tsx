import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, User, ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { ARTICLES, getArticle } from "@/lib/insights";
import GrowthCTA from "@/components/ui/GrowthCTA";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return { title: "Artikel tidak ditemukan — Solucent" };
  return {
    title: a.metaTitle,
    description: a.metaDescription,
    keywords: a.keywords,
    alternates: { canonical: `/insights/${a.slug}` },
    openGraph: {
      title: a.metaTitle, description: a.metaDescription, type: "article",
      publishedTime: a.date, authors: [a.author], images: [{ url: a.img }],
    },
    twitter: { card: "summary_large_image", title: a.metaTitle, description: a.metaDescription, images: [a.img] },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const related = ARTICLES.filter((x) => x.slug !== a.slug && x.category === a.category).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.metaDescription,
    image: a.img,
    datePublished: a.date,
    dateModified: a.date,
    author: { "@type": "Organization", name: a.author },
    publisher: { "@type": "Organization", name: "Solucent Group" },
    mainEntityOfPage: { "@type": "WebPage", "@id": `/insights/${a.slug}` },
    keywords: a.keywords.join(", "),
  };

  return (
    <article className="min-h-screen bg-cream pb-4 pt-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-3xl px-6">
        <nav className="text-xs text-muted">
          <Link href="/" className="hover:text-ink">Beranda</Link> ·{" "}
          <Link href="/insights" className="hover:text-ink">Insight</Link> ·{" "}
          <span className="text-ink">{a.category}</span>
        </nav>
        <Link href="/insights" className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink"><ArrowLeft size={15} /> Semua artikel</Link>

        <span className="mt-6 inline-block rounded-full bg-gold/12 px-3 py-1 text-xs font-semibold text-gold-premium">{a.category}</span>
        <h1 className="mt-4 font-display text-3xl leading-tight md:text-5xl">{a.title}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5"><User size={14} /> {a.author}</span>
          <span className="inline-flex items-center gap-1.5"><Calendar size={14} /> {a.dateLabel}</span>
          <span className="inline-flex items-center gap-1.5"><Clock size={14} /> {a.read} baca</span>
        </div>

        <img src={a.img} alt={a.title} className="mt-8 h-72 w-full rounded-3xl object-cover" />
        <p className="mt-8 text-lg leading-relaxed text-ink/80">{a.excerpt}</p>

        <div className="mt-6">
          {a.body.map((sec) => (
            <section key={sec.heading} className="mt-8">
              <h2 className="font-display text-2xl text-ink">{sec.heading}</h2>
              {sec.paras.map((p, i) => <p key={i} className="mt-3 leading-relaxed text-ink/80">{p}</p>)}
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-gold/30 bg-gold/8 p-7">
          <h2 className="font-display text-xl">Poin Penting</h2>
          <ul className="mt-4 space-y-2.5">
            {a.takeaways.map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-sm text-ink/85"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-gold-premium" /> {t}</li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col items-start gap-4 rounded-3xl bg-dark p-7 text-white sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-lg">{a.cta.label}</p>
          <Link href="/services" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold-gradient px-5 py-3 text-sm font-semibold text-dark">Lihat Layanan <ArrowRight size={15} /></Link>
        </div>

        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="font-display text-2xl">Artikel terkait</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {related.map((r) => (
                <Link key={r.slug} href={`/insights/${r.slug}`} className="card-3d flex gap-4 rounded-2xl border border-line bg-surface p-4">
                  <img src={r.img} alt={r.title} className="h-16 w-16 shrink-0 rounded-xl object-cover" />
                  <span><span className="text-xs text-muted">{r.dateLabel}</span><span className="mt-1 block font-medium leading-snug text-ink">{r.title}</span></span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="mt-12"><GrowthCTA /></div>
    </article>
  );
}
