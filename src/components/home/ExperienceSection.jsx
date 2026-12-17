import React from "react";
import {
  ShieldCheck,
  Check,
  PhoneCall,
  ArrowUpRight,
  Home,
} from "lucide-react";

import OWNER_PROMISES from "../../data/ownerPromises";
import BUILDING_PERKS from "../../data/buildingPerks";

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20"
    >
      <div className="relative overflow-hidden rounded-[2.25rem] bg-white border border-[#6D4C56]/12 p-6 sm:p-8 lg:p-10 shadow-[0_20px_55px_rgba(109,76,86,0.07)]">
        {/* Soft Blush Architectural Glows */}
        <div
          aria-hidden="true"
          className="absolute -top-28 -right-24 w-80 h-80 rounded-full bg-[#DFCFD4]/45 blur-2xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#F5EEF0]/85 blur-3xl pointer-events-none"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-stretch">
          {/* Left Editorial & Owner Promises Grid */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5EEF0] border border-[#6D4C56]/12 text-[11px] font-bold uppercase tracking-[0.18em] text-[#6D4C56]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#6D4C56]" />
                The Prasnthi Inn Standard
              </span>

              <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-[#1F181A] leading-[1.08]">
                A quiet residence owned and cared for{" "}
                <span className="font-serif italic font-normal text-[#6D4C56]">
                  personally.
                </span>
              </h2>

              <p className="mt-3 text-sm sm:text-base text-[#706367] leading-relaxed max-w-2xl">
                Prasnthi Inn is our family-owned property, not a rental agency.
                Every private monthly room and daily house room sits inside our
                calm residential compound and is looked after directly by us.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {OWNER_PROMISES.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="group p-5 rounded-[1.5rem] bg-[#FAF7F8] border border-[#6D4C56]/10 hover:bg-white hover:border-[#6D4C56]/30 hover:shadow-[0_12px_30px_rgba(109,76,86,0.07)] transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-white group-hover:bg-[#6D4C56] text-[#6D4C56] group-hover:text-white border border-[#6D4C56]/12 flex items-center justify-center shrink-0 shadow-2xs transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="mt-3.5 text-sm sm:text-base font-bold text-[#1F181A]">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#706367] leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Direct-Owner Stack */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            {/* Top Light Hospitality Summary Card (replaces side plant graphic) */}
            <div className="p-5 rounded-[1.6rem] bg-gradient-to-br from-[#F5EEF0] via-[#FAF6F7] to-white border border-[#6D4C56]/12">
              <div className="flex items-center justify-between gap-2">
                <span className="w-9 h-9 rounded-xl bg-white border border-[#6D4C56]/12 text-[#6D4C56] flex items-center justify-center shadow-2xs">
                  <Home className="w-4 h-4" />
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white border border-[#6D4C56]/12 text-[10px] font-bold uppercase tracking-wider text-[#6D4C56]">
                  100% Owner Run
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 pt-3.5 border-t border-[#6D4C56]/10">
                <div>
                  <p className="text-2xl font-bold text-[#1F181A] leading-none">
                    0%
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[#706367]">
                    Brokerage or middlemen
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#6D4C56] leading-none">
                    Direct
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[#706367]">
                    Walkthrough & support
                  </p>
                </div>
              </div>
            </div>

            {/* Compound Amenities Card */}
            <div className="flex-1 p-5 sm:p-6 rounded-[1.75rem] bg-gradient-to-br from-[#75535D] via-[#684852] to-[#563A43] text-white border border-[#6D4C56]/20 shadow-[0_16px_40px_rgba(86,58,67,0.22)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EAD6DC]">
                    Compound Amenities
                  </p>
                  <span className="w-2 h-2 rounded-full bg-[#EAD6DC]" />
                </div>

                <ul className="space-y-2.5">
                  {BUILDING_PERKS.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F7EEF0]"
                    >
                      <span className="w-5 h-5 rounded-full bg-white/12 border border-white/15 text-[#EAD6DC] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" strokeWidth={3} />
                      </span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Light Direct Visit Contact Bar */}
            <div className="p-4 rounded-[1.5rem] bg-[#F7F2F3] border border-[#6D4C56]/12 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6D4C56]">
                  Direct Visit
                </p>
                <p className="text-sm font-bold text-[#1F181A] truncate">
                  Talk to the owner
                </p>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#6D4C56] hover:bg-[#543841] text-white text-xs font-semibold transition-colors shadow-md shadow-[#6D4C56]/25 shrink-0"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#EAD6DC]" />
                Contact
                <ArrowUpRight className="w-3.5 h-3.5 text-[#EAD6DC]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;