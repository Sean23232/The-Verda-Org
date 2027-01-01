import { useEffect, useState } from "react";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { Logo } from "./ui";
import { cn } from "../utils/cn";
import type { PageKey } from "../App";

const NAV_ITEMS: { key: PageKey; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "how", label: "How It Works" },
  { key: "features", label: "Features" },
  { key: "reporting", label: "Reporting" },
  { key: "about", label: "About Us" },
  { key: "contact", label: "Contact" },
];

export function Navbar({
  page,
  navigate,
  onDemo,
}: {
  page: PageKey;
  navigate: (p: PageKey) => void;
  onDemo: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [page]);

  const go = (p: PageKey) => {
    navigate(p);
    setOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-line bg-white/85 shadow-soft backdrop-blur-xl"
          : "border-b border-transparent bg-white/0 backdrop-blur-none"
      )}
    >
      <div className="mx-auto flex h-[76px] w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <button
          onClick={() => go("home")}
          className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verda-500"
          aria-label="The Verda — home"
        >
          <Logo compact />
        </button>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => go(item.key)}
              aria-current={page === item.key ? "page" : undefined}
              className={cn(
                "relative rounded-full px-4 py-2 text-[14.5px] font-medium transition-colors duration-200",
                page === item.key ? "text-navy-950" : "text-slate-500 hover:text-navy-900"
              )}
            >
              {item.label}
              <span
                className={cn(
                  "absolute inset-x-4 -bottom-px h-[2px] origin-left rounded-full bg-verda-500 transition-transform duration-300",
                  page === item.key ? "scale-x-100" : "scale-x-0"
                )}
              />
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={() => go("invoice")}
            className="rounded-full px-4 py-2 text-[14.5px] font-semibold text-navy-800 transition-colors hover:bg-navy-50"
          >
            Purchase
          </button>
          <button
            onClick={onDemo}
            className="group inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-[14.5px] font-semibold text-white shadow-lift transition-all duration-300 hover:bg-navy-800 hover:shadow-panel active:scale-[0.98]"
          >
            Request a Demo
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-navy-900 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "overflow-hidden border-b border-line bg-white/95 backdrop-blur-xl transition-all duration-500 lg:hidden",
          open ? "max-h-[480px] opacity-100" : "max-h-0 border-b-0 opacity-0"
        )}
      >
        <nav className="space-y-1 px-5 py-4" aria-label="Mobile">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => go(item.key)}
              className={cn(
                "flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-[15px] font-medium transition-colors",
                page === item.key ? "bg-navy-50 text-navy-950" : "text-slate-600 hover:bg-mist"
              )}
            >
              {item.label}
              <ChevronDown className="h-4 w-4 -rotate-90 text-slate-300" />
            </button>
          ))}
          <div className="flex gap-3 pt-3">
            <button
              onClick={() => go("invoice")}
              className="flex-1 rounded-full border border-slate-300 px-4 py-3 text-[15px] font-semibold text-navy-900"
            >
              Purchase
            </button>
            <button
              onClick={onDemo}
              className="flex-1 rounded-full bg-navy-900 px-4 py-3 text-[15px] font-semibold text-white"
            >
              Request a Demo
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
