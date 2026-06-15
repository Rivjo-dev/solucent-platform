"use client";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, Legend, Tooltip } from "recharts";
import { DollarSign, Users, TrendingUp, Gem, Eye, MousePointerClick, MessageCircle, ClipboardCheck } from "lucide-react";
import { idr } from "@/lib/format";

const revenue = [
  { m: "Jan", actual: 180, proj: 175 }, { m: "Feb", actual: 200, proj: 195 }, { m: "Mar", actual: 215, proj: 205 },
  { m: "Apr", actual: 210, proj: 220 }, { m: "Mei", actual: 198, proj: 230 }, { m: "Jun", actual: 220, proj: 245 },
  { m: "Jul", actual: 248, proj: 260 }, { m: "Agu", actual: 262, proj: 280 }, { m: "Sep", actual: 290, proj: 300 },
  { m: "Okt", actual: 305, proj: 330 }, { m: "Nov", actual: 320, proj: 360 }, { m: "Des", actual: 340, proj: 400 },
];
const demand = [
  { name: "Tax Advisory", value: 35, color: "#0F0F0F" }, { name: "Audit & Risk", value: 25, color: "#C9A86A" },
  { name: "Strategy", value: 20, color: "#9A9A9A" }, { name: "Legal & Lainnya", value: 20, color: "#E0DCD2" },
];
const engagement = [
  { d: "Sen", logins: 32, chat: 18 }, { d: "Sel", logins: 45, chat: 25 }, { d: "Rab", logins: 41, chat: 38 },
  { d: "Kam", logins: 52, chat: 22 }, { d: "Jum", logins: 30, chat: 20 },
];
const consultants = [
  { n: "Eleanor Vance", role: "Senior Partner", pillar: "Tax Advisory", count: 24, rate: 98 },
  { n: "Arthur Penhaligon", role: "Director", pillar: "Audit & Risk", count: 19, rate: 92 },
  { n: "Marcus Wei", role: "Principal", pillar: "Strategy", count: 31, rate: 85 },
];

export default function AdminAnalytics() {
  return (
    <div className="mx-auto max-w-6xl">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-premium">Executive Insights</p>
      <h1 className="mt-1 font-display text-4xl">Performance Overview</h1>

      {/* KPI cards */}
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi dark icon={DollarSign} label="Total Revenue" value={idr(2480000000)} delta="+14.2%" up />
        <Kpi icon={Users} label="Active Clients" value="142" delta="Stable" />
        <Kpi icon={TrendingUp} label="Lead Conversion" value="28.5%" delta="+2.4%" up />
        <Kpi icon={Gem} label="Avg Project Value" value={idr(17500000)} delta="-1.1%" />
      </div>

      {/* Revenue growth */}
      <Card className="mt-6">
        <div className="mb-4 flex items-center justify-between">
          <div><h3 className="font-display text-xl">Revenue Growth</h3><p className="text-sm text-muted">Tren pendapatan bulanan seluruh pilar layanan.</p></div>
          <Legend2 />
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenue} margin={{ left: -18, right: 8, top: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEE" vertical={false} />
              <XAxis dataKey="m" tick={{ fontSize: 11, fill: "#9A9A9A" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9A9A9A" }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Line type="monotone" dataKey="proj" stroke="#C9A86A" strokeWidth={2} strokeDasharray="6 5" dot={false} />
              <Line type="monotone" dataKey="actual" stroke="#0F0F0F" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Visitor & email analytics */}
      <h2 className="mt-8 font-display text-2xl">Akuisisi & Keterlibatan</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi icon={Eye} label="Pengunjung (30 hari)" value="12.480" delta="+8.6%" up />
        <Kpi icon={MousePointerClick} label="Klik Email / CTA" value="1.932" delta="+12.0%" up />
        <Kpi icon={MessageCircle} label="Klik WhatsApp" value="864" delta="+5.3%" up />
        <Kpi icon={ClipboardCheck} label="Assessment Selesai" value="318" delta="+19.4%" up />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="font-display text-xl">Service Demand Distribution</h3>
          <div className="mt-3 flex items-center gap-6">
            <div className="relative h-44 w-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart><Pie data={demand} innerRadius={52} outerRadius={72} dataKey="value" paddingAngle={3} stroke="none">{demand.map((e, i) => <Cell key={i} fill={e.color} />)}</Pie></PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"><span className="font-display text-2xl">100%</span><span className="text-[0.6rem] uppercase tracking-wider text-muted">Global Reach</span></div>
            </div>
            <ul className="flex-1 space-y-2 text-sm">
              {demand.map((d) => (
                <li key={d.name} className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-sm" style={{ background: d.color }} /> {d.name}</span>
                  <span className="font-semibold">{d.value}%</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        <Card>
          <h3 className="font-display text-xl">Client Engagement</h3>
          <div className="mt-3 h-44">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={engagement} margin={{ left: -22, top: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEE" vertical={false} />
                <XAxis dataKey="d" tick={{ fontSize: 11, fill: "#9A9A9A" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9A9A9A" }} axisLine={false} tickLine={false} />
                <Tooltip /><Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="logins" name="Logins" fill="#0F0F0F" radius={[3, 3, 0, 0]} />
                <Bar dataKey="chat" name="Chat" fill="#C9A86A" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Top consultants */}
      <Card className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-display text-xl">Top Performing Consultants</h3>
          <button className="rounded-lg border border-line px-3 py-1.5 text-xs font-medium hover:bg-line/40">View Full Report</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="border-b border-line text-left text-xs uppercase tracking-wider text-muted">
              <th className="py-2">Consultant</th><th className="py-2">Pillar</th><th className="py-2">Projects</th><th className="py-2">Success Rate</th>
            </tr></thead>
            <tbody>
              {consultants.map((c) => (
                <tr key={c.n} className="border-b border-line/60">
                  <td className="py-3"><p className="font-medium text-ink">{c.n}</p><p className="text-xs text-muted">{c.role}</p></td>
                  <td className="py-3"><span className="rounded bg-line/60 px-2 py-1 text-xs">{c.pillar}</span></td>
                  <td className="py-3 font-medium">{c.count}</td>
                  <td className="py-3"><div className="flex items-center gap-2"><div className="h-1.5 w-24 rounded-full bg-line"><div className="h-full rounded-full bg-gold-gradient" style={{ width: `${c.rate}%` }} /></div><span className="text-xs font-medium">{c.rate}%</span></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-line bg-surface p-6 ${className}`}>{children}</div>;
}
function Kpi({ icon: Icon, label, value, delta, up, dark }: { icon: React.ComponentType<{ size?: number; className?: string }>; label: string; value: string; delta: string; up?: boolean; dark?: boolean }) {
  return (
    <div className={`rounded-2xl border p-5 ${dark ? "border-dark bg-dark text-white" : "border-line bg-surface"}`}>
      <div className="flex items-center justify-between">
        <Icon size={18} className={dark ? "text-gold" : "text-gold-premium"} />
        <span className={`text-xs font-semibold ${up ? "text-emerald-500" : dark ? "text-white/60" : "text-muted"}`}>{delta}</span>
      </div>
      <p className={`mt-3 text-xs uppercase tracking-wider ${dark ? "text-white/55" : "text-muted"}`}>{label}</p>
      <p className="mt-1 font-display text-2xl">{value}</p>
    </div>
  );
}
function Legend2() {
  return <div className="flex items-center gap-4 text-xs text-muted"><span className="flex items-center gap-1.5"><span className="h-2 w-4 rounded bg-gold" /> Projection</span><span className="flex items-center gap-1.5"><span className="h-2 w-4 rounded bg-dark" /> Actual</span></div>;
}
