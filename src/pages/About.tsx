import { ArrowRight, Target, Eye, FileText, Users } from "lucide-react";
import { Container, Reveal, SectionHeading, ArrowButton, Button } from "../components/ui";
import type { PageKey } from "../App";

const MILESTONES = [
  {
    period: "The Need",
    title: "A gap in special education data tools",
    text: "Data systems that track student goals and behavior incidents are difficult to find, if they are available at all. Those that exist are often time-consuming and not user-friendly for daily data collection and tracking at the classroom level.",
  },
  {
    period: "The Work",
    title: "24 years of research and piloting",
    text: "Behavioral & Academic Data Reporting Systems, LLC researched, created, and piloted data collection and reporting systems over the past 24 years — building the foundation for The Verda from real classroom experience.",
  },
  {
    period: "The Result",
    title: "The Verda",
    text: "The Verda (Versatile Education Reporting and Data Analysis) is a simple, time-saving application designed for the daily tracking and reporting of classroom behavior and academic data — helping teachers monitor progress and assisting schools and districts with critical trend reporting.",
  },
];

const VALUES = [
  {
    icon: Target,
    title: "Purpose-built for special education",
    text: "The Verda is designed specifically for behavioral and academic data — not adapted from a generic tool. Every capability reflects the realities of IEPs, FBAs, and daily classroom practice.",
  },
  {
    icon: Eye,
    title: "Clarity over complexity",
    text: "The goal is a clearer picture of student progress: organized data, visible trends, and reports that are easy to review — for teachers and administrators alike.",
  },
  {
    icon: FileText,
    title: "Evidence for better decisions",
    text: "Consistent data collection provides the objective evidence needed to evaluate services, adjust strategies promptly, and communicate progress transparently.",
  },
  {
    icon: Users,
    title: "Built for the people who make a difference",
    text: "From classroom teachers to district administrators, The Verda supports every role involved in special education data — saving time and improving visibility at every level.",
  },
];

export function About({ navigate }: { navigate: (p: PageKey) => void }) {
  return (
    <>
      {/* Page hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-mist to-white pt-[76px]">
        <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative pb-16 pt-16 lg:pb-20 lg:pt-24">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-verda-600/20 bg-verda-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-verda-700">
              About Us
            </span>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-navy-950 sm:text-5xl">
              Built From Experience. <span className="text-gradient">Designed to Make a Difference.</span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-500">
              The Verda was developed by Behavioral &amp; Academic Data Reporting Systems, LLC, based on more than
              24 years of research, experience, and piloted data collection and reporting systems.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Story */}
      <section className="bg-white py-16 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                align="left"
                eyebrow="Our Story"
                title="An Experienced Organization Focused on Student Data"
                description="We are an experienced organization focused on helping educators and administrators make better use of student data — with a credible, professional, and approachable approach."
              />
              <Reveal delay={150} className="mt-8">
                <div className="rounded-3xl border border-line bg-mist/70 p-7">
                  <p className="font-serif text-lg italic leading-relaxed text-navy-900">
                    "The Verda is a simple time saving app designed for the daily tracking and reporting of
                    classroom behavior and academic data."
                  </p>
                  <p className="mt-4 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    The Verda — Our Mission
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <div className="space-y-5">
                {MILESTONES.map((m, i) => (
                  <Reveal key={m.title} delay={i * 90}>
                    <article className="card-hover flex gap-6 rounded-3xl border border-line bg-white p-7 shadow-soft sm:p-8">
                      <div className="flex flex-col items-center">
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-navy-900 font-display text-[15px] font-extrabold text-white">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {i < MILESTONES.length - 1 && <span className="mt-2 w-px flex-1 bg-gradient-to-b from-navy-200 to-transparent" aria-hidden="true" />}
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-verda-600">{m.period}</p>
                        <h3 className="mt-1.5 font-display text-xl font-extrabold tracking-tight text-navy-950">{m.title}</h3>
                        <p className="mt-2.5 leading-relaxed text-slate-500">{m.text}</p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Stats band */}
      <section className="relative overflow-hidden bg-navy-950 py-16 lg:py-20">
        <div className="dark-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative">
          <div className="grid gap-8 text-center sm:grid-cols-3">
            {[
              { value: "24+", label: "Years of research, experience, and piloted systems" },
              { value: "8+", label: "Core tracking and reporting capabilities" },
              { value: "1", label: "Goal: a clearer picture of student progress" },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 100}>
                <p className="font-display text-5xl font-extrabold tracking-tight text-white">
                  {s.value}
                </p>
                <p className="mx-auto mt-3 max-w-xs text-[14px] leading-relaxed text-navy-200/80">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-mist py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="What Drives Us"
            title="Our Approach"
            description="The Verda reflects a straightforward philosophy: reliable daily data, organized for the people who need it most."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={(i % 2) * 90}>
                <article className="card-hover flex h-full gap-5 rounded-3xl border border-line bg-white p-7 shadow-soft">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-verda-500 to-verda-700 text-white shadow-lift">
                    <v.icon className="h-5.5 w-5.5" />
                  </span>
                  <div>
                    <h3 className="font-display text-[17px] font-bold text-navy-950">{v.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-slate-500">{v.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200} className="mt-12 text-center">
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <ArrowButton onClick={() => navigate("demo")}>Request a Demo</ArrowButton>
              <Button variant="secondary" size="lg" onClick={() => navigate("contact")}>
                Contact Us
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
