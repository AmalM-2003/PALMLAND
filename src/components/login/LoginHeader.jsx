import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const LoginHeader = ({ isSignUp, onSwitchMode }) => {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <Link
          to="/"
          className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-950/65 hover:text-emerald-950 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to Home
        </Link>

        <div className="inline-flex p-1 rounded-full bg-[#F2F7F4] border border-emerald-950/10">
          <button
            type="button"
            onClick={() => onSwitchMode(false)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              !isSignUp
                ? "bg-[#04241B] text-white shadow-xs"
                : "text-emerald-950/65 hover:text-emerald-950"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => onSwitchMode(true)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              isSignUp
                ? "bg-[#04241B] text-white shadow-xs"
                : "text-emerald-950/65 hover:text-emerald-950"
            }`}
          >
            Create Account
          </button>
        </div>
      </div>

      <div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-emerald-950">
          {isSignUp ? "Create your " : "Sign in to "}
          <span className="font-serif italic font-normal text-emerald-600">
            {isSignUp ? "guest account" : "Prasnthi Inn"}
          </span>
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-emerald-950/60">
          {isSignUp
            ? "Takes less than a minute to unlock full room access."
            : "Enter your details below to continue."}
        </p>
      </div>
    </>
  );
};

export default LoginHeader;