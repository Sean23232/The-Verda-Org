import { useCallback, useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { HowItWorks } from "./pages/HowItWorks";
import { Features } from "./pages/Features";
import { Reporting } from "./pages/Reporting";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Demo } from "./pages/Demo";
import { Invoice } from "./pages/Invoice";

export type PageKey = "home" | "how" | "features" | "reporting" | "about" | "contact" | "demo" | "invoice";

const PAGE_META: Record<PageKey, { title: string; description: string }> = {
  home: {
    title: "The Verda — Special Education Data Tracking & Reporting",
    description:
      "Better data. Clearer insights. Stronger special education support. The Verda helps special education teams simplify daily behavioral and academic data collection and reporting.",
  },
  how: {
    title: "How It Works — The Verda",
    description:
      "Learn how The Verda works: collect behavioral, academic, attendance, and goal data throughout the school day, analyze progress and trends, and report with confidence.",
  },
  features: {
    title: "Features — The Verda",
    description:
      "Behavioral goal tracking, SDI goal tracking, attendance, academic progress monitoring, incident reporting, IEP and FBA support, and ESY monitoring — all in one application.",
  },
  reporting: {
    title: "Reporting — The Verda",
    description:
      "Explore The Verda's reporting, including the monthly Goal Summary with its 80% achievement highlight, progress and trend reports, and documentation support for IEPs, FBAs, and ESY.",
  },
  about: {
    title: "About Us — The Verda",
    description:
      "The Verda was developed by Behavioral & Academic Data Reporting Systems, LLC, based on more than 24 years of research, experience, and piloted data collection and reporting systems.",
  },
  contact: {
    title: "Contact Us — The Verda",
    description:
      "Have a question or a story to share? Send us a message and we'll get back to you soon.",
  },
  demo: {
    title: "Request a Demo — The Verda",
    description:
      "Request a personalized demonstration of The Verda and see how it can simplify daily data collection for your special education team.",
  },
  invoice: {
    title: "Purchase The Verda — Direct Purchase or Purchase Order",
    description:
      "Purchase The Verda directly through this website or request an invoice to pay through your school or district Purchase Order.",
  },
};

export default function App() {
  const [page, setPage] = useState<PageKey>("home");

  const navigate = useCallback((next: PageKey) => {
    setPage(next);
  }, []);

  useEffect(() => {
    const meta = PAGE_META[page];
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", meta.description);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [page]);

  return (
    <div className="min-h-screen bg-white font-sans">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-navy-900 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Navbar page={page} navigate={navigate} onDemo={() => navigate("demo")} />
      <main id="main-content" key={page} className="animate-fade-in">
        {page === "home" && <Home navigate={navigate} />}
        {page === "how" && <HowItWorks navigate={navigate} />}
        {page === "features" && <Features navigate={navigate} />}
        {page === "reporting" && <Reporting navigate={navigate} />}
        {page === "about" && <About navigate={navigate} />}
        {page === "contact" && <Contact navigate={navigate} />}
        {page === "demo" && <Demo navigate={navigate} />}
        {page === "invoice" && <Invoice navigate={navigate} />}
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}
