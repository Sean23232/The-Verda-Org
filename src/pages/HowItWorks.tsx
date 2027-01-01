import {
  ClipboardList,
  LineChart,
  FileText,
  ArrowRight,
  CheckCircle2,
  CalendarCheck,
  Target,
  AlertTriangle,
  BookOpenCheck,
  FileCheck2,
  Eye,
  Clock3,
  MousePointerClick,
} from "lucide-react";
import { Container, Reveal, SectionHeading, ArrowButton, Button } from "../components/ui";
import type { PageKey } from "../App";

const STEPS = [
  {
    icon: ClipboardList,
    number: "01",
    title: "Collect",
    subtitle: "Record data throughout the school day",
    text: "Staff record behavioral, academic, attendance, and individualized goal data as the day unfolds. The Verda is designed to be intuitive and easy to use in the classroom, so daily tracking fits into the flow of teaching rather than competing with it.",
    points: [
      "Behavioral goal data recorded during the school day",
      "Specially Designed Instruction (SDI) goal data",
      "Attendance information maintained consistently",
      "Academic progress data captured as it happens",
      "Behavioral incidents recorded with structure",
    ],
  },
  {
    icon: LineChart,
    number: "02",
    title: "Analyze",
    subtitle: "Organize information and identify trends",
    text: "The platform organizes the information your team collects so educators can monitor each student's progress toward their individualized goals. Over time, organized data makes it possible to identify behavioral and academic trends and evaluate whether interventions are working.",
    points: [
      "Progress toward each student's individualized goals",
      "Behavioral and academic trends over time",
      "Visibility across multiple students and classrooms",
      "Early recognition of students who need support",
      "Evidence of intervention effectiveness",
    ],
  },
  {
    icon: FileText,
    number: "03",
    title: "Report",
    subtitle: "Generate summaries that support decisions",
    text: "Reports generated from daily data support educational planning, documentation, and administrative review. The Goal Summary provides a monthly overview of goal progress, with a yellow highlight when a student reaches 80% of their goal — making progress easy to review at a glance.",
    points: [
      "Monthly Goal Summary with 80% highlight indicator",
      "Organized data for IEP documentation",
      "Reporting support for FBA processes",
      "Data for manifestation determination meetings",
      "ESY monitoring and reporting support",
    ],
  },
];

const DATA_TYPES = [
  { icon: Target, label: "Behavioral goals" },
  { icon: FileCheck2, label: "SDI goals" },
  { icon: CalendarCheck, label: "Attendance" },
  { icon: BookOpenCheck, label: "Academic progress" },
  { icon: AlertTriangle, label: "Incident reports" },
];

export function HowItWorks({ navigate }: { navigate: (p: PageKey) => void }) {
  return (
    <>
      {/* Page hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-mist to-white pt-[76px]">
        <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative pb-16 pt-16 lg:pb-20 lg:pt-24">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-verda-600/20 bg-verda-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-verda-700">
              How It Works
            </span>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-navy-950 sm:text-5xl">
              From Daily Data to <span className="text-gradient">Meaningful Reports</span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-500">
              The Verda follows a simple, three-stage flow that mirrors how special education teams already work —
              collect data during the day, analyze it to understand progress, and report it when it matters.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Steps */}
      <section className="bg-white py-16 lg:py-24">
        <Container>
          <div className="space-y-8">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 60}>
                <article
                  className={`grid items-center gap-8 rounded-3xl border border-line bg-white p-8 shadow-soft sm:p-10 lg:grid-cols-12 ${
                    i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-4">
                      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-navy-800 to-navy-950 text-white shadow-lift">
                        <step.icon className="h-6 w-6" />
                      </span>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-verda-600">
                          Step {step.number}
                        </p>
                        <h2 className="font-display text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">
                          {step.title}
                        </h2>
                      </div>
                    </div>
                    <p className="mt-2 font-serif text-lg italic text-slate-400">{step.subtitle}</p>
                    <p className="mt-4 leading-relaxed text-slate-500">{step.text}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {DATA_TYPES.map((d) => (
                        <span
                          key={d.label}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-mist px-3 py-1.5 text-[12.5px] font-medium text-slate-600"
                        >
                          <d.icon className="h-3.5 w-3.5 text-verda-600" />
                          {d.label}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-span-5">
                    <div className="rounded-2xl border border-line bg-mist/70 p-6">
                      <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-navy-800">
                        What this stage includes
                      </p>
                      <ul className="mt-4 space-y-3">
                        {step.points.map((pt) => (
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

      {/* Why it matters */}
      <section className="bg-mist py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Why It Matters"
            title="Why Consistent Data Collection Changes Outcomes"
            description="Collecting data for students with Individualized Education Programs is crucial. Regular data collection ensures interventions are tailored to each student's unique needs and provides a clear, objective basis for tracking progress and making informed decisions."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Eye,
                title: "Objective, timely evidence",
                text: "Data provides essential evidence for evaluating the impact of special education services and supports — ensuring they are effective and aligned with each student's evolving needs.",
              },
              {
                icon: Clock3,
                title: "Prompt adjustments",
                text: "Ongoing assessment makes it possible to adjust strategies promptly if a student is not meeting their targets, rather than waiting until the next review cycle.",
              },
              {
                icon: MousePointerClick,
                title: "Transparent communication",
                text: "Comprehensive data collection supports transparent communication with parents and guardians, offering concrete evidence of progress and areas for improvement.",
              },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 90}>
                <article className="card-hover h-full rounded-3xl border border-line bg-white p-7 shadow-soft">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-verda-50 text-verda-700">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-[17px] font-bold text-navy-950">{c.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-slate-500">{c.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200} className="mt-12 text-center">
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <ArrowButton onClick={() => navigate("demo")}>Request a Demo</ArrowButton>
              <Button variant="secondary" size="lg" onClick={() => navigate("features")}>
                Explore Features
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
