import React from "react";
import { Link } from "react-router-dom";
import { Leaf, Check } from "lucide-react";

const PERKS = [
  "Unlock full interior & compound photo lookbooks",
  "Save preferred monthly or daily rooms",
  "Track direct owner visit & stay enquiries",
];

const LoginShowcasePanel = () => {
  return (
    <div className="lg:col-span-5 relative overflow-hidden bg-gradient-to-br from-[#04241B] via-[#053326] to-[#031C15] text-white p-8 sm:p-10 flex flex-col justify-between">
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
      <Leaf
        aria-hidden="true"
        className="absolute -bottom-10 -right-8 w-48 h-48 text-emerald-400/[0.06] -rotate-12 pointer-events-none select-none"
      />

      <div className="relative z-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-white hover:opacity-90 transition-opacity"
        >
          <span className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/25 flex items-center justify-center text-emerald-300">
            <Leaf className="w-4 h-4" />
          </span>
          <span className="text-base font-bold tracking-tight">
            Prasnthi Inn
          </span>
        </Link>

        <div className="mt-10">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-400">
            Guest Portal · Direct Stays
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight leading-[1.08]">
            Welcome back to{" "}
            <span className="font-serif italic font-normal text-emerald-300">
              calm living.
            </span>
          </h1>
          <p className="mt-4 text-xs sm:text-sm text-emerald-100/75 leading-relaxed">
            Sign in to unlock extended property photos, save rooms, and connect
            straight with the property owner with zero brokerage.
          </p>
        </div>
      </div>

      <div className="relative z-10 mt-10 pt-6 border-t border-white/10 space-y-3">
        {PERKS.map((perk) => (
          <div
            key={perk}
            className="flex items-start gap-2.5 text-xs text-emerald-50/85"
          >
            <span className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
              <Check className="w-2.5 h-2.5" strokeWidth={3} />
            </span>
            <span>{perk}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoginShowcasePanel;