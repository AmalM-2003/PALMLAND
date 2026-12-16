import React, { useState } from "react";
import { X, Lock, Eye, EyeOff, Mail, KeyRound } from "lucide-react";

const LoginModal = ({ isOpen, onClose, onSuccess }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [credentials, setCredentials] = useState({ email: "", password: "" });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setCredentials({ email: "", password: "" });
    onSuccess();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-emerald-950/60 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white rounded-[2rem] max-w-md w-full p-6 sm:p-8 shadow-2xl border border-emerald-950/10"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close login modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-emerald-50 text-emerald-950 flex items-center justify-center hover:bg-emerald-100 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
          <Lock className="w-5 h-5" />
        </div>

        <h3 className="text-2xl font-bold text-emerald-950">
          Sign in to view all rooms
        </h3>
        <p className="mt-1.5 text-sm text-emerald-950/60">
          Log in to unlock all Private Rooms and House Rooms with full photos
          and availability.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-emerald-950/80 mb-1.5">
              Email or Phone
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-emerald-700/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={credentials.email}
                onChange={(e) =>
                  setCredentials({ ...credentials, email: e.target.value })
                }
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-emerald-50/50 border border-emerald-950/10 text-sm text-emerald-950 placeholder:text-emerald-950/40 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-emerald-950/80 mb-1.5">
              Password
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-emerald-700/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={credentials.password}
                onChange={(e) =>
                  setCredentials({ ...credentials, password: e.target.value })
                }
                placeholder="Enter your password"
                className="w-full pl-10 pr-11 py-3 rounded-xl bg-emerald-50/50 border border-emerald-950/10 text-sm text-emerald-950 placeholder:text-emerald-950/40 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-950/50 hover:text-emerald-950"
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
            className="w-full py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors shadow-md shadow-emerald-600/20"
          >
            Sign In & Unlock Rooms
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;