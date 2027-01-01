import {
  Target,
  GraduationCap,
  FileCheck2,
  CalendarCheck,
  AlertTriangle,
  BarChart3,
  FileText,
  CalendarRange,
  ArrowRight,
  CheckCircle2,
  MousePointerClick,
  ShieldCheck,
  LineChart,
} from "lucide-react";
import { Container, Reveal, SectionHeading, ArrowButton, Button } from "../components/ui";
import type { PageKey } from "../App";
import { cn } from "../utils/cn";

const FEATURES = [
  {
    icon: Target,
    title: "Behavioral Goal Tracking",
    text: "Monitor behavioral goals and identify student progress toward individualized targets.",
    detail:
      "Behavioral goals are central to special education services. The Verda helps staff record behavioral data consistently throughout the school day and monitor each student's progress toward their individualized behavioral goals over time.",
    points: ["Daily behavioral data recording", "Progress toward individualized goals", "Trend identification over time"],
    accent: "from-verda-500 to-verda-600",
  },
  {
    icon: GraduationCap,
    title: "Academic Progress Monitoring",
    text: "Track academic performance and individualized learning objectives.",
    detail:
      "Academic progress monitoring gives educators a clear view of how students are performing against their individualized learning objectives, making it easier to adjust instructional strategies when a student is not meeting targets.",
    points: ["Individualized learning objectives", "Objective basis for instructional decisions", "Prompt strategy adjustments"],
    accent: "from-navy-600 to-navy-800",
  },
  {
    icon: FileCheck2,
    title: "SDI Goal Tracking",
    text: "Organize and monitor Specially Designed Instruction goals.",
    detail:
      "Specially Designed Instruction goals require systematic tracking. The Verda organizes SDI goal data alongside behavioral and academic information, so the full picture of a student's program is available in one place.",
    points: ["SDI goal organization", "Consistent daily recording", "Integrated progress view"],
    accent: "from-sky-600 to-navy-700",
  },
  {
    icon: CalendarCheck,
    title: "Attendance Tracking",
    text: "Maintain organized attendance information.",
    detail:
      "Reliable attendance information is part of the complete student record. The Verda maintains organized attendance data that can be reviewed alongside goal progress and incident information.",
    points: ["Organized attendance records", "Reviewable alongside goal data", "Consistent daily capture"],
    accent: "from-teal-600 to-verda-700",
  },
  {
    icon: AlertTriangle,
    title: "Incident Reporting",
    text: "Record and review behavioral incidents.",
    detail:
      "Structured incident recording supports the documentation that special education processes depend on. Incident data recorded consistently over time contributes to the evidence base for FBA reporting and manifestation determination meetings.",
    points: ["Structured incident documentation", "Reviewable incident history", "Support for FBA and manifestation reviews"],
    accent: "from-amber-500 to-orange-600",
  },
  {
    icon: BarChart3,
    title: "Student Progress Reports",
    text: "Access organized information to better understand student progress.",
    detail:
      "Reports generated from the data staff collect throughout the school day help educators see student progress and the effectiveness of interventions. The Goal Summary provides a monthly overview of goal progress for easy review.",
    points: ["Monthly Goal Summary", "80% goal achievement highlight", "Intervention effectiveness visibility"],
    accent: "from-navy-700 to-navy-900",
  },
  {
    icon: FileText,
    title: "IEP and FBA Support",
    text: "Support data organization and reporting for Individualized Education Programs and Functional Behavior Assessments.",
    detail:
      "Proper completion of Individualized Education Plans and Functional Behavior Assessments requires systematic and regular compilation, analysis, and reporting of behavioral and academic data. The Verda organizes that data so teams can complete these essential documents with confidence.",
    points: ["IEP documentation support", "FBA reporting support", "Systematic data compilation"],
    accent: "from-verda-600 to-teal-700",
  },
  {
    icon: CalendarRange,
    title: "ESY Monitoring",
    text: "Support monitoring and reporting for Extended School Year services.",
    detail:
      "Extended School Year services require ongoing monitoring and reporting. The Verda supports ESY monitoring so progress data remains organized and available throughout the extended year.",
    points: ["ESY progress monitoring", "Organized extended-year data", "Reporting continuity"],
    accent: "from-indigo-600 to-navy-800",
  },
];

const PRINCIPLES = [
  {
    icon: MousePointerClick,
    title: "Simplified Data Entry",
    text: "Daily tracking made easy with a system that's intuitive and easy to use in the classroom — designed for the realities of the school day.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance Support",
    text: "Support for the proper completion of IEPs, FBAs, manifestation determination meetings, and ESY monitoring through systematic data practices.",
  },
  {
    icon: LineChart,
    title: "Critical Reporting",
    text: "Quickly identify and report behavioral and academic trends essential for IEPs, FBAs, and other essential special education processes.",
  },
];

export function Features({ navigate }: { navigate: (p: PageKey) => void }) {
  return (
    <>
      {/* Page hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-mist to-white pt-[76px]">
        <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative pb-16 pt-16 lg:pb-20 lg:pt-24">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-verda-600/20 bg-verda-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-verda-700">
              Features
            </span>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-navy-950 sm:text-5xl">
              Everything Your Team Needs to <span className="text-gradient">Track Progress</span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-500">
              The Verda is a time-saving application designed for the daily tracking and reporting of classroom
              behavior and academic data — built specifically for special education teams.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Feature detail rows */}
      <section className="bg-white py-16 lg:py-24">
        <Container>
          <div className="space-y-6">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 40}>
                <article
                  className={cn(
                    "grid items-center gap-8 rounded-3xl border border-line bg-white p-8 shadow-soft transition-shadow duration-500 hover:shadow-lift sm:p-10 lg:grid-cols-12",
                    i % 2 === 1 && "lg:[&>*:first-child]:order-2"
                  )}
                >
                  <div className="lg:col-span-7">
                    <div className="flex items-start gap-5">
                      <span className={cn("grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lift", f.accent)}>
                        <f.icon className="h-6 w-6" />
                      </span>
                      <div>
                        <h2 className="font-display text-xl font-extrabold tracking-tight text-navy-950 sm:text-2xl">
                          {f.title}
                        </h2>
                        <p className="mt-1 font-medium text-slate-400">{f.text}</p>
                      </div>
                    </div>
                    <p className="mt-5 leading-relaxed text-slate-500">{f.detail}</p>
                  </div>
                  <div className="lg:col-span-5">
                    <div className="rounded-2xl border border-line bg-mist/70 p-6">
                      <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-navy-800">Key capabilities</p>
                      <ul className="mt-4 space-y-3">
                        {f.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5 text-[14px] leading-snug text-slate-600">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-verda-600" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Design principles */}
      <section className="bg-mist py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Design Principles"
            title="What Makes The Verda Different"
            description="The Verda was built around the realities of special education data collection — not adapted from a generic tool."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.title} delay={i * 90}>
                <article className="card-hover h-full rounded-3xl border border-line bg-white p-7 shadow-soft">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-900 text-white">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-[17px] font-bold text-navy-950">{p.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-slate-500">{p.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200} className="mt-12 text-center">
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <ArrowButton onClick={() => navigate("demo")}>Request a Demo</ArrowButton>
              <Button variant="secondary" size="lg" onClick={() => navigate("reporting")}>
                See Reporting
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
