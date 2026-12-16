import React from "react";
import {
  MapPin,
  Clock,
  Car,
  Building2,
  PhoneCall,
  Navigation,
  Compass,
  Leaf,
  ArrowUpRight,
} from "lucide-react";

const CategoryLocationSection = ({ details }) => {
  const location = details?.location;
  if (!location) return null;

  return (
    <section className="mt-14 rounded-[2.5rem] bg-white border border-emerald-950/10 overflow-hidden shadow-[0_20px_50px_rgba(6,78,59,0.07)]">
      <div className="relative overflow-hidden px-6 sm:px-9 lg:px-11 py-8 bg-gradient-to-br from-emerald-950 via-[#053326] to-[#032219] text-white">
        <div className="absolute -top-20 right-10 w-64 h-64 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
        <Leaf
          aria-hidden="true"
          className="absolute -bottom-10 right-6 w-44 h-44 text-emerald-400/[0.06] -rotate-12 pointer-events-none select-none"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/20 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-300">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              {location.areaLabel}
            </span>

            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
              Location &{" "}
              <span className="font-serif italic font-normal text-emerald-400">
                Direct Visit
              </span>
            </h2>

            <p className="mt-2 text-xs sm:text-sm text-emerald-100/75 max-w-xl">
              {location.propertyName} — visit in person to view the{" "}
              {details.type.toLowerCase()} and speak directly with the owner.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`tel:${location.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              {location.phone}
            </a>

            <a
              href={location.mapsLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-emerald-950 text-xs sm:text-sm font-bold shadow-lg shadow-emerald-950/25 transition-colors"
            >
              <Navigation className="w-4 h-4" />
              Open in Maps
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-7">
          <div className="p-5 rounded-3xl bg-[#F5FAF7] border border-emerald-950/[0.08]">
            <div className="flex items-start gap-4">
              <span className="w-11 h-11 rounded-2xl bg-emerald-950 text-emerald-400 flex items-center justify-center shrink-0 shadow-sm">
                <MapPin className="w-5 h-5" />
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-700">
                  Property Address
                </p>
                <p className="mt-1 text-base sm:text-lg font-bold text-emerald-950 leading-snug">
                  {location.address}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-emerald-950/60 flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-emerald-600 shrink-0" />
                  {location.landmark}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-white border border-emerald-950/10 hover:border-emerald-500/35 transition-colors">
              <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </span>
              <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-emerald-950/45">
                Timings
              </p>
              <p className="mt-1 text-xs font-semibold text-emerald-950 leading-snug">
                {location.visitingHours}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-emerald-950/10 hover:border-emerald-500/35 transition-colors">
              <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Car className="w-4 h-4" />
              </span>
              <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-emerald-950/45">
                Parking
              </p>
              <p className="mt-1 text-xs font-semibold text-emerald-950 leading-snug">
                {location.parking}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-emerald-950/10 hover:border-emerald-500/35 transition-colors">
              <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Building2 className="w-4 h-4" />
              </span>
              <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-emerald-950/45">
                Access
              </p>
              <p className="mt-1 text-xs font-semibold text-emerald-950 leading-snug">
                {location.accessNote}
              </p>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-950/50">
                Nearby Essentials
              </p>
              <span className="text-[11px] font-semibold text-emerald-700">
                Quiet Residential Area
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {location.nearby.map((item) => (
                <div
                  key={item.place}
                  className="px-4 py-3 rounded-2xl bg-[#F7FAF8] border border-emerald-950/[0.07] flex items-center justify-between gap-2"
                >
                  <span className="text-xs font-semibold text-emerald-950 truncate">
                    {item.place}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white border border-emerald-950/10 text-emerald-700 text-[11px] font-bold shrink-0">
                    {item.distance}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 p-4 sm:p-6 lg:p-7 bg-[#F5FAF7] border-t lg:border-t-0 lg:border-l border-emerald-950/10 flex flex-col">
          <div className="flex-1 relative min-h-[340px] lg:min-h-[440px] rounded-[1.75rem] overflow-hidden border border-emerald-950/10 bg-[#E9F2EC] shadow-inner">
            {/* Paste your Google Map <iframe> here with className="w-full h-full min-h-[340px] lg:min-h-[440px] border-0" */}
          </div>

          <div className="mt-4 px-2 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-950/60">
            <span className="inline-flex items-center gap-2 font-semibold text-emerald-900">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              {location.propertyName}
            </span>
            <span>Exact gate pin shared on call or WhatsApp</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryLocationSection;