import React from "react";
import { Home, Building2, ShieldCheck, Check } from "lucide-react";

const STORIES = [
  {
    step: "01",
    phase: "The Foundation",
    title: "Built Around Direct Trust",
    icon: Home,
    description:
      "Prasnthi Inn began with a straightforward idea: rent well-kept rooms directly to residents without middlemen, inflated deposits, or surprise charges.",
  },
  {
    step: "02",
    phase: "Two Stay Wings",
    title: "Monthly & Daily Separation",
    icon: Building2,
    description:
      "We separated our Main Residency for quiet monthly tenants and our Garden House for daily guests—giving each stay the exact calm and flexibility it needs.",
  },
  {
    step: "03",
    phase: "Everyday Standard",
    title: "Personal On-Site Care",
    icon: ShieldCheck,
    description:
      "From on-site walkthroughs to quick maintenance and transparent exit terms, guests speak directly with the owner at every step of their stay.",
  },
];

const PILLARS = [
  {
    title: "Credible Reputation",
    detail: "Consistent, honest terms with refundable deposits and clear rules.",
  },
  {
    title: "Maintained Comfort",
    detail: "Furnished rooms, attached baths, Wi-Fi, AC options, and 24/7 water.",
  },
  {
    title: "Dedicated Owner Support",
    detail: "Direct phone & WhatsApp contact—no call centers or brokers.",
  },
  {
    title: "Calm Residential Access",
    detail: "Peaceful green lanes close to markets, transit, and main roads.",
  },
];

const OurStorySection = () => {
  return (
    <section className="mt-14 space-y-8">
      {/* Editorial Header + 3-Column Story Grid */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#6D4C56]/12">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6D4C56]">
              Our Journey
            </p>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-tight text-[#1F181A]">
              Prasnthi Inn{" "}
              <span className="font-serif italic font-normal text-[#6D4C56]">
                Stories
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#706367] max-w-md">
            How we shaped a calm, transparent stay experience for both monthly
            residents and daily guests.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {STORIES.map(({ step, phase, title, icon: Icon, description }) => (
            <article
              key={step}
              className="group rounded-[2rem] bg-white border border-[#6D4C56]/10 p-7 shadow-[0_10px_30px_rgba(109,76,86,0.06)] hover:-translate-y-1.5 hover:border-[#6D4C56]/35 hover:shadow-[0_20px_44px_rgba(109,76,86,0.12)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.18em] text-[#6D4C56]">
                    {step} · {phase.toUpperCase()}
                  </span>
                  <span className="w-11 h-11 rounded-2xl bg-[#F5EEF0] group-hover:bg-[#6D4C56] text-[#6D4C56] group-hover:text-white flex items-center justify-center transition-colors">
                    <Icon className="w-4 h-4" />
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#1F181A]">
                  {title}
                </h3>
                <p className="mt-3 text-xs sm:text-sm text-[#706367] leading-relaxed">
                  {description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#6D4C56]/10">
                <span className="block w-8 h-[2px] bg-[#6D4C56]/35 group-hover:w-14 group-hover:bg-[#6D4C56] transition-all duration-300" />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 4 Core Pillars Tray */}
      <div className="rounded-[2.25rem] bg-[#EFE5E8]/65 border border-[#6D4C56]/10 p-7 sm:p-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6D4C56]">
          Why Guests Stay With Us
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl bg-white border border-[#6D4C56]/10 p-5 space-y-2 shadow-[0_6px_20px_rgba(109,76,86,0.04)]"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#6D4C56] text-white flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3" strokeWidth={3} />
                </span>
                <h3 className="text-sm font-bold text-[#1F181A]">
                  {pillar.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#706367] leading-relaxed">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurStorySection;