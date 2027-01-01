import { useState, type FormEvent } from "react";
import { Mail, Globe, MessageSquare, ArrowRight, Clock3, FileText } from "lucide-react";
import { Container, Reveal, Button } from "../components/ui";
import { Field, FormStatusBanner, SubmitButton, useFormSubmit, validators } from "../components/forms";
import type { PageKey } from "../App";

type Values = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

export function Contact({ navigate }: { navigate: (p: PageKey) => void }) {
  const [values, setValues] = useState<Values>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const { status, errorMessage, submit } = useFormSubmit();

  const set = (key: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
  };

  function validate(): boolean {
    const next: Errors = {
      name: validators.required(values.name),
      email: validators.email(values.email),
      subject: values.subject ? undefined : "Please choose a subject.",
      message: validators.minLength(10)(values.message),
    };
    setErrors(next);
    return !Object.values(next).some(Boolean);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (validate()) submit({ ...values, formType: "contact" });
  }

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-mist to-white pt-[76px]">
        <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative pb-16 pt-16 lg:pb-20 lg:pt-24">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-verda-600/20 bg-verda-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-verda-700">
              Contact Us
            </span>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-navy-950 sm:text-5xl">
              Have a Question or a Story to Share? <span className="text-gradient">Send Us a Message</span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-500">
              Drop us a line and we'll get back to you soon. Whether you're exploring The Verda for your school or
              district, or have a question about purchasing, we're here to help.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Info column */}
            <div className="lg:col-span-5">
              <div className="space-y-5">
                {[
                  {
                    icon: Globe,
                    title: "Visit Us Online",
                    text: "For more information or to schedule a demo, visit TheVerda.org — your starting point for everything The Verda.",
                  },
                  {
                    icon: MessageSquare,
                    title: "Send a Message",
                    text: "Use the contact form to reach our team. We read every message and will get back to you soon.",
                  },
                  {
                    icon: Clock3,
                    title: "What to Expect",
                    text: "Questions about features, demos, or purchasing — including invoice and Purchase Order requests — are all welcome.",
                  },
                ].map((c, i) => (
                  <Reveal key={c.title} delay={i * 90}>
                    <div className="card-hover flex gap-5 rounded-3xl border border-line bg-white p-6 shadow-soft">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-navy-900 text-white">
                        <c.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-[16px] font-bold text-navy-950">{c.title}</h3>
                        <p className="mt-1.5 text-[14px] leading-relaxed text-slate-500">{c.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}

                <Reveal delay={300}>
                  <div className="rounded-3xl border border-line bg-mist/70 p-6">
                    <h3 className="flex items-center gap-2 font-display text-[15px] font-bold text-navy-950">
                      <FileText className="h-4 w-4 text-verda-600" />
                      Looking to purchase?
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-slate-500">
                      You can purchase directly through this website or request an invoice to pay through a school
                      or district Purchase Order.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Button size="sm" onClick={() => navigate("invoice")}>
                        Purchase Options
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                      <Button size="sm" variant="secondary" onClick={() => navigate("demo")}>
                        Request a Demo
                      </Button>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>

            {/* Form column */}
            <div className="lg:col-span-7">
              <Reveal delay={120}>
                <div className="rounded-3xl border border-line bg-white p-7 shadow-lift sm:p-9">
                  <h2 className="font-display text-xl font-extrabold tracking-tight text-navy-950">Send Us a Message</h2>
                  <p className="mt-1.5 text-[14px] text-slate-500">
                    Fields marked with an asterisk are required.
                  </p>

                  <div className="mt-6">
                    <FormStatusBanner status={status} errorMessage={errorMessage} context="contact" />
                  </div>

                  {status !== "sent" && (
                    <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
                      <Field label="Name" htmlFor="contact-name" error={errors.name}>
                        <input
                          id="contact-name"
                          type="text"
                          autoComplete="name"
                          placeholder="Your full name"
                          value={values.name}
                          onChange={set("name")}
                          aria-invalid={!!errors.name}
                          className="field-input"
                        />
                      </Field>
                      <Field label="Email" htmlFor="contact-email" error={errors.email}>
                        <input
                          id="contact-email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@school.org"
                          value={values.email}
                          onChange={set("email")}
                          aria-invalid={!!errors.email}
                          className="field-input"
                        />
                      </Field>
                      <Field label="Subject" htmlFor="contact-subject" error={errors.subject} className="sm:col-span-2">
                        <select
                          id="contact-subject"
                          value={values.subject}
                          onChange={set("subject")}
                          aria-invalid={!!errors.subject}
                          className="field-input"
                        >
                          <option value="">Select a subject…</option>
                          <option value="general">General question</option>
                          <option value="demo">Request a demo</option>
                          <option value="purchase">Purchasing &amp; invoices</option>
                          <option value="support">Support</option>
                          <option value="other">Something else</option>
                        </select>
                      </Field>
                      <Field label="Message" htmlFor="contact-message" error={errors.message} className="sm:col-span-2">
                        <textarea
                          id="contact-message"
                          rows={5}
                          placeholder="How can we help?"
                          value={values.message}
                          onChange={set("message")}
                          aria-invalid={!!errors.message}
                          className="field-input resize-y"
                        />
                      </Field>
                      <div className="sm:col-span-2">
                        <SubmitButton status={status} label="Send Message" />
                      </div>
                      <p className="flex items-center gap-1.5 text-[12px] text-slate-400 sm:col-span-2">
                        <Mail className="h-3.5 w-3.5" />
                        Your information is used only to respond to your message.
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
