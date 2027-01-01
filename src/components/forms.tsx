import { useState, type ReactNode, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from "lucide-react";
import { cn } from "../utils/cn";

/* ------------------------------------------------------------------ */
/*  Form endpoint configuration                                        */
/*                                                                     */
/*  Set FORM_ENDPOINT to your form handler URL (e.g. Formspree,       */
/*  GoDaddy form handler, or your own API) to enable live            */
/*  submissions. Until then, forms validate locally and clearly      */
/*  explain that online submission is not yet connected — no fake    */
/*  success messages are shown.                                      */
/* ------------------------------------------------------------------ */
export const FORM_ENDPOINT = ""; // e.g. "https://formspree.io/f/xxxxxxxx"

export type FormStatus = "idle" | "submitting" | "sent" | "not-configured" | "error";

export function useFormSubmit() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function submit(data: Record<string, string>) {
    if (!FORM_ENDPOINT) {
      setStatus("not-configured");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("sent");
      } else {
        setStatus("error");
        setErrorMessage("Something went wrong while sending your request. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("We couldn't reach the server. Please check your connection and try again.");
    }
  }

  return { status, errorMessage, submit, reset: () => setStatus("idle") };
}

/* ------------------------------------------------------------------ */
/*  Field wrapper                                                      */
/* ------------------------------------------------------------------ */
export function Field({
  label,
  htmlFor,
  error,
  optional,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 flex items-center gap-1.5 text-[13.5px] font-semibold text-navy-900">
        {label}
        {optional && <span className="text-[11px] font-medium text-slate-400">(optional)</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 flex items-center gap-1 text-[12.5px] font-medium text-red-600" role="alert">
          <AlertCircle className="h-3.5 w-3.5" />
          {error}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Validation helpers                                                 */
/* ------------------------------------------------------------------ */
export const validators = {
  required: (v: string) => (v.trim() ? undefined : "This field is required."),
  email: (v: string) => {
    if (!v.trim()) return "This field is required.";
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? undefined : "Please enter a valid email address.";
  },
  phone: (v: string) => {
    if (!v.trim()) return undefined;
    return /^[+\d][\d\s().-]{6,}$/.test(v.trim()) ? undefined : "Please enter a valid phone number.";
  },
  minLength: (n: number) => (v: string) =>
    v.trim().length >= n ? undefined : `Please enter at least ${n} characters.`,
};

/* ------------------------------------------------------------------ */
/*  Status banners                                                     */
/* ------------------------------------------------------------------ */
export function FormStatusBanner({ status, errorMessage, context }: { status: FormStatus; errorMessage: string; context: string }) {
  if (status === "sent") {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-verda-600/25 bg-verda-50 p-5" role="status">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-verda-600" />
        <div>
          <p className="font-display text-[15px] font-bold text-navy-950">Request received</p>
          <p className="mt-1 text-[14px] leading-relaxed text-slate-600">
            Thank you. Your {context} request has been sent successfully. Our team will follow up with you shortly.
          </p>
        </div>
      </div>
    );
  }
  if (status === "not-configured") {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-amber-300/60 bg-amber-50 p-5" role="status">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
        <div>
          <p className="font-display text-[15px] font-bold text-navy-950">Almost there — one more step</p>
          <p className="mt-1 text-[14px] leading-relaxed text-slate-600">
            Your {context} request is complete and validated, but online form delivery is not yet connected on this
            site. Please reach out to us at <span className="font-semibold text-navy-900">TheVerda.org</span> to
            complete your request, or try again shortly. We apologize for the inconvenience.
          </p>
        </div>
      </div>
    );
  }
  if (status === "error") {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5" role="alert">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
        <p className="text-[14px] leading-relaxed text-red-700">{errorMessage}</p>
      </div>
    );
  }
  return null;
}

/* ------------------------------------------------------------------ */
/*  Submit button                                                      */
/* ------------------------------------------------------------------ */
export function SubmitButton({ status, label }: { status: FormStatus; label: string }) {
  return (
    <button
      type="submit"
      disabled={status === "submitting"}
      className={cn(
        "group inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy-900 px-7 py-3.5 text-[15px] font-semibold text-white shadow-lift transition-all duration-300 hover:bg-navy-800 hover:shadow-panel active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      )}
    >
      {status === "submitting" ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Sending…
        </>
      ) : (
        <>
          {label}
          <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </>
      )}
    </button>
  );
}

export function handleFormSubmit(
  e: FormEvent,
  validate: () => boolean,
  onValid: () => void
) {
  e.preventDefault();
  if (validate()) onValid();
}
