import {
  LayoutDashboard,
  Target,
  CalendarCheck,
  BookOpenCheck,
  FileWarning,
  BarChart3,
  Settings,
  Search,
  Bell,
  ChevronDown,
  TrendingUp,
  CheckCircle2,
  Clock3,
  Users,
} from "lucide-react";
import { BarChart, AreaChart, DonutChart, ProgressBar } from "./charts";
import { DemoBadge } from "./ui";
import { cn } from "../utils/cn";

const MONTHS = [
  { label: "Sep", value: 52 },
  { label: "Oct", value: 61 },
  { label: "Nov", value: 58 },
  { label: "Dec", value: 70 },
  { label: "Jan", value: 76 },
  { label: "Feb", value: 84 },
  { label: "Mar", value: 88 },
];

const BEHAVIOR_TREND = [42, 48, 45, 55, 62, 68, 74, 79, 84, 88];

const GOALS = [
  { name: "Behavior Goal — On-task engagement", pct: 88, tone: "verda" as const, met: true },
  { name: "SDI Goal — Reading fluency", pct: 82, tone: "amber" as const, met: true },
  { name: "Behavior Goal — Peer interaction", pct: 64, tone: "navy" as const, met: false },
  { name: "Academic Goal — Math problem solving", pct: 71, tone: "sky" as const, met: false },
];

const SIDEBAR = [
  { icon: LayoutDashboard, label: "Overview", active: true },
  { icon: Target, label: "Goals" },
  { icon: CalendarCheck, label: "Attendance" },
  { icon: BookOpenCheck, label: "Academic Progress" },
  { icon: FileWarning, label: "Incidents" },
  { icon: BarChart3, label: "Reports" },
  { icon: Settings, label: "Settings" },
];

export function DashboardMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-panel",
        className
      )}
      role="img"
      aria-label="Illustrative screenshot of The Verda student progress dashboard with sample demonstration data"
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-verda-400" />
        <div className="ml-3 flex min-w-0 items-center gap-2 rounded-md bg-white px-3 py-1 text-[11px] font-medium text-slate-400 ring-1 ring-slate-200">
          <Search className="h-3 w-3 shrink-0" />
          <span className="truncate">app.theverda.org/overview</span>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <Bell className="h-4 w-4 text-slate-400" />
          <span className="grid h-6 w-6 place-items-center rounded-full bg-navy-800 text-[9px] font-bold text-white">JD</span>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden w-44 shrink-0 flex-col gap-1 border-r border-slate-100 bg-slate-50/50 p-3 sm:flex">
          {SIDEBAR.map((item) => (
            <span
              key={item.label}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12px] font-medium",
                item.active ? "bg-navy-900 text-white shadow-soft" : "text-slate-500"
              )}
            >
              <item.icon className="h-3.5 w-3.5" />
              {item.label}
            </span>
          ))}
          <div className="mt-auto rounded-xl bg-gradient-to-br from-verda-600 to-verda-700 p-3 text-white">
            <p className="text-[11px] font-bold leading-snug">Monthly Goal Summary ready</p>
            <p className="mt-1 text-[10px] leading-snug text-verda-100">March overview generated</p>
          </div>
        </aside>

        {/* Main panel */}
        <div className="min-w-0 flex-1 p-4 sm:p-5">
          {/* Header row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-display text-[15px] font-extrabold text-navy-950">Student Progress Overview</p>
              <p className="text-[11px] text-slate-400">March · Academic Year 2025–26</p>
            </div>
            <div className="flex items-center gap-2">
              <DemoBadge />
              <span className="hidden items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-medium text-slate-600 sm:flex">
                <Users className="h-3.5 w-3.5 text-slate-400" />
                Class A · 12 students
                <ChevronDown className="h-3 w-3 text-slate-400" />
              </span>
            </div>
          </div>

          {/* KPI row */}
          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              { label: "Overall Progress", value: "84%", delta: "+6% vs Feb", icon: TrendingUp },
              { label: "Goals on Track", value: "18 / 24", delta: "75% of goals", icon: CheckCircle2 },
              { label: "Attendance", value: "94%", delta: "March average", icon: CalendarCheck },
              { label: "Data Entries", value: "1,284", delta: "This month", icon: Clock3 },
            ].map((kpi) => (
              <div key={kpi.label} className="rounded-xl border border-slate-100 bg-white p-3 shadow-soft">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{kpi.label}</p>
                  <kpi.icon className="h-3.5 w-3.5 text-verda-600" />
                </div>
                <p className="mt-1.5 font-display text-lg font-extrabold leading-none text-navy-950">{kpi.value}</p>
                <p className="mt-1 text-[10px] font-medium text-verda-600">{kpi.delta}</p>
              </div>
            ))}
          </div>

          {/* Charts row */}
          <div className="mt-3 grid gap-3 lg:grid-cols-5">
            <div className="rounded-xl border border-slate-100 bg-white p-3.5 shadow-soft lg:col-span-3">
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-bold text-navy-950">Monthly Goal Progress</p>
                <span className="text-[10px] font-medium text-slate-400">% of goal met</span>
              </div>
              <div className="mt-2">
                <BarChart data={MONTHS} height={132} showTarget highlightIndex={6} />
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-[10px] text-slate-400">
                <span className="inline-block h-2 w-2 rounded-sm bg-amber-400" />
                Amber highlight = goal met at 80% or above
              </p>
            </div>

            <div className="rounded-xl border border-slate-100 bg-white p-3.5 shadow-soft lg:col-span-2">
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-bold text-navy-950">Behavioral Trend</p>
                <span className="rounded-full bg-verda-50 px-2 py-0.5 text-[10px] font-bold text-verda-700">+46%</span>
              </div>
              <div className="mt-2">
                <AreaChart data={BEHAVIOR_TREND} height={132} />
              </div>
              <p className="mt-1 text-[10px] text-slate-400">Weekly average · last 10 weeks</p>
            </div>
          </div>

          {/* Bottom row: goals + attendance */}
          <div className="mt-3 grid gap-3 lg:grid-cols-5">
            <div className="rounded-xl border border-slate-100 bg-white p-3.5 shadow-soft lg:col-span-3">
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-bold text-navy-950">Active Goals — March</p>
                <span className="text-[10px] font-medium text-slate-400">4 of 24 shown</span>
              </div>
              <ul className="mt-3 space-y-3">
                {GOALS.map((g) => (
                  <li key={g.name}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-[11.5px] font-medium text-slate-600">{g.name}</span>
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold",
                          g.met ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-500"
                        )}
                      >
                        {g.pct}%
                      </span>
                    </div>
                    <div className="mt-1.5">
                      <ProgressBar value={g.pct} tone={g.tone} height="h-1.5" />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-3.5 shadow-soft lg:col-span-2">
              <DonutChart value={94} size={104} centerSub="Attendance" />
              <div className="min-w-0 space-y-2.5">
                {[
                  { label: "Present", value: "94%", color: "bg-verda-500" },
                  { label: "Tardy", value: "4%", color: "bg-sky-500" },
                  { label: "Absent", value: "2%", color: "bg-slate-300" },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-2 text-[11px]">
                    <span className={cn("h-2 w-2 shrink-0 rounded-full", row.color)} />
                    <span className="text-slate-500">{row.label}</span>
                    <span className="ml-auto font-bold text-navy-950">{row.value}</span>
                  </div>
                ))}
                <p className="pt-1 text-[10px] leading-snug text-slate-400">Attendance summary · March</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
