import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, Home, LogOut } from "lucide-react";

const getStoredUser = () => {
  try {
    const raw = localStorage.getItem("prasnthi_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const Navbar = () => {
  const [user, setUser] = useState(getStoredUser);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setUser(getStoredUser());
  }, [location.pathname]);

  const handleSignOut = () => {
    localStorage.removeItem("prasnthi_user");
    setUser(null);
    navigate("/");
  };

  return (
    <div className="sticky top-0 z-40 px-4 sm:px-6 lg:px-8 pt-4">
      <header className="relative overflow-hidden max-w-7xl mx-auto bg-gradient-to-r from-[#FCF9FA]/95 via-[#F3E7EB]/90 to-[#E9D7DD]/90 backdrop-blur-2xl border border-[#6D4C56]/20 ring-1 ring-inset ring-white/75 rounded-full px-3 sm:px-4 h-16 flex items-center justify-between shadow-[0_14px_38px_rgba(86,58,67,0.14)]">
        {/* Layered Dusty-Rose Ambient Shades */}
        <div
          aria-hidden="true"
          className="absolute -left-10 -top-10 w-44 h-44 rounded-full bg-[#D5BCC4]/55 blur-2xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-[#C9ABB5]/45 blur-2xl pointer-events-none"
        />

        {/* Brand Name */}
        <Link
          to="/"
          className="relative z-10 flex items-center gap-2.5 group pl-1"
        >
          <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7B5963] via-[#6D4C56] to-[#593C45] text-white flex items-center justify-center shadow-[0_6px_16px_rgba(86,58,67,0.28)] group-hover:scale-105 transition-transform duration-300">
            <Home className="w-4 h-4 text-[#F5EEF0]" strokeWidth={2.2} />
          </span>
          <span className="text-lg font-bold tracking-tight text-[#1F181A] flex items-baseline">
            Prasnthi
            <span className="font-serif italic font-normal text-[#6D4C56] ml-1">
              Inn
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#6D4C56] ml-1 mb-0.5" />
          </span>
        </Link>

        {/* Sign In / Signed-In User Pill */}
        <div className="relative z-10 flex items-center">
          {user ? (
            <div className="flex items-center gap-2 p-1 rounded-full bg-white/80 backdrop-blur-sm border border-[#6D4C56]/20 shadow-[0_6px_18px_rgba(86,58,67,0.1)]">
              <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#7B5963] to-[#593C45] text-white text-xs font-bold flex items-center justify-center uppercase">
                {(user.name || user.email || "G")[0]}
              </span>
              <span className="hidden sm:inline text-xs font-semibold text-[#1F181A] max-w-[120px] truncate pr-1">
                {user.name || "Guest"}
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                aria-label="Sign out"
                title="Sign out"
                className="w-7 h-7 rounded-full bg-gradient-to-br from-[#EFE1E6] to-[#E2CDD4] hover:from-[#7B5963] hover:to-[#593C45] text-[#5C3E47] hover:text-white border border-[#6D4C56]/15 flex items-center justify-center transition-all cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() =>
                navigate("/login", { state: { from: location.pathname } })
              }
              className="group inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full bg-gradient-to-br from-[#7B5963] via-[#6D4C56] to-[#593C45] hover:from-[#6D4C56] hover:to-[#4B3139] text-white text-xs font-semibold transition-all duration-300 shadow-[0_8px_20px_rgba(86,58,67,0.28)] cursor-pointer"
            >
              <span>Sign In</span>
              <span className="w-7 h-7 rounded-full bg-white/15 group-hover:bg-white text-[#F5EEF0] group-hover:text-[#593C45] flex items-center justify-center transition-all duration-300 group-hover:rotate-45">
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.5} />
              </span>
            </button>
          )}
        </div>
      </header>
    </div>
  );
};

export default Navbar;