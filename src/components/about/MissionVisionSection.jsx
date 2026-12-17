import React from "react";
import { Target, Eye, Quote } from "lucide-react";

const MissionVisionSection = () => {
  return (
    <section className="mt-10 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Our Mission — Crisp White */}
        <div className="group rounded-[2rem] bg-white border border-[#6D4C56]/10 hover:border-[#6D4C56]/30 p-7 sm:p-9 shadow-[0_12px_36px_rgba(109,76,86,0.06)] hover:-translate-y-1 transition-all duration-300">
          <div className="flex items-center justify-between gap-4">
            <span className="w-12 h-12 rounded-2xl bg-[#F5EEF0] border border-[#6D4C56]/12 text-[#6D4C56] flex items-center justify-center">
              <Target className="w-5 h-5" />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6D4C56]/55">
              01 · Purpose
            </span>
          </div>

          <h2 className="mt-6 text-2xl sm:text-3xl font-bold tracking-tight text-[#1F181A]">
            Our{" "}
            <span className="font-serif italic font-normal text-[#6D4C56]">
              Mission
            </span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#706367] leading-relaxed">
            To offer clean, well-ventilated, ready-to-move rooms with
            straightforward pricing, reliable daily essentials, and direct
            owner communication—removing the friction and brokerage fees of
            traditional renting.
          </p>
        </div>

        {/* Our Vision — Dusty Blush Tinted Card */}
        <div className="group relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#F3E9EC] via-[#F8F2F4] to-white border border-[#6D4C56]/15 hover:border-[#6D4C56]/35 p-7 sm:p-9 shadow-[0_12px_36px_rgba(109,76,86,0.07)] hover:-translate-y-1 transition-all duration-300">
          <div
            aria-hidden="true"
            className="absolute -bottom-14 -right-14 w-44 h-44 rounded-full bg-[#DFCFD4]/50 blur-2xl pointer-events-none"
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-4">
              <span className="w-12 h-12 rounded-2xl bg-[#6D4C56] text-white flex items-center justify-center shadow-sm shadow-[#6D4C56]/25">
                <Eye className="w-5 h-5" />
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6D4C56]/65">
                02 · Direction
              </span>
            </div>

            <h2 className="mt-6 text-2xl sm:text-3xl font-bold tracking-tight text-[#1F181A]">
              Our{" "}
              <span className="font-serif italic font-normal text-[#6D4C56]">
                Vision
              </span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#5E5054] leading-relaxed">
              To be the most trusted residential stay choice in the
              neighborhood—a peaceful, greenery-framed address where long-term
              residents and short-stay guests feel genuinely at home from day
              one.
            </p>
          </div>
        </div>
      </div>

      {/* Soft Blush Guiding Motto Strip */}
      <div className="rounded-[1.75rem] bg-white border border-[#6D4C56]/12 px-6 sm:px-10 py-6 shadow-[0_8px_28px_rgba(109,76,86,0.05)] flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <span className="w-10 h-10 rounded-full bg-[#6D4C56] text-[#F5EEF0] flex items-center justify-center shrink-0 shadow-sm shadow-[#6D4C56]/20">
          <Quote className="w-4 h-4" />
        </span>
        <p className="text-base sm:text-lg font-serif italic text-[#3C2D32] leading-snug">
          “Not just a room to stay in, but a quiet, honest space built for rest,
          focus, and everyday peace.”
        </p>
      </div>
    </section>
  );
};

export default MissionVisionSection;