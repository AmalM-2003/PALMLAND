import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import LIFESTYLE_TILES from "../../data/lifeStyleTiles";

import { useNavigate } from "react-router-dom";

const HangingVines = ({ className = "" }) => (
  <svg
    viewBox="0 0 180 210"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <path
      d="M42 0 C38 55, 56 110, 44 185"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M40 30 C22 24, 16 38, 30 46 C36 44, 40 38, 40 30 Z"
      fill="currentColor"
    />
    <path
      d="M43 52 C62 46, 68 62, 54 68 C48 66, 44 60, 43 52 Z"
      fill="currentColor"
    />
    <path
      d="M46 84 C26 80, 22 96, 36 102 C43 100, 46 92, 46 84 Z"
      fill="currentColor"
    />
    <path
      d="M48 112 C68 108, 72 124, 58 130 C52 128, 48 120, 48 112 Z"
      fill="currentColor"
    />
    <path
      d="M46 146 C28 144, 26 158, 38 164 C44 162, 46 154, 46 146 Z"
      fill="currentColor"
    />
    <path
      d="M44 185 C36 198, 48 206, 52 194 C52 188, 48 186, 44 185 Z"
      fill="currentColor"
    />

    <path
      d="M118 0 C124 44, 108 88, 120 142"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M120 26 C138 22, 142 36, 128 42 C122 40, 120 34, 120 26 Z"
      fill="currentColor"
    />
    <path
      d="M116 58 C98 54, 94 68, 108 74 C114 72, 116 64, 116 58 Z"
      fill="currentColor"
    />
    <path
      d="M115 92 C134 88, 138 102, 124 108 C118 106, 115 98, 115 92 Z"
      fill="currentColor"
    />
    <path
      d="M118 126 C104 132, 108 146, 120 142 C124 136, 122 130, 118 126 Z"
      fill="currentColor"
    />
  </svg>
);

const LifestyleCollections = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const navigate = useNavigate();

  return (
    <section
      id="collections"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20"
    >
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-b from-emerald-50/75 via-white to-emerald-50/40 border border-emerald-950/10 px-5 py-10 sm:p-10 lg:p-14 shadow-sm">
        <HangingVines className="absolute top-0 left-3 sm:left-8 w-32 sm:w-44 text-emerald-700/[0.11]" />
        <HangingVines className="absolute top-0 right-3 sm:right-8 w-36 sm:w-48 text-emerald-800/[0.09] -scale-x-100" />
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[28rem] h-48 rounded-full bg-emerald-200/30 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-emerald-950/10 text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-700 shadow-sm">
              Stay Options
            </span>
            <h2 className="mt-3.5 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-emerald-950 leading-[1.08]">
              Choose your{" "}
              <span className="font-serif italic font-normal text-emerald-600">
                stay
              </span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-white/85 backdrop-blur-md border border-emerald-950/10 shadow-sm self-start md:self-auto">
            {LIFESTYLE_TILES.map((tile, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  key={tile.name}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                    isActive
                      ? "bg-emerald-950 text-white shadow-sm"
                      : "text-emerald-950/65 hover:text-emerald-950 hover:bg-emerald-50"
                  }`}
                >
                  <span
                    className={`font-serif italic text-xs ${
                      isActive ? "text-emerald-400" : "text-emerald-600/60"
                    }`}
                  >
                    0{index + 1}
                  </span>
                  {tile.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row gap-5 lg:h-[440px]">
          {LIFESTYLE_TILES.map((tile, index) => {
            const isActive = activeIndex === index;

            if (isActive) {
              return (
                <div
                  key={tile.name}
                  className="lg:flex-[2.25] bg-white/90 backdrop-blur-md rounded-[2rem] p-3.5 sm:p-4 border border-emerald-950/10 shadow-[0_20px_50px_rgba(6,78,59,0.08)] grid grid-cols-1 md:grid-cols-12 gap-5 transition-all duration-500"
                >
                  <div className="md:col-span-6 relative h-64 md:h-full rounded-[1.5rem] md:rounded-tr-[4rem] overflow-hidden bg-emerald-950">
                    <img
                      src={tile.image}
                      alt={tile.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-emerald-950 text-xs font-bold shadow-sm">
                        {tile.count}
                      </span>
                      <span className="px-3.5 py-1.5 rounded-full bg-emerald-950/80 backdrop-blur-md text-emerald-200 text-xs font-semibold border border-white/10">
                        From {tile.priceFrom}
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-6 px-2 sm:px-3 py-2 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-serif italic text-3xl text-emerald-600/40 select-none">
                          0{index + 1}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold uppercase tracking-wider">
                          {tile.billing}
                        </span>
                      </div>

                      <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-emerald-950">
                        {tile.name}
                      </h3>

                      <p className="mt-2.5 text-sm text-emerald-950/65 leading-relaxed">
                        {tile.tagline}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {tile.perks.map((perk) => (
                          <li
                            key={perk}
                            className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-emerald-950/80"
                          >
                            <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                              <Check className="w-3 h-3" strokeWidth={3} />
                            </span>
                            {perk}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-emerald-950/10 flex items-center justify-between gap-3">
                      <button
                        onClick={() => {
                          console.log("Navigating to /private-rooms");
                          navigate("/private-rooms");
                        }}
                        className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-colors shadow-md shadow-emerald-600/20"
                      >
                        Explore {tile.name}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                      <span className="text-xs font-medium text-emerald-950/45 hidden sm:inline">
                        {tile.note}
                      </span>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <button
                key={tile.name}
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group relative lg:flex-[0.85] h-40 lg:h-full rounded-[2rem] overflow-hidden border border-emerald-950/15 bg-emerald-950 text-left transition-all duration-500 hover:border-emerald-500/40"
              >
                <img
                  src={tile.image}
                  alt={tile.name}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-90 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/35 to-emerald-950/20" />

                <div className="absolute inset-0 p-5 sm:p-6 flex flex-row lg:flex-col justify-between items-end lg:items-stretch">
                  <div className="flex items-center justify-between w-auto lg:w-full gap-3">
                    <span className="font-serif italic text-2xl sm:text-3xl text-emerald-300/80">
                      0{index + 1}
                    </span>
                    <span className="hidden lg:inline-flex px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-[11px] font-semibold border border-white/15">
                      {tile.billing}
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-3 w-full">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-emerald-300 font-semibold">
                        From {tile.priceFrom}
                      </p>
                      <h3 className="mt-0.5 text-xl sm:text-2xl font-bold text-white">
                        {tile.name}
                      </h3>
                    </div>

                    <span className="w-10 h-10 rounded-full bg-white/15 group-hover:bg-emerald-500 backdrop-blur-md text-white flex items-center justify-center shrink-0 transition-all duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LifestyleCollections;
