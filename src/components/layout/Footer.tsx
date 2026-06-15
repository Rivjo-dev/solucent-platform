import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-dark text-white/70">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="font-display text-2xl text-white">Solu<span className="text-gold-gradient">cent</span> Group</div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Mitra strategis untuk audit, perpajakan, keuangan, edukasi, dan branding bisnis Indonesia.
            </p>
          </div>
          {[
            { h: "Solucent", l: ["Audit", "Perpajakan", "Akuntansi", "Virtual CFO"] },
            { h: "Fin4Sight Academy", l: ["Business Owner", "Finance Pro", "Corporate Learning"] },
            { h: "SoluSight", l: ["Branding", "Website", "Investor Deck", "Social Media"] },
          ].map((c) => (
            <div key={c.h}>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">{c.h}</h4>
              <ul className="space-y-2.5 text-sm">
                {c.l.map((i) => <li key={i}><Link href="/services" className="hover:text-white">{i}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="gold-rule animate-shimmer my-10" />
        <div className="flex flex-col items-center justify-between gap-4 text-xs md:flex-row">
          <p>© {new Date().getFullYear()} Solucent Group. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-white">Career</Link>
            <Link href="/about" className="hover:text-white">Contact</Link>
            <Link href="#" className="hover:text-white">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
