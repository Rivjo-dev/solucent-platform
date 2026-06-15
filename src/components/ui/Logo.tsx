"use client";
/* Logo Solucent — matahari terbit (tema "Pelita"), digambar ulang sebagai SVG
   agar tajam di segala ukuran. Plus brand mark untuk tiga brand. */

export function SolucentLogo({ className = "", showTagline = true }: { className?: string; showTagline?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <SunMark className="h-8 w-8 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] font-semibold tracking-[0.14em] text-gold-gradient">
          SOLUCENT
        </span>
        {showTagline && (
          <span className="mt-0.5 text-[0.5rem] font-medium tracking-[0.42em] text-muted">
            TAX &amp; ACCOUNTING
          </span>
        )}
      </span>
    </span>
  );
}

export function SunMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden fill="none">
      <defs>
        <linearGradient id="sunG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D6B57A" />
          <stop offset="0.5" stopColor="#C9A86A" />
          <stop offset="1" stopColor="#B58A3C" />
        </linearGradient>
      </defs>
      <g stroke="url(#sunG)" strokeWidth="3" strokeLinecap="round">
        {/* rays */}
        <line x1="32" y1="6" x2="32" y2="15" />
        <line x1="16" y1="11" x2="20.5" y2="18.5" />
        <line x1="48" y1="11" x2="43.5" y2="18.5" />
        <line x1="7" y1="24" x2="15.5" y2="26.5" />
        <line x1="57" y1="24" x2="48.5" y2="26.5" />
        {/* half sun arc */}
        <path d="M16 40a16 16 0 0 1 32 0" fill="none" />
        {/* base line */}
        <line x1="10" y1="46" x2="54" y2="46" />
      </g>
    </svg>
  );
}

/* Ikon kecil per brand untuk mega-menu & footer */
export function BrandMark({ brand, className = "h-9 w-9" }: { brand: "Solucent" | "Fin4Sight Academy" | "SoluSight"; className?: string }) {
  if (brand === "Fin4Sight Academy")
    return (
      <span className={`grid place-items-center rounded-xl bg-gold-gradient text-dark ${className}`}>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v3.99l7 3.83 7-3.83v-3.99l-7 3.82-7-3.82z" /></svg>
      </span>
    );
  if (brand === "SoluSight")
    return (
      <span className={`grid place-items-center rounded-xl bg-gold-gradient text-dark ${className}`}>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 3.5c1.2 0 1.2 2 0 2s-1.2-2 0-2zM7 9c1.2 0 1.2 2 0 2S5.8 9 7 9zm10 0c1.2 0 1.2 2 0 2s-1.2-2 0-2zM12 18c-2.5 0-4.5-1.6-5.2-3.8C8 15.4 10 16 12 16s4-.6 5.2-1.8C16.5 16.4 14.5 18 12 18z" /></svg>
      </span>
    );
  return (
    <span className={`grid place-items-center rounded-xl bg-gold-gradient text-dark ${className}`}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M12 1 3 5v6c0 5 3.8 9.7 9 11 5.2-1.3 9-6 9-11V5l-9-4zm-1.2 15-3.5-3.5 1.4-1.4 2.1 2.1 4.9-4.9 1.4 1.4-6.3 6.3z" /></svg>
    </span>
  );
}

/* =========================================================
   LOGO HD per brand (vektor — tajam di segala ukuran).
   Dipakai sebagai "gambar" di kartu brand.
   ========================================================= */

export function Fin4SightLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className="flex items-center font-sans text-[1.6rem] font-extrabold tracking-tight">
        <span style={{ color: "#16365B" }}>Fin</span>
        <span className="mx-[1px] grid h-[1.45rem] w-[1.45rem] place-items-center rounded-[6px] text-[1.15rem] text-white" style={{ background: "#2BA84A" }}>4</span>
        <span style={{ color: "#16365B" }}>sight</span>
      </span>
      <span className="mt-1 text-[0.5rem] font-semibold tracking-[0.42em]" style={{ color: "#5B6B7B" }}>ACADEMY</span>
    </span>
  );
}

export function SoluSightLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center font-sans text-[1.6rem] font-extrabold tracking-tight ${className}`}>
      <span style={{ color: "#A7ADB4" }}>SOLU</span>
      <svg viewBox="0 0 24 30" className="mx-[2px] h-[1.5rem] w-[1.2rem]" fill="none" aria-hidden>
        <g stroke="#F4B400" strokeWidth="1.6" strokeLinecap="round">
          <line x1="12" y1="1.5" x2="12" y2="4.5" />
          <line x1="4" y1="4" x2="6" y2="6.5" />
          <line x1="20" y1="4" x2="18" y2="6.5" />
          <line x1="1.5" y1="11" x2="4.5" y2="11" />
          <line x1="19.5" y1="11" x2="22.5" y2="11" />
        </g>
        <circle cx="12" cy="13" r="6.2" fill="#FFD24D" stroke="#E8821E" strokeWidth="1.2" />
        <rect x="8.8" y="19" width="6.4" height="2" rx="1" fill="#E8821E" />
        <rect x="9.6" y="21.6" width="4.8" height="2" rx="1" fill="#E8821E" />
        <rect x="10.4" y="24.2" width="3.2" height="2" rx="1" fill="#C9701A" />
      </svg>
      <span style={{ color: "#E8821E" }}>SIGHT</span>
    </span>
  );
}

/* Pilih logo lockup sesuai brand (untuk kartu/section). */
export function BrandLogo({ brand, className = "" }: { brand: "Solucent" | "Fin4Sight Academy" | "SoluSight"; className?: string }) {
  if (brand === "Fin4Sight Academy") return <Fin4SightLogo className={className} />;
  if (brand === "SoluSight") return <SoluSightLogo className={className} />;
  return <SolucentLogo className={className} />;
}
