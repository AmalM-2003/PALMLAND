import React from "react";
import { Sparkles, ShieldCheck, Clock, KeyRound, Check } from "lucide-react";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Protected Escrow Deposits",
    desc: "Your security deposit stays protected until 48 hours after move-in.",
  },
  {
    icon: Clock,
    title: "Same-Day Live Video Tours",
    desc: "Walk through any apartment live with a local host from your phone.",
  },
  {
    icon: KeyRound,
    title: "Smart Keyless Check-In",
    desc: "Arrive on your schedule with digital access codes ready on day one.",
  },
];

const BREAKDOWN_ROWS = [
  { label: "Verified Monthly Rent", value: "$1,280" },
  { label: "High-Speed Fiber Wi-Fi", value: "Included" },
  { label: "24/7 Maintenance Concierge", value: "Included" },
  { label: "Brokerage / Agent Commission", value: "$0" },
];

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24"
    >
      <div className="relative rounded-[2.5rem] bg-gradient-to-br from-[#0F2A20] via-[#0D2119] to-[#0B0F0D] text-white p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl">
        <div className="absolute -top-28 -right-24 w-96 h-96 bg-[#22E565]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 left-1/3 w-80 h-80 bg-[#22E565]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#22E565]">
              <Sparkles className="w-3.5 h-3.5" />
              The Verda Standard
            </span>
            <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              Designed to feel like home before you even{" "}
              <span className="font-serif italic font-normal text-[#22E565]">
                unpack.
              </span>
            </h2>
            <p className="mt-4 text-white/70 text-base leading-relaxed">
              Every listing is vetted in person for natural light, build
              quality, and honest pricing—paired with digital lease protection
              and instant move-in support.
            </p>

            <div className="mt-8 space-y-4">
              {FEATURES.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.07] transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#22E565]/15 text-[#22E565] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">{title}</h3>
                    <p className="text-xs text-white/65 mt-0.5 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Glass Card */}
          <div className="lg:col-span-6">
            <div className="bg-[#0B0F0D]/80 backdrop-blur-xl border border-white/15 rounded-[2rem] p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <div>
                  <p className="text-xs text-white/55 uppercase tracking-wider font-semibold">
                    Transparent Monthly Breakdown
                  </p>
                  <h3 className="text-xl font-bold mt-1">Zero Surprise Fees</h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#22E565]/15 text-[#22E565] text-xs font-bold">
                  All-Inclusive Option
                </span>
              </div>

              <div className="py-6 space-y-4 text-sm">
                {BREAKDOWN_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between"
                  >
                    <span className="text-white/75 flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#22E565]/20 text-[#22E565] flex items-center justify-center">
                        <Check className="w-3 h-3" strokeWidth={3} />
                      </span>
                      {row.label}
                    </span>
                    <span className="font-semibold text-white">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-white/55">
                    Have a property to host?
                  </p>
                  <p className="text-sm font-semibold text-white">
                    Guaranteed rent & verified tenants.
                  </p>
                </div>
                <button className="px-6 py-3 rounded-full bg-[#22E565] hover:bg-[#1BD45A] text-[#0B0F0D] text-xs font-bold transition-colors whitespace-nowrap">
                  Become a Host
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;