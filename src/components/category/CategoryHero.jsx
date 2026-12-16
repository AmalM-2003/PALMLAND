import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowLeftRight, ArrowUpRight, Leaf } from "lucide-react";

const CategoryHero = ({ details, roomCount, onSwitch }) => {
  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <Link
          to="/"
          className="group inline-flex items-center gap-3 text-xs sm:text-sm font-semibold text-emerald-950/70 hover:text-emerald-950 transition-colors"
        >
          <span className="w-9 h-9 rounded-full bg-white border border-emerald-950/10 group-hover:border-emerald-950/30 flex items-center justify-center shadow-2xs transition-all">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          </span>
          <span>Back to Home</span>
        </Link>

        <div className="inline-flex items-center p-1 rounded-full bg-white border border-emerald-950/10 shadow-xs">
          <span className="px-4 py-1.5 rounded-full bg-[#04241B] text-white text-xs font-semibold tracking-wide">
            {details.type}
          </span>
          <button
            type="button"
            onClick={onSwitch}
            className="group inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold text-emerald-950/65 hover:text-emerald-950 transition-colors cursor-pointer"
          >
            <span>{details.oppositeName}</span>
            <ArrowLeftRight className="w-3.5 h-3.5 text-emerald-600 group-hover:rotate-180 transition-transform duration-300" />
          </button>
        </div>
      </div>

      <div className="relative rounded-[2.5rem] bg-white border border-emerald-950/10 p-6 sm:p-10 lg:p-12 shadow-[0_24px_60px_rgba(4,36,27,0.06)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F2F7F4] border border-emerald-950/[0.07]">
                <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-900">
                  {details.badge}
                </span>
              </div>

              <h1 className="mt-6 text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-emerald-950 leading-[0.98]">
                {details.title}
                <span className="block font-serif italic font-normal text-emerald-600 mt-1">
                  {details.titleAccent}
                </span>
              </h1>

              <p className="mt-5 text-sm sm:text-base text-emerald-950/65 leading-relaxed max-w-lg">
                {details.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {details.idealFor.map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 rounded-full bg-[#F7FAF8] border border-emerald-950/10 text-emerald-900 text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10 pt-7 border-t border-emerald-950/10 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {details.specs.map((spec) => (
                <div key={spec.label}>
                  <span className="block w-5 h-[2px] bg-emerald-500 mb-2.5" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-950/45">
                    {spec.label}
                  </p>
                  <p className="mt-1 text-sm sm:text-[15px] font-bold text-emerald-950">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute inset-0 translate-x-3 translate-y-3 rounded-tl-[4.5rem] rounded-br-[4.5rem] rounded-tr-2xl rounded-bl-2xl border border-emerald-600/25 pointer-events-none"
            />

            <div className="group relative h-[370px] sm:h-[450px] rounded-tl-[4.5rem] rounded-br-[4.5rem] rounded-tr-2xl rounded-bl-2xl overflow-hidden bg-emerald-950 shadow-[0_20px_50px_rgba(4,36,27,0.18)]">
              <img
                src={details.heroImage}
                alt={details.type}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04241B]/75 via-transparent to-black/15" />

              <div className="absolute top-4 right-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-emerald-950 text-xs font-bold shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>
                  {roomCount} Available · {details.billing}
                </span>
              </div>
            </div>

            <div className="relative sm:absolute z-20 mt-4 sm:mt-0 sm:bottom-5 sm:left-4 sm:right-4 lg:-left-10 lg:right-6 rounded-2xl bg-[#04241B] text-white p-4 sm:p-5 border border-white/10 shadow-[0_18px_40px_rgba(4,36,27,0.28)] flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400">
                  Starting From · 0% Brokerage
                </p>
                <div className="mt-0.5 flex items-baseline gap-1">
                  <span className="text-2xl sm:text-3xl font-bold tracking-tight">
                    ${details.startingPrice}
                  </span>
                  <span className="text-xs font-medium text-emerald-100/65">
                    /{details.billingUnit}
                  </span>
                </div>
              </div>

              <a
                href="#contact"
                className="group/btn inline-flex items-center gap-2 pl-4 pr-2.5 py-2 rounded-full bg-emerald-400 hover:bg-emerald-300 text-emerald-950 text-xs font-bold transition-colors shrink-0"
              >
                <span>Enquire</span>
                <span className="w-7 h-7 rounded-full bg-[#04241B] text-white flex items-center justify-center group-hover/btn:scale-105 transition-transform">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryHero;