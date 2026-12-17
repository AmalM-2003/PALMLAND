import React from "react";
import { Link } from "react-router-dom";
import { PhoneCall, ArrowUpRight, Leaf } from "lucide-react";

const AboutCtaBanner = () => {
  return (
    <section className="mt-14 relative overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-[#75535D] via-[#684852] to-[#563A43] text-white p-8 sm:p-12 shadow-[0_24px_60px_rgba(86,58,67,0.28)]">
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/4 w-72 h-72 rounded-full bg-[#E8D5DB]/15 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 right-1/4 w-72 h-72 rounded-full bg-[#C9A6B1]/15 blur-3xl pointer-events-none"
      />
      <Leaf
        aria-hidden="true"
        className="absolute -bottom-12 right-8 w-52 h-52 text-white/[0.06] rotate-12 pointer-events-none select-none"
      />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/12 border border-white/15 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F4E8EC] backdrop-blur-md">
            Direct Visit · Zero Brokerage
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-white">
            Come see the rooms{" "}
            <span className="font-serif italic font-normal text-[#EAD6DC]">
              in person.
            </span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#F4E8EC]/80 leading-relaxed">
            Walk through our Private Rooms or Garden House directly with the
            owner—no viewing fees, no pressure, and immediate clarity on
            availability.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="tel:+919876543210"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/12 hover:bg-white/20 border border-white/20 backdrop-blur-md text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-[#EAD6DC]" />
            <span>Call Owner</span>
          </a>

          <Link
            to="/private-rooms"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#F5EEF0] text-[#563A43] text-xs sm:text-sm font-bold shadow-lg shadow-black/15 transition-colors"
          >
            <span>Browse Rooms</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutCtaBanner;