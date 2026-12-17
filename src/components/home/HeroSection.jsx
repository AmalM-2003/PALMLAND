import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  ShieldCheck,
  Wifi,
  Sparkles,
} from "lucide-react";
import HERO_SHOWCASE from "../../data/heroShowcase";

const HIGHLIGHTS = [
  { icon: ShieldCheck, label: "0% Brokerage", sub: "Direct owner agreements" },
  { icon: Wifi, label: "All-Inclusive", sub: "High-speed Wi-Fi & utilities" },
  { icon: Sparkles, label: "In-Person Verified", sub: "Clean, sunlit & private" },
];

const HeroSection = () => {
  const [active, setActive] = useState(0);
  const total = HERO_SHOWCASE.length;
  const current = HERO_SHOWCASE[active];
  const getIndex = (step) => (active + step + total) % total;

  const subItems = HERO_SHOWCASE.map((item, idx) => ({ item, idx })).filter(
    ({ idx }) => idx !== active
  );

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12">
      <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-[#FCF9FA] via-[#F3E7EB] to-[#E9D7DD] border border-[#6D4C56]/20 shadow-[0_24px_60px_rgba(86,58,67,0.13)] p-5 sm:p-7 lg:p-8">
        {/* Layered Dusty-Rose Ambient Shades */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-20 w-80 h-80 rounded-full bg-[#D5BCC4]/55 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-28 -left-16 w-72 h-72 rounded-full bg-[#C9ABB5]/40 blur-3xl pointer-events-none"
        />

        {/* Top Editorial Masthead Strip */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#6D4C56]/15">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-[#6D4C56]/20 text-[11px] font-bold uppercase tracking-[0.2em] text-[#5C3E47] shadow-[0_4px_12px_rgba(109,76,86,0.08)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6D4C56] animate-pulse" />
            Prasnthi Inn · Curated Stays
          </span>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block text-xs font-medium text-[#5E4F54]">
              Flexible 1–12 month stays
            </span>
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/75 backdrop-blur-sm border border-[#6D4C56]/20 shadow-[0_6px_16px_rgba(86,58,67,0.08)]">
              <button
                type="button"
                onClick={() => setActive(getIndex(-1))}
                aria-label="Previous room"
                className="w-8 h-8 rounded-full bg-gradient-to-br from-[#EFE1E6] to-[#E2CDD4] hover:from-[#7B5963] hover:to-[#593C45] text-[#5C3E47] hover:text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <span className="px-2.5 text-[11px] font-bold text-[#35262B] tabular-nums tracking-wider">
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setActive(getIndex(1))}
                aria-label="Next room"
                className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7B5963] via-[#6D4C56] to-[#593C45] hover:from-[#6D4C56] hover:to-[#4B3139] text-white flex items-center justify-center shadow-sm transition-all cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Compact Split Editorial Headline Row */}
        <div className="relative z-10 mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
          <div className="lg:col-span-7">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1F181A] leading-[1.03]">
              Quiet rooms built for{" "}
              <span className="font-serif italic font-normal text-[#6D4C56]">
                calm living.
              </span>
            </h1>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-end xl:items-center justify-between lg:justify-end gap-4">
            <p className="text-xs sm:text-sm text-[#5E4F54] leading-relaxed max-w-xs lg:text-right xl:text-left">
              Move-in ready private suites verified in person with transparent
              rent and zero agent hassle.
            </p>

            <a
              href="#residences"
              className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-br from-[#7B5963] via-[#6D4C56] to-[#593C45] hover:from-[#6D4C56] hover:to-[#4B3139] text-white text-xs sm:text-sm font-semibold shadow-[0_12px_28px_rgba(86,58,67,0.28)] transition-all shrink-0"
            >
              <span>Explore Spaces</span>
              <span className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                <ArrowUpRight className="w-3.5 h-3.5 text-[#F0DCE2]" />
              </span>
            </a>
          </div>
        </div>

        {/* Main Image + Balance Sub-Images Grid */}
        <div className="relative z-10 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Primary Featured Room */}
          <article className="lg:col-span-8 relative h-[320px] sm:h-[400px] lg:h-[430px] rounded-[1.75rem] overflow-hidden bg-[#2D1F23] border border-[#6D4C56]/25 shadow-[0_20px_48px_rgba(86,58,67,0.22)]">
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#211418]/80 via-[#211418]/15 to-black/10" />

            {/* Top Floating Badges */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#7B5963] to-[#593C45] text-white text-[11px] font-bold tracking-wider uppercase shadow-sm">
                Featured · {String(active + 1).padStart(2, "0")}
              </span>

              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/92 backdrop-blur-md border border-[#6D4C56]/15 text-[#2D1F23] text-xs font-semibold shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#6D4C56] animate-pulse" />
                {current.status}
              </span>
            </div>

            {/* Bottom Two-Tone Shaded Plaque */}
            <div className="absolute bottom-4 left-4 right-4 bg-gradient-to-r from-white/95 to-[#F6ECEF]/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 shadow-[0_14px_34px_rgba(31,24,26,0.16)] border border-white">
              <div className="min-w-0">
                <h2 className="text-base sm:text-xl font-bold text-[#1F181A] truncate">
                  {current.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#5E4F54] flex items-center gap-1.5 mt-0.5 truncate">
                  <MapPin className="w-3.5 h-3.5 text-[#6D4C56] shrink-0" />
                  {current.location}
                </p>
              </div>

              <div className="px-4 py-2 rounded-xl bg-gradient-to-br from-[#7B5963] via-[#6D4C56] to-[#593C45] text-white text-right shrink-0 shadow-[0_8px_20px_rgba(86,58,67,0.25)]">
                <p className="text-sm sm:text-base font-bold leading-none">
                  {current.price}
                </p>
                <p className="text-[10px] text-[#F0DCE2] mt-0.5">per month</p>
              </div>
            </div>
          </article>

          {/* Balance Sub-Images Column */}
          <div
            className={`lg:col-span-4 lg:h-[430px] grid gap-4 lg:auto-rows-fr ${
              subItems.length > 3 ? "grid-cols-2" : "grid-cols-2 lg:grid-cols-1"
            }`}
          >
            {subItems.map(({ item, idx }) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(idx)}
                className="group relative h-40 sm:h-48 lg:h-full min-h-0 w-full text-left rounded-[1.5rem] overflow-hidden bg-[#2D1F23] border border-[#6D4C56]/20 hover:border-[#6D4C56] shadow-[0_12px_28px_rgba(86,58,67,0.14)] transition-all duration-300 cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#211418]/88 via-[#211418]/25 to-black/10 group-hover:via-[#211418]/15 transition-colors" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#211418]/60 backdrop-blur-md border border-white/15 text-[#F4E8EC] text-[10px] font-bold tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>

                  <span className="w-7 h-7 rounded-full bg-white/90 text-[#3C2D32] group-hover:bg-[#6D4C56] group-hover:text-white flex items-center justify-center transition-all duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white">
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold leading-snug truncate">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-[#EAD6DC]/80 truncate">
                      {item.location}
                    </p>
                  </div>

                  <span className="px-2 py-1 rounded-lg bg-white/15 backdrop-blur-md border border-white/15 text-[11px] font-bold text-white shrink-0">
                    {item.price}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Shaded Dusty-Plum Footer Ribbon */}
        <div className="relative z-10 mt-5 rounded-[1.5rem] bg-gradient-to-br from-[#7B5963] via-[#6D4C56] to-[#593C45] border border-[#6D4C56]/25 text-white px-5 py-4 shadow-[0_18px_40px_rgba(86,58,67,0.22)]">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            {HIGHLIGHTS.map(({ icon: Icon, label, sub }, idx) => (
              <div
                key={label}
                className={`flex items-center gap-3 ${
                  idx === 0
                    ? "pb-3 sm:pb-0 sm:pr-5"
                    : idx === 1
                    ? "py-3 sm:py-0 sm:px-5"
                    : "pt-3 sm:pt-0 sm:pl-5"
                }`}
              >
                <span className="w-9 h-9 rounded-xl bg-white/12 border border-white/15 text-[#F0DCE2] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold tracking-wide text-white leading-tight">
                    {label}
                  </p>
                  <p className="text-[11px] text-[#E5CDD4] truncate mt-0.5">
                    {sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;