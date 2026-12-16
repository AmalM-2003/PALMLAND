import React from "react";
import { Leaf, ArrowUpRight } from "lucide-react";

const FOOTER_LINKS = [
  { label: "About", href: "#about" },
  { label: "Terms & Conditions", href: "#terms" },
  { label: "Privacy", href: "#privacy" },
  { label: "Support", href: "#support" },
];

const Footer = () => {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-emerald-950 text-emerald-100/70 rounded-t-[2.5rem] sm:rounded-t-[3.5rem]"
    >
      <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-[32rem] h-48 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
      <Leaf
        aria-hidden="true"
        className="absolute -bottom-10 -right-8 w-56 h-56 text-emerald-400/[0.05] -rotate-12 pointer-events-none select-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-14 pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-10 border-b border-white/10">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-emerald-500 flex items-center justify-center shadow-md shadow-emerald-500/20">
                <Leaf
                  className="w-4 h-4 text-emerald-950"
                  strokeWidth={2.5}
                />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Prasnthi{" "}
                <span className="font-serif italic font-normal text-emerald-400">
                  Inn
                </span>
              </span>
            </div>

            <p className="mt-4 text-sm text-emerald-100/65 leading-relaxed">
              Directly owned private monthly rooms and daily house rooms in a
              calm, greenery-filled residential compound—transparent rates with
              zero brokerage.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-2.5"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-emerald-500 border border-white/10 hover:border-emerald-400 text-xs sm:text-sm font-medium text-emerald-50 hover:text-emerald-950 transition-all duration-300"
              >
                {link.label}
                <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400 group-hover:text-emerald-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-emerald-100/45">
          <p>© {new Date().getFullYear()} Prasnthi Inn. All rights reserved.</p>
          <p>Directly owned & managed · Private & Daily Stays</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;