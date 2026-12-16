import React, { useState } from "react";
import { ArrowUpRight, Leaf, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Residences", href: "#residences" },
  { label: "Collections", href: "#collections" },
  { label: "Why Us", href: "#experience" },
];

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [active, setActive] = useState("Residences");

  return (
    <div className="sticky top-0 z-40 px-4 sm:px-6 lg:px-8 pt-4">
      <header className="relative overflow-hidden max-w-7xl mx-auto bg-gradient-to-r from-emerald-50/95 via-white/85 to-teal-50/90 backdrop-blur-2xl border border-emerald-900/10 ring-1 ring-inset ring-white/80 rounded-full px-3 sm:px-5 h-16 flex items-center justify-between shadow-[0_12px_40px_rgba(6,78,59,0.10)]">
        <div className="absolute -left-10 -top-10 w-44 h-44 rounded-full bg-emerald-300/25 blur-2xl pointer-events-none" />
        <div className="absolute left-1/2 -bottom-12 -translate-x-1/2 w-56 h-24 rounded-full bg-emerald-200/25 blur-2xl pointer-events-none" />
        <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-teal-300/20 blur-2xl pointer-events-none" />

        <a href="#" className="relative z-10 flex items-center gap-2.5 group pl-1">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-600 to-emerald-900 flex items-center justify-center shadow-sm shadow-emerald-700/25 group-hover:scale-105 transition-transform duration-300">
            <Leaf className="w-4 h-4 text-emerald-50 group-hover:rotate-12 transition-transform duration-300" />
          </div>
          <span className="text-lg font-bold tracking-tight text-emerald-950 flex items-baseline">
             Prasnthi
            <span className="font-serif italic font-medium text-emerald-600 ml-0.5">
              Inn
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 ml-1 mb-0.5" />
          </span>
        </a>

        {/* <nav className="relative z-10 hidden md:flex items-center gap-1 bg-white/70 backdrop-blur-md border border-emerald-900/10 rounded-full p-1 shadow-inner shadow-emerald-950/5">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.label;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setActive(link.label)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-emerald-600 text-white shadow-sm shadow-emerald-600/25 font-semibold"
                    : "text-emerald-950/70 hover:text-emerald-950 hover:bg-emerald-50/70"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav> */}

        <div className="relative z-10 hidden md:flex items-center gap-2">
          {/* <button className="px-4 py-2 rounded-full text-xs font-semibold text-emerald-900 hover:bg-white/70 transition-colors">
            
          </button> */}
          <button className="group pl-4 pr-1.5 py-1.5 rounded-full bg-emerald-950 hover:bg-emerald-800 text-white text-xs font-semibold inline-flex items-center gap-2 transition-all duration-300 shadow-sm shadow-emerald-950/20">
            Sign In
            <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.5} />
            </span>
          </button>
        </div>

        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="relative z-10 md:hidden w-10 h-10 rounded-full bg-white/80 hover:bg-white border border-emerald-900/10 flex items-center justify-center text-emerald-950 transition-colors"
          aria-label="Toggle navigation"
        >
          {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {mobileMenu && (
        <div className="md:hidden mt-2.5 max-w-7xl mx-auto bg-gradient-to-b from-white/95 to-emerald-50/95 backdrop-blur-2xl rounded-3xl p-4 border border-emerald-900/10 ring-1 ring-inset ring-white/80 shadow-[0_18px_45px_rgba(6,78,59,0.14)] space-y-1.5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => {
                setActive(link.label);
                setMobileMenu(false);
              }}
              className={`flex items-center justify-between px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors ${
                active === link.label
                  ? "bg-emerald-600 text-white font-semibold shadow-sm"
                  : "text-emerald-950/75 hover:bg-white/70"
              }`}
            >
              {link.label}
              {active === link.label && (
                <span className="w-2 h-2 rounded-full bg-emerald-200" />
              )}
            </a>
          ))}

          <div className="pt-3 mt-2 border-t border-emerald-950/10 flex gap-2">
            <button className="flex-1 py-2.5 rounded-full bg-white/80 border border-emerald-900/10 text-emerald-900 text-sm font-semibold hover:bg-white transition-colors">
              Sign In
            </button>
            <button className="flex-1 py-2.5 rounded-full bg-emerald-950 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors inline-flex items-center justify-center gap-1.5">
              List a Space
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;