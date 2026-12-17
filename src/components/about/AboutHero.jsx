import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Leaf, ShieldCheck } from "lucide-react";

const STATS = [
  { value: "0%", label: "Brokerage & Agent Fees" },
  { value: "2", label: "Dedicated Stay Wings" },
  { value: "100%", label: "Direct Owner Managed" },
];

const AboutHero = () => {
  return (
    <section>
      {/* Top Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <Link
          to="/"
          className="group inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#5E5054] hover:text-[#1F181A] transition-colors"
        >
          <span className="w-10 h-10 rounded-full bg-white border border-[#6D4C56]/12 group-hover:border-[#6D4C56]/35 flex items-center justify-center shadow-[0_4px_14px_rgba(109,76,86,0.06)] transition-all">
            <ArrowLeft className="w-4 h-4 text-[#6D4C56] group-hover:-translate-x-0.5 transition-transform" />
          </span>
          <span>Back to Home</span>
        </Link>

        <div className="flex items-center gap-2.5">
          <Link
            to="/private-rooms"
            className="px-4 py-2 rounded-full bg-white border border-[#6D4C56]/15 hover:border-[#6D4C56]/40 text-xs font-semibold text-[#3C2D32] shadow-[0_2px_10px_rgba(109,76,86,0.04)] transition-colors"
          >
            Private Rooms
          </Link>
          <Link
            to="/house-rooms"
            className="px-4 py-2 rounded-full bg-[#6D4C56] hover:bg-[#5A3D46] text-white text-xs font-semibold shadow-sm shadow-[#6D4C56]/25 transition-colors"
          >
            House Rooms
          </Link>
        </div>
      </div>

      {/* Main Blush-Ivory & Dusty Plum Hero Card */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-white border border-[#6D4C56]/10 p-6 sm:p-10 lg:p-12 shadow-[0_24px_60px_rgba(109,76,86,0.08)]">
        {/* Soft Blush Organic Circle (matching the reference plant backdrop) */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#DFCFD4]/55 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 left-1/3 w-72 h-72 rounded-full bg-[#F3E9EC]/80 blur-2xl pointer-events-none"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5EEF0] border border-[#6D4C56]/12">
              <Leaf className="w-3.5 h-3.5 text-[#6D4C56]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6D4C56]">
                Who We Are · Prasnthi Inn
              </span>
            </div>

            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-[#1F181A] leading-[1.05]">
              Trusted residential stays,{" "}
              <span className="block sm:inline text-[#6D4C56] font-serif italic font-normal">
                managed with care.
              </span>
            </h1>

            <p className="mt-5 text-sm sm:text-base text-[#706367] leading-relaxed max-w-xl">
              Prasnthi Inn is a dependable, owner-managed stay built for working
              professionals, students, and short-term travelers who want clean,
              quiet rooms without brokers or hidden fees. Every room—monthly or
              daily—is cared for directly by our family.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/private-rooms"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#6D4C56] hover:bg-[#5A3D46] text-white text-xs sm:text-sm font-semibold shadow-md shadow-[#6D4C56]/25 transition-colors"
              >
                <span>Explore Monthly Rooms</span>
                <ArrowUpRight className="w-4 h-4 text-[#EBDCE0]" />
              </Link>

              <Link
                to="/house-rooms"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F5EEF0] hover:bg-[#EBDFE3] border border-[#6D4C56]/12 text-[#3C2D32] text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Explore Daily Stays</span>
              </Link>
            </div>
          </div>

          {/* Right Dusty-Plum Highlight Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#75535D] via-[#684852] to-[#563A43] text-white p-7 sm:p-9 shadow-[0_20px_50px_rgba(86,58,67,0.28)]">
              <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#E8D5DB]/15 blur-2xl pointer-events-none" />
              <Leaf
                aria-hidden="true"
                className="absolute -bottom-8 -right-6 w-40 h-40 text-white/[0.06] -rotate-12 pointer-events-none select-none"
              />

              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/12 border border-white/15 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F4E8EC]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#E8D2D9]" />
                  Direct Hospitality
                </span>

                <p className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight">
                  Calm{" "}
                  <span className="font-serif italic font-normal text-[#EAD6DC]">
                    Living
                  </span>
                </p>
                <p className="mt-2.5 text-xs sm:text-sm text-[#F4E8EC]/80 leading-relaxed">
                  Two dedicated residential properties—one tailored for quiet
                  monthly living and one for flexible daily stays.
                </p>

                <div className="mt-7 pt-6 border-t border-white/15 grid grid-cols-3 gap-4">
                  {STATS.map((stat) => (
                    <div key={stat.label}>
                      <p className="text-2xl sm:text-3xl font-bold text-white">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-[11px] text-[#EAD6DC]/80 leading-snug">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;