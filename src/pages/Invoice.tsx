import { useState, type FormEvent } from "react";
import {
  CreditCard,
  FileSignature,
  CheckCircle2,
  Lock,
  ArrowRight,
  ShieldCheck,
  Building2,
  FileText,
  Users,
} from "lucide-react";
import { Container, Reveal, Button } from "../components/ui";
import { Field, FormStatusBanner, SubmitButton, useFormSubmit, validators } from "../components/forms";
import type { PageKey } from "../App";
import { cn } from "../utils/cn";

type Values = {
  fullName: string;
  workEmail: string;
  schoolDistrict: string;
  jobTitle: string;
  phone: string;
  purchaseType: string;
  estimatedUsers: string;
  poRequirements: string;
  additionalInfo: string;
};
type Errors = Partial<Record<keyof Values, string>>;

export function Invoice({ navigate }: { navigate: (p: PageKey) => void }) {
  const [tab, setTab] = useState<"po" | "direct">("po");
  const [values, setValues] = useState<Values>({
    fullName: "",
    workEmail: "",
    schoolDistrict: "",
    jobTitle: "",
    phone: "",
    purchaseType: "",
    estimatedUsers: "",
    poRequirements: "",
    additionalInfo: "",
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
      fullName: validators.required(values.fullName),
      workEmail: validators.email(values.workEmail),
      schoolDistrict: validators.required(values.schoolDistrict),
      jobTitle: validators.required(values.jobTitle),
      phone: validators.phone(values.phone),
      purchaseType: values.purchaseType ? undefined : "Please select a purchase type.",
      estimatedUsers: values.estimatedUsers
        ? /^\d+$/.test(values.estimatedUsers.trim())
          ? undefined
          : "Please enter a number."
        : undefined,
    };
    setErrors(next);
    return !Object.values(next).some(Boolean);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (validate()) submit({ ...values, formType: "invoice-request" });
  }

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-mist to-white pt-[76px]">
        <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative pb-16 pt-16 lg:pb-20 lg:pt-24">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-verda-600/20 bg-verda-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-verda-700">
              Purchase The Verda
            </span>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-navy-950 sm:text-5xl">
              Two Ways to <span className="text-gradient">Get Started</span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-500">
              Purchase directly through this website, or request an invoice to pay through your school or district
              Purchase Order. Choose the option that fits your organization.
            </p>
          </Reveal>

          {/* Tabs */}
          <Reveal delay={260}>
            <div className="mt-10 inline-flex rounded-full border border-line bg-white p-1.5 shadow-soft" role="tablist" aria-label="Purchase options">
              <button
                role="tab"
                aria-selected={tab === "direct"}
                onClick={() => setTab("direct")}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold transition-all duration-300",
                  tab === "direct" ? "bg-navy-900 text-white shadow-lift" : "text-slate-500 hover:text-navy-900"
                )}
              >
                <CreditCard className="h-4 w-4" />
                Direct Purchase
              </button>
              <button
                role="tab"
                aria-selected={tab === "po"}
                onClick={() => setTab("po")}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold transition-all duration-300",
                  tab === "po" ? "bg-navy-900 text-white shadow-lift" : "text-slate-500 hover:text-navy-900"
                )}
              >
                <FileSignature className="h-4 w-4" />
                Purchase Order
              </button>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <Container>
          {tab === "direct" ? (
            <DirectPurchase navigate={navigate} />
          ) : (
            <div className="grid gap-10 lg:grid-cols-12">
              {/* PO benefits */}
              <div className="lg:col-span-5">
                <div className="space-y-5">
                  {[
                    {
                      icon: FileText,
                      title: "Request an invoice",
                      text: "Tell us about your school or district and we'll prepare an invoice for your records and purchasing process.",
                    },
                    {
                      icon: Building2,
                      title: "Pay through your PO",
                      text: "Educational organizations often require an invoice and Purchase Order before completing a purchase. Share your requirements and we'll work with your process.",
                    },
                    {
                      icon: Users,
                      title: "Discuss your needs",
                      text: "Our team will follow up to discuss your organization's purchasing requirements and the right setup for your users.",
                    },
                  ].map((b, i) => (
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
                        <ShieldCheck className="h-4 w-4 text-verda-600" />
                        How it works
                      </h3>
                      <ol className="mt-3 space-y-2.5 text-[14px] leading-relaxed text-slate-600">
                        {[
                          "Complete the invoice request form",
                          "Our team contacts you to confirm details",
                          "We prepare your invoice for your PO process",
                          "Complete payment through your school or district",
                        ].map((step, i) => (
                          <li key={step} className="flex items-start gap-2.5">
                            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-navy-900 text-[10px] font-bold text-white">
                              {i + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </Reveal>
                </div>
              </div>

              {/* Invoice form */}
              <div className="lg:col-span-7">
                <Reveal delay={120}>
                  <div className="rounded-3xl border border-line bg-white p-7 shadow-lift sm:p-9">
                    <h2 className="font-display text-xl font-extrabold tracking-tight text-navy-950">
                      Request an Invoice
                    </h2>
                    <p className="mt-1.5 text-[14px] text-slate-500">
                      Complete the form below and our team will prepare an invoice for your school or district
                      Purchase Order.
                    </p>

                    <div className="mt-6">
                      <FormStatusBanner status={status} errorMessage={errorMessage} context="invoice" />
                    </div>

                    {status !== "sent" && (
                      <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
                        <Field label="Full Name" htmlFor="inv-name" error={errors.fullName}>
                          <input
                            id="inv-name"
                            type="text"
                            autoComplete="name"
                            placeholder="Your full name"
                            value={values.fullName}
                            onChange={set("fullName")}
                            aria-invalid={!!errors.fullName}
                            className="field-input"
                          />
                        </Field>
                        <Field label="Work Email" htmlFor="inv-email" error={errors.workEmail}>
                          <input
                            id="inv-email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@school.org"
                            value={values.workEmail}
                            onChange={set("workEmail")}
                            aria-invalid={!!errors.workEmail}
                            className="field-input"
                          />
                        </Field>
                        <Field label="School or District Name" htmlFor="inv-org" error={errors.schoolDistrict}>
                          <input
                            id="inv-org"
                            type="text"
                            autoComplete="organization"
                            placeholder="School or district name"
                            value={values.schoolDistrict}
                            onChange={set("schoolDistrict")}
                            aria-invalid={!!errors.schoolDistrict}
                            className="field-input"
                          />
                        </Field>
                        <Field label="Job Title" htmlFor="inv-title" error={errors.jobTitle}>
                          <input
                            id="inv-title"
                            type="text"
                            autoComplete="organization-title"
                            placeholder="e.g. Special Education Director"
                            value={values.jobTitle}
                            onChange={set("jobTitle")}
                            aria-invalid={!!errors.jobTitle}
                            className="field-input"
                          />
                        </Field>
                        <Field label="Phone Number" htmlFor="inv-phone" error={errors.phone}>
                          <input
                            id="inv-phone"
                            type="tel"
                            autoComplete="tel"
                            placeholder="(555) 123-4567"
                            value={values.phone}
                            onChange={set("phone")}
                            aria-invalid={!!errors.phone}
                            className="field-input"
                          />
                        </Field>
                        <Field label="Purchase Type" htmlFor="inv-type" error={errors.purchaseType}>
                          <select
                            id="inv-type"
                            value={values.purchaseType}
                            onChange={set("purchaseType")}
                            aria-invalid={!!errors.purchaseType}
                            className="field-input"
                          >
                            <option value="">Select purchase type…</option>
                            <option value="school">Single School</option>
                            <option value="district">District-Wide</option>
                            <option value="classroom">Classroom / Small Team</option>
                            <option value="other">Other</option>
                          </select>
                        </Field>
                        <Field label="Estimated Number of Users" htmlFor="inv-users" error={errors.estimatedUsers} optional className="sm:col-span-2">
                          <input
                            id="inv-users"
                            type="text"
                            inputMode="numeric"
                            placeholder="e.g. 25"
                            value={values.estimatedUsers}
                            onChange={set("estimatedUsers")}
                            aria-invalid={!!errors.estimatedUsers}
                            className="field-input"
                          />
                        </Field>
                        <Field label="Purchase Order Requirements" htmlFor="inv-po" optional className="sm:col-span-2">
                          <textarea
                            id="inv-po"
                            rows={3}
                            placeholder="Tell us about your PO process, required documentation, or vendor requirements…"
                            value={values.poRequirements}
                            onChange={set("poRequirements")}
                            className="field-input resize-y"
                          />
                        </Field>
                        <Field label="Additional Information" htmlFor="inv-additional" optional className="sm:col-span-2">
                          <textarea
                            id="inv-additional"
                            rows={3}
                            placeholder="Anything else we should know about your needs…"
                            value={values.additionalInfo}
                            onChange={set("additionalInfo")}
                            className="field-input resize-y"
                          />
                        </Field>
                        <div className="sm:col-span-2">
                          <SubmitButton status={status} label="Request an Invoice" />
                        </div>
                        <p className="text-[12px] text-slate-400 sm:col-span-2">
                          Your information is used only to prepare your invoice and follow up on your request.
                        </p>
                      </form>
                    )}
                  </div>
                </Reveal>
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Direct purchase panel — ready for payment gateway integration      */
/* ------------------------------------------------------------------ */
function DirectPurchase({ navigate }: { navigate: (p: PageKey) => void }) {
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 to-navy-950 p-8 text-white shadow-lift sm:p-10">
            <div className="dark-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-verda-500/20 blur-3xl" aria-hidden="true" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full bg-verda-500/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-verda-300 ring-1 ring-verda-400/30">
                <CreditCard className="h-3.5 w-3.5" />
                Direct Purchase
              </span>
              <h2 className="mt-6 font-display text-3xl font-extrabold tracking-tight">Ready to Get Started?</h2>
              <p className="mt-3 leading-relaxed text-navy-200/85">
                Explore purchasing options for The Verda and take the next step toward simplifying your special
                education data management.
              </p>
              <ul className="mt-7 space-y-3 text-[14.5px] text-navy-100/90">
                {[
                  "Purchase directly through this website",
                  "Secure checkout for card payment",
                  "Immediate next steps after purchase",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-verda-400" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-5 rounded-3xl border border-line bg-mist/70 p-6">
            <h3 className="font-display text-[15px] font-bold text-navy-950">Need to pay by Purchase Order instead?</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-slate-500">
              If your school or district requires an invoice and PO, switch to the Purchase Order tab to request
              an invoice from our team.
            </p>
            <Button size="sm" variant="secondary" className="mt-4" onClick={() => navigate("contact")}>
              Ask a Question
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </Reveal>
      </div>

      <div className="lg:col-span-7">
        <Reveal delay={120}>
          <div className="rounded-3xl border border-line bg-white p-7 shadow-lift sm:p-9">
            <h2 className="font-display text-xl font-extrabold tracking-tight text-navy-950">Secure Checkout</h2>
            <p className="mt-1.5 text-[14px] text-slate-500">
              Direct online purchasing for The Verda.
            </p>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-300/60 bg-amber-50 p-5" role="status">
              <Lock className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <div>
                <p className="font-display text-[15px] font-bold text-navy-950">Secure checkout is being finalized</p>
                <p className="mt-1 text-[14px] leading-relaxed text-slate-600">
                  Our secure payment checkout is currently being connected. In the meantime, you can request an
                  invoice and pay through your school or district Purchase Order — or contact our team to complete
                  your purchase today.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 rounded-2xl border border-dashed border-slate-300 bg-mist/50 p-6">
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-semibold text-slate-600">The Verda — Annual License</span>
                <span className="text-[14px] font-bold text-slate-400">Pricing on request</span>
              </div>
              <div className="h-px bg-slate-200" />
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-semibold text-slate-600">Payment method</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-[12px] font-semibold text-slate-500">
                  <Lock className="h-3 w-3" />
                  Card checkout coming soon
                </span>
              </div>
              <button
                type="button"
                disabled
                className="mt-2 inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-slate-200 px-7 py-3.5 text-[15px] font-semibold text-slate-400"
                aria-disabled="true"
              >
                <Lock className="h-4 w-4" />
                Continue to Secure Checkout
              </button>
              <p className="text-center text-[12px] text-slate-400">
                This area is ready for payment gateway integration. No payment is processed on this page.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" onClick={() => navigate("demo")}>
                Request a Demo First
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="secondary" onClick={() => navigate("contact")}>
                Contact Our Team
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
