"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ReactNode } from "react";

type Variant = "gold" | "dark" | "ghost" | "outline";
const styles: Record<Variant, string> = {
  gold: "bg-gold-gradient text-dark shadow-gold hover:brightness-105",
  dark: "bg-dark text-white hover:bg-dark-card",
  ghost: "bg-white/70 backdrop-blur text-ink border border-line hover:border-gold/40",
  outline: "border border-white/30 text-white hover:bg-white/10",
};

export default function Button({
  children, href, onClick, variant = "gold", className = "", type = "button",
}: {
  children: ReactNode; href?: string; onClick?: () => void;
  variant?: Variant; className?: string; type?: "button" | "submit";
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all ${styles[variant]} ${className}`;
  const inner = <motion.span whileTap={{ scale: 0.97 }} className="inline-flex items-center gap-2">{children}</motion.span>;
  if (href) return <Link href={href} className={cls}>{inner}</Link>;
  return <button type={type} onClick={onClick} className={cls}>{inner}</button>;
}
