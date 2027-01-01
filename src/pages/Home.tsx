import { useState } from "react";
import {
  ArrowRight,
  Play,
  ClipboardList,
  LineChart,
  FileText,
  Target,
  GraduationCap,
  CalendarCheck,
  AlertTriangle,
  BarChart3,
  FileCheck2,
  CalendarRange,
  Clock3,
  Eye,
  FileSpreadsheet,
  Building2,
  Landmark,
  Briefcase,
  Users,
  CheckCircle2,
  Sparkles,
  MousePointerClick,
  ShieldCheck,
  CreditCard,
  FileSignature,
  ChevronRight,
} from "lucide-react";
import { Container, Reveal, SectionHeading, ArrowButton, Button, DemoBadge } from "../components/ui";
import { DashboardMockup } from "../components/DashboardMockup";
import { BarChart, DonutChart, ProgressBar } from "../components/charts";
import type { PageKey } from "../App";
import { cn } from "../utils/cn";

const VIMEO_EMBED = "https://player.vimeo.com/video/939681206?h=29127a5a44&autoplay=1&title=0&portrait=0&byline=0&badge=0&loop=0&muted=0&controls=1";
const VIMEO_THUMB = "https://i.vimeocdn.com/video/1841637164-8422407ca1c87746130e0a45299a233828c758c7e1edc203b63bf9c48b9a5cf0-d_1920x1080?r=pad";

export function Home({ navigate }: { navigate: (p: PageKey) => void }) {
  return (
    <>
      <Hero navigate={navigate} />
      <Challenges />
      <HowItWorks navigate={navigate} />
      <Features navigate={navigate} />
      <DashboardExperience navigate={navigate} />
      <Audiences />
      <VideoSection navigate={navigate} />
      <PurchaseSection navigate={navigate} />
      <AboutSection navigate={navigate} />
      <FinalCta navigate={navigate} />
    </>
  );
}

/* ================================================================== */
/*  SECTION 2 — HERO                                                   */
/* ================================================================== */
function Hero({ navigate }: { navigate: (p: PageKey) => void }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-mist via-white to-white pt-[76px]">
      <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 right-[-10%] h-[480px] w-[480px] rounded-full bg-verda-400/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-[-8%] top-40 h-[380px] w-[380px] rounded-full bg-navy-400/10 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative grid items-center gap-14 pb-20 pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-20">
        {/* Copy */}
        <div className="lg:col-span-5">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-navy-900/10 bg-white px-3.5 py-1.5 text-[12px] font-semibold text-navy-800 shadow-soft">
              <Sparkles className="h-3.5 w-3.5 text-verda-600" />
              Versatile Education Reporting and Data Analysis
            </span>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.06] tracking-tight text-navy-950 sm:text-5xl lg:text-[3.4rem]">
              Better Data. <span className="text-gradient">Clearer Insights.</span> Stronger Special Education
              Support.
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-500">
              Make student progress easier to track, understand, and report. The Verda helps special education
              teams simplify daily behavioral and academic data collection while gaining meaningful insights into
              student goals and progress.
            </p>
          </Reveal>
          <Reveal delay={270}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ArrowButton onClick={() => navigate("demo")}>Request a Demo</ArrowButton>
              <Button variant="secondary" size="lg" onClick={() => navigate("features")}>
                Explore the Platform
              </Button>
            </div>
          </Reveal>
          <Reveal delay={360}>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] font-medium text-slate-500">
              {["Behavioral & academic goal tracking", "IEP, FBA & ESY reporting support", "Built on 24 years of piloted systems"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-verda-600" />
                    {t}
                  </li>
                )
              )}
            </ul>
          </Reveal>
        </div>

        {/* Dashboard visual */}
        <div className="relative lg:col-span-7">
          <Reveal delay={200} className="relative">
            <div className="animate-float-slow">
              <DashboardMockup />
            </div>
            {/* Floating accent cards */}
            <div className="animate-float absolute -left-4 top-10 hidden rounded-2xl border border-slate-200/80 bg-white/95 p-3.5 shadow-lift backdrop-blur md:block lg:-left-8">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-amber-100 text-amber-600">
                  <Target className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-[12px] font-bold text-navy-950">Goal met at 80%</p>
                  <p className="text-[11px] text-slate-400">Highlighted in Goal Summary</p>
                </div>
              </div>
            </div>
            <div className="animate-float absolute -right-3 bottom-8 hidden rounded-2xl border border-slate-200/80 bg-white/95 p-3.5 shadow-lift backdrop-blur md:block lg:-right-6" style={{ animationDelay: "1.4s" }}>
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-verda-100 text-verda-700">
                  <FileText className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-[12px] font-bold text-navy-950">Monthly report ready</p>
                  <p className="text-[11px] text-slate-400">Goal Summary · March</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* ================================================================== */
/*  SECTION 3 — CHALLENGES + VALUE PROPOSITION                         */
/* ================================================================== */
const CHALLENGES = [
  {
    icon: Clock3,
    title: "Daily data collection can be time-consuming",
    text: "Staff are expected to record behavioral and academic data throughout the school day — often on top of teaching, without a system designed for the classroom.",
  },
  {
    icon: Target,
    title: "Individualized goals require consistency",
    text: "Every student has unique behavioral and academic goals. Tracking them accurately, day after day, demands a consistent and reliable process.",
  },
  {
    icon: Eye,
    title: "Progress across students is hard to review",
    text: "Reviewing progress for multiple students at once — and spotting who needs attention — is difficult when information is scattered across paper and spreadsheets.",
  },
  {
    icon: FileSpreadsheet,
    title: "Meeting documentation needs organized data",
    text: "IEP meetings, manifestation determination reviews, and FBA documentation all depend on well-organized, defensible data compiled over time.",
  },
  {
    icon: LineChart,
    title: "Trends and interventions need reliable reporting",
    text: "Identifying behavioral and academic trends — and evaluating whether interventions are working — requires reporting that is timely and trustworthy.",
  },
];

const VALUE_PILLARS = [
  {
    icon: MousePointerClick,
    title: "Simplify Daily Data Collection",
    text: "A system designed for daily classroom use makes it easier for staff to record behavioral, academic, attendance, and goal data throughout the school day — without adding to their workload.",
  },
  {
    icon: LineChart,
    title: "Monitor Student Progress",
    text: "Organized, up-to-date information helps educators monitor each student's progress toward individualized goals and recognize trends earlier, across the whole caseload.",
  },
  {
    icon: FileText,
    title: "Make Reporting More Efficient",
    text: "Reports generated from the data staff already collect support educational planning, documentation, and administrative review — with less time spent organizing information by hand.",
  },
];

function Challenges() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="The Challenge"
          title={
            <>
              Designed Around the Real Demands of <span className="text-gradient">Special Education</span>
            </>
          }
          description="Student data is a legally required component of special education services. The Verda was built to address the practical challenges that come with collecting, organizing, and reporting that data."
        />

        {/* Challenge list */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CHALLENGES.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <article className="card-hover group h-full rounded-2xl border border-line bg-mist/60 p-5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-navy-800 shadow-soft transition-colors duration-300 group-hover:bg-navy-900 group-hover:text-white">
                  <c.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-[15px] font-bold leading-snug text-navy-950">{c.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-500">{c.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Value pillars */}
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {VALUE_PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <article className="card-hover relative h-full overflow-hidden rounded-3xl border border-line bg-white p-8 shadow-soft">
                <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-gradient-to-br from-verda-50 to-transparent" aria-hidden="true" />
                <span className="relative grid h-13 w-13 place-items-center rounded-2xl bg-gradient-to-br from-navy-800 to-navy-950 text-white shadow-lift">
                  <p.icon className="h-6 w-6" />
                </span>
                <h3 className="relative mt-6 font-display text-xl font-extrabold tracking-tight text-navy-950">{p.title}</h3>
                <p className="relative mt-3 leading-relaxed text-slate-500">{p.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ================================================================== */
/*  SECTION 4 — HOW IT WORKS                                           */
/* ================================================================== */
const STEPS = [
  {
    icon: ClipboardList,
    step: "Step 1",
    title: "Collect",
    text: "Staff record behavioral, academic, attendance, and individualized goal data throughout the school day — using a system designed to be intuitive and easy to use in the classroom.",
  },
  {
    icon: LineChart,
    step: "Step 2",
    title: "Analyze",
    text: "The platform organizes the collected information to help educators monitor progress toward each student's goals and identify behavioral and academic trends over time.",
  },
  {
    icon: FileText,
    step: "Step 3",
    title: "Report",
    text: "Generate useful summaries and reports that support educational planning, documentation, and administrative review — including the monthly Goal Summary.",
  },
];

function HowItWorks({ navigate }: { navigate: (p: PageKey) => void }) {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-28">
      <div className="dark-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[720px] -translate-x-1/2 rounded-full bg-verda-500/10 blur-3xl" aria-hidden="true" />
      <Container className="relative">
        <SectionHeading
          dark
          eyebrow="How It Works"
          title="A Simple Flow, From Daily Data to Meaningful Reports"
          description="The Verda is built around three straightforward stages that mirror how special education teams already work."
        />

        <div className="relative mt-16 grid gap-6 lg:grid-cols-3">
          {/* Connector */}
          <div className="pointer-events-none absolute left-0 right-0 top-16 hidden h-px bg-gradient-to-r from-transparent via-verda-400/40 to-transparent lg:block" aria-hidden="true" />
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 130}>
              <article className="group relative h-full rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur transition-all duration-500 hover:border-verda-400/30 hover:bg-white/[0.07]">
                <div className="flex items-center justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-verda-500 to-verda-700 text-white shadow-lift transition-transform duration-500 group-hover:scale-110">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <span className="font-display text-5xl font-extrabold text-white/10 transition-colors duration-500 group-hover:text-verda-400/25">
                    0{i + 1}
                  </span>
                </div>
                <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.2em] text-verda-300">{s.step}</p>
                <h3 className="mt-1.5 font-display text-2xl font-extrabold text-white">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-navy-200/80">{s.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mt-12 text-center">
          <Button variant="light" size="lg" onClick={() => navigate("how")}>
            See How It Works in Detail
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}

/* ================================================================== */
/*  SECTION 5 — FEATURE SHOWCASE                                       */
/* ================================================================== */
const FEATURES = [
  {
    icon: Target,
    title: "Behavioral Goal Tracking",
    text: "Monitor behavioral goals and identify student progress toward individualized targets.",
    accent: "from-verda-500 to-verda-600",
  },
  {
    icon: GraduationCap,
    title: "Academic Progress Monitoring",
    text: "Track academic performance and individualized learning objectives over time.",
    accent: "from-navy-600 to-navy-800",
  },
  {
    icon: FileCheck2,
    title: "SDI Goal Tracking",
    text: "Organize and monitor Specially Designed Instruction goals in one place.",
    accent: "from-sky-600 to-navy-700",
  },
  {
    icon: CalendarCheck,
    title: "Attendance Tracking",
    text: "Maintain organized, reliable attendance information for every student.",
    accent: "from-teal-600 to-verda-700",
  },
  {
    icon: AlertTriangle,
    title: "Incident Reporting",
    text: "Record and review behavioral incidents with structured, consistent documentation.",
    accent: "from-amber-500 to-orange-600",
  },
  {
    icon: BarChart3,
    title: "Student Progress Reports",
    text: "Access organized information that helps you better understand student progress.",
    accent: "from-navy-700 to-navy-900",
  },
  {
    icon: FileText,
    title: "IEP and FBA Support",
    text: "Support data organization and reporting for Individualized Education Programs and Functional Behavior Assessments.",
    accent: "from-verda-600 to-teal-700",
  },
  {
    icon: CalendarRange,
    title: "ESY Monitoring",
    text: "Support monitoring and reporting for Extended School Year services.",
    accent: "from-indigo-600 to-navy-800",
  },
];

function Features({ navigate }: { navigate: (p: PageKey) => void }) {
  return (
    <section className="bg-mist py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Platform Features"
          title={
            <>
              Everything Your Special Education Team Needs to <span className="text-gradient">Track Progress</span>
            </>
          }
          description="The Verda brings the daily data your team already collects together into one organized system — designed specifically for behavioral and academic tracking in special education."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 4) * 80}>
              <article className="card-hover group flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-soft">
                <span className={cn("grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-soft transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3", f.accent)}>
                  <f.icon className="h-5.5 w-5.5" />
                </span>
                <h3 className="mt-5 font-display text-[16.5px] font-bold leading-snug text-navy-950">{f.title}</h3>
                <p className="mt-2 flex-1 text-[14px] leading-relaxed text-slate-500">{f.text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-verda-700 opacity-0 transition-all duration-300 group-hover:opacity-100">
                  Learn more <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150} className="mt-12 text-center">
          <Button variant="secondary" size="lg" onClick={() => navigate("features")}>
            Explore All Features
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}

/* ================================================================== */
/*  SECTION 6 — DASHBOARD EXPERIENCE                                   */
/* ================================================================== */
const GOAL_SUMMARY_ROWS = [
  { goal: "Behavior Goal — On-task engagement", pct: 88, met: true },
  { goal: "SDI Goal — Reading fluency", pct: 82, met: true },
  { goal: "Academic Goal — Math problem solving", pct: 71, met: false },
  { goal: "Behavior Goal — Peer interaction", pct: 64, met: false },
  { goal: "SDI Goal — Written expression", pct: 57, met: false },
];

function DashboardExperience({ navigate }: { navigate: (p: PageKey) => void }) {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="pointer-events-none absolute right-[-12%] top-24 h-[420px] w-[420px] rounded-full bg-navy-400/[0.07] blur-3xl" aria-hidden="true" />
      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Copy + Goal Summary highlight */}
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="The Dashboard Experience"
              title={
                <>
                  Turn Daily Data Into <span className="text-gradient">Meaningful Progress</span>
                </>
              }
              description="Organize the information your team collects every day and make it easier to review progress, recognize trends, and evaluate the effectiveness of interventions."
            />

            <Reveal delay={150} className="mt-9">
              <div className="rounded-3xl border border-line bg-mist/70 p-6 shadow-soft">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-navy-900 text-white">
                      <BarChart3 className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-display text-[15px] font-bold text-navy-950">Goal Summary</p>
                      <p className="text-[12px] text-slate-400">Monthly overview of goal progress</p>
                    </div>
                  </div>
                  <DemoBadge />
                </div>
                <ul className="mt-5 space-y-3">
                  {GOAL_SUMMARY_ROWS.map((row) => (
                    <li
                      key={row.goal}
                      className={cn(
                        "rounded-xl px-3.5 py-2.5 transition-colors",
                        row.met ? "bg-amber-100/80 ring-1 ring-amber-300/60" : "bg-white ring-1 ring-line"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-[13px] font-medium text-slate-700">{row.goal}</span>
                        <span className={cn("shrink-0 text-[12px] font-extrabold", row.met ? "text-amber-800" : "text-slate-500")}>
                          {row.pct}%
                        </span>
                      </div>
                      <div className="mt-1.5">
                        <ProgressBar value={row.pct} tone={row.met ? "amber" : "navy"} height="h-1.5" />
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex items-start gap-2 text-[12.5px] leading-relaxed text-slate-500">
                  <span className="mt-1 inline-block h-2.5 w-2.5 shrink-0 rounded-sm bg-amber-400 ring-1 ring-amber-500/40" />
                  When a student is meeting their goal by 80%, the goal highlights to yellow — making progress and
                  the effectiveness of interventions easy to see at a glance.
                </p>
              </div>
            </Reveal>

            <Reveal delay={250} className="mt-8">
              <Button variant="secondary" size="lg" onClick={() => navigate("reporting")}>
                Explore Reporting
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Reveal>
          </div>

          {/* Large dashboard showcase */}
          <div className="lg:col-span-7">
            <Reveal delay={150}>
              <div className="relative">
                <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-verda-500/10 via-transparent to-navy-500/10 blur-2xl" aria-hidden="true" />
                <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-panel">
                  {/* App header */}
                  <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-navy-900 text-white">
                        <BarChart3 className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[13px] font-bold leading-tight text-navy-950">Reporting Overview</p>
                        <p className="text-[11px] leading-tight text-slate-400">Behavioral &amp; academic trends</p>
                      </div>
                    </div>
                    <DemoBadge />
                  </div>

                  <div className="grid gap-4 p-5 sm:grid-cols-2">
                    <div className="rounded-2xl border border-slate-100 p-4 shadow-soft">
                      <div className="flex items-center justify-between">
                        <p className="text-[12.5px] font-bold text-navy-950">Goal Completion by Month</p>
                        <span className="rounded-full bg-verda-50 px-2 py-0.5 text-[10.5px] font-bold text-verda-700">+36 pts</span>
                      </div>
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

                    <div className="flex flex-col gap-4">
                      <div className="flex flex-1 items-center gap-4 rounded-2xl border border-slate-100 p-4 shadow-soft">
                        <DonutChart value={94} size={104} centerSub="Attendance" />
                        <div className="min-w-0 flex-1 space-y-2">
                          <p className="text-[12.5px] font-bold text-navy-950">Attendance Summary</p>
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
                          <p className="text-[12.5px] font-bold text-navy-950">Academic Progress</p>
                          <span className="text-[10.5px] font-medium text-slate-400">SDI goals</span>
                        </div>
                        <div className="mt-3 space-y-2.5">
                          {[
                            { label: "Reading fluency", pct: 82 },
                            { label: "Math problem solving", pct: 71 },
                            { label: "Written expression", pct: 57 },
                          ].map((r) => (
                            <div key={r.label}>
                              <div className="flex justify-between text-[11px]">
                                <span className="font-medium text-slate-600">{r.label}</span>
                                <span className="font-bold text-navy-950">{r.pct}%</span>
                              </div>
                              <div className="mt-1">
                                <ProgressBar value={r.pct} tone="verda" height="h-1.5" />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ================================================================== */
/*  SECTION 7 — AUDIENCES                                              */
/* ================================================================== */
const AUDIENCES = [
  {
    icon: Briefcase,
    title: "Special Education Administrators",
    text: "Gain clear visibility into student progress across programs and classrooms, with organized reporting that supports oversight, planning, and informed administrative decisions.",
  },
  {
    icon: Landmark,
    title: "School Districts",
    text: "Standardize daily data collection and reporting across schools, so behavioral and academic trends can be identified and reviewed consistently at the district level.",
  },
  {
    icon: Building2,
    title: "Special Education Directors",
    text: "Access organized, defensible data for IEP documentation, FBA reporting, manifestation determination meetings, and ESY monitoring — without manual compilation.",
  },
  {
    icon: Users,
    title: "Teachers and Educators",
    text: "Record data throughout the school day with a system designed for classroom use, and see each student's progress toward their individualized goals at a glance.",
  },
];

function Audiences() {
  return (
    <section className="bg-mist py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Who It's For"
          title={
            <>
              Built for the People Who <span className="text-gradient">Make a Difference</span>
            </>
          }
          description="The Verda supports every role involved in special education data — from the classroom to the district office."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map((a, i) => (
            <Reveal key={a.title} delay={i * 90}>
              <article className="card-hover group relative h-full overflow-hidden rounded-3xl border border-line bg-white p-7 shadow-soft">
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-verda-50 transition-transform duration-700 group-hover:scale-[1.8]" aria-hidden="true" />
                <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-navy-900 text-white shadow-lift">
                  <a.icon className="h-5.5 w-5.5" />
                </span>
                <h3 className="relative mt-5 font-display text-[17px] font-bold leading-snug text-navy-950">{a.title}</h3>
                <p className="relative mt-2.5 text-[14px] leading-relaxed text-slate-500">{a.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ================================================================== */
/*  SECTION 8 — VIDEO                                                  */
/* ================================================================== */
function VideoSection({ navigate }: { navigate: (p: PageKey) => void }) {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-28">
      <div className="dark-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-[560px] rounded-full bg-verda-500/10 blur-3xl" aria-hidden="true" />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              dark
              align="left"
              eyebrow="Experience The Verda"
              title="See The Verda in Action"
              description="Watch the official product demonstration to see how The Verda helps special education teams track, analyze, and report student progress."
            />
            <Reveal delay={150} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ArrowButton variant="light" onClick={() => navigate("demo")}>
                Request a Demo
              </ArrowButton>
              <Button
                variant="ghost"
                size="lg"
                className="border border-white/20 text-white hover:bg-white/10"
                onClick={() => setPlaying(true)}
              >
                <Play className="h-4 w-4" />
                Watch the Video
              </Button>
            </Reveal>
            <Reveal delay={250}>
              <p className="mt-7 flex items-center gap-2 text-[13px] text-navy-300/80">
                <ShieldCheck className="h-4 w-4 text-verda-400" />
                Official product demonstration from TheVerda.org
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={150}>
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-navy-900 shadow-panel">
                {!playing ? (
                  <button
                    onClick={() => setPlaying(true)}
                    className="relative block aspect-video w-full text-left"
                    aria-label="Play the official Verda product demonstration video"
                  >
                    <img
                      src={VIMEO_THUMB}
                      alt="Preview of The Verda product demonstration video"
                      className="absolute inset-0 h-full w-full object-cover opacity-80 transition-all duration-700 group-hover:scale-[1.03] group-hover:opacity-90"
                      loading="lazy"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="relative grid h-20 w-20 place-items-center">
                        <span className="animate-pulse-ring absolute inset-0 rounded-full bg-verda-400/50" />
                        <span className="relative grid h-20 w-20 place-items-center rounded-full bg-white shadow-panel transition-transform duration-500 group-hover:scale-110">
                          <Play className="ml-1 h-8 w-8 fill-navy-950 text-navy-950" />
                        </span>
                      </span>
                    </span>
                    <span className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                      <span>
                        <span className="block font-display text-lg font-bold text-white">The Verda — Product Demonstration</span>
                        <span className="mt-0.5 block text-[13px] text-navy-200/80">Official video from TheVerda.org</span>
                      </span>
                      <span className="hidden shrink-0 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur sm:block">
                        Watch now
                      </span>
                    </span>
                  </button>
                ) : (
                  <div className="aspect-video w-full">
                    <iframe
                      src={VIMEO_EMBED}
                      className="h-full w-full"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      title="The Verda — Official Product Demonstration"
                    />
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ================================================================== */
/*  SECTION 9 — PURCHASE                                               */
/* ================================================================== */
function PurchaseSection({ navigate }: { navigate: (p: PageKey) => void }) {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Purchase Options"
          title={
            <>
              Two Ways to <span className="text-gradient">Get Started</span>
            </>
          }
          description="Whether you can purchase directly or need to go through your school or district's purchasing process, The Verda makes it straightforward."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Option A */}
          <Reveal>
            <article className="card-hover relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-navy-900 to-navy-950 p-8 text-white shadow-lift sm:p-10">
              <div className="dark-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-verda-500/20 blur-3xl" aria-hidden="true" />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full bg-verda-500/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-verda-300 ring-1 ring-verda-400/30">
                  <CreditCard className="h-3.5 w-3.5" />
                  Option A — Direct Purchase
                </span>
                <h3 className="mt-6 font-display text-3xl font-extrabold tracking-tight">Ready to Get Started?</h3>
                <p className="mt-3 max-w-md leading-relaxed text-navy-200/85">
                  Explore purchasing options for The Verda and take the next step toward simplifying your special
                  education data management.
                </p>
                <ul className="mt-7 space-y-3 text-[14.5px] text-navy-100/90">
                  {[
                    "Purchase directly through this website",
                    "Secure checkout ready for card payment",
                    "Immediate next steps after purchase",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-verda-400" />
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <ArrowButton variant="light" onClick={() => navigate("invoice")}>
                    Purchase The Verda
                  </ArrowButton>
                  <Button
                    variant="ghost"
                    size="lg"
                    className="border border-white/20 text-white hover:bg-white/10"
                    onClick={() => navigate("demo")}
                  >
                    Talk to Our Team First
                  </Button>
                </div>
                <p className="mt-5 text-[12.5px] text-navy-300/70">
                  Secure online checkout will be available here. Prefer to discuss first? Request a demo.
                </p>
              </div>
            </article>
          </Reveal>

          {/* Option B */}
          <Reveal delay={120}>
            <article className="card-hover relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-8 shadow-soft sm:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-verda-500/[0.07] blur-3xl" aria-hidden="true" />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full bg-navy-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-navy-800 ring-1 ring-navy-100">
                  <FileSignature className="h-3.5 w-3.5" />
                  Option B — Purchase Order
                </span>
                <h3 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-navy-950">
                  Purchasing on Behalf of a School or District?
                </h3>
                <p className="mt-3 max-w-md leading-relaxed text-slate-500">
                  We understand that educational organizations may require an invoice and Purchase Order before
                  completing a purchase. Contact our team to request an invoice and discuss your organization's
                  purchasing requirements.
                </p>
                <ul className="mt-7 space-y-3 text-[14.5px] text-slate-600">
                  {[
                    "Request an invoice for your records",
                    "Pay through your school or district Purchase Order",
                    "Share your PO requirements with our team",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-verda-600" />
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <ArrowButton onClick={() => navigate("invoice")}>Request an Invoice</ArrowButton>
                  <Button variant="secondary" size="lg" onClick={() => navigate("contact")}>
                    Ask a Question
                  </Button>
                </div>
                <p className="mt-5 text-[12.5px] text-slate-400">
                  Our invoice request form takes just a few minutes to complete.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* ================================================================== */
/*  SECTION 10 — ABOUT                                                 */
/* ================================================================== */
function AboutSection({ navigate }: { navigate: (p: PageKey) => void }) {
  return (
    <section className="bg-mist py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="About The Verda"
              title={
                <>
                  Built From Experience. <span className="text-gradient">Designed to Make a Difference.</span>
                </>
              }
              description="Behavioral & Academic Data Reporting Systems, LLC developed The Verda based on more than 24 years of research, experience, and piloted data collection and reporting systems."
            />
            <Reveal delay={150}>
              <p className="mt-5 leading-relaxed text-slate-500">
                The Verda was created to address a critical need: data systems that track student goals and
                behavior incidents are difficult to find — and those that exist are often time-consuming and not
                user-friendly for daily data collection at the classroom level. Our team has spent over two
                decades researching, creating, and piloting the systems behind The Verda, with one goal in mind:
                helping educators and administrators make better use of student data.
              </p>
              <p className="mt-4 leading-relaxed text-slate-500">
                The result is a straightforward, time-saving application that helps special education teams monitor
                progress toward individualized goals and identify the behavioral and academic trends essential to
                IEPs, FBAs, manifestation determination meetings, and ESY monitoring.
              </p>
            </Reveal>
            <Reveal delay={250} className="mt-8">
              <Button variant="secondary" size="lg" onClick={() => navigate("about")}>
                More About Us
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={150}>
              <div className="grid grid-cols-2 gap-4">
                <div className="card-hover rounded-3xl border border-line bg-white p-7 shadow-soft">
                  <p className="font-display text-4xl font-extrabold tracking-tight text-navy-950">
                    24<span className="text-verda-600">+</span>
                  </p>
                  <p className="mt-2 text-[13.5px] leading-snug text-slate-500">
                    Years of research, experience, and piloted data systems
                  </p>
                </div>
                <div className="card-hover rounded-3xl border border-line bg-white p-7 shadow-soft">
                  <p className="font-display text-4xl font-extrabold tracking-tight text-navy-950">
                    8<span className="text-verda-600">+</span>
                  </p>
                  <p className="mt-2 text-[13.5px] leading-snug text-slate-500">
                    Core tracking and reporting capabilities in one application
                  </p>
                </div>
                <div className="card-hover col-span-2 rounded-3xl border border-line bg-gradient-to-br from-navy-900 to-navy-950 p-7 text-white shadow-lift">
                  <p className="font-serif text-xl italic leading-relaxed text-navy-50">
                    "Designed to help teachers monitor each student's progress toward their individualized goals —
                    and to assist schools and districts with the identification and reporting of critical
                    behavioral and academic trends."
                  </p>
                  <p className="mt-4 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-verda-300">
                    The Verda — Our Purpose
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ================================================================== */
/*  SECTION 11 — FINAL CTA                                             */
/* ================================================================== */
function FinalCta({ navigate }: { navigate: (p: PageKey) => void }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 py-20 lg:py-28">
      <div className="dark-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-verda-500/10 blur-3xl" aria-hidden="true" />
      <Container className="relative text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-verda-300">
            <Sparkles className="h-3.5 w-3.5" />
            Get Started Today
          </span>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-balance text-white sm:text-5xl">
            Give Your Team a Clearer Picture of Student Progress
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-navy-200/85">
            Discover how The Verda can simplify daily data collection and help your special education team make
            more informed decisions.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <ArrowButton variant="light" onClick={() => navigate("demo")}>
              Request a Demo
            </ArrowButton>
            <Button
              variant="ghost"
              size="lg"
              className="border border-white/25 text-white hover:bg-white/10"
              onClick={() => navigate("invoice")}
            >
              Request an Invoice
            </Button>
          </div>
        </Reveal>
        <Reveal delay={400}>
          <p className="mt-8 text-[13px] text-navy-300/70">
            For more information or to schedule a demo, visit TheVerda.org
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
