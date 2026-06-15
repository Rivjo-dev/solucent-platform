"use client";
import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export type ArtVariant = "money" | "briefcase" | "chart" | "building" | "document" | "growth";

/* Ilustrasi 3D-style (clay) per konteks halaman. Vektor = tajam/HD. */
const ART: Record<ArtVariant, ReactNode> = {
  money: (
    <svg viewBox="0 0 120 120" className="h-full w-full">
      <defs>
        <linearGradient id="a3m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7BD66A" /><stop offset="1" stopColor="#3DA62F" /></linearGradient>
      </defs>
      <ellipse cx="60" cy="104" rx="40" ry="7" fill="#000" opacity="0.12" />
      <g>
        <rect x="22" y="64" width="76" height="26" rx="8" fill="#2E8E22" />
        <rect x="20" y="54" width="80" height="26" rx="8" fill="#46A636" />
        <rect x="18" y="42" width="84" height="28" rx="9" fill="url(#a3m)" stroke="#8FE07E" strokeWidth="2" />
        <ellipse cx="60" cy="56" rx="12" ry="9" fill="#C7F4BC" />
        <circle cx="34" cy="56" r="4.5" fill="#C7F4BC" /><circle cx="86" cy="56" r="4.5" fill="#C7F4BC" />
      </g>
    </svg>
  ),
  briefcase: (
    <svg viewBox="0 0 120 120" className="h-full w-full">
      <defs><linearGradient id="a3b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#33415C" /><stop offset="1" stopColor="#1E2940" /></linearGradient></defs>
      <ellipse cx="60" cy="105" rx="38" ry="6" fill="#000" opacity="0.14" />
      <rect x="44" y="30" width="32" height="16" rx="8" fill="none" stroke="#C9CCD6" strokeWidth="5" />
      <rect x="24" y="42" width="72" height="56" rx="12" fill="url(#a3b)" />
      <rect x="24" y="62" width="72" height="5" fill="#0F1626" opacity="0.5" />
      <rect x="40" y="58" width="13" height="14" rx="5" fill="#F4C430" />
      <rect x="67" y="58" width="13" height="14" rx="5" fill="#F4C430" />
    </svg>
  ),
  chart: (
    <svg viewBox="0 0 120 120" className="h-full w-full">
      <defs><linearGradient id="a3c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9FD0FF" /><stop offset="1" stopColor="#5AA6F0" /></linearGradient></defs>
      <ellipse cx="60" cy="106" rx="36" ry="6" fill="#000" opacity="0.12" />
      <rect x="26" y="24" width="68" height="80" rx="12" fill="url(#a3c)" stroke="#fff" strokeWidth="3" />
      <rect x="38" y="74" width="9" height="18" rx="3" fill="#C9A86A" />
      <rect x="52" y="62" width="9" height="30" rx="3" fill="#B58A3C" />
      <rect x="66" y="50" width="9" height="42" rx="3" fill="#3DA62F" />
      <path d="M36 60 L52 50 L66 40 L82 30" fill="none" stroke="#0F0F0F" strokeWidth="3" strokeLinecap="round" />
      <path d="M82 30 l-9 1 l4 8 z" fill="#0F0F0F" />
    </svg>
  ),
  building: (
    <svg viewBox="0 0 120 120" className="h-full w-full">
      <defs><linearGradient id="a3bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#E2E6EE" /></linearGradient></defs>
      <ellipse cx="60" cy="106" rx="40" ry="6" fill="#000" opacity="0.12" />
      <rect x="30" y="40" width="60" height="58" rx="6" fill="url(#a3bd)" stroke="#CBD2DE" strokeWidth="2" />
      <path d="M26 40 L60 24 L94 40 Z" fill="#C9A86A" />
      <g fill="#9FC3E8">
        <rect x="38" y="50" width="10" height="10" rx="2" /><rect x="55" y="50" width="10" height="10" rx="2" /><rect x="72" y="50" width="10" height="10" rx="2" />
        <rect x="38" y="66" width="10" height="10" rx="2" /><rect x="72" y="66" width="10" height="10" rx="2" />
      </g>
      <rect x="53" y="80" width="14" height="18" rx="2" fill="#B58A3C" />
    </svg>
  ),
  document: (
    <svg viewBox="0 0 120 120" className="h-full w-full">
      <defs><linearGradient id="a3d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#EEF0F4" /></linearGradient></defs>
      <ellipse cx="60" cy="106" rx="34" ry="6" fill="#000" opacity="0.12" />
      <path d="M34 22 H72 L90 40 V98 a4 4 0 0 1-4 4 H34 a4 4 0 0 1-4-4 V26 a4 4 0 0 1 4-4 Z" fill="url(#a3d)" stroke="#D5DAE3" strokeWidth="2" />
      <path d="M72 22 V40 H90 Z" fill="#D5DAE3" />
      <g stroke="#C9A86A" strokeWidth="4" strokeLinecap="round"><line x1="42" y1="56" x2="78" y2="56" /><line x1="42" y1="68" x2="78" y2="68" /><line x1="42" y1="80" x2="66" y2="80" /></g>
      <circle cx="80" cy="86" r="13" fill="#3DA62F" /><path d="M74 86 l4 4 l8-9" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  growth: (
    <svg viewBox="0 0 120 120" className="h-full w-full">
      <defs><linearGradient id="a3g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#D6B57A" /><stop offset="1" stopColor="#B58A3C" /></linearGradient></defs>
      <ellipse cx="60" cy="106" rx="34" ry="6" fill="#000" opacity="0.12" />
      <path d="M40 96 h40 l-5 -26 h-30 z" fill="url(#a3g)" />
      <rect x="44" y="64" width="32" height="9" rx="4" fill="#C9A86A" />
      <path d="M60 64 C60 46 50 40 40 38 C46 50 52 54 60 60 Z" fill="#46A636" />
      <path d="M60 60 C60 40 72 34 84 32 C78 46 70 52 60 58 Z" fill="#3DA62F" />
      <line x1="60" y1="40" x2="60" y2="66" stroke="#2E8E22" strokeWidth="3" strokeLinecap="round" />
    </svg>
  ),
};

export default function Art3D({ variant, className = "h-28 w-28" }: { variant: ArtVariant; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 150, damping: 14 });
  const sy = useSpring(my, { stiffness: 150, damping: 14 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-22, 22]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [18, -18]);

  function move(e: React.MouseEvent) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function leave() { mx.set(0); my.set(0); }

  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={leave} className={className} style={{ perspective: 700 }}>
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="floaty h-full w-full drop-shadow-[0_14px_24px_rgba(15,15,15,0.18)]">
        {ART[variant]}
      </motion.div>
    </div>
  );
}
