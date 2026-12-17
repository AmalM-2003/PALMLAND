import React, { useState } from "react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Phone,
  ArrowUpRight,
} from "lucide-react";

const LoginForm = ({ isSignUp, form, error, onChange, onSubmit }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      {error && (
        <div className="mt-5 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        {isSignUp && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-950/60 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-emerald-700/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Aarav Nair"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F7FAF8] border border-emerald-950/12 text-sm text-emerald-950 placeholder:text-emerald-950/35 focus:outline-none focus:bg-white focus:border-emerald-600 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-950/60 mb-1.5">
                Phone / WhatsApp
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-emerald-700/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={onChange}
                  placeholder="+91 98765 43210"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F7FAF8] border border-emerald-950/12 text-sm text-emerald-950 placeholder:text-emerald-950/35 focus:outline-none focus:bg-white focus:border-emerald-600 transition-colors"
                />
              </div>
            </div>
          </div>
        )}

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-950/60 mb-1.5">
            Email Address
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-emerald-700/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              placeholder="you@example.com"
              required
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F7FAF8] border border-emerald-950/12 text-sm text-emerald-950 placeholder:text-emerald-950/35 focus:outline-none focus:bg-white focus:border-emerald-600 transition-colors"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-950/60">
              Password
            </label>
            {!isSignUp && (
              <button
                type="button"
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-900 cursor-pointer"
              >
                Forgot password?
              </button>
            )}
          </div>

          <div className="relative">
            <Lock className="w-4 h-4 text-emerald-700/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={onChange}
              placeholder="••••••••"
              required
              className="w-full pl-10 pr-11 py-3 rounded-xl bg-[#F7FAF8] border border-emerald-950/12 text-sm text-emerald-950 placeholder:text-emerald-950/35 focus:outline-none focus:bg-white focus:border-emerald-600 transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-950/45 hover:text-emerald-800 cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full mt-2 py-3.5 px-6 rounded-full bg-[#04241B] hover:bg-emerald-800 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-md shadow-emerald-950/15 transition-colors cursor-pointer"
        >
          <span>{isSignUp ? "Create Account" : "Sign In"}</span>
          <ArrowUpRight className="w-4 h-4 text-emerald-400" />
        </button>
      </form>
    </>
  );
};

export default LoginForm;