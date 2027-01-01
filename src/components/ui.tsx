import { useEffect, useRef, type ReactNode, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "../utils/cn";

/* ------------------------------------------------------------------ */
/*  Logo                                                               */
/* ------------------------------------------------------------------ */
export function Logo({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 shadow-soft">
        <svg viewBox="0 0 40 40" className="h-6 w-6" aria-hidden="true">
          <rect x="6" y="20" width="5" height="14" rx="1.5" fill="#4bb691" />
          <rect x="14" y="14" width="5" height="20" rx="1.5" fill="#5b8ac2" />
          <rect x="22" y="9" width="5" height="25" rx="1.5" fill="#7fd0b2" />
          <rect x="30" y="17" width="5" height="17" rx="1.5" fill="#ffffff" opacity="0.92" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[19px] font-extrabold tracking-tight",
            dark ? "text-white" : "text-navy-950"
          )}
        >
          The Verda
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-1 text-[8.5px] font-semibold uppercase tracking-[0.14em]",
              dark ? "text-navy-200/80" : "text-slate-400"
            )}
          >
            Behavioral &amp; Academic Data Reporting Systems, LLC
          </span>
        )}
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Scroll reveal wrapper (IntersectionObserver)                       */
/* ------------------------------------------------------------------ */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "span" | "li";
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={cn("reveal", className)}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/*  Section heading                                                    */
/* ------------------------------------------------------------------ */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
  dark?: boolean;
}) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "text-left")}>
      <span
        className={cn(
          "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em]",
          dark
            ? "border-white/15 bg-white/5 text-verda-300"
            : "border-verda-600/20 bg-verda-50 text-verda-700"
        )}
      >
        <span className={cn("h-1.5 w-1.5 rounded-full", dark ? "bg-verda-400" : "bg-verda-500")} />
        {eyebrow}
      </span>
      <h2
        className={cn(
          "mt-5 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-balance sm:text-4xl lg:text-[2.75rem]",
          dark ? "text-white" : "text-navy-950"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed text-pretty sm:text-lg",
            dark ? "text-navy-100/80" : "text-slate-500"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/*  Buttons                                                            */
/* ------------------------------------------------------------------ */
type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "light";
  size?: "md" | "lg" | "sm";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
};

export function Button({
  children,
  onClick,
  variant = "primary",
  size = "md",
  className,
  type = "button",
  disabled,
  ariaLabel,
}: ButtonProps) {
  const styles = {
    primary:
      "bg-navy-900 text-white shadow-lift hover:bg-navy-800 hover:shadow-panel active:scale-[0.98]",
    secondary:
      "border border-slate-300 bg-white text-navy-900 shadow-soft hover:border-navy-300 hover:bg-navy-50 active:scale-[0.98]",
    ghost: "text-navy-800 hover:bg-navy-50",
    light: "bg-white text-navy-950 shadow-lift hover:bg-verda-50 active:scale-[0.98]",
  } as const;

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-5 py-2.5 text-[15px]",
    lg: "px-7 py-3.5 text-base",
  } as const;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verda-500 disabled:cursor-not-allowed disabled:opacity-50",
        styles[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </button>
  );
}

export function ArrowButton({
  children,
  onClick,
  variant = "primary",
  size = "lg",
  className,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "light";
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <Button onClick={onClick} variant={variant} size={size} className={className}>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Button>
  );
}

/* ------------------------------------------------------------------ */
/*  Small helpers                                                      */
/* ------------------------------------------------------------------ */
export function DemoBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-700 ring-1 ring-amber-200",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
      Illustrative demo data
    </span>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10", className)}>{children}</div>;
}
