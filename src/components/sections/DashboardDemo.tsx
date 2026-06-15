"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { AreaChart, Area, ResponsiveContainer, PieChart, Pie, Cell, XAxis, Tooltip } from "recharts";
import { TrendingUp, ShieldCheck, Wallet, ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";

const PERIODS = ["30 Hari", "Kuartal", "YTD"] as const;
const SERIES: Record<string, { m: string; v: number }[]> = {
  "30 Hari": [{ m: "W1", v: 42 }, { m: "W2", v: 48 }, { m: "W3", v: 45 }, { m: "W4", v: 58 }],
  "Kuartal": [{ m: "Jan", v: 120 }, { m: "Feb", v: 145 }, { m: "Mar", v: 138 }, { m: "Apr", v: 172 }],
  "YTD": [{ m: "Q1", v: 380 }, { m: "Q2", v: 430 }, { m: "Q3", v: 470 }, { m: "Q4", v: 540 }],
};
const KPI: Record<string, { revenue: string; growth: string }> = {
  "30 Hari": { revenue: "Rp 248 jt", growth: "+8,6%" },
  "Kuartal": { revenue: "Rp 1,2 M", growth: "+14,2%" },
  "YTD": { revenue: "Rp 4,8 M", growth: "+22,4%" },
};
const donut = [
  { name: "Pajak", value: 40, color: "#0F0F0F" }, { name: "Akuntansi", value: 30, color: "#C9A86A" },
  { name: "Advisory", value: 20, color: "#B58A3C" }, { name: "Lainnya", value: 10, color: "#E0DCD2" },
];

export default function DashboardDemo() {
  const [p, setP] = useState<(typeof PERIODS)[number]>("Kuartal");
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-premium">Dashboard Demo</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Lihat kesehatan bisnis Anda dalam satu layar</h2>
          <p className="mt-4 text-muted">Pantau skor finansial, kepatuhan pajak, dan tren pendapatan secara real-time. Inilah cuplikan pengalaman yang Anda dapatkan bersama Solucent.</p>
          <ul className="mt-6 space-y-2.5 text-sm text-ink/80">
            {["Skor kesehatan finansial & audit", "Tren pendapatan aktual vs proyeksi", "Distribusi layanan & status kepatuhan"].map((t) => (
              <li key={t} className="flex items-center gap-2"><ArrowUpRight size={16} className="text-gold-premium" /> {t}</li>
            ))}
          </ul>
          <Button href="/growth-now" variant="gold" className="mt-7">Coba Growth Now <ArrowUpRight size={16} /></Button>
        </div>

        {/* Frame dashboard */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="card-3d overflow-hidden rounded-3xl border border-line bg-surface shadow-lift">
          <div className="flex items-center gap-1.5 border-b border-line bg-cream/60 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" /><span className="h-2.5 w-2.5 rounded-full bg-yellow-400" /><span className="h-2.5 w-2.5 rounded-full bg-green-400" />
            <span className="ml-3 text-xs text-muted">portal.solucent.id</span>
          </div>
          <div className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg">Performance Overview</h3>
              <div className="flex rounded-full border border-line p-0.5">
                {PERIODS.map((x) => (
                  <button key={x} onClick={() => setP(x)} className={`rounded-full px-2.5 py-1 text-[0.7rem] font-medium transition ${p === x ? "bg-dark text-white" : "text-muted"}`}>{x}</button>
                ))}
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <Mini icon={Wallet} label="Pendapatan" value={KPI[p].revenue} />
              <Mini icon={TrendingUp} label="Pertumbuhan" value={KPI[p].growth} up />
              <Mini icon={ShieldCheck} label="Kepatuhan" value="98%" />
            </div>
            <div className="mt-4 h-40 rounded-2xl border border-line p-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={SERIES[p]} margin={{ top: 8, right: 6, left: 6, bottom: 0 }}>
                  <defs><linearGradient id="dd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C9A86A" stopOpacity={0.5} /><stop offset="1" stopColor="#C9A86A" stopOpacity={0} /></linearGradient></defs>
                  <XAxis dataKey="m" tick={{ fontSize: 10, fill: "#9A9A9A" }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="v" stroke="#B58A3C" strokeWidth={2.5} fill="url(#dd)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex items-center gap-4 rounded-2xl border border-line p-3">
              <div className="relative h-20 w-20">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart><Pie data={donut} innerRadius={24} outerRadius={36} dataKey="value" paddingAngle={3} stroke="none">{donut.map((d, i) => <Cell key={i} fill={d.color} />)}</Pie></PieChart>
                </ResponsiveContainer>
              </div>
              <ul className="flex-1 space-y-1 text-xs">
                {donut.map((d) => <li key={d.name} className="flex items-center justify-between"><span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: d.color }} /> {d.name}</span><span className="font-semibold">{d.value}%</span></li>)}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Mini({ icon: Icon, label, value, up }: { icon: typeof Wallet; label: string; value: string; up?: boolean }) {
  return (
    <div className="rounded-2xl border border-line p-3">
      <Icon size={15} className="text-gold-premium" />
      <p className="mt-2 text-[0.65rem] uppercase tracking-wider text-muted">{label}</p>
      <p className={`font-display text-base ${up ? "text-emerald-600" : "text-ink"}`}>{value}</p>
    </div>
  );
}
