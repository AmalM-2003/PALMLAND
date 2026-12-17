import React from "react";
import { Link } from "react-router-dom";
import { Home, ArrowUpRight } from "lucide-react";

const FOOTER_LINKS = [
  { label: "About", href: "/about", isRoute: true },
  { label: "Terms & Conditions", href: "#terms" },
  { label: "Privacy", href: "#privacy" },
  { label: "Support", href: "#support" },
];

const Footer = () => {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-gradient-to-br from-[#6D4C56] via-[#5E4049] to-[#4F353D] text-[#F4E8EC]/80 rounded-t-[2.5rem] sm:rounded-t-[3.25rem]"
    >
      {/* Soft Blush Architectural Accents */}
      <div
        aria-hidden="true"
        className="absolute -top-28 left-1/2 -translate-x-1/2 w-[34rem] h-48 rounded-full bg-[#EAD6DC]/15 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-16 w-72 h-72 rounded-full border border-white/10 bg-white/[0.03] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-14 pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-10 border-b border-white/15">
          <div className="max-w-md">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shadow-sm group-hover:bg-white group-hover:text-[#5E4049] text-[#F4E8EC] transition-colors">
                <Home className="w-4 h-4" strokeWidth={2.25} />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Prasnthi{" "}
                <span className="font-serif italic font-normal text-[#EAD6DC]">
                  Inn
                </span>
              </span>
            </Link>

            <p className="mt-4 text-sm text-[#F4E8EC]/75 leading-relaxed">
              Directly owned private monthly rooms and daily house rooms in a
              calm residential compound—transparent rates with zero brokerage.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-2.5"
          >
            {FOOTER_LINKS.map((link) => {
              const className =
                "group inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white border border-white/15 hover:border-white text-xs sm:text-sm font-medium text-[#F7EEF0] hover:text-[#4F353D] transition-all duration-300";

              const content = (
                <>
                  {link.label}
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#EAD6DC] group-hover:text-[#6D4C56] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </>
              );

              return link.isRoute ? (
                <Link key={link.label} to={link.href} className={className}>
                  {content}
                </Link>
              ) : (
                <a key={link.label} href={link.href} className={className}>
                  {content}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#EAD6DC]/65">
          <p>© {new Date().getFullYear()} Prasnthi Inn. All rights reserved.</p>
          <p>Directly owned & managed · Private & Daily Stays</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;