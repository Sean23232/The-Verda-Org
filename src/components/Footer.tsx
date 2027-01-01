import { ArrowUpRight, Globe, Mail } from "lucide-react";
import { Logo } from "./ui";
import type { PageKey } from "../App";

const QUICK_LINKS: { key: PageKey; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "how", label: "How It Works" },
  { key: "features", label: "Features" },
  { key: "reporting", label: "Reporting" },
  { key: "about", label: "About Us" },
  { key: "contact", label: "Contact Us" },
];

const ACTIONS: { key: PageKey; label: string }[] = [
  { key: "demo", label: "Request a Demo" },
  { key: "invoice", label: "Request an Invoice" },
  { key: "invoice", label: "Purchase The Verda" },
];

export function Footer({ navigate }: { navigate: (p: PageKey) => void }) {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-navy-100">
      <div className="dark-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-verda-500/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Logo dark />
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-navy-200/80">
              The Verda — Versatile Education Reporting and Data Analysis — is a time-saving application for
              daily tracking, analyzing, and reporting classroom behavioral and academic data, developed by
              Behavioral &amp; Academic Data Reporting Systems, LLC.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-[13px] font-medium text-navy-100">
                <Globe className="h-4 w-4 text-verda-400" />
                TheVerda.org
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-[13px] font-medium text-navy-100">
                <Mail className="h-4 w-4 text-verda-400" />
                Contact us through our website form
              </span>
            </div>
          </div>

          {/* Quick navigation */}
          <nav className="lg:col-span-2" aria-label="Footer">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.18em] text-verda-300">Navigate</h3>
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <button
                    onClick={() => navigate(l.key)}
                    className="group inline-flex items-center gap-1 text-[15px] text-navy-200/80 transition-colors hover:text-white"
                  >
                    {l.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Get started */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.18em] text-verda-300">Get Started</h3>
            <ul className="mt-5 space-y-3">
              {ACTIONS.map((l) => (
                <li key={l.label}>
                  <button
                    onClick={() => navigate(l.key)}
                    className="group inline-flex items-center gap-1 text-[15px] text-navy-200/80 transition-colors hover:text-white"
                  >
                    {l.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.18em] text-verda-300">Contact</h3>
            <p className="mt-5 text-[15px] leading-relaxed text-navy-200/80">
              Have a question or a story to share? Send us a message through our contact form and we will get
              back to you soon.
            </p>
            <button
              onClick={() => navigate("contact")}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px] font-semibold text-navy-950 transition-all duration-300 hover:bg-verda-50"
            >
              Contact Us
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-[13px] text-navy-300/70 sm:flex-row">
          <p>Copyright © {new Date().getFullYear()} The Verda — All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => navigate("contact")} className="transition-colors hover:text-white">
              Privacy Policy
            </button>
            <button onClick={() => navigate("contact")} className="transition-colors hover:text-white">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
