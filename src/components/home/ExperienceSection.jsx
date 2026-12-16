import React from "react";
import {
  Leaf,
  UserCheck,
  Zap,
  Sprout,
  CalendarClock,
  Check,
  PhoneCall,
  ArrowUpRight,
} from "lucide-react";
import sidePlantImage from "../../assets/images/OIP (1).webp";

const PLANT_BLEND_MASK = {
  maskImage:
    "radial-gradient(ellipse 75% 75% at 50% 50%, black 45%, transparent 98%)",
  WebkitMaskImage:
    "radial-gradient(ellipse 75% 75% at 50% 50%, black 45%, transparent 98%)",
};

const OWNER_PROMISES = [
  {
    icon: UserCheck,
    title: "Direct Owner, 0% Brokerage",
    desc: "Deal straight with the property owner—no agents, zero commission, and no hidden charges.",
  },
  {
    icon: Sprout,
    title: "Lush Botanical Living",
    desc: "Surrounded by native plants and shaded verandas for cooler rooms and calm surroundings.",
  },
  {
    icon: Zap,
    title: "Uninterrupted Essentials",
    desc: "Power backup, 24/7 clean water, and high-speed Wi-Fi actively maintained on-site.",
  },
  {
    icon: CalendarClock,
    title: "Flexible Monthly & Daily Stays",
    desc: "Settle into a private monthly room or book a daily house room—extend anytime with a quick chat.",
  },
];

const BOTANICAL_PERKS = [
  "Shaded natural garden courtyard",
  "Plant-lined common verandas",
  "Fresh cross-ventilation & natural light",
  "Quiet residential lane",
  "Filtered water & 24/7 power backup",
];

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24"
    >
      <div className="relative overflow-hidden rounded-[2.5rem] bg-white border border-emerald-950/10 p-6 sm:p-10 lg:p-12 shadow-sm">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-600/20 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-800">
                <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                The Prasnthi Inn Standard
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-emerald-950 leading-[1.1]">
                A plant-filled retreat owned and cared for{" "}
                <span className="font-serif italic font-normal text-emerald-600">
                  personally.
                </span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-emerald-950/65 leading-relaxed max-w-2xl">
                Prasnthi Inn is our family-owned property, not a rental agency.
                Every private monthly room and daily house room sits inside our
                green compound and is looked after directly by us.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {OWNER_PROMISES.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="p-5 rounded-[1.5rem] bg-emerald-50/55 border border-emerald-950/[0.07] hover:bg-emerald-50/90 hover:border-emerald-600/25 transition-all duration-300"
                >
                  <div className="w-9 h-9 rounded-xl bg-white text-emerald-700 border border-emerald-950/5 flex items-center justify-center shrink-0 shadow-xs">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="mt-3.5 text-sm sm:text-base font-bold text-emerald-950">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-emerald-950/65 leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between gap-5">
            <div className="relative flex items-center justify-center h-44 sm:h-48 select-none pointer-events-none">
              <div className="w-48 sm:w-56 h-full flex items-center justify-center">
                <img
                  src={sidePlantImage}
                  alt=""
                  style={PLANT_BLEND_MASK}
                  className="w-full h-full object-contain mix-blend-multiply brightness-110 contrast-105 opacity-95"
                />
              </div>
            </div>

            <div className="p-5 rounded-[1.75rem] bg-emerald-950 text-emerald-50 border border-emerald-900 shadow-md">
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <p className="text-[11px] font-bold uppercase tracking-widest text-emerald-400">
                  Compound Amenities
                </p>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[10px] font-bold">
                  100% Owner Run
                </span>
              </div>

              <ul className="space-y-2">
                {BOTANICAL_PERKS.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-center gap-2 text-xs sm:text-sm text-emerald-100/90"
                  >
                    <Check
                      className="w-3.5 h-3.5 text-emerald-400 shrink-0"
                      strokeWidth={3}
                    />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-[1.5rem] bg-emerald-50/65 border border-emerald-950/10 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  Direct Visit
                </p>
                <p className="text-sm font-bold text-emerald-950 truncate">
                  Talk to the owner
                </p>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors shadow-md shadow-emerald-600/20 shrink-0"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                Contact
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;