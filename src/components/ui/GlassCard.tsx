import { ReactNode } from "react";
export default function GlassCard({ children, className = "", dark = false }:
  { children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <div className={`${dark ? "glass-dark" : "glass"} rounded-3xl shadow-glass ${className}`}>
      {children}
    </div>
  );
}
