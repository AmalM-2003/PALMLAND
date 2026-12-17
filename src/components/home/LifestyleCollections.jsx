import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import LIFESTYLE_TILES from "../../data/lifeStyleTiles";

const LifestyleCollections = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  const handleExplore = (tile, index) => {
    const targetRoute =
      tile.path ||
      tile.route ||
      (tile.name?.toLowerCase().includes("house") || index === 1
        ? "/house-rooms"
        : "/private-rooms");
    navigate(targetRoute);
  };

  return (
    <section
      id="collections"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
    >
      <div className="relative overflow-hidden rounded-[2.25rem] bg-white border border-[#6D4C56]/12 px-5 py-8 sm:p-8 lg:p-10 shadow-[0_24px_64px_rgba(86,58,67,0.08)]">
        {/* Soft Architectural Blush Accents */}
        <div
          aria-hidden="true"
          className="absolute -top-28 -right-24 w-80 h-80 rounded-full bg-[#DFCFD4]/50 blur-2xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-28 -left-24 w-72 h-72 rounded-full bg-[#F5EEF0]/85 blur-3xl pointer-events-none"
        />

        {/* Header & Segmented Switcher */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 mb-7 border-b border-[#6D4C56]/10">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F5EEF0] border border-[#6D4C56]/12 text-[11px] font-bold uppercase tracking-[0.2em] text-[#6D4C56]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6D4C56]" />
              Stay Options
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#1F181A] leading-[1.06]">
              Choose your{" "}
              <span className="font-serif italic font-normal text-[#6D4C56]">
                stay
              </span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-[#F7F2F3] border border-[#6D4C56]/12 self-start md:self-auto">
            {LIFESTYLE_TILES.map((tile, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  key={tile.name}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? "bg-[#6D4C56] text-white shadow-sm shadow-[#6D4C56]/25"
                      : "text-[#5E5054] hover:text-[#1F181A] hover:bg-white/80"
                  }`}
                >
                  <span
                    className={`font-serif italic text-xs ${
                      isActive ? "text-[#EAD6DC]" : "text-[#6D4C56]/60"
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

        {/* Interactive Split Stage */}
        <div className="relative z-10 flex flex-col lg:flex-row gap-5 lg:h-[430px]">
          {LIFESTYLE_TILES.map((tile, index) => {
            const isActive = activeIndex === index;

            if (isActive) {
              return (
                <div
                  key={tile.name}
                  className="lg:flex-[2.25] bg-[#F7F2F3] rounded-[1.85rem] p-3.5 sm:p-4 border border-[#6D4C56]/12 shadow-[0_18px_45px_rgba(86,58,67,0.08)] grid grid-cols-1 md:grid-cols-12 gap-5 transition-all duration-500"
                >
                  {/* Active Image Frame */}
                  <div className="md:col-span-6 relative h-64 md:h-full rounded-[1.4rem] md:rounded-tr-[3.5rem] overflow-hidden bg-[#2D1F23]">
                    <img
                      src={tile.image}
                      alt={tile.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#211418]/75 via-[#211418]/15 to-transparent" />
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[#1F181A] text-xs font-bold shadow-sm">
                        {tile.count}
                      </span>
                      <span className="px-3.5 py-1.5 rounded-full bg-[#6D4C56]/90 backdrop-blur-md text-white text-xs font-semibold border border-white/15">
                        From {tile.priceFrom}
                      </span>
                    </div>
                  </div>

                  {/* Active Details Panel */}
                  <div className="md:col-span-6 rounded-[1.4rem] bg-white border border-[#6D4C56]/[0.08] p-5 sm:p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-serif italic text-3xl text-[#6D4C56]/35 select-none leading-none">
                          0{index + 1}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-[#F5EEF0] border border-[#6D4C56]/12 text-[#6D4C56] text-[11px] font-bold uppercase tracking-wider">
                          {tile.billing}
                        </span>
                      </div>

                      <h3 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#1F181A]">
                        {tile.name}
                      </h3>

                      <p className="mt-2 text-sm text-[#706367] leading-relaxed">
                        {tile.tagline}
                      </p>

                      <ul className="mt-4 space-y-2.5">
                        {tile.perks.map((perk) => (
                          <li
                            key={perk}
                            className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#3C2D32]"
                          >
                            <span className="w-5 h-5 rounded-full bg-[#F5EEF0] border border-[#6D4C56]/15 text-[#6D4C56] flex items-center justify-center shrink-0">
                              <Check className="w-3 h-3" strokeWidth={3} />
                            </span>
                            {perk}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#6D4C56]/10 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => handleExplore(tile, index)}
                        className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#6D4C56] hover:bg-[#543841] text-white text-xs sm:text-sm font-semibold transition-colors shadow-md shadow-[#6D4C56]/25 cursor-pointer"
                      >
                        Explore {tile.name}
                        <ArrowRight className="w-4 h-4 text-[#EAD6DC] group-hover:translate-x-1 transition-transform" />
                      </button>
                      <span className="text-xs font-medium text-[#8C7B80] hidden sm:inline">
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
                className="group relative lg:flex-[0.85] h-40 lg:h-full rounded-[1.85rem] overflow-hidden border border-[#6D4C56]/15 bg-[#2D1F23] text-left transition-all duration-500 hover:border-[#6D4C56]/55 shadow-[0_14px_34px_rgba(45,31,35,0.12)] cursor-pointer"
              >
                <img
                  src={tile.image}
                  alt={tile.name}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-90 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#211418]/90 via-[#211418]/35 to-[#211418]/15" />

                <div className="absolute inset-0 p-5 sm:p-6 flex flex-row lg:flex-col justify-between items-end lg:items-stretch">
                  <div className="flex items-center justify-between w-auto lg:w-full gap-3">
                    <span className="font-serif italic text-2xl sm:text-3xl text-[#EAD6DC]/85">
                      0{index + 1}
                    </span>
                    <span className="hidden lg:inline-flex px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-[#F4E8EC] text-[11px] font-semibold border border-white/15">
                      {tile.billing}
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-3 w-full">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-[#EAD6DC] font-semibold">
                        From {tile.priceFrom}
                      </p>
                      <h3 className="mt-0.5 text-xl sm:text-2xl font-bold text-white">
                        {tile.name}
                      </h3>
                    </div>

                    <span className="w-10 h-10 rounded-full bg-white/15 group-hover:bg-[#6D4C56] backdrop-blur-md border border-white/15 text-white flex items-center justify-center shrink-0 transition-all duration-300 group-hover:rotate-45">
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