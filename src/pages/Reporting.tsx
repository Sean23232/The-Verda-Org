import {
  BarChart3,
  FileText,
  ArrowRight,
  CheckCircle2,
  Eye,
  FileCheck2,
  CalendarRange,
  AlertTriangle,
  TrendingUp,
  Clock3,
  ShieldCheck,
} from "lucide-react";
import { Container, Reveal, SectionHeading, ArrowButton, Button, DemoBadge } from "../components/ui";
import { BarChart, AreaChart, DonutChart, ProgressBar } from "../components/charts";
import type { PageKey } from "../App";
import { cn } from "../utils/cn";

const REPORT_TYPES = [
  {
    icon: BarChart3,
    title: "Goal Summary",
    text: "A monthly overview of goal progress for easy review. When a student is meeting their goal by 80%, the goal highlights to yellow — making progress and intervention effectiveness easy to see.",
    points: ["Monthly goal progress overview", "Yellow highlight at 80% goal achievement", "Easy review for educators and administrators"],
  },
  {
    icon: TrendingUp,
    title: "Progress & Trend Reports",
    text: "Reports based on the data staff collect throughout the school day help teams identify behavioral and academic trends over time and evaluate the effectiveness of interventions.",
    points: ["Behavioral trend identification", "Academic trend identification", "Intervention effectiveness review"],
  },
  {
    icon: FileCheck2,
    title: "IEP & FBA Documentation Support",
    text: "Systematic, regular compilation and reporting of behavioral and academic data supports the proper completion of Individualized Education Plans and Functional Behavior Assessments.",
    points: ["IEP documentation support", "FBA reporting support", "Organized, defensible data"],
  },
  {
    icon: AlertTriangle,
    title: "Manifestation Determination Support",
    text: "Organized incident and behavioral data provides the evidence base needed for manifestation determination meetings.",
    points: ["Structured incident history", "Behavioral data evidence", "Meeting-ready documentation"],
  },
  {
    icon: CalendarRange,
    title: "ESY Monitoring Reports",
    text: "Monitoring and reporting for Extended School Year services, keeping progress data organized throughout the extended year.",
    points: ["ESY progress monitoring", "Extended-year reporting", "Continuity of data"],
  },
  {
    icon: FileText,
    title: "Administrative Review Reports",
    text: "Organized summaries support administrative review and informed decision-making at the school and district level.",
    points: ["School-level oversight", "District-level visibility", "Informed administrative decisions"],
  },
];

const GOAL_ROWS = [
  { goal: "Behavior Goal — On-task engagement", pct: 88, met: true },
  { goal: "SDI Goal — Reading fluency", pct: 82, met: true },
  { goal: "Academic Goal — Math problem solving", pct: 71, met: false },
  { goal: "Behavior Goal — Peer interaction", pct: 64, met: false },
  { goal: "SDI Goal — Written expression", pct: 57, met: false },
  { goal: "Behavior Goal — Task completion", pct: 49, met: false },
];

export function Reporting({ navigate }: { navigate: (p: PageKey) => void }) {
  return (
    <>
      {/* Page hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-mist to-white pt-[76px]">
        <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative pb-16 pt-16 lg:pb-20 lg:pt-24">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-verda-600/20 bg-verda-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-verda-700">
              Reporting
            </span>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-navy-950 sm:text-5xl">
              Reporting That Turns Data Into <span className="text-gradient">Decisions</span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-500">
              The Verda creates many reports based on the data taken by staff throughout the school day — giving
              educators a clear view of student progress and the effectiveness of interventions.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Goal Summary showcase */}
      <section className="bg-white py-16 lg:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                align="left"
                eyebrow="Featured Report"
                title={
                  <>
                    The Goal Summary: <span className="text-gradient">Monthly Progress at a Glance</span>
                  </>
                }
                description="The Goal Summary is a monthly overview of goal progress designed for easy review. When a student is meeting their goal by 80%, the goal highlights to yellow — so progress and the effectiveness of interventions are immediately visible."
              />
              <Reveal delay={150}>
                <ul className="mt-7 space-y-3.5">
                  {[
                    "A monthly overview of progress on every goal",
                    "Yellow highlight when a goal is met at 80% or above",
                    "A great tool for educators to see student progress",
                    "Clear visibility into intervention effectiveness",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2.5 text-[15px] text-slate-600">
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-verda-600" />
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={250} className="mt-8">
                <ArrowButton onClick={() => navigate("demo")}>See It in a Demo</ArrowButton>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={150}>
                <div className="relative">
                  <div className="pointer-events-none absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-amber-400/10 via-transparent to-verda-500/10 blur-2xl" aria-hidden="true" />
                  <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-panel">
                    <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-8 w-8 place-items-center rounded-lg bg-navy-900 text-white">
                          <BarChart3 className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-[13px] font-bold leading-tight text-navy-950">Goal Summary — March</p>
                          <p className="text-[11px] leading-tight text-slate-400">Monthly overview · all goals</p>
                        </div>
                      </div>
                      <DemoBadge />
                    </div>
                    <div className="p-5">
                      <ul className="space-y-2.5">
                        {GOAL_ROWS.map((row) => (
                          <li
                            key={row.goal}
                            className={cn(
                              "rounded-xl px-4 py-3 transition-colors",
                              row.met ? "bg-amber-100/80 ring-1 ring-amber-300/70" : "bg-mist/70 ring-1 ring-line"
                            )}
                          >
                            <div className="flex items-center justify-between gap-3">
                              <span className="truncate text-[13.5px] font-medium text-slate-700">{row.goal}</span>
                              <span className="flex shrink-0 items-center gap-2">
                                {row.met && (
                                  <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wider text-white">
                                    Goal met
                                  </span>
                                )}
                                <span className={cn("text-[13px] font-extrabold", row.met ? "text-amber-800" : "text-slate-500")}>
                                  {row.pct}%
                                </span>
                              </span>
                            </div>
                            <div className="mt-2">
                              <ProgressBar value={row.pct} tone={row.met ? "amber" : "navy"} height="h-2" />
                            </div>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 flex items-start gap-2 text-[12.5px] leading-relaxed text-slate-500">
                        <span className="mt-1 inline-block h-2.5 w-2.5 shrink-0 rounded-sm bg-amber-400 ring-1 ring-amber-500/40" />
                        Yellow highlight = student meeting goal at 80% or above. Sample data shown for illustration.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Reporting dashboard visual */}
      <section className="bg-mist py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Reporting Overview"
            title="A Complete Picture of Progress"
            description="Beyond the Goal Summary, The Verda organizes behavioral, academic, and attendance data into reports that support planning, documentation, and review."
          />
          <Reveal delay={150} className="mt-12">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-panel">
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-5 py-3.5">
                <p className="font-display text-[14px] font-bold text-navy-950">Reporting Overview</p>
                <DemoBadge />
              </div>
              <div className="grid gap-4 p-5 md:grid-cols-3">
                <div className="rounded-2xl border border-slate-100 p-4 shadow-soft">
                  <p className="text-[12.5px] font-bold text-navy-950">Goal Completion by Month</p>
                  <div className="mt-3">
                    <BarChart
                      data={[
                        { label: "Sep", value: 52 },
                        { label: "Oct", value: 61 },
                        { label: "Nov", value: 58 },
                        { label: "Dec", value: 70 },
                        { label: "Jan", value: 76 },
                        { label: "Feb", value: 84 },
                        { label: "Mar", value: 88 },
                      ]}
                      height={150}
                      showTarget
                      highlightIndex={6}
                    />
                  </div>
                  <p className="mt-1 text-[10.5px] text-slate-400">Dashed line = 80% goal threshold</p>
                </div>
                <div className="rounded-2xl border border-slate-100 p-4 shadow-soft">
                  <p className="text-[12.5px] font-bold text-navy-950">Behavioral Progress Trend</p>
                  <div className="mt-3">
                    <AreaChart data={[42, 48, 45, 55, 62, 68, 74, 79, 84, 88]} height={150} />
                  </div>
                  <p className="mt-1 text-[10.5px] text-slate-400">Weekly average · last 10 weeks</p>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="flex flex-1 items-center gap-4 rounded-2xl border border-slate-100 p-4 shadow-soft">
                    <DonutChart value={94} size={96} centerSub="Attendance" />
                    <div className="min-w-0 flex-1 space-y-2">
                      <p className="text-[12.5px] font-bold text-navy-950">Attendance</p>
                      {[
                        { label: "Present", value: "94%", color: "bg-verda-500" },
                        { label: "Tardy", value: "4%", color: "bg-sky-500" },
                        { label: "Absent", value: "2%", color: "bg-slate-300" },
                      ].map((r) => (
                        <div key={r.label} className="flex items-center gap-2 text-[11.5px]">
                          <span className={cn("h-2 w-2 rounded-full", r.color)} />
                          <span className="text-slate-500">{r.label}</span>
                          <span className="ml-auto font-bold text-navy-950">{r.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-100 p-4 shadow-soft">
                    <div className="flex items-center justify-between">
                      <p className="text-[12.5px] font-bold text-navy-950">Reports Generated</p>
                      <span className="rounded-full bg-verda-50 px-2 py-0.5 text-[10.5px] font-bold text-verda-700">March</span>
                    </div>
                    <p className="mt-2 font-display text-2xl font-extrabold text-navy-950">24</p>
                    <p className="text-[11px] text-slate-400">Goal summaries &amp; progress reports</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Report types */}
      <section className="bg-white py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Report Types"
            title="Reports for Every Stage of the Process"
            description="From daily data collection to administrative review, The Verda's reporting supports the full special education workflow."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {REPORT_TYPES.map((r, i) => (
              <Reveal key={r.title} delay={(i % 3) * 90}>
                <article className="card-hover flex h-full flex-col rounded-3xl border border-line bg-white p-7 shadow-soft">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-900 text-white">
                    <r.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-[17px] font-bold text-navy-950">{r.title}</h3>
                  <p className="mt-2 flex-1 text-[14px] leading-relaxed text-slate-500">{r.text}</p>
                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {r.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-[13px] text-slate-600">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-verda-600" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Value strip */}
          <Reveal delay={150} className="mt-14">
            <div className="grid gap-5 rounded-3xl border border-line bg-mist/70 p-8 sm:grid-cols-3 sm:p-10">
              {[
                { icon: Clock3, title: "Less time organizing", text: "Reports are generated from data already collected — reducing manual compilation." },
                { icon: Eye, title: "Better visibility", text: "Progress across students and goals is visible in one organized view." },
                { icon: ShieldCheck, title: "Better-informed decisions", text: "Organized data supports educational planning and administrative review." },
              ].map((v) => (
                <div key={v.title} className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-verda-700 shadow-soft">
                    <v.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-[15.5px] font-bold text-navy-950">{v.title}</h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-slate-500">{v.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={200} className="mt-12 text-center">
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <ArrowButton onClick={() => navigate("demo")}>Request a Demo</ArrowButton>
              <Button variant="secondary" size="lg" onClick={() => navigate("invoice")}>
                Request an Invoice
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
