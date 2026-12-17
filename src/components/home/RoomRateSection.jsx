import React from "react";
import PROPERTY_STANDARD from "../../data/propertyStandard";

const RoomRatesSection = () => {
  return (
    <section
      id="rates"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-10 sm:pb-12"
    >
      <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-[#FCF9FA] via-[#F3E7EB] to-[#E9D7DD] border border-[#6D4C56]/20 p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_rgba(86,58,67,0.13)]">
        {/* Layered Dusty-Rose Ambient Shades */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-20 w-80 h-80 rounded-full bg-[#D5BCC4]/55 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-28 -left-16 w-72 h-72 rounded-full bg-[#C9ABB5]/40 blur-3xl pointer-events-none"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-[#6D4C56]/20 text-[11px] font-bold uppercase tracking-[0.18em] text-[#5C3E47] shadow-[0_4px_12px_rgba(109,76,86,0.08)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6D4C56]" />
              {PROPERTY_STANDARD.area}
            </span>

            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#1F181A]">
              One rate, every{" "}
              <span className="font-serif italic font-normal text-[#6D4C56]">
                comfort
              </span>
            </h2>

            <p className="mt-2 text-sm text-[#5E4F54] max-w-md leading-relaxed">
              Every room shares the same layout, amenities, and transparent
              pricing—pick your stay duration below.
            </p>
          </div>

          {/* Two-Tone Shaded Rate Card */}
          <div className="inline-flex items-stretch rounded-[1.5rem] border border-[#6D4C56]/25 shadow-[0_18px_40px_rgba(86,58,67,0.2)] overflow-hidden self-start lg:self-auto">
            <div className="px-5 sm:px-7 py-4 bg-gradient-to-b from-white to-[#F6ECEF]">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#6D4C56]">
                Monthly Room
              </p>
              <p className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[#1F181A]">
                {PROPERTY_STANDARD.monthlyRate}
                <span className="text-xs font-medium text-[#7D6B71]">
                  {" "}
                  /mo
                </span>
              </p>
            </div>

            <div className="px-5 sm:px-7 py-4 bg-gradient-to-br from-[#7B5963] via-[#6D4C56] to-[#593C45] text-white">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F0DCE2]">
                Daily House Room
              </p>
              <p className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-white">
                {PROPERTY_STANDARD.dailyRate}
                <span className="text-xs font-medium text-[#E5CDD4]">
                  {" "}
                  /day
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Shaded Feature Pills Strip */}
        <div className="relative z-10 mt-7 pt-6 border-t border-[#6D4C56]/15 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {PROPERTY_STANDARD.features.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white/80 backdrop-blur-sm border border-[#6D4C56]/15 text-xs sm:text-sm font-medium text-[#35262B] shadow-[0_8px_20px_rgba(86,58,67,0.08)] hover:bg-white hover:shadow-[0_12px_26px_rgba(86,58,67,0.13)] transition-all duration-300"
            >
              <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#EFE1E6] to-[#E2CDD4] border border-[#6D4C56]/15 text-[#5C3E47] flex items-center justify-center shrink-0">
                <Icon className="w-3.5 h-3.5" />
              </span>
              <span className="truncate">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoomRatesSection;