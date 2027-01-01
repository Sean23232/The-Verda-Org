import { useState, type FormEvent } from "react";
import { Play, CheckCircle2, CalendarCheck, Eye, FileText, ArrowRight } from "lucide-react";
import { Container, Reveal, Button } from "../components/ui";
import { Field, FormStatusBanner, SubmitButton, useFormSubmit, validators } from "../components/forms";
import type { PageKey } from "../App";

type Values = {
  name: string;
  email: string;
  organization: string;
  role: string;
  phone: string;
  preferredTime: string;
  notes: string;
};
type Errors = Partial<Record<keyof Values, string>>;

const DEMO_BENEFITS = [
  {
    icon: Eye,
    title: "See the dashboard in action",
    text: "Watch how student progress, goal tracking, and attendance come together in one organized view.",
  },
  {
    icon: FileText,
    title: "Explore the Goal Summary",
    text: "See the monthly goal overview with the 80% highlight that makes progress easy to review.",
  },
  {
    icon: CalendarCheck,
    title: "Discuss your needs",
    text: "Talk through your school or district's data collection and reporting requirements with our team.",
  },
];

export function Demo({ navigate }: { navigate: (p: PageKey) => void }) {
  const [values, setValues] = useState<Values>({
    name: "",
    email: "",
    organization: "",
    role: "",
    phone: "",
    preferredTime: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const { status, errorMessage, submit } = useFormSubmit();

  const set =
    (key: keyof Values) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((v) => ({ ...v, [key]: e.target.value }));
      setErrors((err) => ({ ...err, [key]: undefined }));
    };

  function validate(): boolean {
    const next: Errors = {
      name: validators.required(values.name),
      email: validators.email(values.email),
      organization: validators.required(values.organization),
      role: values.role ? undefined : "Please select your role.",
      phone: validators.phone(values.phone),
      preferredTime: values.preferredTime ? undefined : "Please choose a preferred time.",
    };
    setErrors(next);
    return !Object.values(next).some(Boolean);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (validate()) submit({ ...values, formType: "demo-request" });
  }

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-mist to-white pt-[76px]">
        <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative pb-16 pt-16 lg:pb-20 lg:pt-24">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-verda-600/20 bg-verda-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-verda-700">
              Request a Demo
            </span>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-navy-950 sm:text-5xl">
              See The Verda <span className="text-gradient">in Action</span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-500">
              Request a personalized demonstration and discover how The Verda can simplify daily data collection
              and help your special education team make more informed decisions.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Benefits column */}
            <div className="lg:col-span-5">
              <div className="space-y-5">
                {DEMO_BENEFITS.map((b, i) => (
                  <Reveal key={b.title} delay={i * 90}>
                    <div className="card-hover flex gap-5 rounded-3xl border border-line bg-white p-6 shadow-soft">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-navy-800 to-navy-950 text-white">
                        <b.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-[16px] font-bold text-navy-950">{b.title}</h3>
                        <p className="mt-1.5 text-[14px] leading-relaxed text-slate-500">{b.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}

                <Reveal delay={300}>
                  <div className="rounded-3xl border border-line bg-mist/70 p-6">
                    <h3 className="flex items-center gap-2 font-display text-[15px] font-bold text-navy-950">
                      <Play className="h-4 w-4 text-verda-600" />
                      Prefer to watch first?
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-slate-500">
                      Watch the official product demonstration to see how The Verda works before requesting a
                      personalized walkthrough.
                    </p>
                    <Button size="sm" variant="secondary" className="mt-4" onClick={() => navigate("home")}>
                      Watch the Video
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </Reveal>

                <Reveal delay={380}>
                  <ul className="space-y-2.5 px-1">
                    {[
                      "No obligation — a conversation about your needs",
                      "Tailored to your role and organization",
                      "Follow-up on purchasing and invoice options",
                    ].map((t) => (
                      <li key={t} className="flex items-start gap-2.5 text-[13.5px] text-slate-600">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-verda-600" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>

            {/* Form column */}
            <div className="lg:col-span-7">
              <Reveal delay={120}>
                <div className="rounded-3xl border border-line bg-white p-7 shadow-lift sm:p-9">
                  <h2 className="font-display text-xl font-extrabold tracking-tight text-navy-950">
                    Request Your Demo
                  </h2>
                  <p className="mt-1.5 text-[14px] text-slate-500">
                    Complete the form below and our team will reach out to schedule your demonstration.
                  </p>

                  <div className="mt-6">
                    <FormStatusBanner status={status} errorMessage={errorMessage} context="demo" />
                  </div>

                  {status !== "sent" && (
                    <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
                      <Field label="Full Name" htmlFor="demo-name" error={errors.name}>
                        <input
                          id="demo-name"
                          type="text"
                          autoComplete="name"
                          placeholder="Your full name"
                          value={values.name}
                          onChange={set("name")}
                          aria-invalid={!!errors.name}
                          className="field-input"
                        />
                      </Field>
                      <Field label="Work Email" htmlFor="demo-email" error={errors.email}>
                        <input
                          id="demo-email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@school.org"
                          value={values.email}
                          onChange={set("email")}
                          aria-invalid={!!errors.email}
                          className="field-input"
                        />
                      </Field>
                      <Field label="School or District Name" htmlFor="demo-org" error={errors.organization}>
                        <input
                          id="demo-org"
                          type="text"
                          autoComplete="organization"
                          placeholder="School or district name"
                          value={values.organization}
                          onChange={set("organization")}
                          aria-invalid={!!errors.organization}
                          className="field-input"
                        />
                      </Field>
                      <Field label="Your Role" htmlFor="demo-role" error={errors.role}>
                        <select
                          id="demo-role"
                          value={values.role}
                          onChange={set("role")}
                          aria-invalid={!!errors.role}
                          className="field-input"
                        >
                          <option value="">Select your role…</option>
                          <option value="administrator">Special Education Administrator</option>
                          <option value="director">Special Education Director</option>
                          <option value="teacher">Teacher / Educator</option>
                          <option value="district">District Leadership</option>
                          <option value="other">Other</option>
                        </select>
                      </Field>
                      <Field label="Phone Number" htmlFor="demo-phone" error={errors.phone} optional>
                        <input
                          id="demo-phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="(555) 123-4567"
                          value={values.phone}
                          onChange={set("phone")}
                          aria-invalid={!!errors.phone}
                          className="field-input"
                        />
                      </Field>
                      <Field label="Preferred Demo Time" htmlFor="demo-time" error={errors.preferredTime}>
                        <select
                          id="demo-time"
                          value={values.preferredTime}
                          onChange={set("preferredTime")}
                          aria-invalid={!!errors.preferredTime}
                          className="field-input"
                        >
                          <option value="">Select a preference…</option>
                          <option value="morning">Morning</option>
                          <option value="afternoon">Afternoon</option>
                          <option value="flexible">I'm flexible</option>
                        </select>
                      </Field>
                      <Field label="Anything you'd like us to know?" htmlFor="demo-notes" optional className="sm:col-span-2">
                        <textarea
                          id="demo-notes"
                          rows={4}
                          placeholder="Tell us about your team, your students, or your current data process…"
                          value={values.notes}
                          onChange={set("notes")}
                          className="field-input resize-y"
                        />
                      </Field>
                      <div className="sm:col-span-2">
                        <SubmitButton status={status} label="Request a Demo" />
                      </div>
                      <p className="text-[12px] text-slate-400 sm:col-span-2">
                        Your information is used only to arrange your demonstration. We never share your details.
                      </p>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
