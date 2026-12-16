import React from "react";
import { Check, Leaf, ShieldCheck, Sparkles } from "lucide-react";

const CategoryDetailsSection = ({ details }) => {
  return (
    <section className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 relative overflow-hidden rounded-[2.25rem] bg-white border border-emerald-950/10 p-6 sm:p-8 lg:p-9 shadow-[0_12px_36px_rgba(6,78,59,0.05)] flex flex-col justify-between">
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-emerald-100/60 blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-600/15 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-700">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              What You Get
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-950/40">
              {details.highlights.length} Key Features
            </span>
          </div>

          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-emerald-950">
            Category{" "}
            <span className="font-serif italic font-normal text-emerald-600">
              Highlights
            </span>
          </h2>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {details.highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="group flex items-center gap-3.5 p-4 rounded-2xl bg-[#F7FBF8] hover:bg-white border border-emerald-950/[0.07] hover:border-emerald-500/30 hover:shadow-[0_10px_24px_rgba(6,78,59,0.08)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span className="w-10 h-10 rounded-xl bg-white group-hover:bg-emerald-600 text-emerald-700 group-hover:text-white border border-emerald-950/[0.06] group-hover:border-emerald-600 flex items-center justify-center shrink-0 shadow-xs transition-colors duration-300">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-emerald-950 leading-snug">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 mt-7 p-4 sm:p-5 rounded-2xl bg-[#F4FAF6] border border-emerald-950/[0.06]">
          <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-emerald-900/55 mb-3">
            Amenities Across These Units
          </p>
          <div className="flex flex-wrap gap-2">
            {details.amenities.map((amenity) => (
              <span
                key={amenity}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-emerald-950/10 text-emerald-900 text-xs font-medium shadow-[0_1px_2px_rgba(6,78,59,0.04)]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                {amenity}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-emerald-950 via-[#053326] to-[#032219] text-white border border-emerald-800/40 p-6 sm:p-8 lg:p-9 shadow-[0_18px_40px_rgba(6,78,59,0.18)] flex flex-col justify-between">
        <div className="absolute -top-24 -right-16 w-56 h-56 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
        <Leaf
          aria-hidden="true"
          className="absolute -bottom-10 -right-8 w-44 h-44 text-emerald-400/[0.05] -rotate-12 pointer-events-none select-none"
        />

        <div className="relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/20 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-300">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Transparent Policies
          </span>

          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Stay{" "}
            <span className="font-serif italic font-normal text-emerald-400">
              Terms & Details
            </span>
          </h2>

          <ul className="mt-6 space-y-2.5">
            {details.stayTerms.map((term) => (
              <li
                key={term}
                className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.07] transition-colors duration-200 text-xs sm:text-sm text-emerald-50/90 leading-relaxed"
              >
                <span className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3" strokeWidth={3} />
                </span>
                <span>{term}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-emerald-200/70">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>Directly managed by Prasnthi Inn · Zero brokerage</span>
        </div>
      </div>
    </section>
  );
};

export default CategoryDetailsSection;