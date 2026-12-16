import React, { useState } from "react";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import HERO_SHOWCASE from "../../data/heroShowcase";
import plant1 from "../../assets/images/OIP.webp";
import plant2 from "../../assets/images/download.webp";

const HeroSection = () => {
  const [active, setActive] = useState(0);
  const total = HERO_SHOWCASE.length;
  const current = HERO_SHOWCASE[active];
  const getIndex = (step) => (active + step + total) % total;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
      <div className="relative overflow-hidden bg-white rounded-[2rem] p-6 sm:p-10 lg:p-12 border border-emerald-950/10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <img
          src={plant2}
          alt=""
          className="absolute -top-4 -right-3 w-36 sm:w-44 lg:w-48 h-auto object-contain mix-blend-multiply brightness-110 contrast-105 opacity-35 pointer-events-none select-none z-0"
        />

        <div className="relative z-10 lg:col-span-4 flex flex-col justify-between">
          <div>
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-emerald-950 leading-[1.03]">
              <span className="inline-flex items-start">
                Finding
                <svg
                  viewBox="0 0 24 24"
                  className="w-7 h-7 ml-1 -mt-1 text-emerald-500 fill-current"
                >
                  <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
                </svg>
              </span>
              <span className="block text-emerald-600">Rooms</span>
            </h1>

            <p className="mt-5 text-sm text-emerald-950/65 leading-relaxed max-w-xs">
            Move-in ready private rooms built for comfort, privacy, and calm everyday living—with utilities included, zero brokerage, and verified hosts.
            </p>

            <a
              href="#residences"
              className="mt-7 inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors shadow-md shadow-emerald-600/20"
            >
              Explore spaces <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="mt-6 -mb-6 sm:-mb-10 flex items-end justify-start h-64 sm:h-72 select-none pointer-events-none">
            <img
              src={plant1}
              alt=""
              className="h-full w-auto max-w-[280px] object-contain object-bottom mix-blend-multiply brightness-110 contrast-105 opacity-95"
            />
          </div>
        </div>

        <div className="relative z-10 lg:col-span-4 h-[420px] sm:h-[500px] lg:h-auto lg:min-h-[540px] rounded-2xl overflow-hidden bg-emerald-950">
          <img
            src={current.image}
            alt={current.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-xl p-3 flex items-center justify-between gap-2 shadow-md">
            <div className="min-w-0">
              <p className="text-sm font-bold text-emerald-950 truncate">
                {current.title}
              </p>
              <p className="text-xs text-emerald-900/65 flex items-center gap-1 truncate">
                <MapPin className="w-3 h-3 text-emerald-600 shrink-0" />
                {current.location}
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold shrink-0">
              {current.price}/mo
            </span>
          </div>
        </div>
     
        <div className="relative z-10 lg:col-span-4 flex flex-col justify-between lg:pl-2">
          <div className="lg:mt-13">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {current.status}
            </div>
            <p className="mt-2 text-xs text-emerald-950/60">
              Zero brokerage · Flexible 1–12 month stays
            </p>

                <div className="mt-4 grid grid-cols-2 gap-3">
              {[getIndex(1), getIndex(2)].map((idx) => (
                <button
                  key={HERO_SHOWCASE[idx].id}
                  onClick={() => setActive(idx)}
                  className="aspect-[4/3] rounded-xl overflow-hidden ring-1 ring-emerald-950/10 hover:ring-2 hover:ring-emerald-500 transition-all"
                >
                  <img
                    src={HERO_SHOWCASE[idx].image}
                    alt={HERO_SHOWCASE[idx].title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-2 text-emerald-950">
              <button
                onClick={() => setActive(getIndex(-1))}
                aria-label="Previous"
                className="p-1.5 rounded-full hover:bg-emerald-50 hover:text-emerald-600"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActive(getIndex(1))}
                aria-label="Next"
                className="p-1.5 rounded-full hover:bg-emerald-50 hover:text-emerald-600"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs font-semibold text-emerald-950/60">
                {active + 1}–{total}
              </span>
            </div>
          </div>

          <div className="mt-8 lg:mt-0">
            <h2 className="text-2xl sm:text-3xl font-semibold text-emerald-950 leading-snug">
            Verified Private
              <span className="block text-emerald-700">Rooms</span>
            </h2>
            <hr className="my-3.5 border-emerald-950/15" />
            <div className="text-xs sm:text-sm text-emerald-950/60 leading-relaxed">
              <p className="text-xs sm:text-sm text-emerald-950/60 leading-relaxed">
                Every room on{" "}
                <span className="font-semibold text-emerald-700">Prasnthi Inn</span> is
                inspected in person for natural light, private locks, high-speed Wi-Fi, and
                transparent monthly rent—no hidden fees or broker hassles.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;